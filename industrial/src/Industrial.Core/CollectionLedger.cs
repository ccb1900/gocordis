using System.Globalization;
using Industrial.Contracts;
using Industrial.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Core;

/// <summary>File-level and target-level ledger. Delivery claims are atomic
/// database updates with a token/lease; run status is derived from run-scoped
/// delivery outcomes, never from caller-supplied strings.</summary>
public sealed class CollectionLedger : ICollectionLedger
{
    public const int MaxAttempts = 3;
    private static readonly TimeSpan DefaultLease = TimeSpan.FromMinutes(5);
    private readonly Func<IndustrialDbContext> _db;

    public CollectionLedger(Func<IndustrialDbContext> db) => _db = db;

    public ValueTask<CollectionRun> StartAsync(string workflowId, CancellationToken ct = default) =>
        StartAsync(workflowId, null, null, null, ct);

    public async ValueTask<CollectionRun> StartAsync(
        string workflowId, string? bindingId, string? machineId, string? businessDates,
        CancellationToken ct = default)
    {
        await using var db = _db();
        var run = new CollectionRunEntity
        {
            Id = $"run-{Guid.NewGuid():N}",
            WorkflowId = workflowId,
            StartedAt = DateTimeOffset.UtcNow,
            Status = CollectionStatus.Created,
            BindingId = string.IsNullOrWhiteSpace(bindingId) ? null : bindingId,
            MachineId = string.IsNullOrWhiteSpace(machineId) ? null : machineId,
            BusinessDates = string.IsNullOrWhiteSpace(businessDates) ? null : businessDates,
        };
        db.CollectionRuns.Add(run);
        await db.SaveChangesAsync(ct);
        return ToContract(run);
    }

    public async ValueTask<CollectionRun> BeginRunAsync(string runId, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await Exec(db,
            "UPDATE CollectionRuns SET Status = {0} WHERE Id = {1} AND Status = {2}",
            CollectionStatus.Running, runId, CollectionStatus.Created, ct);
        if (rows != 1)
        {
            var current = await GetRunAsync(runId, ct);
            if (current is null) throw new InvalidOperationException($"run '{runId}' not found");
            return current;
        }
        return (await GetRunAsync(runId, ct))!;
    }

    public async ValueTask<CollectionRun> CompleteRunAsync(
        string runId, string status, string? error, CancellationToken ct = default)
    {
        if (status is not (CollectionStatus.Succeeded or CollectionStatus.PartialFailure or
                           CollectionStatus.Failed or CollectionStatus.Cancelled or CollectionStatus.Interrupted))
        {
            throw new ArgumentException($"invalid terminal run status '{status}'", nameof(status));
        }

        await using var db = _db();
        var run = await db.CollectionRuns.SingleAsync(x => x.Id == runId, ct);
        var allowed = run.Status switch
        {
            CollectionStatus.Created => status is CollectionStatus.Running or CollectionStatus.Cancelled,
            CollectionStatus.Running or CollectionStatus.Interrupted =>
                status is CollectionStatus.Succeeded or CollectionStatus.PartialFailure or
                          CollectionStatus.Failed or CollectionStatus.Cancelled or CollectionStatus.Interrupted,
            _ => false,
        };
        if (!allowed) return ToContract(run);
        run.Status = status;
        run.Error = error is null ? null : SensitiveDataRedactor.Redact(error);
        if (CollectionStatus.IsTerminal(status)) run.FinishedAt = DateTimeOffset.UtcNow;
        await db.SaveChangesAsync(ct);
        return ToContract(run);
    }

    public async ValueTask<CollectionRun> FinalizeRunAsync(string runId, CancellationToken ct = default)
    {
        await using var db = _db();
        var run = await db.CollectionRuns.SingleAsync(x => x.Id == runId, ct);
        if (CollectionStatus.IsTerminal(run.Status)) return ToContract(run);

        var rows = await db.CollectionRunDeliveries.AsNoTracking()
            .Where(row => row.RunId == runId)
            .ToListAsync(ct);
        if (rows.Count == 0) return await FinalizeLegacyRunAsync(runId, ct);

        var statusCounts = rows.GroupBy(row => row.Status)
            .ToDictionary(group => group.Key, group => group.Count(), StringComparer.Ordinal);
        var succeeded = statusCounts.GetValueOrDefault(CollectionStatus.Succeeded) +
                        statusCounts.GetValueOrDefault("SkippedSucceeded");
        var failed = statusCounts.GetValueOrDefault(CollectionStatus.Failed) +
                     statusCounts.GetValueOrDefault("Contested");
        var interrupted = statusCounts.GetValueOrDefault(CollectionStatus.Interrupted);
        // A claim or consideration without a terminal outcome is unfinished
        // work. It must never be read as success just because it did not fail.
        var outstanding = statusCounts.GetValueOrDefault("Claimed") +
                          statusCounts.GetValueOrDefault("Considered") +
                          statusCounts.GetValueOrDefault(CollectionStatus.Pending) +
                          statusCounts.GetValueOrDefault(CollectionStatus.InProgress);

        var finalStatus = failed > 0
            ? succeeded > 0 ? CollectionStatus.PartialFailure : CollectionStatus.Failed
            : interrupted > 0 || outstanding > 0
                ? succeeded > 0 ? CollectionStatus.PartialFailure : CollectionStatus.Interrupted
                : succeeded > 0 ? CollectionStatus.Succeeded : CollectionStatus.Failed;
        var error = rows.FirstOrDefault(row => !string.IsNullOrWhiteSpace(row.LastError))?.LastError
                    ?? (finalStatus == CollectionStatus.Failed ? "one or more deliveries did not complete" : null);
        return await CompleteRunAsync(runId, finalStatus, error, ct);
    }

    /// <summary>Legacy callers have no run-scoped rows. Derive the outcome from
    /// the deliveries of files this run discovered; Pending and Contested
    /// deliveries are outstanding work, never a success.</summary>
    private async ValueTask<CollectionRun> FinalizeLegacyRunAsync(
        string runId, CancellationToken ct)
    {
        await using var db = _db();
        var fileIds = await db.CollectionFiles.AsNoTracking()
            .Where(file => file.CollectionId == runId)
            .Select(file => file.Id)
            .ToListAsync(ct);
        var deliveries = fileIds.Count == 0
            ? new List<FileDeliveryEntity>()
            : await db.FileDeliveries.AsNoTracking()
                .Where(delivery => fileIds.Contains(delivery.CollectionFileId))
                .ToListAsync(ct);
        if (deliveries.Count == 0)
        {
            // No sink was configured for discovered files: there is nothing
            // that could have delivered them. An empty discovery is success.
            return fileIds.Count == 0
                ? await CompleteRunAsync(runId, CollectionStatus.Succeeded, null, ct)
                : await CompleteRunAsync(runId, CollectionStatus.Failed,
                    $"{fileIds.Count} discovered file(s) had no delivery", ct);
        }

        var succeeded = deliveries.Count(x => x.Status == CollectionStatus.Succeeded);
        var failed = deliveries.Count(x => x.Status is CollectionStatus.Failed or "Contested");
        var outstanding = deliveries.Count(x =>
            x.Status is CollectionStatus.Pending or CollectionStatus.InProgress);
        var interrupted = deliveries.Count(x => x.Status == CollectionStatus.Interrupted);
        var finalStatus = failed > 0
            ? succeeded > 0 ? CollectionStatus.PartialFailure : CollectionStatus.Failed
            : interrupted > 0 || outstanding > 0
                ? succeeded > 0 ? CollectionStatus.PartialFailure : CollectionStatus.Interrupted
                : succeeded > 0 ? CollectionStatus.Succeeded : CollectionStatus.Failed;
        var error = deliveries.FirstOrDefault(x => !string.IsNullOrWhiteSpace(x.Error))?.Error
                    ?? (finalStatus == CollectionStatus.Failed ? "one or more deliveries did not complete" : null);
        return await CompleteRunAsync(runId, finalStatus, error, ct);
    }

    public async ValueTask<CollectionRun> CancelRunAsync(
        string runId, string reason, CancellationToken ct = default) =>
        await CompleteRunAsync(runId, CollectionStatus.Cancelled, reason, ct);

    public async ValueTask<bool> TryClaimMaintenanceAsync(
        string name, string token, TimeSpan lease, CancellationToken ct = default)
    {
        await using var db = _db();
        var now = DateTimeOffset.UtcNow;
        var expires = now.Add(lease);
        await Exec(db,
            """
            INSERT OR IGNORE INTO MaintenanceLocks (Name, Token, ExpiresAt, UpdatedAt)
            VALUES ({0}, {1}, {2}, {3});
            """,
            name, token, expires.ToString("O"), now.ToString("O"), ct);
        return await Exec(db,
            """
            UPDATE MaintenanceLocks SET Token = {0}, ExpiresAt = {1}, UpdatedAt = {2}
             WHERE Name = {3} AND (Token = {4} OR ExpiresAt < {5});
            """,
            token, expires.ToString("O"), now.ToString("O"), name, token,
            now.ToString("O"), ct) == 1;
    }

    public async ValueTask<bool> RenewMaintenanceAsync(
        string name, string token, TimeSpan lease, CancellationToken ct = default)
    {
        await using var db = _db();
        var now = DateTimeOffset.UtcNow;
        return await Exec(db,
            "UPDATE MaintenanceLocks SET ExpiresAt = {0}, UpdatedAt = {1} WHERE Name = {2} AND Token = {3};",
            now.Add(lease).ToString("O"), now.ToString("O"), name, token, ct) == 1;
    }

    public async ValueTask<bool> ReleaseMaintenanceAsync(
        string name, string token, CancellationToken ct = default)
    {
        await using var db = _db();
        return await Exec(db,
            "DELETE FROM MaintenanceLocks WHERE Name = {0} AND Token = {1};",
            name, token, ct) == 1;
    }

    public async ValueTask<bool> IsMaintenanceActiveAsync(
        string name, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<CountRow>(
            "SELECT COUNT(*) AS Value FROM MaintenanceLocks WHERE Name = {0} AND ExpiresAt >= {1};",
            name, DateTimeOffset.UtcNow.ToString("O")).ToListAsync(ct);
        return rows.FirstOrDefault()?.Value > 0;
    }

    public async ValueTask<bool> HasActiveMaintenanceAsync(
        string prefix, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<CountRow>(
            "SELECT COUNT(*) AS Value FROM MaintenanceLocks WHERE Name LIKE {0} AND ExpiresAt >= {1};",
            prefix + "%", DateTimeOffset.UtcNow.ToString("O")).ToListAsync(ct);
        return rows.FirstOrDefault()?.Value > 0;
    }

    public async ValueTask WaitForMaintenanceClearAsync(
        string name, TimeSpan timeout, CancellationToken ct = default)
    {
        var deadline = DateTimeOffset.UtcNow.Add(timeout);
        while (await IsMaintenanceActiveAsync(name, ct))
        {
            if (DateTimeOffset.UtcNow >= deadline)
                throw new TimeoutException($"maintenance lock '{name}' is still active");
            await Task.Delay(50, ct);
        }
    }

    public ValueTask<int> RecoverExpiredLeasesAsync(
        DateTimeOffset now, CancellationToken ct = default)
    {
        var nowMs = now.ToUnixTimeMilliseconds();
        return RecoverLeasesAsync(
            row => row.LeaseExpiresAtUnixMs > 0 && row.LeaseExpiresAtUnixMs <= nowMs,
            "lease expired before completion", ct);
    }

    /// <summary>Startup-only recovery: after a hard process exit no claim owner
    /// is alive, so even an unexpired lease must be released before its Elsa
    /// instance can be resumed. Never call this while a run is executing.</summary>
    public ValueTask<int> RecoverAbandonedLeasesAsync(CancellationToken ct = default) =>
        RecoverLeasesAsync(_ => true, "process restarted before delivery completed", ct);

    private static string ScheduleFireKey(string workflowId, int version, DateTimeOffset dueAtUtc) =>
        $"{workflowId}:v{version}:{dueAtUtc.ToUniversalTime():O}";

    public async ValueTask EnsureScheduleFiresAsync(
        string workflowId, int version, IEnumerable<DateTimeOffset> dueInstants,
        CancellationToken ct = default)
    {
        await using var db = _db();
        var planned = DateTimeOffset.UtcNow.ToString("O");
        foreach (var instant in dueInstants)
        {
            await Exec(db,
                """
                INSERT OR IGNORE INTO ScheduleFires
                    (Key, WorkflowId, Version, DueAtUtc, FiredAtUtc, Status, Attempts, PlannedAtUtc)
                VALUES ({0}, {1}, {2}, {3}, {4}, {5}, 0, {6});
                """,
                ScheduleFireKey(workflowId, version, instant), workflowId, version,
                instant.ToUniversalTime().ToString("O"), string.Empty,
                ScheduleFireStatus.Pending, planned, ct);
        }
    }

    public async ValueTask<ScheduleFireClaim?> TryStartScheduleFireAsync(
        string workflowId, int version, DateTimeOffset dueAtUtc, TimeSpan lease,
        CancellationToken ct = default)
    {
        await using var db = _db();
        var key = ScheduleFireKey(workflowId, version, dueAtUtc);
        // Insert first so a caller may claim without a separate materialize
        // step; INSERT OR IGNORE keeps the operation idempotent.
        await Exec(db,
            """
            INSERT OR IGNORE INTO ScheduleFires
                (Key, WorkflowId, Version, DueAtUtc, FiredAtUtc, Status, Attempts, PlannedAtUtc)
            VALUES ({0}, {1}, {2}, {3}, {4}, {5}, 0, {6});
            """,
            key, workflowId, version, dueAtUtc.ToUniversalTime().ToString("O"),
            string.Empty, ScheduleFireStatus.Pending, DateTimeOffset.UtcNow.ToString("O"), ct);
        var token = $"sf-{Guid.NewGuid():N}";
        var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        var leaseEnd = now + (long)lease.TotalMilliseconds;
        var rows = await Exec(db,
            """
            UPDATE ScheduleFires
               SET Status = {0}, ClaimToken = {1}, LeaseExpiresAtUnixMs = {2}, Attempts = Attempts + 1
             WHERE Key = {3}
               AND Status IN ({4}, {5}, {8})
               AND (LeaseExpiresAtUnixMs = 0 OR LeaseExpiresAtUnixMs <= {6})
               AND Attempts < {7};
            """,
            ScheduleFireStatus.Running, token, leaseEnd, key,
            ScheduleFireStatus.Pending, ScheduleFireStatus.Failed, now, MaxAttempts,
            ScheduleFireStatus.Running, ct);
        if (rows != 1) return null;
        var attempts = await db.Database.SqlQueryRaw<ScheduleFireAttemptRow>(
            "SELECT Attempts FROM ScheduleFires WHERE Key = {0}", key).SingleAsync(ct);
        return new ScheduleFireClaim(key, token, attempts.Attempts);
    }

    public async ValueTask<bool> TryClaimScheduleFireAsync(
        string workflowId, int version, DateTimeOffset dueAtUtc, CancellationToken ct = default) =>
        await TryStartScheduleFireAsync(workflowId, version, dueAtUtc, TimeSpan.FromMinutes(5), ct) is not null;

    public async ValueTask CompleteScheduleFireAsync(
        string key, string token, string status, string? error, CancellationToken ct = default)
    {
        if (status is not (ScheduleFireStatus.Succeeded or ScheduleFireStatus.Failed))
            throw new ArgumentException($"invalid schedule fire status '{status}'", nameof(status));
        await using var db = _db();
        await Exec(db,
            """
            UPDATE ScheduleFires
               SET Status = {0}, Error = {1}, FinishedAtUtc = {2},
                   ClaimToken = NULL, LeaseExpiresAtUnixMs = 0
             WHERE Key = {3} AND ClaimToken = {4} AND Status = {5};
            """,
            status, SensitiveDataRedactor.Redact(error), DateTimeOffset.UtcNow.ToString("O"),
            key, token, ScheduleFireStatus.Running, ct);
    }

    public async ValueTask<int> AbandonScheduleFiresAsync(CancellationToken ct = default)
    {
        await using var db = _db();
        return await Exec(db,
            """
            UPDATE ScheduleFires
               SET Status = {0}, Error = {1}, ClaimToken = NULL, LeaseExpiresAtUnixMs = 0
             WHERE Status = {2};
            """,
            ScheduleFireStatus.Failed, "process restarted before scheduled run completed",
            ScheduleFireStatus.Running, ct);
    }

    public async ValueTask<IReadOnlyList<ScheduleFireView>> ListScheduleFiresAsync(CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<ScheduleFireRow>(
            """
            SELECT Key, WorkflowId, Version, DueAtUtc, Status, Attempts, Error, FinishedAtUtc,
                   LeaseExpiresAtUnixMs
              FROM ScheduleFires
             ORDER BY DueAtUtc DESC;
            """).ToListAsync(ct);
        return rows.Select(ToFireView).ToArray();
    }

    public async ValueTask<IReadOnlyList<ScheduleFireView>> ListRecoverableScheduleFiresAsync(
        DateTimeOffset now, CancellationToken ct = default)
    {
        await using var db = _db();
        // Mirrors ScheduleFireView.IsRecoverable; the attempt ceiling is
        // enforced where a fire is claimed.
        var rows = await db.Database.SqlQueryRaw<ScheduleFireRow>(
            """
            SELECT Key, WorkflowId, Version, DueAtUtc, Status, Attempts, Error, FinishedAtUtc,
                   LeaseExpiresAtUnixMs
              FROM ScheduleFires
             WHERE Status IN ({0}, {1})
                OR (Status = {2} AND LeaseExpiresAtUnixMs <= {3})
             ORDER BY DueAtUtc;
            """, ScheduleFireStatus.Pending, ScheduleFireStatus.Failed,
            ScheduleFireStatus.Running, now.ToUnixTimeMilliseconds()).ToListAsync(ct);
        return rows.Select(ToFireView).ToArray();
    }

    public async ValueTask<int> PruneScheduleFiresAsync(
        DateTimeOffset dueBefore, CancellationToken ct = default)
    {
        await using var db = _db();
        // DueAtUtc is stored in one UTC round-trip format, so the text
        // comparison is a time comparison.
        return await Exec(db,
            "DELETE FROM ScheduleFires WHERE Status = {0} AND DueAtUtc < {1};",
            ScheduleFireStatus.Succeeded, dueBefore.ToUniversalTime().ToString("O"), ct);
    }

    private static ScheduleFireView ToFireView(ScheduleFireRow row) => new(
        row.Key, row.WorkflowId, row.Version,
        DateTimeOffset.Parse(row.DueAtUtc, CultureInfo.InvariantCulture),
        row.Status, row.Attempts,
        string.IsNullOrEmpty(row.Error) ? null : row.Error,
        string.IsNullOrEmpty(row.FinishedAtUtc)
            ? null : DateTimeOffset.Parse(row.FinishedAtUtc, CultureInfo.InvariantCulture),
        row.LeaseExpiresAtUnixMs);

    public async ValueTask<(DateTimeOffset? Checkpoint, int Skipped, bool BacklogTruncated)> GetScheduleCheckpointAsync(
        string workflowId, int version, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<ScheduleCheckpointRow>(
            """
            SELECT CheckpointUtc, Skipped, BacklogTruncated FROM ScheduleCheckpoints
             WHERE WorkflowId = {0} AND Version = {1};
            """, workflowId, version).ToListAsync(ct);
        if (rows.Count == 0) return (null, 0, false);
        var row = rows[0];
        return (string.IsNullOrWhiteSpace(row.CheckpointUtc)
            ? null : DateTimeOffset.Parse(row.CheckpointUtc, CultureInfo.InvariantCulture),
            row.Skipped, row.BacklogTruncated != 0);
    }

    public async ValueTask SetScheduleCheckpointAsync(
        string workflowId, int version, DateTimeOffset checkpoint, int skippedIncrement,
        CancellationToken ct = default)
    {
        await using var db = _db();
        await Exec(db,
            """
            INSERT INTO ScheduleCheckpoints (WorkflowId, Version, CheckpointUtc, Skipped)
            VALUES ({0}, {1}, {2}, {3})
            ON CONFLICT(WorkflowId, Version) DO UPDATE SET
                CheckpointUtc = excluded.CheckpointUtc,
                Skipped = ScheduleCheckpoints.Skipped + excluded.Skipped;
            """,
            workflowId, version, checkpoint.ToUniversalTime().ToString("O"), skippedIncrement, ct);
    }

    public async ValueTask<bool> CommitScheduleWindowAsync(
        string workflowId, int version, DateTimeOffset? expectedCheckpoint,
        DateTimeOffset nextCheckpoint, IReadOnlyList<DateTimeOffset> dueInstants,
        int skippedIncrement, bool backlogTruncated, CancellationToken ct = default)
    {
        await using var db = _db();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var rows = await db.Database.SqlQueryRaw<ScheduleCheckpointRow>(
            """
            SELECT CheckpointUtc, Skipped, BacklogTruncated FROM ScheduleCheckpoints
             WHERE WorkflowId = {0} AND Version = {1};
            """, workflowId, version).ToListAsync(ct);
        var current = rows.Count == 0 ? null : rows[0].CheckpointUtc;
        var expected = expectedCheckpoint?.ToUniversalTime().ToString("O") ?? string.Empty;
        if (!string.Equals(current ?? string.Empty, expected, StringComparison.Ordinal))
        {
            await tx.RollbackAsync(ct);
            return false;
        }

        var planned = DateTimeOffset.UtcNow.ToString("O");
        foreach (var instant in dueInstants)
        {
            await Exec(db,
                """
                INSERT OR IGNORE INTO ScheduleFires
                    (Key, WorkflowId, Version, DueAtUtc, FiredAtUtc, Status, Attempts, PlannedAtUtc)
                VALUES ({0}, {1}, {2}, {3}, {4}, {5}, 0, {6});
                """,
                ScheduleFireKey(workflowId, version, instant), workflowId, version,
                instant.ToUniversalTime().ToString("O"), string.Empty,
                ScheduleFireStatus.Pending, planned, ct);
        }
        await Exec(db,
            """
            INSERT INTO ScheduleCheckpoints (WorkflowId, Version, CheckpointUtc, Skipped, BacklogTruncated)
            VALUES ({0}, {1}, {2}, {3}, {4})
            ON CONFLICT(WorkflowId, Version) DO UPDATE SET
                CheckpointUtc = excluded.CheckpointUtc,
                Skipped = ScheduleCheckpoints.Skipped + excluded.Skipped,
                BacklogTruncated = excluded.BacklogTruncated;
            """,
            workflowId, version, nextCheckpoint.ToUniversalTime().ToString("O"),
            skippedIncrement, backlogTruncated ? 1 : 0, ct);
        await tx.CommitAsync(ct);
        return true;
    }

    private sealed class ScheduleCheckpointRow
    {
        public string CheckpointUtc { get; set; } = string.Empty;
        public int Skipped { get; set; }
        public int BacklogTruncated { get; set; }
    }

    private sealed class ScheduleFireAttemptRow
    {
        public int Attempts { get; set; }
    }

    private sealed class ScheduleFireRow
    {
        public string Key { get; set; } = string.Empty;
        public string WorkflowId { get; set; } = string.Empty;
        public int Version { get; set; }
        public string DueAtUtc { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public int Attempts { get; set; }
        public string? Error { get; set; }
        public string? FinishedAtUtc { get; set; }
        public long LeaseExpiresAtUnixMs { get; set; }
    }

    private async ValueTask<int> RecoverLeasesAsync(
        Func<FileDeliveryEntity, bool> predicate, string reason, CancellationToken ct)
    {
        await using var db = _db();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var held = await db.FileDeliveries.AsNoTracking()
            .Where(row => row.Status == CollectionStatus.InProgress)
            .ToListAsync(ct);
        var expired = held.Where(predicate).ToArray();
        if (expired.Length == 0) return 0;

        foreach (var delivery in expired)
        {
            await Exec(db,
                """
                UPDATE FileDeliveries SET Status = {0}, ClaimToken = NULL,
                    LeaseExpiresAt = NULL, LeaseExpiresAtUnixMs = 0,
                    Error = {1}, Version = Version + 1
                WHERE Id = {2} AND Status = {3} AND ClaimToken = {4}
                """,
                CollectionStatus.Interrupted, reason,
                delivery.Id, CollectionStatus.InProgress, delivery.ClaimToken ?? string.Empty, ct);
            await Exec(db,
                """
                UPDATE CollectionRunDeliveries SET Status = {0}, ClaimToken = NULL, LastError = {1}
                WHERE DeliveryId = {2} AND ClaimToken = {3}
                """,
                CollectionStatus.Interrupted, reason,
                delivery.Id, delivery.ClaimToken ?? string.Empty, ct);
            var runIds = await db.CollectionRunDeliveries.AsNoTracking()
                .Where(row => row.DeliveryId == delivery.Id)
                .Select(row => row.RunId)
                .ToListAsync(ct);
            foreach (var runId in runIds)
            {
                var run = await db.CollectionRuns.SingleOrDefaultAsync(x => x.Id == runId, ct);
                if (run is null || CollectionStatus.IsTerminal(run.Status)) continue;
                run.Status = CollectionStatus.Interrupted;
                run.Error = reason;
                run.FinishedAt = null;
            }
        }
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return expired.Length;
    }

    public async ValueTask<CollectionRun?> GetRunAsync(string runId, CancellationToken ct = default)
    {
        await using var db = _db();
        var entity = await db.CollectionRuns.AsNoTracking().SingleOrDefaultAsync(x => x.Id == runId, ct);
        return entity is null ? null : ToContract(entity);
    }

    public async ValueTask<bool> SetRunInstanceAsync(
        string runId, string instanceId, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(instanceId)) return false;
        await using var db = _db();
        var rows = await Exec(db,
            """
            UPDATE CollectionRuns SET InstanceId = {0}
            WHERE Id = {1} AND (InstanceId IS NULL OR InstanceId = '' OR InstanceId = {0})
            """,
            instanceId, runId, ct);
        return rows == 1;
    }

    public async ValueTask<string?> GetRunInstanceAsync(string runId, CancellationToken ct = default)
    {
        await using var db = _db();
        return await db.CollectionRuns.AsNoTracking()
            .Where(x => x.Id == runId)
            .Select(x => x.InstanceId)
            .SingleOrDefaultAsync(ct);
    }

    public async ValueTask SetRunDefinitionAsync(
        string runId, string definitionJson, CancellationToken ct = default)
    {
        await using var db = _db();
        await Exec(db,
            "UPDATE CollectionRuns SET DefinitionJson = {0} WHERE Id = {1};",
            definitionJson, runId, ct);
    }

    public async ValueTask<string?> GetRunDefinitionAsync(string runId, CancellationToken ct = default)
    {
        await using var db = _db();
        return await db.CollectionRuns.AsNoTracking()
            .Where(x => x.Id == runId)
            .Select(x => x.DefinitionJson)
            .SingleOrDefaultAsync(ct);
    }

    public async ValueTask<IReadOnlyList<CollectionRun>> ListRunsAsync(CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.CollectionRuns.AsNoTracking().ToListAsync(ct);
        // SQLite cannot translate DateTimeOffset in ORDER BY; sort in memory.
        return rows.Select(ToContract).OrderByDescending(run => run.StartedAt).ToArray();
    }

    public async ValueTask<CollectionFile> DiscoverAsync(
        string collectionId, DiscoveredFile file, CancellationToken ct = default)
    {
        await using var db = _db();
        var existing = await db.CollectionFiles.AsNoTracking().SingleOrDefaultAsync(
            x => x.ResourceId == file.ResourceId && x.IdentityKey == file.Identity.Key, ct);
        if (existing is not null)
        {
            if (string.IsNullOrWhiteSpace(existing.SnapshotPath) &&
                !string.IsNullOrWhiteSpace(file.FullPath))
            {
                await Exec(db,
                    "UPDATE CollectionFiles SET SnapshotPath = {0} WHERE Id = {1};",
                    file.FullPath, existing.Id, ct);
                return ToContract(existing) with { SnapshotPath = file.FullPath };
            }
            return ToContract(existing);
        }

        var entity = new CollectionFileEntity
        {
            Id = $"file-{Guid.NewGuid():N}",
            CollectionId = collectionId,
            ResourceId = file.ResourceId,
            IdentityKey = file.Identity.Key,
            RelativePath = file.Identity.RelativePath,
            Length = file.Identity.Length,
            LastWriteUtc = file.Identity.LastWriteUtc,
            ContentHash = file.Identity.ContentHash,
            SourceDate = file.SourceDate,
            CollectedAt = DateTimeOffset.UtcNow,
            Status = "Discovered",
            SnapshotPath = file.FullPath,
        };
        db.CollectionFiles.Add(entity);
        try
        {
            await db.SaveChangesAsync(ct);
            return ToContract(entity);
        }
        catch (DbUpdateException) when (!ct.IsCancellationRequested)
        {
            await using var reread = _db();
            var winner = await reread.CollectionFiles.AsNoTracking().SingleAsync(
                x => x.ResourceId == file.ResourceId && x.IdentityKey == file.Identity.Key, ct);
            return ToContract(winner);
        }
    }

    public ValueTask<CollectionFile?> GetFileByIdentityAsync(string identityKey, CancellationToken ct = default) =>
        GetFileByIdentityAsync(string.Empty, identityKey, ct);

    public async ValueTask<CollectionFile?> GetFileByIdentityAsync(
        string resourceId, string identityKey, CancellationToken ct = default)
    {
        await using var db = _db();
        var entity = await db.CollectionFiles.AsNoTracking().SingleOrDefaultAsync(
            x => x.IdentityKey == identityKey &&
                 (resourceId == string.Empty || x.ResourceId == resourceId), ct);
        return entity is null ? null : ToContract(entity);
    }

    public async ValueTask<CollectionFile?> GetFileAsync(string fileId, CancellationToken ct = default)
    {
        await using var db = _db();
        var entity = await db.CollectionFiles.AsNoTracking().SingleOrDefaultAsync(x => x.Id == fileId, ct);
        return entity is null ? null : ToContract(entity);
    }

    public async ValueTask RecordParsedRowsAsync(
        string fileId, long rows, CancellationToken ct = default)
    {
        await using var db = _db();
        await Exec(db, "UPDATE CollectionFiles SET ParsedRows = {0} WHERE Id = {1};",
            Math.Max(0, rows), fileId, ct);
    }

    public async ValueTask MarkFileAsync(string fileId, string status, CancellationToken ct = default)
    {
        await using var db = _db();
        await Exec(db,
            "UPDATE CollectionFiles SET Status = {0} WHERE Id = {1}", status, fileId, ct);
    }

    public async ValueTask<FileDelivery> StartDeliveryAsync(
        string collectionFileId, string targetId, string idempotencyKey,
        string targetKind = "record", string? runId = null, CancellationToken ct = default)
    {
        await using var db = _db();
        var existing = await db.FileDeliveries.AsNoTracking().SingleOrDefaultAsync(
            x => x.CollectionFileId == collectionFileId && x.TargetId == targetId, ct);
        var entity = existing;
        if (entity is null)
        {
            entity = new FileDeliveryEntity
            {
                Id = $"delivery-{Guid.NewGuid():N}",
                CollectionFileId = collectionFileId,
                TargetId = targetId,
                TargetKind = targetKind,
                IdempotencyKey = idempotencyKey,
                Status = CollectionStatus.Pending,
                Attempts = 0,
            };
            db.FileDeliveries.Add(entity);
            try { await db.SaveChangesAsync(ct); }
            catch (DbUpdateException) when (!ct.IsCancellationRequested)
            {
                // Another run inserted the same file/target between our read
                // and write. Drop the failed Added entity so the later
                // CollectionRunDelivery SaveChanges does not retry that insert.
                db.Entry(entity).State = EntityState.Detached;
                entity = await db.FileDeliveries.AsNoTracking().SingleAsync(
                    x => x.CollectionFileId == collectionFileId && x.TargetId == targetId, ct);
            }
        }

        if (runId is not null)
        {
            await AttachRunDeliveryAsync(db, runId, entity.Id,
                entity.Status == CollectionStatus.Succeeded ? "SkippedSucceeded" : "Considered", null, ct);
        }
        return ToContract(entity);
    }

    public async ValueTask<DeliveryClaim?> TryClaimDeliveryAsync(
        string runId, string deliveryId, TimeSpan lease, CancellationToken ct = default)
    {
        await using var db = _db();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var token = $"claim-{Guid.NewGuid():N}";
        var now = DateTimeOffset.UtcNow;
        var leaseEnd = now + lease;
        // Delivery claims have no attempt ceiling: a corrected re-plan must
        // remain claimable. The token/lease pair is the fencing mechanism, so
        // removing the count cap does not let a stale writer back in.
        var rows = await Exec(db,
            """
            UPDATE FileDeliveries SET Status = {0}, ClaimToken = {1}, ClaimedAt = {2},
                LeaseExpiresAt = {3}, LeaseExpiresAtUnixMs = {4}, Attempts = Attempts + 1,
                Error = NULL, Version = Version + 1, LastAttemptRunId = {11}
            WHERE Id = {5} AND Status IN ({6}, {7}, {8}, {9})
              AND (LeaseExpiresAtUnixMs = 0 OR LeaseExpiresAtUnixMs <= {10})
            """,
            CollectionStatus.InProgress, token, now, leaseEnd, leaseEnd.ToUnixTimeMilliseconds(),
            deliveryId, CollectionStatus.Pending, CollectionStatus.Failed,
            CollectionStatus.Interrupted, CollectionStatus.InProgress,
            now.ToUnixTimeMilliseconds(), runId, ct);
        if (rows != 1) return null;

        await AttachRunDeliveryAsync(db, runId, deliveryId, "Claimed", token, ct);
        await tx.CommitAsync(ct);
        return new DeliveryClaim(deliveryId, token, leaseEnd,
            await db.FileDeliveries.AsNoTracking()
                .Where(x => x.Id == deliveryId).Select(x => x.Attempts).SingleAsync(ct));
    }

    public async ValueTask<bool> TryClaimDeliveryAsync(string deliveryId, CancellationToken ct = default) =>
        await TryClaimDeliveryAsync("legacy", deliveryId, DefaultLease, ct) is not null;

    /// <summary>Extends a long-running delivery while its token still owns it.
    /// A lost or superseded token cannot renew, so a fenced-out writer never
    /// keeps a claim alive.</summary>
    public async ValueTask<bool> RenewDeliveryLeaseAsync(
        string deliveryId, string claimToken, TimeSpan lease, CancellationToken ct = default)
    {
        await using var db = _db();
        var leaseEnd = DateTimeOffset.UtcNow + lease;
        var rows = await Exec(db,
            """
            UPDATE FileDeliveries SET LeaseExpiresAt = {0}, LeaseExpiresAtUnixMs = {1},
                Version = Version + 1
            WHERE Id = {2} AND Status = {3} AND ClaimToken = {4}
            """,
            leaseEnd, leaseEnd.ToUnixTimeMilliseconds(), deliveryId,
            CollectionStatus.InProgress, claimToken, ct);
        return rows == 1;
    }

    public async ValueTask<DeliveryOutcome> CompleteDeliveryAsync(
        string deliveryId, string claimToken, int records, CancellationToken ct = default)
    {
        await using var db = _db();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var rows = await Exec(db,
            """
            UPDATE FileDeliveries SET Status = {0}, Records = {1}, ClaimToken = NULL,
                ClaimedAt = NULL, LeaseExpiresAt = NULL, LeaseExpiresAtUnixMs = 0,
                Error = NULL, Version = Version + 1
            WHERE Id = {2} AND Status = {3} AND ClaimToken = {4}
            """,
            CollectionStatus.Succeeded, records, deliveryId, CollectionStatus.InProgress, claimToken, ct);
        if (rows != 1)
        {
            await tx.RollbackAsync(ct);
            return DeliveryOutcome.Rejected("delivery is not held by this claim");
        }
        await Exec(db,
            "UPDATE CollectionRunDeliveries SET Status = {0}, ClaimToken = NULL WHERE ClaimToken = {1}",
            CollectionStatus.Succeeded, claimToken, ct);
        var fileId = await db.FileDeliveries.AsNoTracking()
            .Where(x => x.Id == deliveryId).Select(x => x.CollectionFileId).SingleAsync(ct);
        await RollUpFileAsync(db, fileId, ct);
        await tx.CommitAsync(ct);
        return DeliveryOutcome.Ok();
    }

    public async ValueTask CompleteDeliveryAsync(string deliveryId, int records, CancellationToken ct = default)
    {
        await using var db = _db();
        var token = await db.FileDeliveries.AsNoTracking()
            .Where(x => x.Id == deliveryId).Select(x => x.ClaimToken).SingleAsync(ct);
        await CompleteDeliveryAsync(deliveryId, token ?? string.Empty, records, ct);
    }

    public async ValueTask<DeliveryOutcome> CompleteDeliveryAsync(
        string deliveryId, string claimToken, ProcessingResult result, CancellationToken ct = default)
    {
        await using var db = _db();
        var entity = await db.FileDeliveries.SingleOrDefaultAsync(x => x.Id == deliveryId, ct);
        if (entity is null || entity.Status != CollectionStatus.InProgress ||
            !string.Equals(entity.ClaimToken, claimToken, StringComparison.Ordinal))
        {
            return DeliveryOutcome.Rejected("delivery is not held by this claim");
        }

        entity.Status = CollectionStatus.Succeeded;
        entity.Records = result.Accepted;
        entity.Accepted = result.Accepted;
        entity.Rejected = result.Rejected;
        entity.Warnings = result.Warnings;
        entity.StatisticsJson = System.Text.Json.JsonSerializer.Serialize(result.Statistics);
        entity.ClaimToken = null;
        entity.ClaimedAt = null;
        entity.LeaseExpiresAt = null;
        entity.LeaseExpiresAtUnixMs = 0;
        entity.Error = null;
        await AttachRunDeliveryAsync(db, "legacy", deliveryId, CollectionStatus.Succeeded, null, ct);
        await db.SaveChangesAsync(ct);
        await RollUpFileAsync(db, entity.CollectionFileId, ct);
        return DeliveryOutcome.Ok();
    }

    public async ValueTask<DeliveryOutcome> FailDeliveryAsync(
        string deliveryId, string claimToken, string error, CancellationToken ct = default)
    {
        await using var db = _db();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var rows = await Exec(db,
            """
            UPDATE FileDeliveries SET Status = {0}, ClaimToken = NULL, ClaimedAt = NULL,
                LeaseExpiresAt = NULL, LeaseExpiresAtUnixMs = 0, Error = {1}, Version = Version + 1
            WHERE Id = {2} AND Status = {3} AND ClaimToken = {4}
            """,
            CollectionStatus.Failed, SensitiveDataRedactor.Redact(error), deliveryId,
            CollectionStatus.InProgress, claimToken, ct);
        if (rows != 1)
        {
            await tx.RollbackAsync(ct);
            return DeliveryOutcome.Rejected("delivery is not held by this claim");
        }
        await Exec(db,
            "UPDATE CollectionRunDeliveries SET Status = {0}, ClaimToken = NULL, LastError = {1} WHERE ClaimToken = {2}",
            CollectionStatus.Failed, SensitiveDataRedactor.Redact(error), claimToken, ct);
        var fileId = await db.FileDeliveries.AsNoTracking()
            .Where(x => x.Id == deliveryId).Select(x => x.CollectionFileId).SingleAsync(ct);
        await RollUpFileAsync(db, fileId, ct);
        await tx.CommitAsync(ct);
        return DeliveryOutcome.Ok();
    }

    public async ValueTask FailDeliveryAsync(string deliveryId, string error, CancellationToken ct = default)
    {
        await using var db = _db();
        var token = await db.FileDeliveries.AsNoTracking()
            .Where(x => x.Id == deliveryId).Select(x => x.ClaimToken).SingleAsync(ct);
        await FailDeliveryAsync(deliveryId, token ?? string.Empty, error, ct);
    }

    public async ValueTask MarkDeliveryContestedAsync(
        string runId, string deliveryId, string reason, CancellationToken ct = default)
    {
        await using var db = _db();
        await AttachRunDeliveryAsync(db, runId, deliveryId, "Contested", null, ct);
        await Exec(db,
            "UPDATE CollectionRunDeliveries SET LastError = {0} WHERE RunId = {1} AND DeliveryId = {2}",
            SensitiveDataRedactor.Redact(reason), runId, deliveryId, ct);
    }

    public ValueTask<IReadOnlyList<FileDelivery>> GetRetrableDeliveriesAsync(CancellationToken ct = default) =>
        GetRetriableDeliveriesAsync(null, ct);

    public async ValueTask<IReadOnlyList<FileDelivery>> GetRetriableDeliveriesAsync(
        string? targetId = null, CancellationToken ct = default)
    {
        await using var db = _db();
        // Failures stay retryable across re-plans; an attempt count is
        // observability, not a lifetime budget for a delivery.
        var rows = await db.FileDeliveries.AsNoTracking()
            .Where(delivery => delivery.Status != CollectionStatus.Succeeded &&
                               delivery.Status != CollectionStatus.InProgress &&
                               (targetId == null || delivery.TargetId == targetId))
            .OrderBy(delivery => delivery.CollectionFileId)
            .ToListAsync(ct);
        return rows.Select(ToContract).ToArray();
    }

    public async ValueTask<FileDelivery?> GetDeliveryAsync(
        string deliveryId, CancellationToken ct = default)
    {
        await using var db = _db();
        var row = await db.FileDeliveries.AsNoTracking()
            .SingleOrDefaultAsync(delivery => delivery.Id == deliveryId, ct);
        return row is null ? null : ToContract(row);
    }

    public async ValueTask<IReadOnlyList<string>> GetRunIdsByDeliveryAsync(
        string deliveryId, CancellationToken ct = default)
    {
        await using var db = _db();
        return await db.CollectionRunDeliveries.AsNoTracking()
            .Where(row => row.DeliveryId == deliveryId)
            .Select(row => row.RunId)
            .Distinct()
            .ToListAsync(ct);
    }

    public async ValueTask<IReadOnlyList<FileDelivery>> ListAllDeliveriesAsync(CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.FileDeliveries.AsNoTracking()
            .OrderBy(delivery => delivery.TargetId)
            .ToListAsync(ct);
        return rows.Select(ToContract).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionRun>> ListRunsPageAsync(
        int skip, int take, CancellationToken ct = default)
    {
        if (take <= 0) return [];
        await using var db = _db();
        // SQLite cannot translate DateTimeOffset ORDER BY. The date text is
        // ISO-8601, so ORDER BY in the database is stable and LIMIT/OFFSET
        // stays in the database instead of loading the whole run history.
        var rows = await db.Database.SqlQueryRaw<RunPageRow>(
            """
            SELECT Id, WorkflowId, StartedAt, Status, Error, FinishedAt, InstanceId,
                   BindingId, MachineId, BusinessDates
              FROM CollectionRuns
             ORDER BY StartedAt DESC
             LIMIT {0} OFFSET {1};
            """, take, Math.Max(0, skip)).ToListAsync(ct);
        return rows.Select(row => new CollectionRun(
            row.Id, row.WorkflowId, ParseDate(row.StartedAt)!.Value, row.Status, row.Error,
            ParseDate(row.FinishedAt), row.InstanceId, row.BindingId, row.MachineId,
            row.BusinessDates)).ToArray();
    }

    public async ValueTask<IReadOnlyList<PagedDelivery>> ListDeliveriesPageAsync(
        int skip, int take, CancellationToken ct = default)
    {
        if (take <= 0) return [];
        await using var db = _db();
        var rows = await db.FileDeliveries.AsNoTracking()
            .OrderBy(delivery => delivery.TargetId)
            .Skip(Math.Max(0, skip)).Take(take)
            .ToListAsync(ct);
        var fileIds = rows.Select(row => row.CollectionFileId).Distinct(StringComparer.Ordinal).ToArray();
        var runIds = fileIds.Length == 0
            ? []
            : await db.CollectionFiles.AsNoTracking()
                .Where(file => fileIds.Contains(file.Id))
                .Select(file => new { file.Id, file.CollectionId })
                .ToListAsync(ct);
        var byFile = runIds.ToDictionary(row => row.Id, row => row.CollectionId, StringComparer.Ordinal);
        return rows.Select(row => new PagedDelivery(
            ToContract(row), byFile.GetValueOrDefault(row.CollectionFileId, string.Empty))).ToArray();
    }

    public async ValueTask<int> CountRunsAsync(CancellationToken ct = default)
    {
        await using var db = _db();
        return await db.CollectionRuns.AsNoTracking().CountAsync(ct);
    }

    public async ValueTask<IReadOnlyDictionary<string, int>> CountDeliveriesByStatusAsync(
        CancellationToken ct = default)
    {
        await using var db = _db();
        var counts = await db.FileDeliveries.AsNoTracking()
            .GroupBy(delivery => delivery.Status)
            .Select(group => new { Status = group.Key, Count = group.Count() })
            .ToListAsync(ct);
        return counts.ToDictionary(row => row.Status, row => row.Count, StringComparer.Ordinal);
    }

    public async ValueTask<IReadOnlyList<PagedDelivery>> ListRecentDeliveriesPageAsync(
        int skip, int take, CancellationToken ct = default)
    {
        if (take <= 0) return [];
        await using var db = _db();
        // rowid follows insertion, so "newest" needs no date column.
        var rows = await db.FileDeliveries.FromSqlRaw(
                "SELECT * FROM FileDeliveries ORDER BY rowid DESC LIMIT {0} OFFSET {1};",
                take, Math.Max(0, skip))
            .AsNoTracking()
            .ToListAsync(ct);
        var fileIds = rows.Select(row => row.CollectionFileId).Distinct(StringComparer.Ordinal).ToArray();
        var files = fileIds.Length == 0
            ? []
            : await db.CollectionFiles.AsNoTracking()
                .Where(file => fileIds.Contains(file.Id))
                .Select(file => new { file.Id, file.CollectionId })
                .ToListAsync(ct);
        var byFile = files.ToDictionary(row => row.Id, row => row.CollectionId, StringComparer.Ordinal);
        return rows.Select(row => new PagedDelivery(
            ToContract(row), byFile.GetValueOrDefault(row.CollectionFileId, string.Empty))).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionFile>> ListFilesPageAsync(
        int skip, int take, CancellationToken ct = default)
    {
        if (take <= 0) return [];
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<FilePageRow>(
            """
            SELECT Id, CollectionId, ResourceId, IdentityKey, RelativePath, Length,
                   LastWriteUtc, ContentHash, SourceDate, CollectedAt, Status, SnapshotPath,
                   ParsedRows
              FROM CollectionFiles
             ORDER BY CollectedAt ASC
             LIMIT {0} OFFSET {1};
            """, take, Math.Max(0, skip)).ToListAsync(ct);
        return rows.Select(row => new CollectionFile(
            row.Id, row.CollectionId,
            new FileIdentity(row.IdentityKey, row.RelativePath, row.Length,
                ParseDate(row.LastWriteUtc)!.Value, row.ContentHash, row.ResourceId),
            ParseDate(row.SourceDate)!.Value, ParseDate(row.CollectedAt)!.Value,
            row.Status, row.SnapshotPath, row.ParsedRows)).ToArray();
    }

    public async ValueTask<IReadOnlyList<FileDelivery>> ListDeliveriesByFilesAsync(
        IReadOnlyList<string> fileIds, CancellationToken ct = default)
    {
        if (fileIds.Count == 0) return [];
        await using var db = _db();
        var rows = await db.FileDeliveries.AsNoTracking()
            .Where(delivery => fileIds.Contains(delivery.CollectionFileId))
            .OrderBy(delivery => delivery.TargetId)
            .ToListAsync(ct);
        return rows.Select(ToContract).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionFile>> ListFilesAsync(
        string collectionId, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.CollectionFiles.AsNoTracking()
            .Where(file => file.CollectionId == collectionId)
            .ToListAsync(ct);
        return rows.Select(ToContract).OrderBy(file => file.SourceDate).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionFile>> ListAllFilesAsync(CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.CollectionFiles.AsNoTracking().ToListAsync(ct);
        return rows.Select(ToContract).OrderBy(file => file.CollectedAt).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionFile>> ListFilesForResourceAsync(
        string resourceId, DateOnly fromInclusive, DateOnly toInclusive,
        CancellationToken ct = default)
    {
        if (fromInclusive > toInclusive) return [];
        await using var db = _db();
        var from = fromInclusive.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        var to = toInclusive.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        var rows = await db.Database.SqlQueryRaw<FilePageRow>(
            """
            SELECT Id, CollectionId, ResourceId, IdentityKey, RelativePath, Length,
                   LastWriteUtc, ContentHash, SourceDate, CollectedAt, Status, SnapshotPath,
                   ParsedRows
              FROM CollectionFiles
             WHERE ResourceId = {0}
               AND substr(SourceDate, 1, 10) >= {1}
               AND substr(SourceDate, 1, 10) <= {2}
             ORDER BY SourceDate, RelativePath;
            """, resourceId, from, to).ToListAsync(ct);
        return rows.Select(row => new CollectionFile(
            row.Id, row.CollectionId,
            new FileIdentity(row.IdentityKey, row.RelativePath, row.Length,
                ParseDate(row.LastWriteUtc)!.Value, row.ContentHash, row.ResourceId),
            ParseDate(row.SourceDate)!.Value, ParseDate(row.CollectedAt)!.Value,
            row.Status, row.SnapshotPath, row.ParsedRows)).ToArray();
    }

    public async ValueTask RecordDiagnosticAsync(
        string category, string key, string payload, CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(category);
        ArgumentException.ThrowIfNullOrWhiteSpace(key);
        await using var db = _db();
        await Exec(db,
            """
            INSERT INTO RuntimeDiagnostics (Category, Key, Payload, UpdatedAtUtc)
            VALUES ({0}, {1}, {2}, {3})
            ON CONFLICT(Category, Key) DO UPDATE SET Payload = excluded.Payload,
                UpdatedAtUtc = excluded.UpdatedAtUtc;
            """,
            category, key, payload,
            DateTimeOffset.UtcNow.ToString("O", CultureInfo.InvariantCulture), ct);
    }

    public async ValueTask<IReadOnlyList<RuntimeDiagnostic>> ListDiagnosticsAsync(
        string category, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<DiagnosticRow>(
            """
            SELECT Category, Key, Payload, UpdatedAtUtc FROM RuntimeDiagnostics
             WHERE Category = {0} ORDER BY Key;
            """, category).ToListAsync(ct);
        return rows.Select(row => new RuntimeDiagnostic(
            row.Category, row.Key, row.Payload,
            DateTimeOffset.Parse(row.UpdatedAtUtc, CultureInfo.InvariantCulture))).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionDateState>> ListDatesAsync(CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates ORDER BY BindingId, BusinessDate;").ToListAsync(ct);
        return rows.Select(ToDateContract).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionDateState>> ListDatesForBindingAsync(
        string bindingId, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates WHERE BindingId = {0} ORDER BY BusinessDate;",
            bindingId).ToListAsync(ct);
        return rows.Select(ToDateContract).ToArray();
    }

    public async ValueTask<CollectionDatePage> ListDatesPageAsync(
        CollectionDateFilter filter, CancellationToken ct = default)
    {
        ArgumentNullException.ThrowIfNull(filter);
        var bindingId = string.IsNullOrWhiteSpace(filter.BindingId) ? null : filter.BindingId;
        var from = filter.From?.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        var to = filter.To?.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        var status = string.IsNullOrWhiteSpace(filter.Status) ? null : filter.Status;
        var limit = Math.Clamp(filter.Limit, 1, 500);
        var offset = Math.Max(0, filter.Offset);
        await using var db = _db();
        var total = await db.Database.SqlQuery<CountRow>(
            $"""
            SELECT COUNT(*) AS Value FROM CollectionDates
             WHERE ({bindingId} IS NULL OR BindingId = {bindingId})
               AND ({from} IS NULL OR BusinessDate >= {from})
               AND ({to} IS NULL OR BusinessDate <= {to})
               AND ({status} IS NULL OR Status = {status})
            """).SingleAsync(ct);
        var rows = await db.Database.SqlQuery<DateRow>(
            $"""
            SELECT * FROM CollectionDates
             WHERE ({bindingId} IS NULL OR BindingId = {bindingId})
               AND ({from} IS NULL OR BusinessDate >= {from})
               AND ({to} IS NULL OR BusinessDate <= {to})
               AND ({status} IS NULL OR Status = {status})
             ORDER BY BusinessDate DESC, BindingId
             LIMIT {limit} OFFSET {offset}
            """).ToListAsync(ct);
        return new CollectionDatePage(total.Value, rows.Select(ToDateContract).ToArray());
    }

    public async ValueTask<CollectionDateState?> GetDateStateAsync(string id, CancellationToken ct = default)
    {
        await using var db = _db();
        var row = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates WHERE Id = {0}", id).SingleOrDefaultAsync(ct);
        return row is null ? null : ToDateContract(row);
    }

    public async ValueTask<CollectionDateState?> ClaimDateAsync(
        string bindingId, DateOnly date, string runId, TimeSpan lease, CancellationToken ct = default)
    {
        var id = $"{bindingId}|{date:yyyy-MM-dd}";
        var token = $"cd-{Guid.NewGuid():N}";
        var now = DateTimeOffset.UtcNow;
        await using var db = _db();
        await Exec(db,
            """
            INSERT OR IGNORE INTO CollectionDates
                (Id, BindingId, BusinessDate, Status, Attempts, CreatedAt, UpdatedAt)
            VALUES ({0}, {1}, {2}, {3}, 0, {4}, {4});
            """,
            id, bindingId, date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
            CollectionDateStatus.Pending, now.ToString("O"), ct);
        var rows = await Exec(db,
            """
            UPDATE CollectionDates
               SET Status = {0}, Attempts = Attempts + 1, ClaimToken = {1},
                   LeaseExpiresAt = {2}, LastRunId = {3}, Error = NULL, UpdatedAt = {4}
             WHERE Id = {5} AND
                   (Status IN ({6}, {7}, {8}) OR
                    (Status IN ({9}, {11}) AND
                     (LeaseExpiresAt IS NULL OR LeaseExpiresAt < {10})));
            """,
            CollectionDateStatus.Running, token, now.Add(lease).ToString("O"), runId,
            now.ToString("O"), id, CollectionDateStatus.Pending, CollectionDateStatus.Failed,
            CollectionDateStatus.Interrupted, CollectionDateStatus.Running,
            now.ToString("O"), CollectionDateStatus.NoData, ct);
        if (rows != 1) return null;
        await Exec(db,
            "UPDATE CollectionDateCorrections SET Status = 'Reprocessing', RunId = {0} " +
            "WHERE BindingId = {1} AND BusinessDate = {2} " +
            "AND Status IN ('Detected', 'RetryRequired');",
            runId, bindingId, date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture), ct);
        // Read the claimed row back: Attempts (and the lease) are owned by the
        // database, not by the caller's arithmetic. A competing claim that
        // replaced our token must not be reported as ours.
        var claimed = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates WHERE Id = {0}", id).SingleOrDefaultAsync(ct);
        return claimed is not null &&
               string.Equals(claimed.ClaimToken, token, StringComparison.Ordinal)
            ? ToDateContract(claimed)
            : null;
    }

    public async ValueTask CompleteDateAsync(
        string id, string token, string status, int files, string? error,
        CancellationToken ct = default, string? runId = null)
    {
        if (status is not (CollectionDateStatus.Succeeded or CollectionDateStatus.NoData or
                           CollectionDateStatus.Failed or CollectionDateStatus.Interrupted or
                           CollectionDateStatus.Maintenance))
            throw new ArgumentException($"invalid business-date status '{status}'", nameof(status));
        await using var db = _db();
        // NoData stays as an auditable terminal-expected row. The user can
        // reopen it when a late file arrives instead of retrying every day.
        await Exec(db,
            """
            UPDATE CollectionDates
               SET Status = {0}, Files = {1}, Error = {2}, ClaimToken = NULL,
                   LeaseExpiresAt = NULL, UpdatedAt = {3},
                   LastRunId = COALESCE({6}, LastRunId)
             WHERE Id = {4} AND ClaimToken = {5};
            """,
            new object[]
            {
                status, files, SensitiveDataRedactor.Redact(error),
                DateTimeOffset.UtcNow.ToString("O"), id, token, runId!, ct,
            });
        if (runId is not null)
        {
            var correctionStatus = status == CollectionDateStatus.Succeeded
                ? "Reprocessed" : "RetryRequired";
            await Exec(db,
                "UPDATE CollectionDateCorrections SET Status = {0}, RunId = {1} " +
                "WHERE BindingId = (SELECT BindingId FROM CollectionDates WHERE Id = {2}) " +
                "AND BusinessDate = (SELECT BusinessDate FROM CollectionDates WHERE Id = {2}) " +
                "AND Status = 'Reprocessing';",
                correctionStatus, runId, id, ct);
        }
    }

    public async ValueTask<CollectionDateState> MarkDateMaintenanceAsync(
        string bindingId, DateOnly date, string reason, CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(bindingId);
        var id = $"{bindingId}|{date:yyyy-MM-dd}";
        var moment = DateTimeOffset.UtcNow;
        var now = moment.ToString("O", CultureInfo.InvariantCulture);
        await using var db = _db();
        var existing = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates WHERE Id = {0}", id).SingleOrDefaultAsync(ct);
        // A succeeded date is audit history, not a maintenance day to overwrite.
        if (existing is not null && existing.Status == CollectionDateStatus.Succeeded)
            return ToDateContract(existing);
        if (existing is not null && LeaseActive(existing, moment))
            throw new InvalidOperationException(
                $"business date '{date:yyyy-MM-dd}' is actively claimed; maintenance cannot be marked");
        await Exec(db,
            """
            INSERT OR IGNORE INTO CollectionDates
                (Id, BindingId, BusinessDate, Status, Attempts, CreatedAt, UpdatedAt)
            VALUES ({0}, {1}, {2}, {3}, 0, {4}, {4});
            """,
            id, bindingId, date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
            CollectionDateStatus.Pending, now, ct);
        await Exec(db,
            """
            UPDATE CollectionDates
               SET Status = {0}, ClaimToken = NULL, LeaseExpiresAt = NULL,
                   Error = {1}, UpdatedAt = {2}
             WHERE Id = {3} AND Status <> {4}
               AND (ClaimToken IS NULL OR LeaseExpiresAt IS NULL OR LeaseExpiresAt <= {5});
            """,
            CollectionDateStatus.Maintenance, SensitiveDataRedactor.Redact(reason), now, id,
            CollectionDateStatus.Succeeded, now, ct);
        var row = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates WHERE Id = {0}", id).SingleAsync(ct);
        return ToDateContract(row);
    }

    public async ValueTask<CollectionDateState?> ReopenDateAsync(
        string bindingId, DateOnly date, CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(bindingId);
        var id = $"{bindingId}|{date:yyyy-MM-dd}";
        var moment = DateTimeOffset.UtcNow;
        var now = moment.ToString("O", CultureInfo.InvariantCulture);
        await using var db = _db();
        var existing = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates WHERE Id = {0}", id).SingleOrDefaultAsync(ct);
        if (existing is not null && LeaseActive(existing, moment))
            throw new InvalidOperationException(
                $"business date '{date:yyyy-MM-dd}' is actively claimed; reopen is not allowed");
        var updated = await Exec(db,
            """
            UPDATE CollectionDates
               SET Status = {0}, ClaimToken = NULL, LeaseExpiresAt = NULL,
                   Error = '', UpdatedAt = {1}
             WHERE Id = {2}
               AND Status <> {4}
               AND (ClaimToken IS NULL OR LeaseExpiresAt IS NULL OR LeaseExpiresAt <= {3});
            """,
            CollectionDateStatus.Pending, now, id, now, CollectionDateStatus.Succeeded, ct);
        if (updated == 0)
        {
            await Exec(db,
                """
                INSERT OR IGNORE INTO CollectionDates
                    (Id, BindingId, BusinessDate, Status, Attempts, CreatedAt, UpdatedAt)
                VALUES ({0}, {1}, {2}, {3}, 0, {4}, {4});
                """,
                id, bindingId, date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
                CollectionDateStatus.Pending, now, ct);
        }
        var row = await db.Database.SqlQueryRaw<DateRow>(
            "SELECT * FROM CollectionDates WHERE Id = {0}", id).SingleOrDefaultAsync(ct);
        if (row is not null && LeaseActive(row, moment))
            throw new InvalidOperationException(
                $"business date '{date:yyyy-MM-dd}' became actively claimed during reopen");
        return row is null ? null : ToDateContract(row);
    }

    public async ValueTask<bool> ReopenCorrectedDateAsync(
        string bindingId, DateOnly date, string resourceId, string relativePath,
        string previousIdentityKey, string currentIdentityKey,
        DateTimeOffset detectedAtUtc, CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(bindingId);
        ArgumentException.ThrowIfNullOrWhiteSpace(resourceId);
        ArgumentException.ThrowIfNullOrWhiteSpace(relativePath);
        if (string.Equals(previousIdentityKey, currentIdentityKey, StringComparison.Ordinal)) return false;
        var id = $"{bindingId}|{date:yyyy-MM-dd}";
        await using var db = _db();
        await using var transaction = await db.Database.BeginTransactionAsync(ct);
        var changed = await Exec(db,
            "UPDATE CollectionDates SET Status = {0}, ClaimToken = NULL, LeaseExpiresAt = NULL, " +
            "Error = {1}, UpdatedAt = {2}, LastSourceProbeAtUtc = {2} " +
            "WHERE Id = {3} AND Status = {4} AND " +
            "(ClaimToken IS NULL OR LeaseExpiresAt IS NULL OR LeaseExpiresAt <= {2});",
            CollectionDateStatus.Pending, "same-path content correction detected; automatic reprocessing queued",
            detectedAtUtc.ToUniversalTime().ToString("O", CultureInfo.InvariantCulture), id,
            CollectionDateStatus.Succeeded, ct);
        if (changed != 1)
        {
            await transaction.RollbackAsync(ct);
            return false;
        }
        await Exec(db,
            "INSERT OR IGNORE INTO CollectionDateCorrections " +
            "(Id, BindingId, BusinessDate, ResourceId, RelativePath, PreviousIdentityKey, " +
            "CurrentIdentityKey, Status, DetectedAtUtc, RunId) " +
            "VALUES ({0}, {1}, {2}, {3}, {4}, {5}, {6}, 'Detected', {7}, NULL);",
            $"correction-{Guid.NewGuid():N}", bindingId,
            date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture), resourceId,
            SensitiveDataRedactor.Redact(relativePath),
            SensitiveDataRedactor.Redact(previousIdentityKey),
            SensitiveDataRedactor.Redact(currentIdentityKey),
            detectedAtUtc.ToUniversalTime().ToString("O", CultureInfo.InvariantCulture), ct);
        await transaction.CommitAsync(ct);
        return true;
    }

    public async ValueTask MarkDateSourceProbedAsync(
        string id, DateTimeOffset probedAtUtc, CancellationToken ct = default)
    {
        await using var db = _db();
        await Exec(db,
            "UPDATE CollectionDates SET LastSourceProbeAtUtc = {0} " +
            "WHERE Id = {1} AND Status = {2};",
            probedAtUtc.ToUniversalTime().ToString("O", CultureInfo.InvariantCulture),
            id, CollectionDateStatus.Succeeded, ct);
    }

    public async ValueTask<IReadOnlyList<CollectionDateCorrection>> ListDateCorrectionsAsync(
        string? bindingId = null, int limit = 100, CancellationToken ct = default)
    {
        var binding = string.IsNullOrWhiteSpace(bindingId) ? null : bindingId;
        await using var db = _db();
        var boundedLimit = Math.Clamp(limit, 1, 500);
        var rows = await db.Database.SqlQuery<CorrectionRow>($"""
            SELECT * FROM CollectionDateCorrections
             WHERE ({binding} IS NULL OR BindingId = {binding})
             ORDER BY DetectedAtUtc DESC
             LIMIT {boundedLimit}
            """).ToListAsync(ct);
        return rows.Select(row => new CollectionDateCorrection(
            row.Id, row.BindingId,
            DateOnly.Parse(row.BusinessDate, CultureInfo.InvariantCulture), row.ResourceId,
            row.RelativePath, row.PreviousIdentityKey, row.CurrentIdentityKey, row.Status,
            DateTimeOffset.Parse(row.DetectedAtUtc, CultureInfo.InvariantCulture), row.RunId)).ToArray();
    }

    public async ValueTask<IReadOnlyList<CollectionDateCorrection>> ListOpenDateCorrectionsAsync(
        string bindingId, CancellationToken ct = default)
    {
        await using var db = _db();
        var rows = await db.Database.SqlQuery<CorrectionRow>($"""
            SELECT * FROM CollectionDateCorrections
             WHERE BindingId = {bindingId}
               AND Status IN ('Detected', 'Reprocessing', 'RetryRequired')
             ORDER BY BusinessDate, DetectedAtUtc
            """).ToListAsync(ct);
        return rows.Select(row => new CollectionDateCorrection(
            row.Id, row.BindingId,
            DateOnly.Parse(row.BusinessDate, CultureInfo.InvariantCulture), row.ResourceId,
            row.RelativePath, row.PreviousIdentityKey, row.CurrentIdentityKey, row.Status,
            DateTimeOffset.Parse(row.DetectedAtUtc, CultureInfo.InvariantCulture), row.RunId)).ToArray();
    }

    private static bool LeaseActive(DateRow row, DateTimeOffset now) =>
        !string.IsNullOrWhiteSpace(row.ClaimToken) &&
        !string.IsNullOrWhiteSpace(row.LeaseExpiresAt) &&
        DateTimeOffset.TryParse(row.LeaseExpiresAt, CultureInfo.InvariantCulture,
            DateTimeStyles.None, out var expiry) && expiry > now;

    private static CollectionDateState ToDateContract(DateRow row) => new(
        row.Id, row.BindingId, DateOnly.Parse(row.BusinessDate, CultureInfo.InvariantCulture),
        row.Status, row.Attempts, row.ClaimToken,
        string.IsNullOrWhiteSpace(row.LeaseExpiresAt)
            ? null : DateTimeOffset.Parse(row.LeaseExpiresAt, CultureInfo.InvariantCulture),
        row.LastRunId, row.Files, row.Error,
        string.IsNullOrWhiteSpace(row.UpdatedAt)
            ? null : DateTimeOffset.Parse(row.UpdatedAt, CultureInfo.InvariantCulture),
        string.IsNullOrWhiteSpace(row.LastSourceProbeAtUtc)
            ? null : DateTimeOffset.Parse(row.LastSourceProbeAtUtc, CultureInfo.InvariantCulture));

    private sealed class CountRow { public int Value { get; set; } }

    private sealed class DiagnosticRow
    {
        public string Category { get; set; } = "";
        public string Key { get; set; } = "";
        public string Payload { get; set; } = "";
        public string UpdatedAtUtc { get; set; } = "";
    }

    private static DateTimeOffset? ParseDate(string? value) => string.IsNullOrEmpty(value)
        ? null
        : DateTimeOffset.Parse(value, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind);

    private sealed class RunPageRow
    {
        public string Id { get; set; } = "";
        public string WorkflowId { get; set; } = "";
        public string StartedAt { get; set; } = "";
        public string Status { get; set; } = "";
        public string? Error { get; set; }
        public string? FinishedAt { get; set; }
        public string? InstanceId { get; set; }
        public string? BindingId { get; set; }
        public string? MachineId { get; set; }
        public string? BusinessDates { get; set; }
    }

    private sealed class FilePageRow
    {
        public string Id { get; set; } = "";
        public string CollectionId { get; set; } = "";
        public string ResourceId { get; set; } = "";
        public string IdentityKey { get; set; } = "";
        public string RelativePath { get; set; } = "";
        public long Length { get; set; }
        public string LastWriteUtc { get; set; } = "";
        public string ContentHash { get; set; } = "";
        public string SourceDate { get; set; } = "";
        public string CollectedAt { get; set; } = "";
        public string Status { get; set; } = "";
        public string? SnapshotPath { get; set; }
        public long ParsedRows { get; set; }
    }

    private sealed class DateRow
    {
        public string Id { get; set; } = "";
        public string BindingId { get; set; } = "";
        public string BusinessDate { get; set; } = "";
        public string Status { get; set; } = "";
        public int Attempts { get; set; }
        public string? ClaimToken { get; set; }
        public string? LeaseExpiresAt { get; set; }
        public string? LastRunId { get; set; }
        public int Files { get; set; }
        public string? Error { get; set; }
        public string UpdatedAt { get; set; } = "";
        public string? LastSourceProbeAtUtc { get; set; }
    }

    private sealed class CorrectionRow
    {
        public string Id { get; set; } = "";
        public string BindingId { get; set; } = "";
        public string BusinessDate { get; set; } = "";
        public string ResourceId { get; set; } = "";
        public string RelativePath { get; set; } = "";
        public string PreviousIdentityKey { get; set; } = "";
        public string CurrentIdentityKey { get; set; } = "";
        public string Status { get; set; } = "";
        public string DetectedAtUtc { get; set; } = "";
        public string? RunId { get; set; }
    }

    private static Task<int> Exec(IndustrialDbContext db, string sql, params object[] parameters)
    {
        var ct = parameters.OfType<CancellationToken>().FirstOrDefault();
        var args = parameters.Where(parameter => parameter is not CancellationToken).ToArray();
        return db.Database.ExecuteSqlRawAsync(sql, args, ct);
    }

    private static async ValueTask AttachRunDeliveryAsync(
        IndustrialDbContext db, string runId, string deliveryId, string status,
        string? claimToken, CancellationToken ct)
    {
        var row = await db.CollectionRunDeliveries
            .SingleOrDefaultAsync(x => x.RunId == runId && x.DeliveryId == deliveryId, ct);
        if (row is null)
        {
            db.CollectionRunDeliveries.Add(new CollectionRunDeliveryEntity
            {
                RunId = runId,
                DeliveryId = deliveryId,
                Status = status,
                ClaimToken = claimToken,
                CreatedAt = DateTimeOffset.UtcNow,
            });
        }
        else
        {
            row.Status = status;
            row.ClaimToken = claimToken;
        }
        await db.SaveChangesAsync(ct);
    }

    private static async ValueTask RollUpFileAsync(
        IndustrialDbContext db, string collectionFileId, CancellationToken ct)
    {
        var statuses = await db.FileDeliveries.AsNoTracking()
            .Where(row => row.CollectionFileId == collectionFileId)
            .Select(row => row.Status)
            .ToListAsync(ct);
        if (statuses.Count == 0) return;
        var status = statuses.All(value => value == CollectionStatus.Succeeded)
            ? CollectionStatus.Succeeded
            : CollectionStatus.PartialFailure;
        await Exec(db,
            "UPDATE CollectionFiles SET Status = {0} WHERE Id = {1}", status, collectionFileId, ct);
    }

    private static CollectionRun ToContract(CollectionRunEntity entity) =>
        new(entity.Id, entity.WorkflowId, entity.StartedAt, entity.Status, entity.Error,
            entity.FinishedAt, entity.InstanceId, entity.BindingId, entity.MachineId,
            entity.BusinessDates);

    private static CollectionFile ToContract(CollectionFileEntity entity) =>
        new(entity.Id, entity.CollectionId,
            new FileIdentity(entity.IdentityKey, entity.RelativePath, entity.Length,
                entity.LastWriteUtc, entity.ContentHash, entity.ResourceId),
            entity.SourceDate, entity.CollectedAt, entity.Status, entity.SnapshotPath,
            entity.ParsedRows);

    private static FileDelivery ToContract(FileDeliveryEntity entity) =>
        new(entity.Id, entity.CollectionFileId, entity.TargetId, entity.Status,
            entity.Attempts, entity.Error, entity.IdempotencyKey,
            entity.Records, entity.TargetKind, entity.ClaimedAt,
            entity.ClaimToken, entity.LeaseExpiresAt, entity.Error,
            entity.Accepted, entity.Rejected, entity.Warnings, entity.StatisticsJson,
            entity.LastAttemptRunId);
}
