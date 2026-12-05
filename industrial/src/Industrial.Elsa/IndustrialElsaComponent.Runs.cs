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
    private static readonly TimeSpan CorrectionProbeInterval = TimeSpan.FromHours(6);

    private async ValueTask RetryDeliveryAsync(
        string? deliveryId, string? targetId,
        IWorkflowRegistry workflows, ICollectionLedger ledger,
        IResourceRegistry resources, ICredentialVault vault, IHistoricalRangePlanner planner,
        IFileSource source, IRecordReader reader, IStageOutputStore stage,
        Broker<IRecordSinkFactory> factories, IRecordSink defaultSink, IArchiveSink archive,
        CancellationToken callerCt)
    {
        var executionOwner = $"retry:{deliveryId ?? targetId ?? Guid.NewGuid().ToString("N")}";
        await using var executionLease = await MaintenanceCoordination.BeginExecutionAsync(
            ledger, executionOwner, callerCt);
        await using var executionHeartbeat = executionLease.StartHeartbeat(
            executionOwner, callerCt, _leaseHeartbeat);
        var ct = executionHeartbeat.Token;
        FileDelivery delivery;
        if (!string.IsNullOrWhiteSpace(deliveryId))
        {
            delivery = await ledger.GetDeliveryAsync(deliveryId)
                       ?? throw new InvalidOperationException($"delivery '{deliveryId}' was not found");
        }
        else
        {
            var candidates = await ledger.GetRetriableDeliveriesAsync(targetId);
            delivery = candidates.FirstOrDefault()
                       ?? throw new InvalidOperationException("no retriable delivery was found");
        }

        var file = await ledger.GetFileAsync(delivery.CollectionFileId)
                   ?? throw new InvalidOperationException("the delivery source file was not found");
        var resourceId = file.Identity.SourceResourceId;
        var instances = await ElsaPersistedExecution.ListInstancesAsync(ElsaDbPath, ct: ct);
        var runIds = await ledger.GetRunIdsByDeliveryAsync(delivery.Id);
        var runs = new List<CollectionRun>();
        foreach (var runId in runIds)
        {
            var run = await ledger.GetRunAsync(runId);
            if (run is not null) runs.Add(run);
        }
        var workflowId = runs.FirstOrDefault()?.WorkflowId ?? string.Empty;

        // Exact resolution: delivery → LastAttemptRunId (the run that most
        // recently actually attempted it) → CollectionRun.InstanceId → Elsa
        // instance. Historical run associations are audit data, not a source
        // of truth for which execution produced the current failure.
        ElsaPersistedExecution.RecoverableInstance? instance = null;
        var lastRunId = delivery.LastAttemptRunId;
        if (!string.IsNullOrWhiteSpace(lastRunId))
        {
            var lastRun = await ledger.GetRunAsync(lastRunId!)
                          ?? throw new InvalidOperationException(
                              $"last attempt run '{lastRunId}' for delivery '{delivery.Id}' was not found");
            workflowId = lastRun.WorkflowId;
            var linkedId = await ledger.GetRunInstanceAsync(lastRunId!);
            if (string.IsNullOrWhiteSpace(linkedId))
                throw new InvalidOperationException(
                    $"last attempt run '{lastRunId}' has no persisted Elsa instance; retry is ambiguous");
            instance = instances.FirstOrDefault(candidate =>
                string.Equals(candidate.InstanceId, linkedId, StringComparison.Ordinal) &&
                string.Equals(candidate.ResourceId, resourceId, StringComparison.Ordinal))
                ?? throw new InvalidOperationException(
                    $"original instance '{linkedId}' was not found; refusing to retry with another execution");
        }
        else
        {
            // Legacy deliveries predate LastAttemptRunId. Fall back only when
            // NO associated run carries an instance link; a missing instance
            // must never be replaced by an unrelated unique candidate.
            if (runs.Any(run => !string.IsNullOrWhiteSpace(run.InstanceId)))
                throw new InvalidOperationException(
                    $"delivery '{delivery.Id}' has no last-attempt run but associated runs carry instance links");
            var compatible = instances
                .Where(candidate => string.Equals(candidate.ResourceId, resourceId, StringComparison.Ordinal) &&
                                    (string.IsNullOrWhiteSpace(workflowId) ||
                                     string.Equals(candidate.WorkflowId, workflowId, StringComparison.Ordinal)))
                .ToArray();
            if (compatible.Length != 1)
                throw new InvalidOperationException(
                    $"cannot resolve the original instance for delivery '{delivery.Id}': " +
                    $"{compatible.Length} candidates and no persisted last-attempt run");
            instance = compatible[0];
        }
        var published = await workflows.GetPublishedVersionAsync(instance.WorkflowId, instance.Version, ct)
                        ?? throw new InvalidOperationException(
                            $"published version {instance.WorkflowId}:v{instance.Version} was not found");
        var runDefinitionJson = string.IsNullOrWhiteSpace(lastRunId)
            ? null : await ledger.GetRunDefinitionAsync(lastRunId!, ct);
        // The run snapshot, not the published template, is the retry's input.
        // Both snapshots must agree when the instance carries one; a mismatch
        // means the original execution cannot be reconstructed faithfully.
        if (!string.IsNullOrWhiteSpace(instance.DefinitionJson) &&
            !string.IsNullOrWhiteSpace(runDefinitionJson) &&
            !string.Equals(instance.DefinitionJson, runDefinitionJson, StringComparison.Ordinal))
        {
            throw new InvalidOperationException(
                $"run '{lastRunId}' definition snapshot differs from the original Elsa instance; refusing retry");
        }
        if (!string.IsNullOrWhiteSpace(instance.DefinitionJson) &&
            !string.IsNullOrWhiteSpace(instance.DefinitionHash) &&
            !string.Equals(instance.DefinitionHash,
                ElsaPersistedExecution.DefinitionHash(instance.DefinitionJson), StringComparison.Ordinal))
        {
            throw new InvalidOperationException(
                $"instance '{instance.InstanceId}' definition snapshot failed its hash check; refusing retry");
        }
        var snapshotJson = !string.IsNullOrWhiteSpace(instance.DefinitionJson)
            ? instance.DefinitionJson!
            : runDefinitionJson;
        var retryDefinition = string.IsNullOrWhiteSpace(snapshotJson)
            ? published.Definition
            : JsonSerializer.Deserialize<WorkflowDefinition>(snapshotJson!, WebJson)
              ?? published.Definition;
        var effectiveJson = string.IsNullOrWhiteSpace(snapshotJson)
            ? JsonSerializer.Serialize(retryDefinition, WebJson)
            : snapshotJson!;
        var effectiveHash = ElsaPersistedExecution.DefinitionHash(effectiveJson);
        var executor = CreateExecutor(retryDefinition, resourceId, ledger, resources, vault,
            planner, source, reader, stage, factories, defaultSink, archive,
            delivery.Id, delivery.TargetId, _nodeHandlers,
            definitionJson: effectiveJson, definitionHash: effectiveHash,
            snapshotRoot: SnapshotRoot, leaseHeartbeat: _leaseHeartbeat,
            nodeTypes: await ResolveNodeTypesAsync(retryDefinition, ct));
        // Keep every source resource's credentialed session for the entire
        // replay, not only discovery.
        await using var sourceSessions = await SourceSessionScope.AcquireAsync(
            source, retryDefinition, resourceId, _nodeCatalog, ct);
        var result = await ElsaPersistedExecution.RunAsync(published, executor, resourceId, ElsaDbPath,
            instance.InstanceId, resume: true, definitionJson: effectiveJson,
            definitionHash: effectiveHash, ct: ct);
        // Query fields only; no subsequent decision reads them.
        _lastInstanceId = result.InstanceId;
        _lastDefinitionId = result.DefinitionId;
        _lastExecution = new ElsaWorkflowExecutor.Result(result.Executed, result.Status);
        _lastNodeViews = executor.NodeViews;
        var safeError = result.Error is null ? null : SensitiveDataRedactor.Redact(result.Error);
        _lastError = safeError;
        if (safeError is not null) throw new InvalidOperationException(safeError);
    }
    /// <summary>Runs a binding by substituting its machine/profile/resource
    /// values into an immutable published template snapshot. The published
    /// definition itself is never edited, and no second workflow engine is
    /// involved: the bound snapshot goes through the same RunWorkflowAsync path.
    /// </summary>
    private async ValueTask<RunOutcome> RunBindingAsync(
        JsonNode? payload,
        ICollectionBindingRegistry bindings,
        IFileProfileRegistry profiles,
        IWorkflowRegistry workflows,
        ICollectionLedger ledger,
        IResourceRegistry resources,
        ICredentialVault vault,
        IHistoricalRangePlanner planner,
        IFileSource source,
        IRecordReader reader,
        IStageOutputStore stage,
        Broker<IRecordSinkFactory> sinkFactories,
        IRecordSink sink,
        IArchiveSink archive,
        string elsaDbPath,
        CancellationToken ct,
        bool automatic = false)
    {
        var body = payload as JsonObject
                   ?? throw new InvalidOperationException("JSON payload required");
        var id = body["bindingId"]?.GetValue<string>()
                 ?? throw new InvalidOperationException("bindingId is required");
        var binding = await bindings.GetAsync(id, ct)
                      ?? throw new InvalidOperationException($"binding '{id}' not found");

        // The scheduler has a cheap prefilter, but manual runs and retries
        // enter here too. Enabled is therefore enforced at the one binding
        // execution boundary, before any workflow version read or date claim.
        // A missing entity is not a disabled entity: imported bindings may
        // legitimately reference ids that are not configured as entities.
        var machine = _machines is null ? null : await _machines.GetAsync(binding.MachineId, ct);
        var runProfile = await ResolveBindingProfileAsync(binding, profiles, ct);
        var disabled = new List<string>();
        if (machine is { Enabled: false }) disabled.Add($"machine '{binding.MachineId}' is disabled");
        if (runProfile is { Enabled: false }) disabled.Add($"file profile '{binding.FileProfileId}' is disabled");
        if (disabled.Count > 0)
            throw new InvalidOperationException(
                $"binding '{id}' cannot run: {string.Join("; ", disabled)}");

        if (binding.TargetResourceIds.Count == 0)
            throw new InvalidOperationException($"binding '{id}' has no target resources");
        var days = body["lookbackDays"] is JsonValue number &&
                   number.TryGetValue<int>(out var parsed)
            ? parsed
            : 1;
        var published = await workflows.GetPublishedVersionAsync(
                             binding.WorkflowId, binding.WorkflowVersion, ct)
                         ?? throw new InvalidOperationException(
                             $"workflow '{binding.WorkflowId}' version {binding.WorkflowVersion} " +
                             "has no published version");

        // A binding run never targets "today". The binding's business
        // timezone decides which date's production window has closed: the
        // trigger, then the deployment default, then the host's own zone. A
        // configured but unknown zone is rejected here, before any claim.
        var zone = BusinessDatePlanner.ResolveBusinessZone(
            binding.Trigger.Config, binding.Parameters, DefaultZone);
        var lastCompleted = BusinessDatePlanner.LastCompletedBusinessDate(zone);
        var historyRange = ResolveHistoryRange(body, binding.Parameters, automatic, id, lastCompleted);
        if (historyRange is not null)
        {
            // A long outage is replayed as bounded, resumable chunks. Each
            // chunk still uses the date ledger and file-level idempotency, so
            // a completed date is never re-delivered after a failed later chunk.
            var (historyFrom, historyTo, historyBatchDays) = historyRange.Value;
            RunOutcome? lastOutcome = null;
            for (var start = historyFrom; start <= historyTo; start = start.AddDays(historyBatchDays))
            {
                var end = start.AddDays(historyBatchDays - 1) > historyTo
                    ? historyTo
                    : start.AddDays(historyBatchDays - 1);
                var chunk = new JsonObject
                {
                    ["bindingId"] = id,
                    ["businessDate"] = end.ToString("yyyy-MM-dd"),
                    ["catchUpDays"] = historyBatchDays,
                    ["datePolicy"] = "history",
                };
                if (body["lookbackDays"] is not null) chunk["lookbackDays"] = body["lookbackDays"]!.DeepClone();
                lastOutcome = await RunBindingAsync(chunk, bindings, profiles, workflows,
                    ledger, resources, vault, planner, source, reader, stage,
                    sinkFactories, sink, archive, elsaDbPath, ct);
                if (!lastOutcome.Completed || lastOutcome.DeliveryFailed) return lastOutcome;
            }
            return lastOutcome ?? throw new InvalidOperationException("empty history range");
        }
        object? parameterOverride = null;
        if (binding.Parameters is not null)
        {
            foreach (var pair in binding.Parameters)
            {
                if (string.Equals(pair.Key, "businessDate", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(pair.Key, "date", StringComparison.OrdinalIgnoreCase))
                {
                    parameterOverride = pair.Value;
                    break;
                }
            }
        }
        var rawOverride = body["businessDate"] ?? body["date"] ?? parameterOverride;
        if (rawOverride is not null && automatic)
            throw new InvalidOperationException(
                $"binding '{id}' cannot use an explicit businessDate/date on an automatic run; " +
                "explicit dates are for manual history backfill only");
        var hasOverride = BusinessDatePlanner.TryParseOverride(rawOverride, out var explicitDate);
        if (hasOverride && explicitDate > lastCompleted)
            throw new InvalidOperationException(
                $"binding '{id}' businessDate {explicitDate:yyyy-MM-dd} is not a completed " +
                $"business date in {zone.Id}; latest completed date is {lastCompleted:yyyy-MM-dd}");
        string? datePolicy = null;
        if (binding.Parameters is not null &&
            binding.Parameters.FirstOrDefault(pair =>
                string.Equals(pair.Key, "datePolicy", StringComparison.OrdinalIgnoreCase)).Value
                is { } policyValue)
        {
            datePolicy = policyValue?.ToString();
        }
        var widePolicy = datePolicy is not null &&
            (string.Equals(datePolicy, "explicit", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(datePolicy, "history", StringComparison.OrdinalIgnoreCase) ||
             string.Equals(datePolicy, "manual", StringComparison.OrdinalIgnoreCase));
        // Automatic runs keep the normal catch-up window. Only a manual
        // override (or an explicit history policy on a manual run) may widen it.
        var explicitHistory = hasOverride || (!automatic && widePolicy);
        var target = hasOverride ? explicitDate : lastCompleted;
        // Manual "run" / "backfill N days" must change the planned date range.
        // Automatic cron fires always keep the normal bounded window, so their
        // internal lookbackDays hint is not treated as a catch-up override.
        var bindingHasCatchUp = binding.Parameters?.Keys.Any(key =>
            string.Equals(key, "catchUpDays", StringComparison.OrdinalIgnoreCase)) == true;
        int? payloadCatchUp = body["catchUpDays"] is JsonValue explicitCatchUp
            ? explicitCatchUp.GetValue<int>()
            : !bindingHasCatchUp && !automatic && body["lookbackDays"] is JsonValue manualLookback
                ? manualLookback.GetValue<int>()
                : null;
        var catchUpDays = ResolveCatchUpDays(id, binding.Parameters, explicitHistory,
            payloadCatchUp);
        // Only this binding's rows are read: the date table grows by one row
        // per binding per day and a tick plans every due binding.
        var knownDates = await ledger.ListDatesForBindingAsync(binding.Id, ct);
        var lateProbeDays = ResolveLateProbeDays(id, binding.Parameters);
        var correctionDates = automatic
            ? await ProbeSucceededDateCorrectionsAsync(binding, runProfile, zone, target,
                lateProbeDays, knownDates, ledger, source, ct)
            : new HashSet<DateOnly>();
        foreach (var correction in await ledger.ListOpenDateCorrectionsAsync(binding.Id, ct))
            correctionDates.Add(correction.BusinessDate);
        if (correctionDates.Count > 0)
            knownDates = await ledger.ListDatesForBindingAsync(binding.Id, ct);
        var businessDates = BusinessDatePlanner.Plan(
            knownDates, binding.Id, target, catchUpDays,
            lateProbeDays: lateProbeDays, deferFailedRetries: automatic);
        if (businessDates.Count == 0)
        {
            // Nothing this run may collect: every date in the window is
            // terminal, or waits out its retry delay on an automatic run.
            // Starting an execution engine for zero dates is pure cost.
            if (automatic || explicitHistory)
            {
                var waiting = automatic
                    ? BusinessDatePlanner.Plan(knownDates, binding.Id, target, catchUpDays,
                        lateProbeDays: lateProbeDays).Select(date => date.ToString("yyyy-MM-dd")).ToHashSet(StringComparer.Ordinal)
                    : [];
                if (waiting.Count == 0) return NothingToCollect(binding);
                var reasons = knownDates
                    .Where(row => waiting.Contains(row.BusinessDate.ToString("yyyy-MM-dd")) &&
                                  !string.IsNullOrWhiteSpace(row.Error))
                    .Select(row => row.Error!.Trim())
                    .Distinct(StringComparer.Ordinal)
                    .ToArray();
                return NothingToCollect(binding) with
                {
                    Deferred = true,
                    Error = reasons.Length > 0
                        ? string.Join("; ", reasons)
                        : "a failed business date is waiting for its retry delay",
                };
            }
            throw new InvalidOperationException(
                $"绑定 '{id}' 没有需要采集的日期：目标业务日 {target:yyyy-MM-dd} 已采集成功或已标记停机，" +
                "补采窗口内也没有待处理的日期。已成功的日期不会重复采集；如需补采其他日期，请指定 businessDate。");
        }
        var dateClaims = new List<(DateOnly Date, string Id, string Token)>();
        var businessRunId = $"binding-run-{binding.Id}-{Guid.NewGuid():N}";
        foreach (var businessDate in businessDates)
        {
            ct.ThrowIfCancellationRequested();
            var claim = await ledger.ClaimDateAsync(binding.Id, businessDate, businessRunId,
                TimeSpan.FromMinutes(5), ct);
            if (claim is not null) dateClaims.Add((businessDate, claim.Id, claim.LeaseToken!));
        }

        // User parameters first, profile-derived values next, identity values
        // last: a binding parameter can never shadow a reserved identity key.
        var values = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var pair in binding.Parameters ?? new Dictionary<string, object?>())
        {
            if (IsReservedParameter(pair.Key)) continue;
            values[pair.Key] = pair.Value?.ToString() ?? string.Empty;
        }
        var profile = await ResolveBindingProfileAsync(binding, profiles, ct);
        if (profile is not null)
        {
            values["FileNamePattern"] = profile.FileNamePattern;
            values["Format"] = profile.Format;
            values["Delimiter"] = profile.Delimiter;
            values["HasHeader"] = profile.HasHeader ? "true" : "false";
            values["Encoding"] = profile.Encoding;
            values["Mapping"] = string.Join(";", profile.Mapping
                .Select(pair => $"{pair.Key}={pair.Value}"));
            values["Required"] = string.Join(";", profile.RequiredFields);
        }
        values["Binding"] = binding.Id;
        values["BusinessDate"] = target.ToString("yyyy-MM-dd");
        values["BusinessTimeZone"] = zone.Id;
        values["BusinessDates"] = string.Join(",", businessDates.Select(date => date.ToString("yyyy-MM-dd")));
        values["Machine"] = binding.MachineId;
        values["Profile"] = binding.FileProfileId;
        values["FileProfile"] = binding.FileProfileId;
        values["SourceResource"] = binding.SourceResourceId;
        for (var index = 0; index < binding.TargetResourceIds.Count; index++)
        {
            values[index == 0 ? "TargetResource" : $"TargetResource{index + 1}"] =
                binding.TargetResourceIds[index];
        }

        _lastBindingValues = new JsonObject(values
            .Select(pair => KeyValuePair.Create<string, JsonNode?>(pair.Key, JsonValue.Create(pair.Value))));
        var bound = WorkflowBinding.ApplyFileProfile(
            WorkflowBinding.BindParameters(published.Definition, values), profile);
        if (businessDates.Any(correctionDates.Contains))
        {
            // A correction retry must keep replacement semantics after a
            // restart or partial multi-target failure, even when the template
            // normally appends new files.
            bound = bound with
            {
                Nodes = bound.Nodes.Select(node =>
                {
                    if (!IndustrialNodeKinds.IsSink(node.Type) || IndustrialNodeKinds.IsArchive(node.Type))
                        return node;
                    var config = new Dictionary<string, object?>(node.Config, StringComparer.Ordinal)
                    {
                        ["writeMode"] = "replace",
                    };
                    return node with { Config = config };
                }).ToArray(),
            };
        }
        var dateValues = businessDates.Select(date => (object?)date.ToString("yyyy-MM-dd")).ToArray();
        object? verifyAfterCollect = null;
        if (binding.Parameters is not null)
        {
            foreach (var pair in binding.Parameters)
            {
                if (string.Equals(pair.Key, "verifyAfterCollect", StringComparison.OrdinalIgnoreCase) &&
                    bool.TryParse(pair.Value?.ToString(), out var enabled))
                {
                    verifyAfterCollect = enabled;
                    break;
                }
            }
        }
        // Source identity comes from the node's provider contract, not from
        // graph topology or an ad-hoc substring check.
        bound = bound with
        {
            Nodes = bound.Nodes.Select(node => IndustrialNodeKinds.IsSource(node.Type)
                ? node with
                {
                    Config = new Dictionary<string, object?>(node.Config, StringComparer.Ordinal)
                    {
                        ["businessDates"] = dateValues,
                        ["businessTimeZone"] = zone.Id,
                        ["bindingRun"] = true,
                        ["verifyAfterCollect"] = verifyAfterCollect,
                        ["fileProfile"] = profile is null ? null : JsonSerializer.Serialize(profile, WebJson),
                    },
                }
                : node).ToArray(),
        };
        var layout = new Dictionary<string, object?>(bound.Layout, StringComparer.Ordinal)
        {
            ["lookbackDays"] = days,
        };
        var boundDefinition = bound with { Layout = layout };

        var settled = new HashSet<string>(StringComparer.Ordinal);
        try
        {
            var outcome = await RunWorkflowAsync(new JsonObject
            {
                ["workflowId"] = binding.WorkflowId,
                ["version"] = binding.WorkflowVersion,
                ["resourceId"] = binding.SourceResourceId,
                ["bindingId"] = binding.Id,
                ["machineId"] = binding.MachineId,
                ["businessDates"] = new JsonArray(businessDates
                    .Select(date => (JsonNode?)JsonValue.Create(date.ToString("yyyy-MM-dd"))).ToArray()),
            }, workflows, ledger, resources, vault, planner, source, reader, stage,
                sinkFactories, sink, archive, elsaDbPath,
                overrideDefinition: boundDefinition, callerCt: ct);

            // A run that did not finish fails every date it claimed. A run that
            // finished but could not deliver SOME files fails only the dates of
            // those files: the other dates of the same run were delivered and
            // must not be collected again. An unstable-file skip is a re-probe,
            // not NoData.
            var runFailed = !outcome.Completed || (outcome.DeliveryFailed &&
                                                  outcome.FailedDateErrors.Count == 0);
            var completions = new List<(DateOnly Date, string Id, string Token,
                string Status, int Files, string? Error)>();
            foreach (var claim in dateClaims)
            {
                ct.ThrowIfCancellationRequested();
                var files = outcome.SourceDates.GetValueOrDefault(claim.Date);
                var skipped = outcome.SkippedDates.Contains(claim.Date);
                string status;
                string? error;
                if (runFailed || outcome.FailedDateErrors.ContainsKey(claim.Date))
                {
                    status = CollectionDateStatus.Failed;
                    error = outcome.FailedDateErrors.TryGetValue(claim.Date, out var reason)
                        ? $"file delivery failed: {reason}"
                        : outcome.FailureError;
                }
                else if (files > 0)
                {
                    status = CollectionDateStatus.Succeeded;
                    error = null;
                }
                else if (skipped)
                {
                    status = CollectionDateStatus.Failed;
                    error = $"source files for {claim.Date:yyyy-MM-dd} were unstable and skipped";
                }
                else
                {
                    status = CollectionDateStatus.NoData;
                    error = $"no source file was discovered for {claim.Date:yyyy-MM-dd}";
                }
                completions.Add((claim.Date, claim.Id, claim.Token, status, files, error));
                settled.Add(claim.Id);
            }
            // Completion uses a non-cancellable token; verification reads the
            // rows back once per run so a stale token cannot be mistaken for a
            // successful completion without an N-squared scan.
            foreach (var completion in completions)
            {
                await ledger.CompleteDateAsync(completion.Id, completion.Token,
                    completion.Status, completion.Files, completion.Error, CancellationToken.None,
                    outcome.RunId);
            }
            if (completions.Count > 0)
            {
                foreach (var completion in completions)
                {
                    var row = await ledger.GetDateStateAsync(completion.Id, CancellationToken.None);
                    // NoData is an auditable terminal row kept by the ledger.
                    var accepted = row is not null &&
                        string.Equals(row.Status, completion.Status, StringComparison.Ordinal) &&
                        row.LeaseToken is null;
                    if (!accepted)
                    {
                        _lastScheduleError[$"{binding.Id}:{completion.Date:yyyy-MM-dd}"] =
                            "business-date completion was rejected";
                    }
                }
            }
            return outcome;
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
            foreach (var claim in dateClaims.Where(claim => !settled.Contains(claim.Id)))
            {
                await CompleteDateClaimAsync(ledger, claim.Id, claim.Token,
                    CollectionDateStatus.Interrupted, 0, "binding run interrupted");
                settled.Add(claim.Id);
            }
            throw;
        }
        catch (Exception ex)
        {
            foreach (var claim in dateClaims.Where(claim => !settled.Contains(claim.Id)))
            {
                await CompleteDateClaimAsync(ledger, claim.Id, claim.Token,
                    CollectionDateStatus.Failed, 0, SensitiveDataRedactor.Redact(ex.Message));
                settled.Add(claim.Id);
            }
            throw;
        }
    }
    /// <summary>The outcome of a tick that found nothing left to collect: it
    /// is a completed, successful decision, with no execution behind it.</summary>
    private static RunOutcome NothingToCollect(CollectionBindingDefinition binding) => new(
        string.Empty, binding.WorkflowId, "Completed", [],
        new Dictionary<DateOnly, int>(), new HashSet<DateOnly>(), [],
        null, null, null, null, false, string.Empty, string.Empty);

    /// <summary>Periodically compares the current identities of recently
    /// successful source paths with the identities that produced their
    /// delivered dates. A changed same-path file reopens only its own date;
    /// the ledger event keeps the correction auditable and retryable.</summary>
    private async ValueTask<HashSet<DateOnly>> ProbeSucceededDateCorrectionsAsync(
        CollectionBindingDefinition binding,
        FileProfileDefinition? profile,
        TimeZoneInfo zone,
        DateOnly target,
        int lateProbeDays,
        IReadOnlyList<CollectionDateState> knownDates,
        ICollectionLedger ledger,
        IFileSource source,
        CancellationToken ct)
    {
        var reopened = new HashSet<DateOnly>();
        var now = DateTimeOffset.UtcNow;
        var firstDate = target.AddDays(-(lateProbeDays - 1));
        var candidates = knownDates.Where(row =>
                row.Status == CollectionDateStatus.Succeeded && row.Files > 0 &&
                row.BusinessDate >= firstDate && row.BusinessDate <= target &&
                (row.LastSourceProbeAtUtc is null ||
                 row.LastSourceProbeAtUtc <= now - CorrectionProbeInterval))
            .OrderBy(row => row.BusinessDate).ToArray();
        if (candidates.Length == 0) return reopened;

        var leaseName = $"correction-probe:{binding.Id}";
        var leaseToken = $"probe-{Guid.NewGuid():N}";
        if (!await ledger.TryClaimMaintenanceAsync(leaseName, leaseToken,
                TimeSpan.FromMinutes(10), ct))
            return reopened;
        try
        {
            // Another host may have completed this scan while this host was
            // waiting for the binding schedule lock.
            var freshDates = await ledger.ListDatesForBindingAsync(binding.Id, ct);
            var dueDates = freshDates.Where(row =>
                    row.Status == CollectionDateStatus.Succeeded && row.Files > 0 &&
                    row.BusinessDate >= firstDate && row.BusinessDate <= target &&
                    (row.LastSourceProbeAtUtc is null ||
                     row.LastSourceProbeAtUtc <= now - CorrectionProbeInterval))
                .OrderBy(row => row.BusinessDate).ToArray();
            if (dueDates.Length == 0) return reopened;

            var dates = dueDates.Select(row => row.BusinessDate).ToHashSet();
            var minDate = dates.Min();
            var maxDate = dates.Max();
            var range = new SourceDateRange(
                minDate.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc).AddDays(-1),
                maxDate.AddDays(2).ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));
            var historicalFiles = await ledger.ListFilesForResourceAsync(
                binding.SourceResourceId, minDate, maxDate, ct);
            var discovered = await source.DiscoverAsync(
                binding.SourceResourceId, range, profile, dates, zone, ct);
            var previousByPath = historicalFiles
                .Where(file => dates.Contains(DateOnly.FromDateTime(file.SourceDate.UtcDateTime)))
                .GroupBy(file => (Date: DateOnly.FromDateTime(file.SourceDate.UtcDateTime),
                    file.Identity.RelativePath))
                .ToDictionary(group => group.Key,
                    group => group.OrderByDescending(file => file.CollectedAt).First());

            foreach (var file in discovered)
            {
                ct.ThrowIfCancellationRequested();
                var date = DateOnly.FromDateTime(file.SourceDate.UtcDateTime);
                if (!dates.Contains(date) ||
                    !previousByPath.TryGetValue((date, file.Identity.RelativePath), out var previous) ||
                    string.Equals(previous.Identity.Key, file.Identity.Key, StringComparison.Ordinal))
                    continue;

                if (await ledger.ReopenCorrectedDateAsync(binding.Id, date,
                        binding.SourceResourceId, file.Identity.RelativePath,
                        previous.Identity.Key, file.Identity.Key, now, ct))
                    reopened.Add(date);
            }

            foreach (var row in dueDates)
                await ledger.MarkDateSourceProbedAsync(row.Id, now, ct);
            return reopened;
        }
        finally
        {
            await ledger.ReleaseMaintenanceAsync(leaseName, leaseToken, CancellationToken.None);
        }
    }

    /// <summary>File triggers poll the single configured resource with the
    /// existing timer and the same FileStability quiet period used by manual
    /// runs. A changed identity starts the published workflow once; ledger
    /// idempotency makes a restart-safe replay harmless.</summary>
    private async ValueTask RunFileWatchesAsync(
        IWorkflowRegistry workflows, ICollectionLedger ledger, IResourceRegistry resources,
        ICredentialVault vault, IHistoricalRangePlanner planner, IFileSource source,
        IRecordReader reader, IStageOutputStore stage, Broker<IRecordSinkFactory> sinkFactories,
        IRecordSink sink, IArchiveSink archive, ICollectionBindingRegistry bindings,
        CancellationToken ct)
    {
        var boundWorkflows = (await bindings.ListAsync(ct))
            .Select(binding => binding.WorkflowId)
            .ToHashSet(StringComparer.Ordinal);
        var published = (await workflows.ListAllPublishedAsync())
            .GroupBy(item => item.WorkflowId)
            .Select(group => group.OrderByDescending(item => item.Version).First())
            .Where(item => item.Definition.Trigger.Kind == "file")
            .Where(item => !boundWorkflows.Contains(item.WorkflowId))
            .ToArray();
        // A file trigger is a daily "collect yesterday" shortcut. Never let it
        // process the still-open current business date; each workflow may have
        // its own business timezone.
        foreach (var item in published)
        {
            var configured = item.Definition.Trigger.Config.TryGetValue("resourceId", out var value)
                ? value?.ToString()
                : null;
            var resourceId = string.IsNullOrWhiteSpace(configured)
                ? Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_RESOURCE")
                : configured;
            if (string.IsNullOrWhiteSpace(resourceId)) continue;
            var zone = BusinessDatePlanner.ResolveBusinessZone(
                item.Definition.Trigger.Config, null, DefaultZone);
            var target = BusinessDatePlanner.LastCompletedBusinessDate(zone);
            var targetInstant = target.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
            var range = new SourceDateRange(targetInstant.AddDays(-1), targetInstant.AddDays(1));
            var allowedDates = new HashSet<DateOnly> { target };
            var stateKey = $"{item.WorkflowId}|{resourceId}";
            var diagKey = $"{item.WorkflowId}:v{item.Version}";
            IReadOnlyList<DiscoveredFile> files;
            try
            {
                files = await source.DiscoverAsync(resourceId!, range, null, allowedDates, zone, ct);
            }
            catch (Exception ex)
            {
                _lastScheduleError[diagKey] = SensitiveDataRedactor.Redact(ex.Message);
                continue;
            }
            // Discovery recovered: clear any previous watch diagnostic even if
            // this tick does not start a workflow (no new files / unchanged set).
            _lastScheduleError.TryRemove(diagKey, out _);
            var identity = string.Join("|", files.Select(file => file.Identity.Key));
            if (identity.Length == 0)
            {
                _fileWatchStates.TryRemove(stateKey, out _);
                continue;
            }
            if (_fileWatchStates.TryGetValue(stateKey, out var seen) && seen == identity) continue;
            try
            {
                await RunWorkflowAsync(new JsonObject
                {
                    ["workflowId"] = item.WorkflowId,
                    ["version"] = item.Version,
                    ["resourceId"] = resourceId,
                }, workflows, ledger, resources, vault, planner, source, reader, stage,
                    sinkFactories, sink, archive, ElsaDbPath, callerCt: ct);
                // Only a completed run clears a previous watch diagnostic.
                _lastScheduleError.TryRemove(diagKey, out _);
            }
            catch (Exception ex)
            {
                _lastScheduleError[diagKey] = SensitiveDataRedactor.Redact(ex.Message);
            }
            finally
            {
                // One attempt per file identity. On failure the operator sees the
                // diagnostic and can retry explicitly; the timer never storms.
                _fileWatchStates[stateKey] = identity;
            }
        }
    }
}
