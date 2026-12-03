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
    /// <summary>Completes a claimed fire with a non-cancellable token and reads
    /// the row back. Completion is only accepted when the claimed token won the
    /// update; a stale or rejected completion stays visible as a failure.</summary>
    private static async ValueTask<bool> CompleteFireAsync(
        ICollectionLedger ledger, ScheduleFireClaim claim, string status, string? error)
    {
        await ledger.CompleteScheduleFireAsync(
            claim.Key, claim.Token, status, error, CancellationToken.None);
        var fires = await ledger.ListScheduleFiresAsync(CancellationToken.None);
        var row = fires.FirstOrDefault(fire =>
            string.Equals(fire.Key, claim.Key, StringComparison.Ordinal));
        return row is not null &&
               string.Equals(row.Status, status, StringComparison.Ordinal) &&
               row.LeaseExpiresAtUnixMs == 0;
    }

    /// <summary>Same verification for a business-date claim. All terminal states,
    /// including NoData, remain visible with the claim released.</summary>
    private static async ValueTask<bool> CompleteDateClaimAsync(
        ICollectionLedger ledger, string id, string token, string status,
        int files, string? error)
    {
        await ledger.CompleteDateAsync(id, token, status, files, error, CancellationToken.None);
        var dates = await ledger.ListDatesAsync(CancellationToken.None);
        var row = dates.FirstOrDefault(date => string.Equals(date.Id, id, StringComparison.Ordinal));
        return row is not null && string.Equals(row.Status, status, StringComparison.Ordinal) &&
               row.LeaseToken is null;
    }
    private sealed class BindingTickCounters
    {
        private int _fired;
        private int _succeeded;
        private int _failed;
        private int _inFlight;
        private int _peak;

        public void Fired() => Interlocked.Increment(ref _fired);
        public void Succeeded() => Interlocked.Increment(ref _succeeded);
        public void Failed() => Interlocked.Increment(ref _failed);
        public void Enter()
        {
            var current = Interlocked.Increment(ref _inFlight);
            while (true)
            {
                var peak = Volatile.Read(ref _peak);
                if (current <= peak || Interlocked.CompareExchange(ref _peak, current, peak) == peak) break;
            }
        }
        public void Exit() => Interlocked.Decrement(ref _inFlight);

        public JsonObject ToJson() => new()
        {
            ["fired"] = Volatile.Read(ref _fired),
            ["succeeded"] = Volatile.Read(ref _succeeded),
            ["failed"] = Volatile.Read(ref _failed),
            ["peakInFlight"] = Volatile.Read(ref _peak),
        };
    }

    /// <summary>Dispatches due cron occurrences of enabled CollectionBindings.
    /// Every binding owns its own ledger checkpoint and fire rows, so one bad
    /// resource cannot cancel or poison another. A semaphore bounds how many
    /// bound runs may execute at once; all tasks are awaited and each failure
    /// is recorded on its own fire row.</summary>
    private async ValueTask RunDueBindingSchedulesAsync(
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
        CancellationToken ct)
    {
        var counters = new BindingTickCounters();
        var acquired = false;
        try
        {
            await _bindingScheduleLock.WaitAsync(ct);
            acquired = true;
            var now = DateTimeOffset.UtcNow;
            var scheduled = (await bindings.ListAsync(ct))
                .Where(binding => binding.Enabled && binding.Trigger.Kind == "schedule" &&
                                  CronExpression.TryParse(binding.Trigger.Cron ?? string.Empty, out _))
                .OrderBy(binding => binding.Id, StringComparer.Ordinal)
                .ToArray();
            var active = new List<CollectionBindingDefinition>();
            foreach (var binding in scheduled)
            {
                var machine = _machines is null ? null : await _machines.GetAsync(binding.MachineId, ct);
                var profile = await ResolveBindingProfileAsync(binding, profiles, ct);
                if (machine is { Enabled: false } || profile is { Enabled: false }) continue;
                active.Add(binding);
            }
            if (active.Count > 0)
            {
                var existingFires = await ledger.ListScheduleFiresAsync(ct);
                using var gate = new SemaphoreSlim(_bindingConcurrency, _bindingConcurrency);
                await Task.WhenAll(active.Select(binding =>
                    ProcessBindingScheduleSafeAsync(binding, existingFires, now, gate, bindings,
                        profiles, workflows, ledger, resources, vault, planner,
                        source, reader, stage, sinkFactories, sink, archive, counters, ct)
                    .AsTask()));
            }
            _lastBindingTick = new JsonObject
            {
                ["at"] = now.ToString("O"),
                ["scanned"] = scheduled.Length,
            };
            foreach (var pair in counters.ToJson()) _lastBindingTick[pair.Key] = pair.Value?.DeepClone();
        }
        catch (Exception ex)
        {
            // A single top-level failure is a diagnostic, never a reason to
            // kill the timer. Manual ticks go through the same guarded path.
            _lastScheduleError["binding-scheduler"] = ex.Message;
            _lastBindingTick = new JsonObject
            {
                ["at"] = DateTimeOffset.UtcNow.ToString("O"),
                ["lastError"] = ex.Message,
            };
            foreach (var pair in counters.ToJson()) _lastBindingTick[pair.Key] = pair.Value?.DeepClone();
        }
        finally
        {
            if (acquired) _bindingScheduleLock.Release();
        }
    }

    private async ValueTask ProcessBindingScheduleSafeAsync(
        CollectionBindingDefinition binding,
        IReadOnlyList<ScheduleFireView> existingFires,
        DateTimeOffset now,
        SemaphoreSlim gate,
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
        BindingTickCounters counters,
        CancellationToken ct)
    {
        try
        {
            await ProcessBindingScheduleAsync(binding, existingFires, now, gate, bindings, profiles,
                workflows, ledger, resources, vault, planner, source, reader, stage,
                sinkFactories, sink, archive, counters, ct);
        }
        catch (Exception ex)
        {
            counters.Failed();
            _lastScheduleError[BindingSchedule.FireWorkflowId(binding.Id)] = ex.Message;
        }
    }

    private async ValueTask ProcessBindingScheduleAsync(
        CollectionBindingDefinition binding,
        IReadOnlyList<ScheduleFireView> existingFires,
        DateTimeOffset now,
        SemaphoreSlim gate,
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
        BindingTickCounters counters,
        CancellationToken ct)
    {
        var key = BindingSchedule.FireWorkflowId(binding.Id);
        const int catchUpLimit = 3;
        const int countBudget = 10_000;
        var state = await ledger.GetScheduleCheckpointAsync(key, BindingSchedule.FireVersion, ct);
        if (state.Checkpoint is null)
        {
            // First sighting starts at now: a fresh binding must not replay
            // history that predates its installation.
            await ledger.CommitScheduleWindowAsync(key, BindingSchedule.FireVersion,
                null, now, [], 0, false, ct);
            return;
        }

        var expression = CronExpression.Parse(binding.Trigger.Cron!);
        var zone = ScheduleZone(binding.Trigger);
        var due = new List<DateTimeOffset>();
        var upper = now.AddTicks(1);
        for (var index = 0; index < catchUpLimit; index++)
        {
            var found = LastOccurrenceBefore(expression, zone, state.Checkpoint.Value, upper);
            if (found is null) break;
            due.Add(found.Value);
            upper = found.Value;
        }
        due.Reverse();

        var skipped = 0;
        var truncated = false;
        if (due.Count > 0)
        {
            var cursor = state.Checkpoint.Value;
            while (skipped < countBudget)
            {
                var next = expression.GetNextOccurrence(cursor, zone, true)?.ToUniversalTime();
                if (next is null || next >= due[0]) break;
                skipped++;
                cursor = next.Value;
            }
            truncated = skipped >= countBudget;
        }
        if (!await ledger.CommitScheduleWindowAsync(key, BindingSchedule.FireVersion,
                state.Checkpoint, now, due, skipped, truncated, ct))
        {
            return;
        }

        foreach (var fire in existingFires.Where(fire => fire.IsRecoverable(
                     key, BindingSchedule.FireVersion, now.ToUnixTimeMilliseconds())))
        {
            if (!due.Contains(fire.DueAtUtc)) due.Add(fire.DueAtUtc);
        }

        foreach (var instant in due)
        {
            await gate.WaitAsync(ct);
            counters.Enter();
            try
            {
                var claim = await ledger.TryStartScheduleFireAsync(key, BindingSchedule.FireVersion,
                    instant, TimeSpan.FromMinutes(5), ct);
                if (claim is null) continue;
                counters.Fired();
                try
                {
                    var outcome = await RunBindingAsync(new JsonObject
                    {
                        ["bindingId"] = binding.Id,
                        ["lookbackDays"] = 1,
                    }, bindings, profiles, workflows, ledger, resources, vault,
                        planner, source, reader, stage, sinkFactories, sink, archive, ElsaDbPath,
                        ct, automatic: true);
                    var succeeded = outcome.Completed && !outcome.DeliveryFailed;
                    var error = succeeded ? null : outcome.FailureError;
                    var accepted = await CompleteFireAsync(ledger, claim,
                        succeeded ? ScheduleFireStatus.Succeeded : ScheduleFireStatus.Failed, error);
                    if (succeeded && accepted)
                    {
                        counters.Succeeded();
                        _lastScheduleError.TryRemove(key, out _);
                    }
                    else
                    {
                        counters.Failed();
                        _lastScheduleError[key] = error ?? "binding fire completion was rejected";
                    }
                }
                catch (OperationCanceledException) when (ct.IsCancellationRequested)
                {
                    await CompleteFireAsync(ledger, claim, ScheduleFireStatus.Failed,
                        "binding run interrupted");
                    counters.Failed();
                    _lastScheduleError[key] = "binding run interrupted";
                }
                catch (Exception ex)
                {
                    await CompleteFireAsync(ledger, claim, ScheduleFireStatus.Failed, ex.Message);
                    counters.Failed();
                    _lastScheduleError[key] = ex.Message;
                }
            }
            finally
            {
                counters.Exit();
                gate.Release();
            }
        }
    }

    /// <summary>A pinned binding reads its exact historical FileProfile; the
    /// default follows the shared current profile. Both paths stay inside the
    /// same workflow execution engine.</summary>
    private static async ValueTask<FileProfileDefinition?> ResolveBindingProfileAsync(
        CollectionBindingDefinition binding, IFileProfileRegistry profiles, CancellationToken ct) =>
        binding.FileProfileVersion > 0
            ? await profiles.GetAsync(binding.FileProfileId, binding.FileProfileVersion, ct)
            : await profiles.GetAsync(binding.FileProfileId, ct);

    /// <summary>Unattended runs use the normal (30-day) catch-up window and may
    /// not widen it. A manual history backfill may request up to 366 days; an
    /// explicit date alone backfills just that date unless catchUpDays is set.
    /// </summary>
    private static (DateOnly From, DateOnly To, int BatchDays)? ResolveHistoryRange(
        JsonObject body, IReadOnlyDictionary<string, object?>? parameters,
        bool automatic, string bindingId, DateOnly lastCompleted)
    {
        object? Raw(string key) => body[key] ??
            parameters?.FirstOrDefault(pair =>
                string.Equals(pair.Key, key, StringComparison.OrdinalIgnoreCase)).Value;
        var fromText = Raw("historyFrom")?.ToString() ?? Raw("fromDate")?.ToString();
        var toText = Raw("historyTo")?.ToString() ?? Raw("toDate")?.ToString();
        if (string.IsNullOrWhiteSpace(fromText) && string.IsNullOrWhiteSpace(toText)) return null;
        if (automatic)
            throw new InvalidOperationException(
                $"binding '{bindingId}' historyFrom/historyTo is manual history backfill only");
        if (!DateOnly.TryParseExact(fromText, "yyyy-MM-dd", CultureInfo.InvariantCulture,
                DateTimeStyles.None, out var from))
            throw new InvalidOperationException(
                $"binding '{bindingId}' historyFrom must use yyyy-MM-dd; got '{fromText}'");
        if (!DateOnly.TryParseExact(toText, "yyyy-MM-dd", CultureInfo.InvariantCulture,
                DateTimeStyles.None, out var to))
            throw new InvalidOperationException(
                $"binding '{bindingId}' historyTo must use yyyy-MM-dd; got '{toText}'");
        if (from > to)
            throw new InvalidOperationException(
                $"binding '{bindingId}' history range is reversed: {from:yyyy-MM-dd} > {to:yyyy-MM-dd}");
        if (to > lastCompleted)
            throw new InvalidOperationException(
                $"binding '{bindingId}' historyTo {to:yyyy-MM-dd} is not a completed business date " +
                $"in its timezone; latest completed date is {lastCompleted:yyyy-MM-dd}");
        var batchDays = 30;
        var rawBatch = Raw("historyBatchDays")?.ToString();
        if (!string.IsNullOrWhiteSpace(rawBatch) &&
            (!int.TryParse(rawBatch, out batchDays) || batchDays is < 1 or > 366))
            throw new InvalidOperationException(
                $"binding '{bindingId}' historyBatchDays must be between 1 and 366; got '{rawBatch}'");
        return (from, to, batchDays);
    }

    private static int ResolveCatchUpDays(
        string bindingId, IReadOnlyDictionary<string, object?>? parameters,
        bool explicitHistory, int? payloadOverride = null)
    {
        var configured = parameters?.FirstOrDefault(pair =>
            string.Equals(pair.Key, "catchUpDays", StringComparison.OrdinalIgnoreCase));
        var raw = payloadOverride is not null ? payloadOverride : configured?.Value;
        if (raw is null)
            return explicitHistory ? 1 : BusinessDatePlanner.DefaultCatchUpDays;
        var maximum = explicitHistory
            ? BusinessDatePlanner.MaxExplicitHistoryDays
            : BusinessDatePlanner.MaxAutomaticCatchUpDays;
        if (!int.TryParse(raw.ToString(), out var parsed) || parsed < 0 || parsed > maximum)
        {
            throw new InvalidOperationException(
                $"binding '{bindingId}' catchUpDays must be an integer between 0 and {maximum} " +
                $"for {(explicitHistory ? "explicit history" : "automatic")} runs " +
                $"(hard maximum {BusinessDatePlanner.MaxExplicitHistoryDays}); got '{raw}'");
        }
        return parsed;
    }

    private static int ResolveLateProbeDays(string bindingId,
        IReadOnlyDictionary<string, object?>? parameters)
    {
        var configured = parameters?.FirstOrDefault(pair =>
            string.Equals(pair.Key, "lateProbeDays", StringComparison.OrdinalIgnoreCase));
        if (configured?.Value is not { } raw) return BusinessDatePlanner.DefaultLateProbeDays;
        if (!int.TryParse(raw.ToString(), out var parsed) ||
            parsed < 1 || parsed > BusinessDatePlanner.MaxExplicitHistoryDays)
        {
            throw new InvalidOperationException(
                $"binding '{bindingId}' lateProbeDays must be an integer between 1 and " +
                $"{BusinessDatePlanner.MaxExplicitHistoryDays}; got '{raw}'");
        }
        return parsed;
    }
}
