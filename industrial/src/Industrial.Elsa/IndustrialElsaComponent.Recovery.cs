using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Runtime.CompilerServices;
using System.Runtime.ExceptionServices;
using System.Threading.Channels;
using System.Security.Cryptography;
using System.Text;
using Elsa.Extensions;
using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Cronos;
using Elsa.Workflows;
using Elsa.Workflows.Activities;
using Elsa.Workflows.Activities.Flowchart.Activities;
using Elsa.Workflows.Activities.Flowchart.Attributes;
using Elsa.Workflows.Activities.Flowchart.Models;
using Elsa.Workflows.Management;
using Elsa.Workflows.Models;
using Elsa.Persistence.EFCore.Extensions;
using Elsa.Persistence.EFCore.Modules.Management;
using Elsa.Persistence.EFCore.Modules.Runtime;
using Industrial.Contracts;
using Industrial.Core;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileSystemGlobbing;

namespace Industrial.Elsa;

public sealed partial class IndustrialElsaComponent
{
    private async ValueTask RecoverAllAsync(
        IWorkflowRegistry workflows, ICollectionLedger ledger, IResourceRegistry resources,
        ICredentialVault vault, IHistoricalRangePlanner planner, IFileSource source,
        IRecordReader reader, IStageOutputStore stage, Broker<IRecordSinkFactory> factories,
        IRecordSink defaultSink, IArchiveSink archive, bool startup = false,
        CancellationToken callerCt = default)
    {
        await _recoveryLock.WaitAsync(callerCt);
        try
        {
            await using var executionLease = await MaintenanceCoordination.BeginExecutionAsync(
                ledger, "recovery", callerCt);
            await using var executionHeartbeat = executionLease.StartHeartbeat(
                "recovery", callerCt, _leaseHeartbeat);
            var ct = executionHeartbeat.Token;
            var expiredLeases = await ledger.RecoverExpiredLeasesAsync(DateTimeOffset.UtcNow);
            if (startup)
            {
                expiredLeases += await ledger.RecoverAbandonedLeasesAsync();
                // A claimed schedule fire whose owner died must become visibly
                // Failed; the single scheduler loop then retries it within the
                // bounded attempt policy instead of silently skipping it.
                await ledger.AbandonScheduleFiresAsync();
            }
            var instances = await ElsaPersistedExecution.ListRecoverableAsync(ElsaDbPath, ct);
            var recovered = 0;
            var failures = new List<string>();
            foreach (var instance in instances)
            {
                try
                {
                    var published = await workflows.GetPublishedVersionAsync(
                        instance.WorkflowId, instance.Version);
                    if (published is null)
                    {
                        failures.Add($"{instance.InstanceId}: published version not found");
                        continue;
                    }
                    // The instance owns its exact bound definition. Resuming
                    // from the published template would overwrite the run
                    // snapshot with an unbound artifact on the cached-source
                    // branch, so a failed hash check is a hard recovery failure.
                    var snapshotJson = instance.DefinitionJson;
                    if (!string.IsNullOrWhiteSpace(snapshotJson) &&
                        !string.IsNullOrWhiteSpace(instance.DefinitionHash) &&
                        !string.Equals(instance.DefinitionHash,
                            ElsaPersistedExecution.DefinitionHash(snapshotJson!), StringComparison.Ordinal))
                    {
                        failures.Add($"{instance.InstanceId}: definition snapshot hash mismatch");
                        continue;
                    }

                    var definition = string.IsNullOrWhiteSpace(snapshotJson)
                        ? published.Definition
                        : JsonSerializer.Deserialize<WorkflowDefinition>(snapshotJson!, WebJson)
                          ?? published.Definition;
                    var effectiveJson = string.IsNullOrWhiteSpace(snapshotJson)
                        ? JsonSerializer.Serialize(definition, WebJson)
                        : snapshotJson!;
                    var effectiveHash = ElsaPersistedExecution.DefinitionHash(effectiveJson);
                    var executor = CreateExecutor(definition, instance.ResourceId,
                        ledger, resources, vault, planner, source, reader, stage,
                        factories, defaultSink, archive, handlers: _nodeHandlers,
                        definitionJson: effectiveJson, definitionHash: effectiveHash,
                        snapshotRoot: SnapshotRoot, leaseHeartbeat: _leaseHeartbeat,
                        nodeTypes: await ResolveNodeTypesAsync(definition, ct));
                    await using var sourceSessions = await SourceSessionScope.AcquireAsync(
                        source, definition, instance.ResourceId, _nodeCatalog, ct);
                    var result = await ElsaPersistedExecution.RunAsync(published, executor, instance.ResourceId,
                        ElsaDbPath, instance.InstanceId, resume: true, definitionJson: effectiveJson,
                        definitionHash: effectiveHash, ct: ct);
                    // Query-facing only: recovery outcome never decides another run.
                    _lastInstanceId = result.InstanceId;
                    _lastDefinitionId = result.DefinitionId;
                    _lastExecution = new ElsaWorkflowExecutor.Result(result.Executed, result.Status);
                    _lastNodeViews = executor.NodeViews;
                    _lastError = result.Error is null ? null : SensitiveDataRedactor.Redact(result.Error);
                    recovered++;
                }
                catch (Exception ex)
                {
                    // A lost execution lease is infrastructure loss, not an
                    // isolated recovery failure: stop the loop rather than
                    // starting another instance without ownership.
                    if (executionHeartbeat.Lost)
                    {
                        failures.Add(
                            $"{instance.InstanceId}: recovery lease was lost; remaining recoveries stopped");
                        break;
                    }
                    failures.Add($"{instance.InstanceId}: {SensitiveDataRedactor.Redact(ex.Message)}");
                }
            }
            // An idle restart is not a new finding. Keep the hydrated diagnostic
            // from the previous host instead of replacing it with an empty one.
            if (expiredLeases > 0 || recovered > 0 || failures.Count > 0)
            {
                _lastRecovery = System.Text.Json.JsonSerializer.Serialize(new JsonObject
                {
                    ["expiredLeases"] = expiredLeases,
                    ["recovered"] = recovered,
                    ["failures"] = new JsonArray(failures.Select(f => (JsonNode?)JsonValue.Create(f)).ToArray()),
                });
                await PersistDiagnosticAsync(ledger, "recovery", _lastRecovery, callerCt);
            }
        }
        finally
        {
            _recoveryLock.Release();
        }
    }
}
