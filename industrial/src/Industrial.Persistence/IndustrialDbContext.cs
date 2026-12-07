using System.Collections.Concurrent;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Persistence;

/// <summary>Business data authority. Plugin installation/runtime state stays in
/// Cordis; this context owns only industrial resources, credentials, workflow
/// definitions and collection ledger rows.</summary>
public sealed class IndustrialDbContext : DbContext
{
    public IndustrialDbContext(DbContextOptions<IndustrialDbContext> options) : base(options) { }

    public DbSet<ResourceEntity> Resources => Set<ResourceEntity>();
    public DbSet<MachineEntity> Machines => Set<MachineEntity>();
    public DbSet<CredentialEntity> Credentials => Set<CredentialEntity>();
    public DbSet<WorkflowEntity> Workflows => Set<WorkflowEntity>();
    public DbSet<CollectionRunEntity> CollectionRuns => Set<CollectionRunEntity>();
    public DbSet<CollectionFileEntity> CollectionFiles => Set<CollectionFileEntity>();
    public DbSet<FileDeliveryEntity> FileDeliveries => Set<FileDeliveryEntity>();
    public DbSet<CollectionRunDeliveryEntity> CollectionRunDeliveries => Set<CollectionRunDeliveryEntity>();
    public DbSet<FileCheckEntity> FileChecks => Set<FileCheckEntity>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<ResourceEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Version).IsConcurrencyToken();
            entity.HasIndex(x => x.Type);
        });

        model.Entity<MachineEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => x.Enabled);
        });

        model.Entity<CredentialEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Version).IsConcurrencyToken();
        });

        model.Entity<WorkflowEntity>(entity =>
        {
            entity.HasKey(x => new { x.WorkflowId, x.Version, x.Kind });
            entity.HasIndex(x => x.WorkflowId).IsUnique().HasFilter("\"IsPublished\" = 1");
        });

        model.Entity<CollectionRunEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => x.WorkflowId);
            entity.HasIndex(x => x.InstanceId);
            entity.HasIndex(x => x.BindingId);
            entity.HasIndex(x => x.StartedAt);
        });

        model.Entity<CollectionRunEntity>(entity =>
        {
            entity.Property(x => x.Version).IsConcurrencyToken();
        });

        model.Entity<CollectionFileEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => new { x.ResourceId, x.IdentityKey }).IsUnique();
            entity.HasIndex(x => x.CollectionId);
            entity.Property(x => x.Version).IsConcurrencyToken();
        });

        model.Entity<FileDeliveryEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => new { x.CollectionFileId, x.TargetId }).IsUnique();
            entity.HasIndex(x => x.IdempotencyKey);
            entity.HasIndex(x => new { x.Status, x.LeaseExpiresAtUnixMs });
            entity.HasIndex(x => x.ClaimToken).IsUnique();
            entity.Property(x => x.Version).IsConcurrencyToken();
        });

        model.Entity<CollectionRunDeliveryEntity>(entity =>
        {
            entity.HasKey(x => new { x.RunId, x.DeliveryId });
            entity.HasIndex(x => x.DeliveryId);
        });

        model.Entity<FileCheckEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => new { x.CollectionFileId, x.TargetId }).IsUnique();
            entity.HasIndex(x => x.RunId);
            entity.HasIndex(x => new { x.SourceDate, x.Status });
        });
    }
}

public sealed class ResourceEntity
{
    public string Id { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Provider { get; set; } = string.Empty;
    public string ConfigurationJson { get; set; } = string.Empty;
    public string? CredentialId { get; set; }
    public string? MachineId { get; set; }
    public long Version { get; set; }
    public bool Enabled { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}

public sealed class MachineEntity
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Endpoint { get; set; } = string.Empty;
    public string? CredentialId { get; set; }
    public bool Enabled { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
    public string? Group { get; set; }
}

public sealed class CredentialEntity
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Kind { get; set; } = string.Empty;
    public byte[] Ciphertext { get; set; } = [];
    public byte[] Nonce { get; set; } = [];
    public byte[] Tag { get; set; } = [];
    public long Version { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}

public sealed class WorkflowEntity
{
    public string WorkflowId { get; set; } = string.Empty;
    public int Version { get; set; }
    public string Kind { get; set; } = "Draft";
    public string DefinitionJson { get; set; } = string.Empty;
    public bool IsPublished { get; set; }
    public string? ElsaDefinitionJson { get; set; }
    public DateTimeOffset? PublishedAt { get; set; }
}

public sealed class CollectionRunEntity
{
    public string Id { get; set; } = string.Empty;
    public string WorkflowId { get; set; } = string.Empty;
    public DateTimeOffset StartedAt { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? Error { get; set; }
    public DateTimeOffset? FinishedAt { get; set; }
    public long Version { get; set; }
    /// <summary>The Elsa instance that produced this run. Retry resolves the
    /// original instance through this field instead of guessing by instance id
    /// string order.</summary>
    public string? InstanceId { get; set; }
    public string? DefinitionJson { get; set; }
    public string? BindingId { get; set; }
    public string? MachineId { get; set; }
    public string? BusinessDates { get; set; }
}

public sealed class CollectionFileEntity
{
    public string Id { get; set; } = string.Empty;
    public string CollectionId { get; set; } = string.Empty;
    public string ResourceId { get; set; } = string.Empty;
    public string IdentityKey { get; set; } = string.Empty;
    public string RelativePath { get; set; } = string.Empty;
    public long Length { get; set; }
    public DateTimeOffset LastWriteUtc { get; set; }
    public string ContentHash { get; set; } = string.Empty;
    public DateTimeOffset SourceDate { get; set; }
    public DateTimeOffset CollectedAt { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? SnapshotPath { get; set; }
    public long ParsedRows { get; set; }
    public long Version { get; set; }
}

public sealed class FileDeliveryEntity
{
    public string Id { get; set; } = string.Empty;
    public string CollectionFileId { get; set; } = string.Empty;
    public string TargetId { get; set; } = string.Empty;
    public string TargetKind { get; set; } = "record";
    public string Status { get; set; } = string.Empty;
    public int Attempts { get; set; }
    public int Records { get; set; }
    public string? Error { get; set; }
    public DateTimeOffset? ClaimedAt { get; set; }
    public string? ClaimToken { get; set; }
    /// <summary>The run that most recently actually attempted this delivery.
    /// Retry follows this field, not the historical run association set.</summary>
    public string? LastAttemptRunId { get; set; }
    public DateTimeOffset? LeaseExpiresAt { get; set; }
    public long LeaseExpiresAtUnixMs { get; set; }
    public string IdempotencyKey { get; set; } = string.Empty;
    public int Accepted { get; set; }
    public int Rejected { get; set; }
    public int Warnings { get; set; }
    public string? StatisticsJson { get; set; }
    public long Version { get; set; }
}

public sealed class CollectionRunDeliveryEntity
{
    public string RunId { get; set; } = string.Empty;
    public string DeliveryId { get; set; } = string.Empty;
    public string Status { get; set; } = "Considered";
    public string? ClaimToken { get; set; }
    public string? LastError { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
}

/// <summary>Latest file-versus-sink verdict per (file, target). Check history
/// is observation data, not a work item; it never drives retry or status.</summary>
public sealed class FileCheckEntity
{
    public string Id { get; set; } = string.Empty;
    public string RunId { get; set; } = string.Empty;
    public string CollectionFileId { get; set; } = string.Empty;
    public string TargetId { get; set; } = string.Empty;
    public string ResourceId { get; set; } = string.Empty;
    public string SourceDate { get; set; } = string.Empty;
    public string IdentityKey { get; set; } = string.Empty;
    public string RelativePath { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public long FileRows { get; set; }
    public long ParsedRows { get; set; }
    public long DatabaseRows { get; set; }
    public int FileColumns { get; set; }
    public int StoredColumns { get; set; }
    public long RaggedRows { get; set; }
    public string UnmappedJson { get; set; } = "[]";
    public string Note { get; set; } = string.Empty;
    public DateTimeOffset CheckedAt { get; set; }
}

/// <summary>Delivery target database. Kept separate from the collection ledger
/// so business rows and processing state have different authorities.</summary>
public sealed class StageOutputEntity
{
    public string Id { get; set; } = string.Empty;
    public string InstanceId { get; set; } = string.Empty;
    public string NodeId { get; set; } = string.Empty;
    public string Kind { get; set; } = string.Empty;
    public string Fingerprint { get; set; } = string.Empty;
    public string PayloadJson { get; set; } = string.Empty;
    public DateTimeOffset CommittedAt { get; set; }
}

public sealed class IndustrialStageDbContext : DbContext
{
    public IndustrialStageDbContext(DbContextOptions<IndustrialStageDbContext> options) : base(options) { }

    public DbSet<StageOutputEntity> StageOutputs => Set<StageOutputEntity>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<StageOutputEntity>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => new { x.InstanceId, x.NodeId }).IsUnique();
        });
    }
}

public sealed class IndustrialTargetDbContext : DbContext
{
    public IndustrialTargetDbContext(DbContextOptions<IndustrialTargetDbContext> options) : base(options) { }

    public DbSet<TargetRecordEntity> Records => Set<TargetRecordEntity>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<TargetRecordEntity>(entity =>
        {
            entity.ToTable("records");
            entity.HasKey(x => new { x.SourceId, x.CollectionDate, x.FileId, x.RowNumber });
            entity.Property(x => x.SourceId).HasColumnName("source_id");
            entity.Property(x => x.CollectionDate).HasColumnName("collection_date");
            entity.Property(x => x.FileId).HasColumnName("file_id");
            entity.Property(x => x.RowNumber).HasColumnName("row_number");
            entity.HasIndex(x => x.CollectionDate);
            entity.HasIndex(x => x.FileId);
        });
    }
}

public sealed class TargetRecordEntity
{
    public string SourceId { get; set; } = string.Empty;
    public DateOnly CollectionDate { get; set; }
    public string FileId { get; set; } = string.Empty;
    public long RowNumber { get; set; }
}

public static class IndustrialStore
{
    // EnsureCreated/Migrate and the additive ALTER pass are not concurrency
    // safe when several capability callers open a brand-new ledger at once.
    // Serialize initialization per database path; returned contexts stay
    // independent and can be used concurrently after creation.
    private static readonly ConcurrentDictionary<string, object> InitializationGates =
        new(StringComparer.OrdinalIgnoreCase);

    // The schema pass is dozens of DDL statements. It runs ONCE per database
    // per process: replaying it for every ledger context made each query pay
    // for the whole schema behind the initialization lock. A database file
    // that disappears (a new test root, an operator) is initialized again.
    private static readonly ConcurrentDictionary<string, DbContextOptions<IndustrialDbContext>>
        LedgerOptions = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentDictionary<string, DbContextOptions<IndustrialStageDbContext>>
        StageOptions = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentDictionary<string, DbContextOptions<IndustrialTargetDbContext>>
        TargetOptions = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentDictionary<string, byte> Initialized =
        new(StringComparer.OrdinalIgnoreCase);

    public static IndustrialDbContext Create(string databasePath)
    {
        var path = Prepare(databasePath);
        var options = LedgerOptions.GetOrAdd(path, static path => Options<IndustrialDbContext>(path, true));
        if (IsInitialized(path)) return new IndustrialDbContext(options);
        lock (InitializationGates.GetOrAdd(path, _ => new object()))
        {
            var context = new IndustrialDbContext(options);
            if (IsInitialized(path)) return context;
            // A ledger from an earlier version has the tables but may have no
            // migration history: EnsureCreated leaves it alone and the ALTER
            // pass below adds the newer columns. Anything else (a new file, or
            // a file that never held a ledger) gets the migrations.
            if (TableExists(context, "CollectionRuns"))
            {
                context.Database.EnsureCreated();
            }
            else
            {
                context.Database.Migrate();
            }
            EnsureScheduleFireTable(context);
            EnsureRuntimeDiagnosticsTable(context);
            EnsureConfigurationTables(context);
            // Migrations and EnsureCreated both predate several ledger columns.
            // UpgradeLedgerSchema is idempotent (duplicate-column errors are
            // ignored), so fresh and legacy files must converge on one shape.
            UpgradeLedgerSchema(context);
            EnableWriteAheadLogging(context);
            Initialized.TryAdd(path, 0);
            return context;
        }
    }

    public static IndustrialStageDbContext CreateStages(string root)
    {
        var path = Prepare(Path.Combine(root, "industrial-stages.db"));
        var options = StageOptions.GetOrAdd(path, static path => Options<IndustrialStageDbContext>(path, false));
        if (IsInitialized(path)) return new IndustrialStageDbContext(options);
        lock (InitializationGates.GetOrAdd(path, _ => new object()))
        {
            var context = new IndustrialStageDbContext(options);
            if (IsInitialized(path)) return context;
            context.Database.Migrate();
            EnableWriteAheadLogging(context);
            Initialized.TryAdd(path, 0);
            return context;
        }
    }

    public static IndustrialTargetDbContext CreateTarget(string databasePath)
    {
        var path = Prepare(databasePath);
        var options = TargetOptions.GetOrAdd(path, static path => Options<IndustrialTargetDbContext>(path, true));
        if (IsInitialized(path)) return new IndustrialTargetDbContext(options);
        lock (InitializationGates.GetOrAdd(path, _ => new object()))
        {
            var context = new IndustrialTargetDbContext(options);
            if (IsInitialized(path)) return context;
            // The collector sink creates the same physical table without EF's
            // migration history. Migrating afterwards would try to CREATE it again.
            if (!TableExists(context, "records")) context.Database.Migrate();
            // A target belongs to the operator: it may live on a share or be
            // read by other tools, so its journal mode is left alone.
            Initialized.TryAdd(path, 0);
            return context;
        }
    }

    private static bool IsInitialized(string path) => Initialized.ContainsKey(path) && File.Exists(path);

    private static string Prepare(string databasePath)
    {
        var path = Path.GetFullPath(databasePath);
        var directory = Path.GetDirectoryName(path);
        if (!string.IsNullOrEmpty(directory))
        {
            Directory.CreateDirectory(directory);
        }
        return path;
    }

    private static DbContextOptions<TContext> Options<TContext>(string path, bool ignorePendingModelChanges)
        where TContext : DbContext
    {
        var builder = new DbContextOptionsBuilder<TContext>()
            .UseSqlite($"Data Source={path};Pooling=False", sql => sql.MigrationsAssembly("Industrial.Persistence"));
        if (ignorePendingModelChanges)
            builder.ConfigureWarnings(warnings => warnings.Ignore(
                Microsoft.EntityFrameworkCore.Diagnostics.RelationalEventId.PendingModelChangesWarning));
        return builder.Options;
    }

    /// <summary>Write-ahead logging for a database the product owns (ledger,
    /// stages, Elsa instances). WAL lets the console read while a collection
    /// writes; in rollback-journal mode one blocked the other behind the busy
    /// timeout. The mode is stored in the file, so it is set once. A database
    /// that is locked or read-only keeps the rollback journal.</summary>
    private static void EnableWriteAheadLogging(DbContext context)
    {
        var connection = context.Database.GetDbConnection();
        var opened = connection.State != System.Data.ConnectionState.Open;
        if (opened) connection.Open();
        try
        {
            using var command = connection.CreateCommand();
            command.CommandText = "PRAGMA journal_mode=WAL;";
            command.ExecuteScalar();
        }
        catch (Microsoft.Data.Sqlite.SqliteException)
        {
            // Not fatal: the database stays in rollback-journal mode.
        }
        finally
        {
            if (opened) connection.Close();
        }
    }

    private static void EnsureRuntimeDiagnosticsTable(IndustrialDbContext context)
    {
        // Query-facing diagnostics are ledger data: a restarted host must still
        // be able to answer what the previous process last saw.
        Execute(context, """
            CREATE TABLE IF NOT EXISTS RuntimeDiagnostics (
                Category TEXT NOT NULL,
                Key TEXT NOT NULL,
                Payload TEXT NOT NULL,
                UpdatedAtUtc TEXT NOT NULL,
                PRIMARY KEY (Category, Key));
            """);
    }

    private static void EnsureScheduleFireTable(IndustrialDbContext context)
    {
        // Read by raw SQL from CollectionLedger; kept outside EF migrations so
        // both fresh and legacy ledger files get the same lifecycle semantics.
        Execute(context, """
            CREATE TABLE IF NOT EXISTS ScheduleFires (
                Key TEXT NOT NULL PRIMARY KEY,
                WorkflowId TEXT NOT NULL,
                Version INTEGER NOT NULL,
                DueAtUtc TEXT NOT NULL,
                FiredAtUtc TEXT NOT NULL,
                Status TEXT NOT NULL DEFAULT 'Pending',
                Attempts INTEGER NOT NULL DEFAULT 0,
                ClaimToken TEXT NULL,
                LeaseExpiresAtUnixMs INTEGER NOT NULL DEFAULT 0,
                Error TEXT NULL,
                FinishedAtUtc TEXT NULL,
                PlannedAtUtc TEXT NULL);
            """);
        Execute(context, """
            CREATE TABLE IF NOT EXISTS CollectionDates (
                Id TEXT NOT NULL PRIMARY KEY,
                BindingId TEXT NOT NULL,
                BusinessDate TEXT NOT NULL,
                Status TEXT NOT NULL DEFAULT 'Pending',
                Attempts INTEGER NOT NULL DEFAULT 0,
                ClaimToken TEXT NULL,
                LeaseExpiresAt TEXT NULL,
                LastRunId TEXT NULL,
                Files INTEGER NOT NULL DEFAULT 0,
                Error TEXT NULL,
                CreatedAt TEXT NOT NULL,
                UpdatedAt TEXT NOT NULL,
                LastSourceProbeAtUtc TEXT NULL);
            CREATE INDEX IF NOT EXISTS IX_CollectionDates_Binding
                ON CollectionDates(BindingId, BusinessDate);
            """);
        // Legacy ledger files created the five-column shape; bring them up to
        // the same lifecycle schema without losing already-fired rows.
        Execute(context, "ALTER TABLE ScheduleFires ADD COLUMN Status TEXT NOT NULL DEFAULT 'Pending';");
        Execute(context, "ALTER TABLE ScheduleFires ADD COLUMN Attempts INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE ScheduleFires ADD COLUMN ClaimToken TEXT NULL;");
        Execute(context, "ALTER TABLE ScheduleFires ADD COLUMN LeaseExpiresAtUnixMs INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE ScheduleFires ADD COLUMN Error TEXT NULL;");
        Execute(context, "ALTER TABLE ScheduleFires ADD COLUMN FinishedAtUtc TEXT NULL;");
        Execute(context, "ALTER TABLE ScheduleFires ADD COLUMN PlannedAtUtc TEXT NULL;");
        // Rows without PlannedAtUtc were claimed by the old at-most-once
        // scheduler; mark them terminal so upgrading never re-executes a fire.
        Execute(context,
            "UPDATE ScheduleFires SET Status = 'Succeeded' WHERE PlannedAtUtc IS NULL OR PlannedAtUtc = '';");
        Execute(context,
            "CREATE INDEX IF NOT EXISTS IX_ScheduleFires_Status_Due ON ScheduleFires(Status, DueAtUtc);");
        Execute(context,
            "CREATE UNIQUE INDEX IF NOT EXISTS IX_ScheduleFires_ClaimToken ON ScheduleFires(ClaimToken) WHERE ClaimToken IS NOT NULL;");
        // Per-version scan position: catch-up starts where this workflow version
        // last looked, so low-frequency cron jobs are not lost after downtime.
        Execute(context, """
            CREATE TABLE IF NOT EXISTS ScheduleCheckpoints (
                WorkflowId TEXT NOT NULL,
                Version INTEGER NOT NULL,
                CheckpointUtc TEXT NOT NULL,
                Skipped INTEGER NOT NULL DEFAULT 0,
                BacklogTruncated INTEGER NOT NULL DEFAULT 0,
                PRIMARY KEY (WorkflowId, Version));
            """);
    }

    private static void EnsureConfigurationTables(IndustrialDbContext context)
    {
        Execute(context, """
            CREATE TABLE IF NOT EXISTS FileProfiles (
                Id TEXT NOT NULL PRIMARY KEY, Name TEXT NOT NULL, Version INTEGER NOT NULL,
                FileNamePattern TEXT NOT NULL, Format TEXT NOT NULL, Delimiter TEXT NOT NULL,
                HasHeader INTEGER NOT NULL, Encoding TEXT NOT NULL, MappingJson TEXT NOT NULL,
                RequiredJson TEXT NOT NULL, Enabled INTEGER NOT NULL,
                DirectoryPattern TEXT NOT NULL DEFAULT '', DatePattern TEXT NOT NULL DEFAULT '',
                Flat INTEGER NOT NULL DEFAULT 0,
                MetadataJson TEXT NOT NULL DEFAULT '[]',
                ReaderJson TEXT NOT NULL DEFAULT '{{}}',
                TargetTable TEXT NOT NULL DEFAULT 'records',
                BusinessGroup TEXT NOT NULL DEFAULT '',
                FileTable TEXT NOT NULL DEFAULT '',
                ColumnsJson TEXT NOT NULL DEFAULT '[]',
                HeaderCheck TEXT NOT NULL DEFAULT 'strict',
                AutoColumns INTEGER NOT NULL DEFAULT 0,
                CreatedAt TEXT NOT NULL, UpdatedAt TEXT NOT NULL);
            """);
        Execute(context, """
            CREATE TABLE IF NOT EXISTS CollectionBindings (
                Id TEXT NOT NULL PRIMARY KEY, Name TEXT NOT NULL, MachineId TEXT NOT NULL,
                WorkflowId TEXT NOT NULL, WorkflowVersion INTEGER NOT NULL,
                FileProfileId TEXT NOT NULL, SourceResourceId TEXT NOT NULL,
                TargetJson TEXT NOT NULL, TriggerJson TEXT NOT NULL,
                ParametersJson TEXT NOT NULL DEFAULT '{{}}', Enabled INTEGER NOT NULL,
                CreatedAt TEXT NOT NULL, UpdatedAt TEXT NOT NULL);
            CREATE UNIQUE INDEX IF NOT EXISTS IX_CollectionBindings_Identity
              ON CollectionBindings(WorkflowId, WorkflowVersion, MachineId, FileProfileId, ParametersJson);
            """);
    }

    private static void UpgradeLedgerSchema(IndustrialDbContext context)
    {
        // EnsureCreated never alters an existing SQLite file. Keep the ledger
        // upgrade idempotent so older local databases keep working.
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN TargetKind TEXT NOT NULL DEFAULT 'record';");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN Records INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN IdempotencyKey TEXT NOT NULL DEFAULT '';");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN Version INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN ClaimedAt TEXT NULL;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN ClaimToken TEXT NULL;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN LeaseExpiresAt TEXT NULL;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN LeaseExpiresAtUnixMs INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN Accepted INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN Rejected INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN Warnings INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN StatisticsJson TEXT NULL;");
        Execute(context, """
            CREATE TABLE IF NOT EXISTS MaintenanceLocks (
                Name TEXT NOT NULL PRIMARY KEY,
                Token TEXT NOT NULL,
                ExpiresAt TEXT NOT NULL,
                UpdatedAt TEXT NOT NULL);
            """);
        Execute(context, "ALTER TABLE CollectionRuns ADD COLUMN BindingId TEXT NULL;");
        Execute(context, "ALTER TABLE CollectionRuns ADD COLUMN MachineId TEXT NULL;");
        Execute(context, "ALTER TABLE CollectionRuns ADD COLUMN BusinessDates TEXT NULL;");
        Execute(context, "CREATE INDEX IF NOT EXISTS IX_CollectionRuns_Binding ON CollectionRuns(BindingId);");
        Execute(context, "CREATE INDEX IF NOT EXISTS IX_CollectionRuns_StartedAt ON CollectionRuns(StartedAt);");
        Execute(context, "ALTER TABLE CollectionDates ADD COLUMN LastSourceProbeAtUtc TEXT NULL;");
        Execute(context, """
            CREATE TABLE IF NOT EXISTS CollectionDateCorrections (
                Id TEXT NOT NULL PRIMARY KEY,
                BindingId TEXT NOT NULL,
                BusinessDate TEXT NOT NULL,
                ResourceId TEXT NOT NULL,
                RelativePath TEXT NOT NULL,
                PreviousIdentityKey TEXT NOT NULL,
                CurrentIdentityKey TEXT NOT NULL,
                Status TEXT NOT NULL DEFAULT 'Detected',
                DetectedAtUtc TEXT NOT NULL,
                RunId TEXT NULL);
            CREATE UNIQUE INDEX IF NOT EXISTS IX_CollectionDateCorrections_Identity
                ON CollectionDateCorrections(BindingId, BusinessDate, ResourceId,
                    RelativePath, PreviousIdentityKey, CurrentIdentityKey);
            CREATE INDEX IF NOT EXISTS IX_CollectionDateCorrections_Date
                ON CollectionDateCorrections(BindingId, BusinessDate, DetectedAtUtc);
            """);
        Execute(context, "ALTER TABLE CollectionFiles ADD COLUMN SnapshotPath TEXT NULL;");
        Execute(context, "ALTER TABLE CollectionFiles ADD COLUMN ParsedRows INTEGER NOT NULL DEFAULT 0;");
        Execute(context, """
            CREATE TABLE IF NOT EXISTS FileChecks (
                Id TEXT NOT NULL PRIMARY KEY,
                RunId TEXT NOT NULL,
                CollectionFileId TEXT NOT NULL,
                TargetId TEXT NOT NULL,
                ResourceId TEXT NOT NULL,
                SourceDate TEXT NOT NULL,
                IdentityKey TEXT NOT NULL,
                RelativePath TEXT NOT NULL,
                Status TEXT NOT NULL,
                FileRows INTEGER NOT NULL,
                ParsedRows INTEGER NOT NULL,
                DatabaseRows INTEGER NOT NULL,
                FileColumns INTEGER NOT NULL,
                StoredColumns INTEGER NOT NULL,
                RaggedRows INTEGER NOT NULL,
                UnmappedJson TEXT NOT NULL DEFAULT '[]',
                Note TEXT NOT NULL DEFAULT '',
                CheckedAt TEXT NOT NULL);
            CREATE UNIQUE INDEX IF NOT EXISTS IX_FileChecks_File_Target
                ON FileChecks(CollectionFileId, TargetId);
            CREATE INDEX IF NOT EXISTS IX_FileChecks_Run ON FileChecks(RunId);
            CREATE INDEX IF NOT EXISTS IX_FileChecks_Date_Status
                ON FileChecks(SourceDate, Status);
            """);
        Execute(context, "ALTER TABLE CollectionRuns ADD COLUMN InstanceId TEXT NULL;");
        Execute(context, "ALTER TABLE CollectionRuns ADD COLUMN DefinitionJson TEXT NULL;");
        Execute(context, "ALTER TABLE FileDeliveries ADD COLUMN LastAttemptRunId TEXT NULL;");
        Execute(context, "ALTER TABLE Resources ADD COLUMN MachineId TEXT NULL;");
        Execute(context, "ALTER TABLE Machines ADD COLUMN \"Group\" TEXT NULL;");
        Execute(context, "ALTER TABLE ScheduleCheckpoints ADD COLUMN BacklogTruncated INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE CollectionBindings ADD COLUMN ParametersJson TEXT NOT NULL DEFAULT '{{}}';");
        Execute(context, "ALTER TABLE CollectionBindings ADD COLUMN FileProfileVersion INTEGER NOT NULL DEFAULT 0;");
        Execute(context, """
            CREATE TABLE IF NOT EXISTS FileProfileVersions (
                Id TEXT NOT NULL, Version INTEGER NOT NULL, DefinitionJson TEXT NOT NULL,
                PRIMARY KEY (Id, Version));
            """);
        Execute(context, """
            CREATE UNIQUE INDEX IF NOT EXISTS IX_CollectionBindings_Identity
              ON CollectionBindings(WorkflowId, WorkflowVersion, MachineId, FileProfileId, ParametersJson);
            """);
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN DirectoryPattern TEXT NOT NULL DEFAULT '';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN DatePattern TEXT NOT NULL DEFAULT '';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN Flat INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN MetadataJson TEXT NOT NULL DEFAULT '[]';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN ReaderJson TEXT NOT NULL DEFAULT '{{}}';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN TargetTable TEXT NOT NULL DEFAULT 'records';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN BusinessGroup TEXT NOT NULL DEFAULT '';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN FileTable TEXT NOT NULL DEFAULT '';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN ColumnsJson TEXT NOT NULL DEFAULT '[]';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN HeaderCheck TEXT NOT NULL DEFAULT 'strict';");
        Execute(context, "ALTER TABLE FileProfiles ADD COLUMN AutoColumns INTEGER NOT NULL DEFAULT 0;");
        Execute(context, "CREATE INDEX IF NOT EXISTS IX_CollectionRuns_InstanceId ON CollectionRuns(InstanceId);");
        Execute(context, """
            CREATE TABLE IF NOT EXISTS CollectionRunDeliveries (
                RunId TEXT NOT NULL,
                DeliveryId TEXT NOT NULL,
                Status TEXT NOT NULL,
                ClaimToken TEXT NULL,
                LastError TEXT NULL,
                CreatedAt TEXT NOT NULL,
                PRIMARY KEY (RunId, DeliveryId));
            """);
        Execute(context,
            "CREATE UNIQUE INDEX IF NOT EXISTS IX_FileDeliveries_ClaimToken ON FileDeliveries(ClaimToken) WHERE ClaimToken IS NOT NULL;");
        Execute(context,
            "CREATE INDEX IF NOT EXISTS IX_FileDeliveries_Status_Lease ON FileDeliveries(Status, LeaseExpiresAtUnixMs);");
        Execute(context,
            "CREATE INDEX IF NOT EXISTS IX_CollectionRunDeliveries_DeliveryId ON CollectionRunDeliveries(DeliveryId);");
    }

    private static bool TableExists(DbContext context, string table)
    {
        var connection = context.Database.GetDbConnection();
        var opened = connection.State != System.Data.ConnectionState.Open;
        if (opened) connection.Open();
        try
        {
            using var command = connection.CreateCommand();
            command.CommandText = "SELECT COUNT(*) FROM sqlite_master "
                                  + "WHERE type='table' AND name=$name;";
            var parameter = command.CreateParameter();
            parameter.ParameterName = "$name";
            parameter.Value = table;
            command.Parameters.Add(parameter);
            return Convert.ToInt64(command.ExecuteScalar()) > 0;
        }
        finally
        {
            if (opened) connection.Close();
        }
    }

    private static void Execute(IndustrialDbContext context, string sql)
    {
        try
        {
            context.Database.ExecuteSqlRaw(sql);
        }
        catch (Microsoft.Data.Sqlite.SqliteException ex) when (
            ex.SqliteErrorCode == 1 &&
            (ex.Message.Contains("duplicate column", StringComparison.OrdinalIgnoreCase) ||
             ex.Message.Contains("already exists", StringComparison.OrdinalIgnoreCase)))
        {
            // Idempotent upgrade: column/index already present.
        }
    }
}
