using Gocordis.Core;
using Gocordis.Extensions;

namespace Industrial.Contracts;

/// <summary>
/// Public contract vocabulary of the industrial application. Implementations
/// never appear here; plugins reference only this assembly and bind through
/// Cordis Key&lt;T&gt; identity at runtime.
/// </summary>
public static class IndustrialKeys
{
    public static readonly Key<IResourceRegistry> ResourceRegistry = new("industrial.resource.registry");
    public static readonly Key<IMachineRegistry> MachineRegistry = new("industrial.machine.registry");
    public static readonly Key<ICredentialVault> CredentialVault = new("industrial.credential.vault");
    public static readonly Key<IWorkflowRegistry> WorkflowRegistry = new("industrial.workflow.registry");
    public static readonly Key<INodeCatalog> NodeCatalog = new("industrial.workflow.node-catalog");
    public static readonly Key<IWorkflowValidator> WorkflowValidator = new("industrial.workflow.validator");
    public static readonly Key<ICollectionLedger> CollectionLedger = new("industrial.collection.ledger");
    public static readonly Key<IHistoricalRangePlanner> HistoricalRangePlanner = new("industrial.collection.range-planner");
    public static readonly Key<IRecordSink> RecordSink = new("industrial.delivery.record-sink");
    public static readonly Key<IArchiveSink> ArchiveSink = new("industrial.delivery.archive-sink");
    /// <summary>Target resources select a sink implementation by resource TYPE.
    /// Credentials stay in the vault; node configuration only carries an id.</summary>
    public static readonly Key<Broker<IRecordSinkFactory>> RecordSinkFactories =
        new("industrial.delivery.sink-factories");
    /// <summary>Plugins may contribute an exact-node-type execution handler.</summary>
    public static readonly Key<Broker<IIndustrialNodeHandler>> NodeExecutionHandlers =
        new("industrial.execution.node-handlers");
    public static readonly Key<IFileSource> FileSource = new("industrial.source.file");
    public static readonly Key<IFileProfileRegistry> FileProfiles = new("industrial.config.file-profiles");
    public static readonly Key<ICollectionBindingRegistry> CollectionBindings =
        new("industrial.config.collection-bindings");
    public static readonly Key<IElsaActivityCatalog> ElsaActivityCatalog = new("industrial.elsa.activity-catalog");
    public static readonly Key<IRecordReader> RecordReader = new("industrial.reader.record");
    /// <summary>Multi-implementation reader routes. A new Reader plugin adds a
    /// named file-extension route here; it never edits Core or the designer.</summary>
    public static readonly Key<Broker<IRecordReaderProvider>> RecordReaderBroker =
        new("industrial.reader.broker");
    public static readonly Key<IStageOutputStore> StageOutputStore =
        new("industrial.execution.stage-output-store");
    public static readonly Key<IFileCheckStore> FileChecks =
        new("industrial.execution.file-checks");
    public static readonly Key<IResourceConnectionTester> ResourceConnectionTester =
        new("industrial.resource.connection-tester");
}

/// <summary>Durable identity for a binding's scheduled cron occurrences. It
/// reuses the ledger's single at-most-once fire table without pretending a
/// binding is a workflow definition: the sentinel version 0 and this prefix
/// keep the two namespaces apart.</summary>
public static class BindingSchedule
{
    public const string FirePrefix = "binding-schedule:";
    public const int FireVersion = 0;

    public static string FireWorkflowId(string bindingId) => FirePrefix + bindingId;

    public static string? BindingIdFromFireWorkflowId(string value) =>
        value.StartsWith(FirePrefix, StringComparison.Ordinal)
            ? value[FirePrefix.Length..]
            : null;
}

/// <summary>Canonical Activity type ids contributed by the built-in node
/// plugins. Both the node catalog and the Elsa catalog use this list.</summary>
public static class IndustrialActivityTypes
{
    public static readonly string[] All =
    [
        "Industrial.Activities.Trigger.Manual",
        "Industrial.Activities.Source.Filesystem",
        "Industrial.Activities.Reader.Csv",
        "Industrial.Activities.Reader.Excel",
        "Industrial.Activities.Transform.Mapping",
        "Industrial.Activities.Transform.Validate",
        "Industrial.Activities.Sink.SqlServer",
        "Industrial.Activities.Sink.Sqlite",
        "Industrial.Activities.Sink.Archive",
        "Industrial.Activities.Sink.PostgreSql",
        "Industrial.Activities.Sink.MySql",
        "Industrial.Activities.Sink.Oracle",
    ];
}

/// <summary>Activities registered by industrial plugins into Elsa. This is a
/// read-only catalog; Elsa remains the execution authority.</summary>
public interface IElsaActivityCatalog
{
    bool Contains(string activityType);
    IReadOnlyList<string> List();
    void Register(string activityType);
    void Unregister(string activityType);
}

// ---- resource / credential -------------------------------------------------

public sealed record ResourceDefinition(
    string Id,
    string Type,
    string Name,
    string Provider,
    IReadOnlyDictionary<string, object?> Configuration,
    string? CredentialId,
    long Version,
    bool Enabled,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt,
    string? MachineId = null);

/// <summary>A collectable machine is an independent domain object, distinct
/// from a resource (a connection target) and a credential (secret material).</summary>
public sealed record MachineDefinition(
    string Id,
    string Name,
    string Endpoint,
    string? CredentialId,
    bool Enabled,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt,
    string? Group = null);

public interface IMachineRegistry
{
    ValueTask<MachineDefinition> RegisterAsync(MachineDefinition machine, CancellationToken ct = default);
    ValueTask<MachineDefinition?> GetAsync(string id, CancellationToken ct = default);
    ValueTask<IReadOnlyList<MachineDefinition>> ListAsync(CancellationToken ct = default);
    ValueTask<bool> RemoveAsync(string id, CancellationToken ct = default);
}

public sealed record CredentialView(
    string Id,
    string Name,
    string Kind,
    long Version,
    DateTimeOffset UpdatedAt);

public sealed record ConnectionLease(
    string Id,
    string ResourceId,
    DateTimeOffset AcquiredAt,
    string Owner);

/// <summary>Independent resource registry. Credentials are referenced by id,
/// never embedded in resource configuration.</summary>
public interface IResourceRegistry
{
    ValueTask<ResourceDefinition> RegisterAsync(ResourceDefinition resource, CancellationToken ct = default);
    ValueTask<ResourceDefinition?> GetAsync(string id, CancellationToken ct = default);
    ValueTask<IReadOnlyList<ResourceDefinition>> ListAsync(CancellationToken ct = default);
    ValueTask<bool> RemoveAsync(string id, CancellationToken ct = default);
    void BindWorkflows(IWorkflowRegistry workflows);
    void UnbindWorkflows();
}

/// <summary>Secret material is returned only to internal consumers through
/// RevealAsync; UI/API layers must use CredentialView instead.</summary>
/// <summary>Read-only probe used by the resource management UI. It opens a
/// connection or checks a directory without writing business data, so a user
/// can validate configuration before publishing a workflow.</summary>
public sealed record ResourceTestResult(
    bool Ok, string Detail, string Code = "OK", DateTimeOffset? TestedAt = null,
    string? CredentialVersion = null);

/// <summary>Credential shapes understood by the runtime. Structured UI fields
/// are normalized into the secret JSON consumed by sinks and UNC leases.</summary>
public static class CredentialKinds
{
    public const string UsernamePassword = "username-password";
    public const string DomainAccount = "domain-account";
    public const string ApiToken = "api-token";
    public static readonly string[] All = [UsernamePassword, DomainAccount, ApiToken];
}

/// <summary>Resource types that can feed an industrial source node. FTPS is
/// the ftp resource type with an encryption option, not a separate type; SFTP
/// is not implemented.</summary>
public static class SourceResourceTypes
{
    public const string Local = "filesystem.local";
    public const string Unc = "filesystem.unc";
    public const string Ftp = "ftp";
    public static readonly string[] All = [Local, Unc, Ftp];

    public static bool IsSource(string? type) =>
        type is not null &&
        (string.Equals(type, Local, StringComparison.OrdinalIgnoreCase) ||
         string.Equals(type, Unc, StringComparison.OrdinalIgnoreCase) ||
         string.Equals(type, Ftp, StringComparison.OrdinalIgnoreCase));
}

public interface IResourceConnectionTester
{
    ValueTask<ResourceTestResult> TestAsync(
        ResourceDefinition resource, CancellationToken ct = default);
}

public interface ICredentialVault
{
    ValueTask<CredentialView> PutAsync(string id, string name, string kind, string secret, CancellationToken ct = default);
    ValueTask<string> RevealAsync(string id, CancellationToken ct = default);
    ValueTask<CredentialView?> GetAsync(string id, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CredentialView>> ListAsync(CancellationToken ct = default);
    ValueTask<CredentialView> RotateAsync(string id, string secret, CancellationToken ct = default);
    ValueTask<bool> RemoveAsync(string id, CancellationToken ct = default);
}

/// <summary>Reusable file parsing/mapping/validation configuration. Does not
/// contain machine identity or connection secrets.</summary>
public sealed record MetadataRule(string From, string Pattern, string Key, bool Required = true);

/// <summary>Leading key-value block before the table: industrial exports often
/// put 工单号/设备/班次 on the first lines, then the column header and rows.
/// The block ends at a blank line, the first line that is not a key-value pair,
/// <see cref="EndPattern"/>, or <see cref="MaxLines"/>; the terminating line is
/// the first line of the CSV table and is never swallowed. Separators are tried
/// in order and only the first occurrence splits key from value, so values may
/// contain the separator. Comma is opt-in and only accepted for keys listed in
/// <see cref="KeyMap"/>, because a two-column table row is otherwise
/// indistinguishable from a comma-separated pair.</summary>
public sealed record FilePreambleOptions(
    bool Enabled = false,
    int MaxLines = 20,
    IReadOnlyList<string>? Separators = null,
    IReadOnlyDictionary<string, string>? KeyMap = null,
    IReadOnlyList<string>? Required = null,
    bool KeepUnmapped = true,
    string? EndPattern = null);

/// <summary>Config-driven parsing options. Extensions let a .log/.txt file use
/// the same delimiter/header rules as CSV without writing a new reader plugin;
/// columnMap renames positional columns for headerless files, content rules
/// extract self-describing fields such as work orders from the raw line, and
/// preamble extracts the key-value block before the table.</summary>
public sealed record FileReaderOptions(
    IReadOnlyList<string>? Extensions = null,
    int SkipLines = 0,
    string? CommentPrefix = null,
    IReadOnlyDictionary<string, string>? ColumnMap = null,
    IReadOnlyList<MetadataRule>? ContentMetadataRules = null,
    FilePreambleOptions? Preamble = null);

public sealed record FileColumnDefinition(
    string Target, string Source, string Type = "text",
    bool Required = false, bool Optional = false,
    IReadOnlyList<string>? Aliases = null, int Occurrence = 0);

public sealed record FileProfileDefinition(
    string Id, string Name, int Version,
    string FileNamePattern, string Format, string Delimiter,
    bool HasHeader, string Encoding,
    IReadOnlyDictionary<string, object?> Mapping,
    IReadOnlyList<string> RequiredFields,
    bool Enabled, DateTimeOffset CreatedAt, DateTimeOffset UpdatedAt,
    string DirectoryPattern = "", string DatePattern = "", bool Flat = false,
    IReadOnlyList<MetadataRule>? MetadataRules = null,
    FileReaderOptions? ReaderOptions = null,
    string TargetTable = "records",
    string BusinessGroup = "",
    /// <summary>Optional per-business file registry table. Different business
    /// groups on one target resource must not share this table.</summary>
    string FileTable = "",
    /// <summary>Structured typed column contract. When present it is the
    /// authoritative mapping; Mapping/RequiredFields remain the legacy view.</summary>
    IReadOnlyList<FileColumnDefinition>? Columns = null,
    string HeaderCheck = "strict",
    bool AutoColumns = false);

/// <summary>Binds a machine + file profile + workflow template version to the
/// concrete resources used at runtime. A binding never stores a copied workflow
/// definition and never stores secrets.</summary>
public sealed record CollectionBindingDefinition(
    string Id, string Name, string MachineId,
    string WorkflowId, int WorkflowVersion,
    string FileProfileId, string SourceResourceId,
    IReadOnlyList<string> TargetResourceIds,
    TriggerDefinition Trigger,
    bool Enabled, DateTimeOffset CreatedAt, DateTimeOffset UpdatedAt,
    IReadOnlyDictionary<string, object?>? Parameters = null,
    /// <summary>0 follows the shared current profile; &gt;0 pins this binding
    /// to an immutable FileProfile history version.</summary>
    int FileProfileVersion = 0);

public sealed record BindingPreviewItem(
    string BindingId, string MachineId, string FileProfileId,
    string SourceResourceId, string SourceResolution, string Status);

public sealed record BindingPreview(
    int Total, int Created, IReadOnlyList<string> Conflicts,
    IReadOnlyList<string> MissingResources, IReadOnlyList<string> Errors,
    IReadOnlyList<BindingPreviewItem>? Items = null);

public interface IFileProfileRegistry
{
    ValueTask<FileProfileDefinition> RegisterAsync(FileProfileDefinition profile, CancellationToken ct = default);
    ValueTask<FileProfileDefinition?> GetAsync(string id, CancellationToken ct = default);
    /// <summary>Immutable historical version from FileProfileVersions.</summary>
    ValueTask<FileProfileDefinition?> GetAsync(
        string id, int version, CancellationToken ct = default);
    ValueTask<IReadOnlyList<FileProfileDefinition>> ListAsync(CancellationToken ct = default);
    ValueTask<bool> RemoveAsync(string id, CancellationToken ct = default);
}

public sealed record BindingCount(string Key, int Count);

/// <summary>One server-paged binding window plus whole-registry counts. The
/// page is filtered in SQL; the summary deliberately covers every binding so
/// impact counts stay correct even when the table shows only 20 rows.</summary>
public sealed record BindingPage(
    IReadOnlyList<CollectionBindingDefinition> Items,
    int Total,
    int Page,
    int PageSize,
    IReadOnlyList<BindingCount> ByWorkflow,
    IReadOnlyList<BindingCount> ByFileProfile,
    IReadOnlyList<BindingCount> ByMachine,
    int Enabled,
    int Disabled);

public interface ICollectionBindingRegistry
{
    ValueTask<CollectionBindingDefinition> RegisterAsync(CollectionBindingDefinition binding, CancellationToken ct = default);
    ValueTask<CollectionBindingDefinition?> GetAsync(string id, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionBindingDefinition>> ListAsync(CancellationToken ct = default);
    ValueTask<BindingPage> ListPageAsync(
        int skip, int take, string? filter = null, string? workflowId = null,
        CancellationToken ct = default);
    ValueTask<BindingPreview> PreviewBulkAsync(
        IReadOnlyList<string> machineIds, IReadOnlyList<string> fileProfileIds,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, IReadOnlyList<string>? exclusions = null,
        CancellationToken ct = default);
    ValueTask<BindingPreview> CreateBulkAsync(
        IReadOnlyList<string> machineIds, IReadOnlyList<string> fileProfileIds,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, string triggerKind = "manual",
        string? cron = null, IReadOnlyDictionary<string, object?>? parameters = null,
        IReadOnlyList<string>? exclusions = null, string? timezone = null,
        CancellationToken ct = default);
    /// <summary>Explicit machine/file pairs: the real non-Cartesian relation set.</summary>
    ValueTask<BindingPreview> PreviewCombinationsAsync(
        IReadOnlyList<(string MachineId, string FileProfileId)> combinations,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, CancellationToken ct = default);
    ValueTask<BindingPreview> CreateCombinationsAsync(
        IReadOnlyList<(string MachineId, string FileProfileId)> combinations,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, string triggerKind = "manual",
        string? cron = null, IReadOnlyDictionary<string, object?>? parameters = null,
        string? timezone = null, CancellationToken ct = default);
    /// <summary>Transactionally moves a binding to a new identity. The unique
    /// combination index rejects duplicates; configuration changes on the same
    /// identity use RegisterAsync instead.</summary>
    ValueTask<CollectionBindingDefinition> RekeyAsync(
        CollectionBindingDefinition definition, string newId, CancellationToken ct = default);
    ValueTask<bool> RemoveAsync(string id, CancellationToken ct = default);
}

// ---- workflow ---------------------------------------------------------------

public enum PortType
{
    Control,
    File,
    FileBatch,
    Dataset,
    RecordSet,
    DeliveryResult,
    Text,
}

public sealed record NodePort(string Name, PortType Type, bool Required);

public sealed record NodeDescriptor(
    string NodeTypeId,
    string Name,
    string Description,
    string Category,
    string Icon,
    string Version,
    IReadOnlyList<NodePort> Inputs,
    IReadOnlyList<NodePort> Outputs,
    IReadOnlyDictionary<string, object?> ConfigurationSchema,
    string ActivityType,
    IReadOnlyList<string> Dependencies,
    string Role = "");

public sealed record WorkflowNode(
    string Id,
    string Type,
    IReadOnlyDictionary<string, object?> Config,
    double X,
    double Y);

public sealed record WorkflowEdge(string Source, string SourcePort, string Target, string TargetPort);

public sealed record TriggerDefinition(
    string Kind,
    string? Cron,
    string? EventName,
    IReadOnlyDictionary<string, object?> Config);

/// <summary>The single editable business source of truth. Layout is metadata
/// and never affects execution semantics.</summary>
public sealed record WorkflowDefinition(
    string WorkflowId,
    string Name,
    int Version,
    IReadOnlyList<WorkflowNode> Nodes,
    IReadOnlyList<WorkflowEdge> Edges,
    TriggerDefinition Trigger,
    IReadOnlyList<string> ResourceReferences,
    IReadOnlyDictionary<string, object?> Layout);

public sealed record WorkflowValidationError(string Path, string Code, string Message);

public sealed record PublishedWorkflow(
    string WorkflowId,
    int Version,
    WorkflowDefinition Definition,
    string ElsaDefinitionJson,
    DateTimeOffset PublishedAt);

public interface INodeCatalog
{
    ValueTask RegisterAsync(NodeDescriptor descriptor, CancellationToken ct = default);
    ValueTask<NodeDescriptor?> GetAsync(string nodeTypeId, CancellationToken ct = default);
    ValueTask<IReadOnlyList<NodeDescriptor>> ListAsync(CancellationToken ct = default);
    ValueTask<bool> UnregisterAsync(string nodeTypeId, CancellationToken ct = default);
}

public interface IWorkflowValidator
{
    ValueTask<IReadOnlyList<WorkflowValidationError>> ValidateAsync(
        WorkflowDefinition definition, CancellationToken ct = default);
    IReadOnlyList<string> Gates { get; }
    void UseActivityCatalog(IElsaActivityCatalog catalog);
}

public interface IWorkflowRegistry
{
    ValueTask<WorkflowDefinition> SaveDraftAsync(WorkflowDefinition definition, CancellationToken ct = default);
    ValueTask<WorkflowDefinition?> GetAsync(string workflowId, CancellationToken ct = default);
    ValueTask<IReadOnlyList<WorkflowDefinition>> ListAsync(CancellationToken ct = default);
    /// <summary>Next immutable published version for a workflow.</summary>
    ValueTask<int> NextPublishVersionAsync(string workflowId, CancellationToken ct = default);
    ValueTask<PublishedWorkflow?> PublishAsync(
        string workflowId, string elsaDefinitionJson, CancellationToken ct = default);
    ValueTask<PublishedWorkflow?> PublishAsync(
        string workflowId, int version, string elsaDefinitionJson, CancellationToken ct = default);
    ValueTask<PublishedWorkflow?> PublishAsync(
        string workflowId, WorkflowDefinition snapshot, string elsaDefinitionJson,
        CancellationToken ct = default);
    ValueTask<PublishedWorkflow?> PublishAsync(
        string workflowId, WorkflowDefinition snapshot, int version, string elsaDefinitionJson,
        CancellationToken ct = default);
    ValueTask<PublishedWorkflow?> GetPublishedAsync(string workflowId, CancellationToken ct = default);
    ValueTask<PublishedWorkflow?> GetPublishedVersionAsync(
        string workflowId, int version, CancellationToken ct = default);
    ValueTask<IReadOnlyList<PublishedWorkflow>> ListPublishedAsync(string workflowId, CancellationToken ct = default);
    ValueTask<IReadOnlyList<PublishedWorkflow>> ListAllPublishedAsync(CancellationToken ct = default);
}

// ---- collection / delivery -------------------------------------------------

public static class CollectionStatus
{
    public const string Created = "Created";
    public const string Running = "Running";
    public const string Succeeded = "Succeeded";
    public const string PartialFailure = "PartialFailure";
    public const string Failed = "Failed";
    public const string Cancelled = "Cancelled";
    public const string Interrupted = "Interrupted";

    public const string Pending = "Pending";
    public const string InProgress = "InProgress";

    public static bool IsTerminal(string status) =>
        status is Succeeded or PartialFailure or Failed or Cancelled;
}

public static class ScheduleFireStatus
{
    public const string Pending = "Pending";
    public const string Running = "Running";
    public const string Succeeded = "Succeeded";
    public const string Failed = "Failed";

    public static bool IsTerminal(string status) => status is Succeeded or Failed;
}

public sealed record ScheduleFireClaim(string Key, string Token, int Attempts);

/// <summary>Durable, query-facing runtime diagnostic. Payload is already
/// redacted by the producer; the ledger stores it verbatim so a restart can
/// answer the same questions as a live process.</summary>
public sealed record RuntimeDiagnostic(
    string Category, string Key, string Payload, DateTimeOffset UpdatedAtUtc);

public sealed record ScheduleFireView(
    string Key, string WorkflowId, int Version, DateTimeOffset DueAtUtc,
    string Status, int Attempts, string? Error, DateTimeOffset? FinishedAtUtc,
    long LeaseExpiresAtUnixMs = 0)
{
    /// <summary>All predicates live in one place so workflow/version scoping
    /// cannot be lost to operator-precedence mistakes at a call site.</summary>
    public bool IsRecoverable(string workflowId, int version, long nowUnixMs) =>
        string.Equals(WorkflowId, workflowId, StringComparison.Ordinal) &&
        Version == version &&
        ((Status is ScheduleFireStatus.Pending or ScheduleFireStatus.Failed) ||
         (Status == ScheduleFireStatus.Running && LeaseExpiresAtUnixMs <= nowUnixMs));
}

public sealed record FileIdentity(
    string Key,
    string RelativePath,
    long Length,
    DateTimeOffset LastWriteUtc,
    string ContentHash,
    string SourceResourceId = "");

public sealed record DiscoveredFile(
    FileIdentity Identity,
    string FullPath,
    DateTimeOffset SourceDate,
    string ResourceId);

public sealed record SourceDateRange(DateTimeOffset FromInclusive, DateTimeOffset ToExclusive);

public sealed record RecordEnvelope(
    IReadOnlyDictionary<string, object?> Values,
    FileIdentity Source,
    DateTimeOffset RecordTime,
    IReadOnlyList<string>? Header = null,
    DateTimeOffset? SourceDate = null);

public sealed record BatchFileRef(
    string CollectionFileId, string ResourceId, string IdentityKey,
    string RelativePath, string ContentHash, DateTimeOffset SourceDate,
    long Length = 0, DateTimeOffset? LastWriteUtc = null,
    string? SnapshotPath = null);

public sealed record FileBatchRef(
    string Id, string InstanceId, string NodeId, string Fingerprint,
    IReadOnlyList<BatchFileRef> Files, string? RunId = null);

public sealed record DatasetRef(
    string Id, string InstanceId, string NodeId, string Fingerprint,
    string SpoolPath, int RecordCount, string SourceBatchRefId);

public sealed record TransformResultRef(
    string Id, string InstanceId, string NodeId, string Fingerprint,
    DatasetRef Dataset, int Accepted, int Rejected);

public sealed record DeliveryResultRef(
    string Id, string TargetId, int Records,
    string? IdempotencyKey = null, string? DeliveryId = null, string? DatasetRefId = null);

public sealed record RejectedRecord(string RecordId, string Code, string Message);

public sealed record ProcessingResult(
    int Accepted,
    int Rejected,
    int Warnings,
    IReadOnlyList<RejectedRecord> RejectedSamples,
    IReadOnlyDictionary<string, object?> Statistics);

public sealed record StageOutputView(
    string InstanceId, string NodeId, string Kind, string Fingerprint, string RefId);

/// <summary>Outcome of one ledger-driven stage cleanup pass. Failures are
/// evidence, never a maintenance crash; retained entries explain why a row was
/// kept so an operator can tell "still needed" from "deleted".</summary>
public sealed record StageCleanupReport(
    int StageRows,
    long StageBytes,
    int Candidates,
    int RowsDeleted,
    int FilesDeleted,
    long DeletedBytes,
    IReadOnlyList<string> Retained,
    IReadOnlyList<string> Failures,
    bool MaintenanceBlocked,
    DateTimeOffset At,
    int Orphans = 0,
    long OrphanBytes = 0,
    IReadOnlyList<string>? OrphanFailures = null,
    bool LeaseLost = false);

/// <summary>Shared-contract view of the one execution/maintenance lease. A UI
/// plugin must never cast a provider from another collectible ALC to a concrete
/// implementation type.</summary>
public interface IStageCleanupLease : IAsyncDisposable
{
    string Name { get; }
    string Token { get; }
    bool Lost { get; }
    ValueTask<bool> EnsureValidAsync(CancellationToken ct = default);
}

public interface IStageOutputStore
{
    ValueTask<T?> TryGetAsync<T>(string instanceId, string nodeId, string fingerprint,
        CancellationToken ct = default) where T : class;
    ValueTask<T> CommitAsync<T>(string instanceId, string nodeId, string fingerprint,
        T value, CancellationToken ct = default) where T : class;
    ValueTask<DatasetRef> SpoolAsync(string instanceId, string nodeId, string fingerprint,
        IAsyncEnumerable<RecordEnvelope> records, CancellationToken ct = default);
    IAsyncEnumerable<RecordEnvelope> ReadAsync(DatasetRef dataset, CancellationToken ct = default);
    ValueTask<IReadOnlyList<StageOutputView>> ListAsync(string instanceId, CancellationToken ct = default);
    ValueTask<StageCleanupReport> CleanupAsync(
        IReadOnlySet<string> terminalInstanceIds, TimeSpan retention,
        IStageCleanupLease lease, CancellationToken ct = default,
        TimeSpan? orphanRetention = null);
}

public sealed record CollectionRun(
    string Id,
    string WorkflowId,
    DateTimeOffset StartedAt,
    string Status,
    string? Error,
    DateTimeOffset? FinishedAt = null,
    string? InstanceId = null,
    string? BindingId = null,
    string? MachineId = null,
    string? BusinessDates = null);

public sealed record CollectionFile(
    string Id,
    string CollectionId,
    FileIdentity Identity,
    DateTimeOffset SourceDate,
    DateTimeOffset CollectedAt,
    string Status,
    string? SnapshotPath = null,
    long ParsedRows = 0);

/// <summary>One file's stored-versus-source evidence. A mismatch is never
/// repaired automatically and never changes the collection outcome: it is an
/// operator-facing fact. The file (or its immutable snapshot) is the only
/// source of truth for rows and header width.</summary>
public static class FileCheckStatus
{
    public const string Ok = "OK";
    public const string Mismatch = "Mismatch";
    public const string Warning = "Warning";
    public const string Error = "Error";
    public const string Skipped = "Skipped";
}

public sealed record FileCheck(
    string Id,
    string RunId,
    string CollectionFileId,
    string TargetId,
    string ResourceId,
    string SourceDate,
    string IdentityKey,
    string RelativePath,
    string Status,
    long FileRows,
    long ParsedRows,
    long DatabaseRows,
    int FileColumns,
    int StoredColumns,
    long RaggedRows,
    IReadOnlyList<string> Unmapped,
    string Note,
    DateTimeOffset CheckedAt);

public sealed record FileCheckFilter(
    string? RunId = null,
    string? ResourceId = null,
    string? TargetId = null,
    string? SourceDate = null,
    string? Status = null,
    int Limit = 200);

public interface IFileCheckStore
{
    /// <summary>Upsert the latest verdict per (file, target). History stays in
    /// the observation journal; the operator sees one current verdict.</summary>
    ValueTask RecordAsync(IReadOnlyList<FileCheck> checks, CancellationToken ct = default);
    ValueTask<IReadOnlyList<FileCheck>> ListAsync(
        FileCheckFilter? filter = null, CancellationToken ct = default);
}

/// <summary>Optional read-only capability implemented by a database sink.
/// Verification must not become a per-file query storm, so one aggregate read
/// returns every file's row count for a source/date.</summary>
public interface IRecordSinkInspector
{
    ValueTask<IReadOnlyDictionary<string, long>> CountFileRowsAsync(
        string sourceId, DateOnly sourceDate, CancellationToken ct = default);
}

/// <summary>Business date identity: one source/binding day, independent of
/// WorkflowRun. This is the industrial equivalent of Go's CollectionDate.
/// </summary>
public sealed record CollectionDateState(
    string Id,
    string BindingId,
    DateOnly BusinessDate,
    string Status,
    int Attempts,
    string? LeaseToken,
    DateTimeOffset? LeaseExpiresAt,
    string? LastRunId,
    int Files,
    string? Error,
    DateTimeOffset? UpdatedAt = null,
    DateTimeOffset? LastSourceProbeAtUtc = null);

public sealed record CollectionDateCorrection(
    string Id,
    string BindingId,
    DateOnly BusinessDate,
    string ResourceId,
    string RelativePath,
    string PreviousIdentityKey,
    string CurrentIdentityKey,
    string Status,
    DateTimeOffset DetectedAtUtc,
    string? RunId);

/// <summary>Bounded operator query over the business-date ledger. Dates are
/// stored as ISO text, so filtering and paging stay in SQLite.</summary>
public sealed record CollectionDateFilter(
    string? BindingId = null,
    DateOnly? From = null,
    DateOnly? To = null,
    string? Status = null,
    int Limit = 100,
    int Offset = 0);

public sealed record CollectionDatePage(
    int Total,
    IReadOnlyList<CollectionDateState> Items);

public static class CollectionDateStatus
{
    public const string Pending = "Pending";
    public const string Running = "Running";
    public const string Succeeded = "Succeeded";
    public const string NoData = "NoData";
    public const string Failed = "Failed";
    public const string Interrupted = "Interrupted";
    public const string Maintenance = "Maintenance";
}

public sealed record FileDelivery(
    string Id,
    string CollectionFileId,
    string TargetId,
    string Status,
    int Attempts,
    string? Error,
    string IdempotencyKey,
    int Records = 0,
    string TargetKind = "record",
    DateTimeOffset? ClaimedAt = null,
    string? ClaimToken = null,
    DateTimeOffset? LeaseExpiresAt = null,
    string? LastError = null,
    int Accepted = 0,
    int Rejected = 0,
    int Warnings = 0,
    string? StatisticsJson = null,
    string? LastAttemptRunId = null);

/// <summary>A delivery projected together with the run that discovered its
/// file. RunId is the discovery run, not the run that last attempted delivery.
/// </summary>
public sealed record PagedDelivery(FileDelivery Delivery, string RunId);

public sealed record DeliveryClaim(
    string DeliveryId,
    string ClaimToken,
    DateTimeOffset LeaseExpiresAt,
    int Attempts);

public sealed record DeliveryOutcome(bool Accepted, string Reason)
{
    public static DeliveryOutcome Ok() => new(true, string.Empty);
    public static DeliveryOutcome Rejected(string reason) => new(false, reason);
}

public interface IFileSource
{
    ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, CancellationToken ct = default);

    /// <summary>Profile-aware discovery. Date-directory/filename rules and
    /// planned business dates are applied before the range filter so a late
    /// file cannot be discarded because of an old mtime.</summary>
    ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, CancellationToken ct = default);

    /// <summary>Zone-aware discovery. A file whose path carries no date belongs
    /// to the business date of its last write IN THE BUSINESS ZONE; a null
    /// zone keeps the legacy behaviour (the real write time). Sources that
    /// predate the zone keep working through this default implementation.</summary>
    ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, TimeZoneInfo? businessZone,
        CancellationToken ct = default) =>
        DiscoverAsync(resourceId, range, profile, businessDates, ct);

    /// <summary>Holds any credentialed source session (SMB) for the whole
    /// workflow execution. Sources without a session return null.</summary>
    ValueTask<IAsyncDisposable?> LeaseScopeAsync(
        string resourceId, CancellationToken ct = default) =>
        ValueTask.FromResult<IAsyncDisposable?>(null);

    ValueTask<bool> IsStableAsync(DiscoveredFile file, TimeSpan quietPeriod, CancellationToken ct = default);
}

public interface IRecordReader
{
    IAsyncEnumerable<RecordEnvelope> ReadAsync(DiscoveredFile file, CancellationToken ct = default);
}

/// <summary>One named route in the shared reader broker. The file extension is
/// the routing key; the reader itself stays a pure capability.</summary>
public interface IRecordReaderProvider
{
    string FileExtension { get; }
    IRecordReader Reader { get; }
}

public interface IRecordSink
{
    string TargetId { get; }
    ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId,
        IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey,
        CancellationToken ct = default);
}

/// <summary>Creates a sink bound to one configured target Resource. The
/// credential is revealed here from the vault, never from node configuration.</summary>
public interface IRecordSinkFactory
{
    string ResourceType { get; }
    ValueTask<IRecordSink> CreateAsync(
        ResourceDefinition resource, ICredentialVault vault,
        IReadOnlyDictionary<string, object?>? nodeConfig = null, CancellationToken ct = default);
}

public interface IArchiveSink
{
    string TargetId { get; }
    ValueTask ArchiveAsync(DiscoveredFile file, string idempotencyKey, CancellationToken ct = default);
}

public enum IndustrialNodeCompletion
{
    None,
    /// <summary>The handler owns one or more durable deliveries and therefore
    /// participates in the run completion decision.</summary>
    Delivery,
}

/// <summary>Contract for a plug-in node implementation. Consumption: read
/// upstream records through <see cref="IndustrialNodeExecutionContext.Records"/>
/// (it yields the union of every wired data input's dataset). Production: a
/// node whose declared output carries RecordSet MUST publish its output
/// through <see cref="IndustrialNodeExecutionContext.PublishRecords"/> — the
/// executor owns the stage key (instance, node, config fingerprint) that
/// downstream nodes read, so writing to <see cref="IStageOutputStore"/>
/// directly can never be found downstream. Publishing both a bare DatasetRef
/// and a TransformResultRef-wrapped dataset is accepted. One node may publish
/// one record output; a descriptor declaring more than one RecordSet output
/// is rejected at publish (MULTIPLE_RECORD_OUTPUTS) because the stage entry
/// is keyed by node, not by port.</summary>
public interface IIndustrialNodeHandler
{
    string NodeType { get; }
    IndustrialNodeCompletion Completion => IndustrialNodeCompletion.None;
    ValueTask ExecuteAsync(IndustrialNodeExecutionContext context, CancellationToken ct = default);
}

public sealed record IndustrialNodeExecutionContext(
    WorkflowDefinition Definition,
    WorkflowNode Node,
    string InstanceId,
    string? RunId,
    IReadOnlyList<string> Inputs,
    Func<string, CancellationToken, IAsyncEnumerable<RecordEnvelope>> Records,
    IStageOutputStore Stage,
    ICollectionLedger Ledger,
    IResourceRegistry Resources,
    ICredentialVault Vault,
    Broker<IRecordSinkFactory> SinkFactories,
    IRecordSink DefaultSink,
    IFileSource Source,
    IRecordReader Reader,
    Action<int, IReadOnlyList<string>> Complete,
    Func<IAsyncEnumerable<RecordEnvelope>, CancellationToken, ValueTask<DatasetRef>>? PublishRecords = null);

public interface ICollectionLedger
{
    ValueTask<CollectionRun> StartAsync(string workflowId, CancellationToken ct = default);
    ValueTask<CollectionRun> StartAsync(
        string workflowId, string? bindingId, string? machineId, string? businessDates,
        CancellationToken ct = default);
    ValueTask<CollectionRun> BeginRunAsync(string runId, CancellationToken ct = default);
    ValueTask<CollectionRun> CompleteRunAsync(
        string runId, string status, string? error, CancellationToken ct = default);
    ValueTask<CollectionRun> FinalizeRunAsync(string runId, CancellationToken ct = default);
    ValueTask<CollectionRun> CancelRunAsync(string runId, string reason, CancellationToken ct = default);
    /// <summary>Business-date ledger: ids are bindingId|YYYY-MM-DD.</summary>
    ValueTask<IReadOnlyList<CollectionDateState>> ListDatesAsync(CancellationToken ct = default);

    /// <summary>One binding's dates only. A binding run needs nothing else, and
    /// the table grows by one row per binding per day.</summary>
    ValueTask<IReadOnlyList<CollectionDateState>> ListDatesForBindingAsync(
        string bindingId, CancellationToken ct = default);

    ValueTask<CollectionDatePage> ListDatesPageAsync(
        CollectionDateFilter filter, CancellationToken ct = default);

    ValueTask<CollectionDateState?> GetDateStateAsync(string id, CancellationToken ct = default);
    ValueTask<CollectionDateState?> ClaimDateAsync(
        string bindingId, DateOnly date, string runId, TimeSpan lease, CancellationToken ct = default);
    ValueTask CompleteDateAsync(
        string id, string token, string status, int files, string? error,
        CancellationToken ct = default, string? runId = null);
    /// <summary>Audit an expected no-data day (machine maintenance). The row is
    /// terminal for planning but remains visible and can be reopened.</summary>
    ValueTask<CollectionDateState> MarkDateMaintenanceAsync(
        string bindingId, DateOnly date, string reason, CancellationToken ct = default);
    /// <summary>Reopen a terminal date for a late or corrected file.</summary>
    ValueTask<CollectionDateState?> ReopenDateAsync(
        string bindingId, DateOnly date, CancellationToken ct = default);
    /// <summary>Atomically reopens a successful day after a new content identity
    /// is discovered at a previously collected source path and records the
    /// correction in durable audit history.</summary>
    ValueTask<bool> ReopenCorrectedDateAsync(
        string bindingId, DateOnly date, string resourceId, string relativePath,
        string previousIdentityKey, string currentIdentityKey,
        DateTimeOffset detectedAtUtc, CancellationToken ct = default);
    ValueTask MarkDateSourceProbedAsync(
        string id, DateTimeOffset probedAtUtc, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionDateCorrection>> ListDateCorrectionsAsync(
        string? bindingId = null, int limit = 100, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionDateCorrection>> ListOpenDateCorrectionsAsync(
        string bindingId, CancellationToken ct = default);
    ValueTask<int> RecoverExpiredLeasesAsync(DateTimeOffset now, CancellationToken ct = default);
    ValueTask<int> RecoverAbandonedLeasesAsync(CancellationToken ct = default);
    /// <summary>Atomic at-most-once claim for a scheduled cron occurrence.
    /// The durable row survives restarts and multiple hosts.</summary>
    ValueTask<bool> TryClaimScheduleFireAsync(
        string workflowId, int version, DateTimeOffset dueAtUtc, CancellationToken ct = default);
    /// <summary>Materialize planned cron instants before claiming them. Rows are
    /// insert-or-ignore so a restart never duplicates a planned fire.</summary>
    ValueTask EnsureScheduleFiresAsync(
        string workflowId, int version, IEnumerable<DateTimeOffset> dueInstants,
        CancellationToken ct = default);
    /// <summary>Atomically acquire a renewable claim on a planned fire. The
    /// caller must CompleteScheduleFireAsync with the returned token.</summary>
    ValueTask<ScheduleFireClaim?> TryStartScheduleFireAsync(
        string workflowId, int version, DateTimeOffset dueAtUtc, TimeSpan lease,
        CancellationToken ct = default);
    ValueTask CompleteScheduleFireAsync(
        string key, string token, string status, string? error, CancellationToken ct = default);
    /// <summary>Startup-only: turn claims whose owner died into recoverable failures.</summary>
    ValueTask<int> AbandonScheduleFiresAsync(CancellationToken ct = default);
    ValueTask<IReadOnlyList<ScheduleFireView>> ListScheduleFiresAsync(CancellationToken ct = default);
    /// <summary>Only the fires that may still run: pending, failed below the
    /// attempt ceiling, or running on an expired lease. The scheduler asks on
    /// every tick; the full list grows with every cron occurrence ever fired.</summary>
    ValueTask<IReadOnlyList<ScheduleFireView>> ListRecoverableScheduleFiresAsync(
        DateTimeOffset now, CancellationToken ct = default);
    /// <summary>Deletes SUCCEEDED fire rows whose occurrence lies before the
    /// cutoff. A fire row is scheduler bookkeeping (one per cron occurrence),
    /// unlike runs and deliveries, which are audit data and are never pruned.
    /// Failed and pending rows stay: they are still retryable evidence.</summary>
    ValueTask<int> PruneScheduleFiresAsync(DateTimeOffset dueBefore, CancellationToken ct = default);
    /// <summary>Per-version scan position for cron catch-up. Skipped is the
    /// cumulative count of overdue fires exceeding the bounded catch-up limit.
    /// </summary>
    ValueTask<(DateTimeOffset? Checkpoint, int Skipped, bool BacklogTruncated)> GetScheduleCheckpointAsync(
        string workflowId, int version, CancellationToken ct = default);
    ValueTask SetScheduleCheckpointAsync(
        string workflowId, int version, DateTimeOffset checkpoint, int skippedIncrement,
        CancellationToken ct = default);
    /// <summary>Atomically materializes planned fires and advances the scan
    /// checkpoint. Returns false when another tick already moved the checkpoint.
    /// </summary>
    ValueTask<bool> CommitScheduleWindowAsync(
        string workflowId, int version, DateTimeOffset? expectedCheckpoint,
        DateTimeOffset nextCheckpoint, IReadOnlyList<DateTimeOffset> dueInstants,
        int skippedIncrement, bool backlogTruncated, CancellationToken ct = default);
    ValueTask MarkDeliveryContestedAsync(
        string runId, string deliveryId, string reason, CancellationToken ct = default);
    ValueTask<CollectionRun?> GetRunAsync(string runId, CancellationToken ct = default);
    /// <summary>Bind a run to the Elsa instance that produced it. Idempotent:
    /// rebinding a different instance is rejected so a run can never be
    /// silently repointed at another execution's stage data.</summary>
    /// <summary>Ledger-owned coordination used by snapshot maintenance and
    /// workflow execution so cleanup cannot race a starting/replayed run.</summary>
    ValueTask<bool> TryClaimMaintenanceAsync(
        string name, string token, TimeSpan lease, CancellationToken ct = default);
    ValueTask<bool> RenewMaintenanceAsync(
        string name, string token, TimeSpan lease, CancellationToken ct = default);
    ValueTask<bool> ReleaseMaintenanceAsync(
        string name, string token, CancellationToken ct = default);
    ValueTask<bool> IsMaintenanceActiveAsync(string name, CancellationToken ct = default);
    /// <summary>True when any lease name starts with <paramref name="prefix"/>;
    /// used by cleanup to observe all active execution leases.</summary>
    ValueTask<bool> HasActiveMaintenanceAsync(string prefix, CancellationToken ct = default);
    ValueTask WaitForMaintenanceClearAsync(
        string name, TimeSpan timeout, CancellationToken ct = default);

    /// <summary>Bounded summary reads for a status screen that is polled:
    /// totals come from the database instead of loading every row.</summary>
    ValueTask<int> CountRunsAsync(CancellationToken ct = default);
    ValueTask<IReadOnlyDictionary<string, int>> CountDeliveriesByStatusAsync(CancellationToken ct = default);
    /// <summary>The newest deliveries (insertion order), so a status screen
    /// shows recent evidence without reading the whole delivery history.</summary>
    ValueTask<IReadOnlyList<PagedDelivery>> ListRecentDeliveriesPageAsync(
        int skip, int take, CancellationToken ct = default);
    ValueTask<bool> SetRunInstanceAsync(string runId, string instanceId, CancellationToken ct = default);
    ValueTask<string?> GetRunInstanceAsync(string runId, CancellationToken ct = default);
    /// <summary>The exact definition snapshot used by the run, including
    /// binding parameters and FileProfile substitution.</summary>
    ValueTask SetRunDefinitionAsync(string runId, string definitionJson, CancellationToken ct = default);
    ValueTask<string?> GetRunDefinitionAsync(string runId, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionRun>> ListRunsAsync(CancellationToken ct = default);
    ValueTask<CollectionFile> DiscoverAsync(string collectionId, DiscoveredFile file, CancellationToken ct = default);
    ValueTask<CollectionFile?> GetFileByIdentityAsync(string identityKey, CancellationToken ct = default);
    ValueTask<CollectionFile?> GetFileByIdentityAsync(
        string resourceId, string identityKey, CancellationToken ct = default);
    ValueTask<CollectionFile?> GetFileAsync(string fileId, CancellationToken ct = default);
    /// <summary>Rows the reader actually parsed for one file. Verification
    /// compares this ledger number with the sink and a fresh file scan.</summary>
    ValueTask RecordParsedRowsAsync(string fileId, long rows, CancellationToken ct = default);
    ValueTask MarkFileAsync(string fileId, string status, CancellationToken ct = default);
    ValueTask<FileDelivery> StartDeliveryAsync(
        string collectionFileId, string targetId, string idempotencyKey,
        string targetKind = "record", string? runId = null, CancellationToken ct = default);
    ValueTask<DeliveryClaim?> TryClaimDeliveryAsync(
        string runId, string deliveryId, TimeSpan lease, CancellationToken ct = default);
    ValueTask<bool> RenewDeliveryLeaseAsync(
        string deliveryId, string claimToken, TimeSpan lease, CancellationToken ct = default);
    ValueTask<bool> TryClaimDeliveryAsync(string deliveryId, CancellationToken ct = default);
    ValueTask<DeliveryOutcome> CompleteDeliveryAsync(
        string deliveryId, string claimToken, int records, CancellationToken ct = default);
    ValueTask<DeliveryOutcome> CompleteDeliveryAsync(
        string deliveryId, string claimToken, ProcessingResult result, CancellationToken ct = default);
    ValueTask CompleteDeliveryAsync(string deliveryId, int records, CancellationToken ct = default);
    ValueTask<DeliveryOutcome> FailDeliveryAsync(
        string deliveryId, string claimToken, string error, CancellationToken ct = default);
    ValueTask FailDeliveryAsync(string deliveryId, string error, CancellationToken ct = default);
    ValueTask<IReadOnlyList<FileDelivery>> GetRetrableDeliveriesAsync(CancellationToken ct = default);
    ValueTask<IReadOnlyList<FileDelivery>> GetRetriableDeliveriesAsync(
        string? targetId = null, CancellationToken ct = default);
    ValueTask<FileDelivery?> GetDeliveryAsync(string deliveryId, CancellationToken ct = default);
    ValueTask<IReadOnlyList<string>> GetRunIdsByDeliveryAsync(
        string deliveryId, CancellationToken ct = default);
    ValueTask<IReadOnlyList<FileDelivery>> ListAllDeliveriesAsync(CancellationToken ct = default);
    /// <summary>Bounded read windows for the console. The limit/offset is
    /// applied in the database, never after loading the whole history.</summary>
    ValueTask<IReadOnlyList<CollectionRun>> ListRunsPageAsync(
        int skip, int take, CancellationToken ct = default);
    ValueTask<IReadOnlyList<PagedDelivery>> ListDeliveriesPageAsync(
        int skip, int take, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionFile>> ListFilesPageAsync(
        int skip, int take, CancellationToken ct = default);
    ValueTask<IReadOnlyList<FileDelivery>> ListDeliveriesByFilesAsync(
        IReadOnlyList<string> fileIds, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionFile>> ListFilesAsync(string collectionId, CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionFile>> ListAllFilesAsync(CancellationToken ct = default);
    ValueTask<IReadOnlyList<CollectionFile>> ListFilesForResourceAsync(
        string resourceId, DateOnly fromInclusive, DateOnly toInclusive,
        CancellationToken ct = default);
    /// <summary>Durable diagnostics for top-level recovery/scheduler findings.
    /// Payload is already redacted by the producer.</summary>
    ValueTask RecordDiagnosticAsync(
        string category, string key, string payload, CancellationToken ct = default);
    ValueTask<IReadOnlyList<RuntimeDiagnostic>> ListDiagnosticsAsync(
        string category, CancellationToken ct = default);
}

public interface IHistoricalRangePlanner
{
    SourceDateRange Plan(DateTimeOffset now, TimeSpan exclusiveLookback);
}
