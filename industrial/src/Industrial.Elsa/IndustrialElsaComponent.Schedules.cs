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

    /// <summary>The business zone of a workflow-level trigger: its own
    /// configuration, else the deployment default (the host's zone when the
    /// deployment names none). Returns null when a CONFIGURED zone is unknown:
    /// the caller reports it instead of silently firing at the wrong hour.</summary>
    private static TimeZoneInfo? ScheduleZone(TriggerDefinition trigger, TimeZoneInfo defaultZone)
    {
        if (trigger.Config.TryGetValue("timezone", out var configured) &&
            !string.IsNullOrWhiteSpace(configured?.ToString()))
        {
            return TimeZoneInfo.TryFindSystemTimeZoneById(configured.ToString()!, out var zone)
                ? zone
                : null;
        }
        return defaultZone;
    }

    private static string UnknownZoneError(TriggerDefinition trigger) =>
        $"unknown business timezone '{trigger.Config.GetValueOrDefault("timezone")?.ToString()}'; " +
        "use an IANA id such as 'Asia/Shanghai'";

    private static string? TriggerResource(WorkflowDefinition definition) =>
        definition.Trigger.Config.TryGetValue("resourceId", out var configured) &&
        configured is not null && !string.IsNullOrWhiteSpace(configured.ToString())
            ? configured.ToString()
            : definition.ResourceReferences.FirstOrDefault();

    private JsonObject TriggerStatus(
        IWorkflowRegistry workflows, ICollectionLedger ledger)
    {
        var runs = ledger.ListRunsAsync().GetAwaiter().GetResult();
        var fires = ledger.ListScheduleFiresAsync().GetAwaiter().GetResult();
        var rows = workflows.ListAllPublishedAsync().GetAwaiter().GetResult()
            .GroupBy(item => item.WorkflowId, StringComparer.Ordinal)
            .Select(group => group.OrderByDescending(item => item.Version).First())
            .Select(item =>
            {
                var trigger = item.Definition.Trigger;
                string? next = null;
                var zone = ScheduleZone(trigger, DefaultZone);
                if (trigger.Kind == "schedule" &&
                    CronExpression.TryParse(trigger.Cron ?? string.Empty, out var expression))
                {
                    next = zone is null
                        ? null
                        : expression.GetNextOccurrence(DateTimeOffset.UtcNow, zone)
                            ?.ToUniversalTime().ToString("O");
                }
                var last = runs.Where(run => run.WorkflowId == item.WorkflowId)
                    .OrderByDescending(run => run.StartedAt).FirstOrDefault();
                var lastFire = fires
                    .Where(fire => fire.WorkflowId == item.WorkflowId && fire.Version == item.Version)
                    .OrderByDescending(fire => fire.DueAtUtc).FirstOrDefault();
                var key = $"{item.WorkflowId}:v{item.Version}";
                var checkpoint = ledger.GetScheduleCheckpointAsync(item.WorkflowId, item.Version)
                    .GetAwaiter().GetResult();
                string? scheduleError = zone is null
                    ? UnknownZoneError(trigger)
                    : last?.Error ?? lastFire?.Error;
                if (scheduleError is null && _lastScheduleError.TryGetValue(key, out var volatileError))
                    scheduleError = volatileError;
                return (JsonNode)new JsonObject
                {
                    ["workflowId"] = item.WorkflowId,
                    ["version"] = item.Version,
                    ["kind"] = trigger.Kind,
                    ["cron"] = trigger.Cron is null ? null : JsonValue.Create(trigger.Cron),
                    ["eventName"] = trigger.EventName is null ? null : JsonValue.Create(trigger.EventName),
                    ["timezone"] = zone?.Id,
                    ["resourceId"] = TriggerResource(item.Definition) is { } resource
                        ? JsonValue.Create(resource) : null,
                    ["nextRun"] = next is null ? null : JsonValue.Create(next),
                    ["lastStatus"] = last is null ? null : JsonValue.Create(last.Status),
                    ["lastStartedAt"] = last is null ? null : JsonValue.Create(last.StartedAt.ToString("O")),
                    ["lastFireStatus"] = lastFire is null ? null : JsonValue.Create(lastFire.Status),
                    ["lastFireDueAt"] = lastFire is null ? null : JsonValue.Create(lastFire.DueAtUtc.ToString("O")),
                    ["lastFireAttempts"] = lastFire is null ? null : JsonValue.Create(lastFire.Attempts),
                    ["skippedFires"] = checkpoint.Skipped == 0 ? null : JsonValue.Create(checkpoint.Skipped),
                    ["backlogTruncated"] = checkpoint.BacklogTruncated
                        ? JsonValue.Create(true) : null,
                    ["lastError"] = scheduleError is null ? null : JsonValue.Create(scheduleError),
                    ["timezoneError"] = zone is null ? JsonValue.Create(UnknownZoneError(trigger)) : null,
                };
            }).ToArray();
        return new JsonObject
        {
            ["triggers"] = new JsonArray(rows),

        };
    }

    /// <summary>Binary-searches the latest cron occurrence strictly before
    /// <paramref name="upperExclusive"/> and at/after the checkpoint. Used for
    /// reverse catch-up so long outages do not require enumerating every tick.
    /// </summary>
    private static DateTimeOffset? LastOccurrenceBefore(
        CronExpression expression, TimeZoneInfo zone,
        DateTimeOffset checkpoint, DateTimeOffset upperExclusive)
    {
        DateTimeOffset? best = null;
        var lo = checkpoint;
        var hi = upperExclusive.AddTicks(-1);
        while (lo <= hi)
        {
            var mid = lo + TimeSpan.FromTicks((hi - lo).Ticks / 2);
            var occurrence = expression.GetNextOccurrence(mid, zone, true)?.ToUniversalTime();
            if (occurrence is not null && occurrence < upperExclusive)
            {
                best = occurrence;
                lo = mid.AddTicks(1);
            }
            else
            {
                hi = mid.AddTicks(-1);
            }
        }
        return best;
    }

    private async ValueTask RunDueSchedulesAsync(
        IWorkflowRegistry workflows,
        ICollectionLedger ledger, IResourceRegistry resources, ICredentialVault vault,
        IHistoricalRangePlanner planner, IFileSource source, IRecordReader reader,
        IStageOutputStore stage, Broker<IRecordSinkFactory> factories,
        IRecordSink sink, IArchiveSink archive, ICollectionBindingRegistry bindings,
        CancellationToken ct)
    {
        try
        {
            var now = DateTimeOffset.UtcNow;
            var allPublished = (await workflows.ListAllPublishedAsync()).ToArray();
            var boundWorkflows = (await bindings.ListAsync(ct))
                .Select(binding => binding.WorkflowId)
                .ToHashSet(StringComparer.Ordinal);
            var latest = allPublished
                .GroupBy(item => item.WorkflowId, StringComparer.Ordinal)
                .ToDictionary(group => group.Key, group => group.Max(item => item.Version),
                    StringComparer.Ordinal);
            var existingFires = await ledger.ListRecoverableScheduleFiresAsync(now);

            foreach (var item in allPublished
                         .OrderBy(item => item.WorkflowId, StringComparer.Ordinal)
                         .ThenBy(item => item.Version))
            {
                ct.ThrowIfCancellationRequested();
                // Binding is the scheduling authority for every workflow it
                // deploys. Suppressing the template trigger prevents the same
                // workflow from running once directly and once through a
                // machine/profile binding. Manual designer runs remain allowed.
                if (boundWorkflows.Contains(item.WorkflowId)) continue;
                var trigger = item.Definition.Trigger;
                var isSchedule = trigger.Kind == "schedule" &&
                                 CronExpression.TryParse(trigger.Cron ?? string.Empty, out var _);
                var key = $"{item.WorkflowId}:v{item.Version}";
                var dueInstants = new List<DateTimeOffset>();

                if (isSchedule && item.Version == latest[item.WorkflowId])
                {
                    const int catchUpLimit = 3;
                    const int countBudget = 10_000;
                    var checkpointState = await ledger.GetScheduleCheckpointAsync(
                        item.WorkflowId, item.Version, ct);
                    if (checkpointState.Checkpoint is null)
                    {
                        // First install starts at "now": a fresh deployment
                        // must not replay history that predates the product.
                        await ledger.CommitScheduleWindowAsync(
                            item.WorkflowId, item.Version, null, now, [], 0, false, ct);
                    }
                    else
                    {
                        var expression = CronExpression.Parse(trigger.Cron!);
                        var zone = ScheduleZone(trigger, DefaultZone);
                        if (zone is null)
                        {
                            // The checkpoint is left alone, so the fires stay
                            // recoverable once the timezone is corrected.
                            _lastScheduleError[key] = UnknownZoneError(trigger);
                            continue;
                        }
                        var checkpoint = checkpointState.Checkpoint.Value;
                        // Scan BACKWARD from now: the work is proportional to
                        // the catch-up limit, not to the length of downtime.
                        var upper = now.AddTicks(1);
                        for (var i = 0; i < catchUpLimit; i++)
                        {
                            var found = LastOccurrenceBefore(expression, zone, checkpoint, upper);
                            if (found is null) break;
                            dueInstants.Add(found.Value);
                            upper = found.Value;
                        }
                        dueInstants.Reverse();

                        // Count skipped occurrences from the checkpoint up to the
                        // first materialized fire with a bounded budget. If the
                        // budget is exhausted Skipped is a LOWER BOUND and the
                        // truncation flag is set separately.
                        var skipped = 0;
                        var truncated = false;
                        if (dueInstants.Count > 0)
                        {
                            var cursor = checkpoint;
                            while (skipped < countBudget)
                            {
                                var next = expression.GetNextOccurrence(cursor, zone, true)?.ToUniversalTime();
                                if (next is null || next >= dueInstants[0]) break;
                                skipped++;
                                cursor = next.Value;
                            }
                            truncated = skipped >= countBudget;
                        }
                        // A version that owes no occurrence writes nothing:
                        // its scan position stays valid until the next one.
                        if (dueInstants.Count > 0 && !await ledger.CommitScheduleWindowAsync(
                                item.WorkflowId, item.Version, checkpoint, now,
                                dueInstants, skipped, truncated, ct))
                        {
                            continue;
                        }
                    }
                }

                // Fires from any version (including superseded ones) are
                // recovered with their ORIGINAL published definition. Only the
                // latest version generates new future fires.
                foreach (var fire in existingFires
                             .Where(fire => fire.IsRecoverable(
                                 item.WorkflowId, item.Version, now.ToUnixTimeMilliseconds())))
                {
                    if (!dueInstants.Contains(fire.DueAtUtc)) dueInstants.Add(fire.DueAtUtc);
                }
                if (dueInstants.Count == 0) continue;

                foreach (var instant in dueInstants)
                {
                    var claim = await ledger.TryStartScheduleFireAsync(
                        item.WorkflowId, item.Version, instant, TimeSpan.FromMinutes(5), ct);
                    if (claim is null) continue;
                    try
                    {
                        var outcome = await RunWorkflowAsync(new JsonObject
                        {
                            ["workflowId"] = item.WorkflowId,
                            ["version"] = item.Version,
                            ["resourceId"] = TriggerResource(item.Definition)
                                             ?? Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_RESOURCE")
                                             ?? "source-1",
                        }, workflows, ledger, resources, vault, planner, source, reader,
                            stage, factories, sink, archive, ElsaDbPath, callerCt: ct);
                        var succeeded = outcome.Completed && !outcome.DeliveryFailed;
                        var error = succeeded ? null : outcome.FailureError;
                        var accepted = await CompleteFireAsync(ledger, claim,
                            succeeded ? ScheduleFireStatus.Succeeded : ScheduleFireStatus.Failed, error);
                        if (succeeded && accepted) _lastScheduleError.TryRemove(key, out _);
                        else _lastScheduleError[key] = error ?? "schedule fire completion was rejected";
                    }
                    catch (OperationCanceledException) when (ct.IsCancellationRequested)
                    {
                        await CompleteFireAsync(ledger, claim, ScheduleFireStatus.Failed,
                            "scheduled run interrupted");
                        _lastScheduleError[key] = "scheduled run interrupted";
                    }
                    catch (Exception ex)
                    {
                        var safeError = SensitiveDataRedactor.Redact(ex.Message);
                        await CompleteFireAsync(ledger, claim, ScheduleFireStatus.Failed, safeError);
                        _lastScheduleError[key] = safeError;
                    }
                }
            }
        }
        catch (Exception ex)
        {
            _lastScheduleError["scheduler"] = SensitiveDataRedactor.Redact(ex.Message);
            await PersistDiagnosticAsync(ledger, "schedule:scheduler",
                _lastScheduleError["scheduler"], ct);
        }
    }

    private async ValueTask<HashSet<string>> ExpectedTargetsAsync(
        WorkflowDefinition definition, IResourceRegistry resources, ICredentialVault vault,
        Broker<IRecordSinkFactory> factories, IRecordSink defaultSink, IArchiveSink archive,
        CancellationToken ct)
    {
        var targets = new HashSet<string>(StringComparer.Ordinal);
        foreach (var node in definition.Nodes)
        {
            if (IndustrialNodeKinds.IsArchive(node.Type))
            {
                targets.Add(archive.TargetId);
                continue;
            }
            if (!IndustrialNodeKinds.IsSink(node.Type)) continue;
            var targetResourceId = node.Config.TryGetValue("targetResourceId", out var configured) &&
                                   configured is not null &&
                                   !string.IsNullOrWhiteSpace(configured.ToString())
                ? configured.ToString()!
                : null;
            if (targetResourceId is null)
            {
                targets.Add(defaultSink.TargetId);
                continue;
            }
            try
            {
                var resource = await resources.GetAsync(targetResourceId, ct)
                               ?? throw new InvalidOperationException("resource not found");
                var factory = factories.Providers.FirstOrDefault(candidate =>
                    string.Equals(candidate.ResourceType, resource.Type, StringComparison.OrdinalIgnoreCase))
                    ?? throw new InvalidOperationException("no sink factory for resource type");
                var sink = await factory.CreateAsync(resource, vault, node.Config, ct);
                targets.Add(sink.TargetId);
            }
            catch (Exception)
            {
                // Preview stays useful even when a target is temporarily
                // misconfigured: fall back to the configured resource id.
                targets.Add(targetResourceId);
            }
        }
        return targets;
    }

    private async ValueTask<JsonObject> PreviewBackfillAsync(
        IWorkflowRegistry workflows, IFileSource source, ICollectionLedger ledger,
        IHistoricalRangePlanner planner, IResourceRegistry resources, ICredentialVault vault,
        Broker<IRecordSinkFactory> factories, IRecordSink defaultSink, IArchiveSink archive,
        string workflowId, string resourceId, int days, CancellationToken ct)
    {
        var published = string.IsNullOrWhiteSpace(workflowId)
            ? null
            : await workflows.GetPublishedAsync(workflowId);
        var definition = published?.Definition ??
                         (string.IsNullOrWhiteSpace(workflowId)
                             ? null
                             : await workflows.GetAsync(workflowId));
        var resource = string.IsNullOrWhiteSpace(resourceId)
            ? TriggerResource(definition ?? EmptyDefinition())
              ?? Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_RESOURCE")
              ?? "source-1"
            : resourceId;
        var lookback = TimeSpan.FromDays(Math.Clamp(days, 1, 365));
        var range = planner.Plan(DateTimeOffset.UtcNow, lookback);
        var discovered = await source.DiscoverAsync(resource, range, null, null, DefaultZone, ct);
        var known = (await ledger.ListAllFilesAsync(ct)).ToDictionary(
            file => file.Identity.Key, file => file, StringComparer.Ordinal);
        var deliveries = await ledger.ListAllDeliveriesAsync(ct);
        var expectedTargets = definition is null
            ? new HashSet<string>(StringComparer.Ordinal)
            : await ExpectedTargetsAsync(definition, resources, vault, factories,
                defaultSink, archive, ct);

        var rows = discovered.Select(file =>
        {
            known.TryGetValue(file.Identity.Key, out var ledgerFile);
            var fileDeliveries = ledgerFile is null
                ? []
                : deliveries.Where(delivery =>
                    delivery.CollectionFileId == ledgerFile.Id &&
                    expectedTargets.Contains(delivery.TargetId)).ToArray();
            var succeeded = fileDeliveries
                .Where(delivery => delivery.Status == CollectionStatus.Succeeded)
                .Select(delivery => delivery.TargetId)
                .ToHashSet(StringComparer.Ordinal);
            var incomplete = fileDeliveries
                .Where(delivery => delivery.Status is CollectionStatus.Failed or
                    CollectionStatus.Interrupted or CollectionStatus.Pending)
                .Select(delivery => delivery.TargetId)
                .ToHashSet(StringComparer.Ordinal);
            var missing = new HashSet<string>(expectedTargets, StringComparer.Ordinal);
            missing.ExceptWith(succeeded);
            var duplicateRisk = succeeded.Intersect(incomplete, StringComparer.Ordinal).ToArray();
            return (JsonNode)new JsonObject
            {
                ["path"] = file.Identity.RelativePath,
                ["sourceDate"] = file.SourceDate.ToString("O"),
                ["inLedger"] = ledgerFile is not null,
                ["expectedTargets"] = expectedTargets.Count,
                ["succeededTargets"] = succeeded.Count,
                ["incompleteTargets"] = incomplete.Count,
                ["missingTargets"] = string.Join(",", missing.OrderBy(id => id, StringComparer.Ordinal)),
                ["wouldSkip"] = expectedTargets.Count > 0 && missing.Count == 0,
                ["wouldCollect"] = expectedTargets.Count == 0 || missing.Count > 0,
                ["duplicateRisk"] = duplicateRisk.Length > 0,
            };
        }).ToArray();
        return new JsonObject
        {
            ["resourceId"] = resource,
            ["from"] = range.FromInclusive.ToString("O"),
            ["to"] = range.ToExclusive.ToString("O"),
            ["files"] = new JsonArray(rows),
            ["summary"] = new JsonObject
            {
                ["discovered"] = discovered.Count,
                ["alreadyComplete"] = rows.Count(row => row!["wouldSkip"]!.GetValue<bool>()),
                ["needsCollection"] = rows.Count(row => row!["wouldCollect"]!.GetValue<bool>()),
                ["duplicateRisk"] = rows.Count(row => row!["duplicateRisk"]!.GetValue<bool>()),
            },
        };
    }

    private static WorkflowDefinition EmptyDefinition() => new(
        string.Empty, string.Empty, 1, [], [],
        new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
        [], new Dictionary<string, object?>());
}
