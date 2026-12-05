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

/// node reads its inputs from predecessor nodes along the published edges;
/// there is no centralized transform sweep or per-sink collection restart.</summary>
internal sealed class PublishedNodeExecutor : IIndustrialNodeExecutor
{
    private static readonly System.Text.Json.JsonSerializerOptions WebJson =
        new(System.Text.Json.JsonSerializerDefaults.Web);

private static IReadOnlySet<DateOnly> PlannedDates(IReadOnlyDictionary<string, object?> config)
{
    var result = new HashSet<DateOnly>();
    if (!config.TryGetValue("businessDates", out var raw) || raw is null) return result;
    var values = raw switch
    {
        string text => text.Split(',', StringSplitOptions.RemoveEmptyEntries),
        IEnumerable<string> list => list,
        JsonElement element when element.ValueKind == JsonValueKind.Array =>
            element.EnumerateArray().Select(item => item.GetString()),
        JsonArray array => array.Select(item => item?.GetValue<string>()),
        IEnumerable<object?> list => list.Select(item => item?.ToString()),
        _ => [],
    };
    foreach (var value in values)
    {
        if (DateOnly.TryParseExact(value, "yyyy-MM-dd", out var date)) result.Add(date);
    }
    return result;
}
    private readonly string _workflowId;
    private readonly string _resourceId;
    private readonly string? _bindingId;
    private readonly string? _machineId;
    private readonly string? _businessDates;
    private readonly WorkflowDefinition _definition;
    private readonly ICollectionLedger _ledger;
    private readonly IResourceRegistry _resources;
    private readonly ICredentialVault _vault;
    private readonly IHistoricalRangePlanner _planner;
    private readonly IFileSource _source;
    private readonly IRecordReader _reader;
    private readonly IStageOutputStore _stage;
    private readonly Broker<IRecordSinkFactory> _factories;
    private readonly IRecordSink _defaultSink;
    private readonly IArchiveSink _archive;
    private readonly Broker<IIndustrialNodeHandler>? _handlers;
    private readonly IReadOnlyDictionary<string, NodeDescriptor>? _nodeTypes;
    private readonly Dictionary<string, NodeDescriptor?> _descriptorsByNodeId = new(StringComparer.Ordinal);
    private readonly Action<IReadOnlyDictionary<DateOnly, int>>? _onSourceDates;
    private readonly Action<IReadOnlySet<DateOnly>>? _onSkippedDates;
    private readonly string _definitionJson;
    private readonly string _definitionHash;
    private readonly string _snapshotRoot;
    private readonly TimeSpan _leaseHeartbeat;
    private static readonly TimeSpan DeliveryLease = TimeSpan.FromMinutes(5);
    private readonly Dictionary<string, List<DiscoveredFile>> _files = new(StringComparer.Ordinal);
    private readonly Dictionary<string, CollectionFile> _ledgerFiles = new(StringComparer.Ordinal);
    private readonly List<string> _executed = [];
    private readonly Dictionary<string, NodeView> _views = new(StringComparer.Ordinal);
    private string? _runId;
    private readonly string? _retryDeliveryId;
    private readonly string? _retryTargetId;
    private string _instanceId = string.Empty;
    private int _remainingConsequences;
    private readonly bool _hasDeliveryNodes;
    public bool HasDeliveryNodes => _hasDeliveryNodes;
    private int _anyFailure;
    private readonly TimeZoneInfo? _defaultBusinessZone;
    // Identity keys → reason of the files whose delivery to a target did not
    // finish in THIS execution. They decide which business dates fail; the
    // other dates planned by the same run keep their own outcome.
    private readonly ConcurrentDictionary<string, string> _failedSources = new(StringComparer.Ordinal);

    /// <summary>Business dates of the files that failed delivery, each with
    /// the reason. Empty when the run itself did not complete: then every
    /// planned date fails.</summary>
    public IReadOnlyDictionary<DateOnly, string> FailedDateErrors
    {
        get
        {
            if (_failedSources.IsEmpty) return new Dictionary<DateOnly, string>();
            var errors = new Dictionary<DateOnly, List<string>>();
            foreach (var files in _files.Values)
            {
                foreach (var file in files)
                {
                    if (!_failedSources.TryGetValue(file.Identity.Key, out var reason)) continue;
                    var date = DateOnly.FromDateTime(file.SourceDate.UtcDateTime);
                    if (!errors.TryGetValue(date, out var reasons)) errors[date] = reasons = [];
                    reasons.Add($"{file.Identity.RelativePath}: {reason}");
                }
            }
            return errors.ToDictionary(pair => pair.Key,
                pair => string.Join("; ", pair.Value.Distinct(StringComparer.Ordinal)));
        }
    }

    public PublishedNodeExecutor(
        string workflowId, string resourceId, WorkflowDefinition definition,
        ICollectionLedger ledger,
        IResourceRegistry resources, ICredentialVault vault,
        IHistoricalRangePlanner planner, IFileSource source, IRecordReader reader,
        IStageOutputStore stage, Broker<IRecordSinkFactory> factories,
        IRecordSink defaultSink, IArchiveSink archive,
        string? retryDeliveryId = null, string? retryTargetId = null,
        Broker<IIndustrialNodeHandler>? handlers = null,
        Action<IReadOnlyDictionary<DateOnly, int>>? onSourceDates = null,
        Action<IReadOnlySet<DateOnly>>? onSkippedDates = null,
        string? definitionJson = null, string? definitionHash = null,
        string? snapshotRoot = null, TimeSpan? leaseHeartbeat = null,
        IReadOnlyDictionary<string, NodeDescriptor>? nodeTypes = null,
        TimeZoneInfo? defaultBusinessZone = null,
        string? bindingId = null, string? machineId = null, string? businessDates = null)
    {
        _defaultBusinessZone = defaultBusinessZone;
        _bindingId = bindingId;
        _machineId = machineId;
        _businessDates = businessDates;
        _leaseHeartbeat = leaseHeartbeat is { } heartbeat && heartbeat > TimeSpan.Zero
            ? heartbeat : TimeSpan.FromSeconds(60);
        _handlers = handlers;
        _onSourceDates = onSourceDates;
        _onSkippedDates = onSkippedDates;
        _definitionJson = definitionJson ?? JsonSerializer.Serialize(definition, WebJson);
        _definitionHash = definitionHash ?? ElsaPersistedExecution.DefinitionHash(_definitionJson);
        _snapshotRoot = snapshotRoot
                         ?? Path.Combine(Path.GetTempPath(), "gocordis-industrial", "industrial-snapshots");
        _retryDeliveryId = retryDeliveryId;
        _retryTargetId = retryTargetId;
        _workflowId = workflowId;
        _resourceId = resourceId;
        _definition = definition;
        _ledger = ledger;
        _resources = resources;
        _vault = vault;
        _planner = planner;
        _source = source;
        _reader = reader;
        _stage = stage;
        _factories = factories;
        _defaultSink = defaultSink;
        _archive = archive;
        _nodeTypes = nodeTypes;
        // Resolve every graph node's descriptor once: edge classification
        // (control vs data) must follow the declared port TYPE from the
        // node catalog — the same rule the publish validator applies —
        // never the port NAME.
        foreach (var node in definition.Nodes)
        {
            _descriptorsByNodeId[node.Id] =
                nodeTypes?.GetValueOrDefault(node.Type);
        }
        // Every delivery-shaped node (database sink AND archive) owns one
        // completion slot; the run is terminal only after all of them are
        // done, independent of their order in the flowchart.
        foreach (var node in definition.Nodes)
        {
            var custom = handlers?.Providers.FirstOrDefault(handler =>
                string.Equals(handler.NodeType, node.Type, StringComparison.Ordinal));
            // Delivery identity comes from the handler contract first, then
            // the catalog role. The name check is a legacy fallback for a
            // descriptor-less node, not the primary rule.
            var descriptor = _descriptorsByNodeId.GetValueOrDefault(node.Id);
            if (custom?.Completion == IndustrialNodeCompletion.Delivery ||
                string.Equals(descriptor?.Role, "sink", StringComparison.OrdinalIgnoreCase) ||
                IndustrialNodeKinds.IsSink(node.Type) ||
                IndustrialNodeKinds.IsArchive(node.Type))
            {
                Interlocked.Increment(ref _remainingConsequences);
            }
        }
        _hasDeliveryNodes = _remainingConsequences > 0;
    }

    public IReadOnlyList<string> Executed => _executed;
    public IReadOnlyList<NodeExecutionView> NodeViews => _views.Values
        .Select(view => new NodeExecutionView(
            view.NodeId, view.Status, view.Records, view.Files, view.Error, view.Samples))
        .OrderBy(view => view.NodeId, StringComparer.Ordinal).ToArray();
    public string? RunId => _runId;
    public bool AnyFailure => Volatile.Read(ref _anyFailure) != 0;
    public bool FatalExit { get; private set; }

    private sealed class NodeView(string nodeId)
    {
        public string NodeId { get; } = nodeId;
        public string Status { get; set; } = "Running";
        public int Records { get; set; }
        public int Files { get; set; }
        public string? Error { get; set; }
        public IReadOnlyList<string> Samples { get; set; } = [];
    }

    private NodeView View(string nodeId)
    {
        if (!_views.TryGetValue(nodeId, out var view))
        {
            view = new NodeView(nodeId);
            _views[nodeId] = view;
        }
        return view;
    }

    private sealed class SampleAccumulator
    {
        private readonly List<string> _values = new(3);
        public int Count { get; private set; }
        public IReadOnlyList<string> Values => _values;
        public void Add(RecordEnvelope record)
        {
            Count++;
            if (_values.Count < 3)
                _values.Add(record.Values.GetValueOrDefault("record_id")?.ToString() ?? record.Source.Key);
        }
    }

    /// <summary>Data inputs only. The control input (trigger → node)
    /// orders execution but never carries records or files: edges are
    /// classified by the DECLARED PORT TYPE from the node catalog — the
    /// same rule the publish validator applies — so a plug-in node whose
    /// control port is not named "control" is still classified
    /// correctly. The port-name fallback only covers nodes missing from
    /// the catalog, which cannot happen for a published workflow.
    /// Multiple data inputs are a declared union — every wired upstream
    /// dataset is read; per-file delivery scoping is preserved
    /// downstream because SinkRecordPartitioner splits by source file.
    /// </summary>
    private IEnumerable<string> DataInputs(string nodeId) => _definition.Edges
        .Where(edge => edge.Target == nodeId && !IsControlEdge(edge))
        .Select(edge => edge.Source)
        .Distinct(StringComparer.Ordinal);

    private bool IsControlEdge(WorkflowEdge edge)
    {
        var port = _descriptorsByNodeId.GetValueOrDefault(edge.Target)
            ?.Inputs.FirstOrDefault(candidate => candidate.Name == edge.TargetPort);
        return port is not null
            ? port.Type == Industrial.Contracts.PortType.Control
            : string.Equals(edge.TargetPort, "control", StringComparison.OrdinalIgnoreCase);
    }

    /// <summary>Stage-backed async record flow. Records are read from the
    /// predecessor's persisted dataset one at a time; no stage keeps a full
    /// batch in memory. A predecessor's output is accepted in either
    /// documented shape — a transform/validation node stores a
    /// TransformResultRef wrapping its dataset, a reader or a plug-in node
    /// publishing through <see cref="IndustrialNodeExecutionContext.PublishRecords"/>
    /// stores a bare DatasetRef — so reading never guesses from node
    /// names.</summary>
    private async IAsyncEnumerable<RecordEnvelope> RecordsFromAsync(
        string nodeId, [EnumeratorCancellation] CancellationToken ct = default)
    {
        foreach (var input in DataInputs(nodeId))
        {
            var predecessor = _definition.Nodes.FirstOrDefault(node =>
                string.Equals(node.Id, input, StringComparison.Ordinal));
            if (predecessor is null) continue;
            var fingerprint = Fingerprint(predecessor);
            var transformed = await _stage.TryGetAsync<TransformResultRef>(
                _instanceId, predecessor.Id, fingerprint, ct);
            var dataset = transformed?.Dataset
                ?? await _stage.TryGetAsync<DatasetRef>(
                    _instanceId, predecessor.Id, fingerprint, ct);
            if (dataset is null) continue;
            await foreach (var record in _stage.ReadAsync(dataset, ct).WithCancellation(ct))
            {
                yield return record;
            }
        }
    }

    /// <summary>Files resolve transitively along data edges to the node
    /// that discovered them. A node holding its own file batch (a source,
    /// or a resumed cached batch) terminates the walk. There is
    /// deliberately NO global fallback: a graph whose declared data path
    /// reaches no file batch yields an empty set here, and publish-time
    /// validation (data-source-reachable gate) rejects such graphs before
    /// they can run. The old "fall back to every file in the run" behavior
    /// silently cross-wired multiple sources and is removed.</summary>
    private List<DiscoveredFile> FilesFrom(string nodeId)
    {
        var result = new List<DiscoveredFile>();
        var seenFiles = new HashSet<string>(StringComparer.Ordinal);
        var visited = new HashSet<string>(StringComparer.Ordinal);
        var queue = new Queue<string>();
        queue.Enqueue(nodeId);
        while (queue.Count > 0)
        {
            var current = queue.Dequeue();
            if (!visited.Add(current)) continue;
            if (_files.TryGetValue(current, out var files))
            {
                foreach (var file in files)
                {
                    if (seenFiles.Add(file.Identity.Key)) result.Add(file);
                }
                continue; // files originate here; the walk stops at a producer
            }
            foreach (var input in DataInputs(current)) queue.Enqueue(input);
        }
        return result;
    }

    private TimeSpan Lookback()
    {
        if (_definition.Layout.TryGetValue("lookbackDays", out var days) && days is not null &&
            double.TryParse(days.ToString(), out var parsed) && parsed > 0)
        {
            return TimeSpan.FromDays(parsed);
        }
        return TimeSpan.FromDays(1);
    }

    public async ValueTask ExecuteAsync(
        string instanceId, string nodeId, string activityType, string nodeType,
        CancellationToken cancellationToken)
    {
        _instanceId = instanceId;
        _executed.Add(nodeId);
        var node = _definition.Nodes.SingleOrDefault(item => item.Id == nodeId)
                   ?? throw new InvalidOperationException($"published node '{nodeId}' is missing");
        var view = View(nodeId);
        try
        {
            var custom = _handlers?.Providers.FirstOrDefault(handler =>
                string.Equals(handler.NodeType, node.Type, StringComparison.Ordinal));
            if (custom is not null)
            {
                // The executor owns the stage key (instance, node, config
                // fingerprint) that downstream RecordsFromAsync reads — a
                // plug-in producer MUST publish through this delegate; a
                // handler writing IStageOutputStore directly would use a
                // key nothing downstream can resolve.
                async ValueTask<DatasetRef> PublishRecords(
                    IAsyncEnumerable<RecordEnvelope> records, CancellationToken token) =>
                    await _stage.SpoolAsync(_instanceId, node.Id, Fingerprint(node), records, token);
                await custom.ExecuteAsync(new IndustrialNodeExecutionContext(
                    _definition, node, _instanceId, _runId, DataInputs(node.Id).ToArray(),
                    RecordsFromAsync, _stage, _ledger, _resources, _vault, _factories,
                    _defaultSink, _source, _reader,
                    (count, samples) =>
                    {
                        view.Records = count;
                        view.Samples = samples;
                    }, PublishRecords), cancellationToken);
                if (view.Status == "Running") view.Status = "Succeeded";
                if (custom.Completion == IndustrialNodeCompletion.Delivery)
                    await FinishRunIfComplete(cancellationToken);
                return;
            }
            // nodeType here is the coarse Activity category produced by
            // IndustrialNodeActivityBase (source/reader/mapping/validate/
            // archive/sink/trigger/custom), not the catalog node type.
            // Dispatch is exact so a node type containing "sink" cannot
            // silently fall into a built-in path; handler-first above owns
            // plugin execution, and an unhandled custom node fails loudly.
            switch (nodeType)
            {
                case "trigger":
                    // The trigger orders the graph; it owns no data work.
                    break;
                case "source":
                    await ExecuteSourceAsync(node, cancellationToken);
                    break;
                case "reader":
                    await ExecuteReaderAsync(node, cancellationToken);
                    break;
                case "mapping":
                    await ExecuteMappingAsync(node, cancellationToken);
                    break;
                case "validate":
                    await ExecuteValidationAsync(node, cancellationToken);
                    break;
                case "archive":
                    await ExecuteArchiveAsync(node, cancellationToken);
                    break;
                case "sink":
                    await ExecuteSinkAsync(node, cancellationToken);
                    break;
                default:
                    throw new InvalidOperationException(
                        $"node '{node.Id}' of type '{node.Type}' has no registered handler and no built-in executor path");
            }
            if (view.Status == "Running") view.Status = "Succeeded";
        }
        catch (Exception ex)
        {
            var safeError = SensitiveDataRedactor.Redact(ex.Message);
            view.Status = cancellationToken.IsCancellationRequested ? "Interrupted" : "Failed";
            view.Error = safeError;
            throw;
        }
    }


    private string Fingerprint(WorkflowNode node)
    {
        var material = string.Join("|",
            $"{_workflowId}:{_definition.Version}", node.Id, node.Type,
            JsonSerializer.Serialize(node.Config));
        return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(material)));
    }

    private ValueTask<T?> CachedAsync<T>(WorkflowNode node, CancellationToken ct) where T : class =>
        _stage.TryGetAsync<T>(_instanceId, node.Id, Fingerprint(node), ct);

    private async ValueTask<DiscoveredFile> RelocateAsync(BatchFileRef file, CancellationToken ct)
    {
        var resource = await _resources.GetAsync(file.ResourceId, ct)
                       ?? throw new InvalidOperationException($"resource '{file.ResourceId}' is no longer registered");
        var root = resource.Configuration.TryGetValue("root", out var value) ? value?.ToString() : null;
        if (string.IsNullOrWhiteSpace(root) && string.IsNullOrWhiteSpace(file.SnapshotPath))
            throw new InvalidOperationException("resource has no root");
        var fullPath = string.IsNullOrWhiteSpace(file.SnapshotPath)
            ? Path.Combine(root!, file.RelativePath)
            : file.SnapshotPath!;
        if (!File.Exists(fullPath))
        {
            throw new InvalidOperationException(
                $"staged source file '{file.IdentityKey}' no longer exists at '{fullPath}'");
        }
        FileIdentity identity;
        if (string.IsNullOrWhiteSpace(file.SnapshotPath))
        {
            identity = FileIdentityFactory.Create(fullPath, root!, resource.Id, file.SourceDate);
        }
        else
        {
            identity = FileIdentityFactory.CreateFromSnapshot(
                fullPath, file.RelativePath, file.IdentityKey,
                resource.Id, file.ContentHash, file.SourceDate);
        }
        StagedFileIdentity.Verify(file, identity);
        return new DiscoveredFile(identity, fullPath, file.SourceDate, resource.Id);
    }

    private async ValueTask ExecuteSourceAsync(WorkflowNode node, CancellationToken ct)
    {
        var cached = await CachedAsync<FileBatchRef>(node, ct);
        if (cached is not null)
        {
            // A resumed instance must keep the original run id so its
            // incomplete deliveries belong to the same run-scoped ledger.
            _runId = cached.RunId;
            // A resumed run must still point at the instance whose stage
            // outputs it reuses; legacy runs may not carry the link yet.
            await _ledger.SetRunInstanceAsync(_runId!, _instanceId, ct);
            // Never overwrite a run snapshot with a different definition.
            // Recovery of a bound binding must keep its exact bound JSON.
            var stored = await _ledger.GetRunDefinitionAsync(_runId!, ct);
            if (string.IsNullOrWhiteSpace(stored))
            {
                await _ledger.SetRunDefinitionAsync(_runId!, _definitionJson, ct);
            }
            else if (!string.Equals(ElsaPersistedExecution.DefinitionHash(stored),
                         _definitionHash, StringComparison.Ordinal))
            {
                throw new InvalidOperationException(
                    $"run '{_runId}' snapshot belongs to a different definition; refusing to resume");
            }
            var files = new List<DiscoveredFile>();
            foreach (var refFile in cached.Files)
            {
                var ledgerFile = await _ledger.GetFileAsync(refFile.CollectionFileId, ct);
                if (ledgerFile is null) continue;
                _ledgerFiles[ledgerFile.Identity.Key] = ledgerFile;
                files.Add(await RelocateAsync(refFile, ct));
            }
            _files[node.Id] = files;
            View(node.Id).Status = "Reused";
            View(node.Id).Files = files.Count;
            return;
        }

        if (_runId is null)
        {
            _runId = (await _ledger.StartAsync(
                _workflowId, _bindingId, _machineId, _businessDates, ct)).Id;
            await _ledger.BeginRunAsync(_runId, ct);
            await _ledger.SetRunInstanceAsync(_runId, _instanceId, ct);
            await _ledger.SetRunDefinitionAsync(_runId, _definitionJson, ct);
        }

        var resourceId = node.Config.TryGetValue("resourceId", out var configured)
                         && configured is not null && !string.IsNullOrWhiteSpace(configured.ToString())
            ? configured.ToString()!
            : _resourceId;
        var profileJson = new NodeConfigReader(node.Config).GetString("fileProfile", string.Empty);
        var fileProfile = string.IsNullOrWhiteSpace(profileJson)
            ? null : JsonSerializer.Deserialize<FileProfileDefinition>(profileJson, WebJson);
        var resourceDefinition = await _resources.GetAsync(resourceId, ct);
        var discoveryRoot = resourceDefinition?.Configuration.TryGetValue("root", out var configuredRoot) == true
            ? configuredRoot?.ToString() ?? string.Empty
            : string.Empty;
        var plannedDates = PlannedDates(node.Config);
        var bindingRun = node.Config.TryGetValue("bindingRun", out var bindingFlag) &&
                         bool.TryParse(bindingFlag?.ToString(), out var isBindingRun) && isBindingRun;
        if (bindingRun && plannedDates.Count == 0)
        {
            // A binding run with no planned business dates must not fall
            // back to a wall-clock lookback: that would re-read files
            // whose production window is still open.
            _files[node.Id] = [];
            View(node.Id).Files = 0;
            await _stage.CommitAsync(_instanceId, node.Id, Fingerprint(node),
                new FileBatchRef($"batch-{Guid.NewGuid():N}", _instanceId, node.Id,
                    Fingerprint(node), [], _runId), ct);
            return;
        }
        // A planned business date may arrive late: its file mtime is older
        // than the lookback but its encoded date is still in the window.
        var range = plannedDates.Count > 0
            ? new SourceDateRange(
                new DateTimeOffset(plannedDates.Min().ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc)),
                new DateTimeOffset(plannedDates.Max().AddDays(1).ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc)))
            : _planner.Plan(DateTimeOffset.UtcNow, Lookback());
        // Profile date rules are applied inside discovery, before the
        // range filter, so a late directory/file with an old mtime is not
        // lost before FileProfileDiscovery can read its business date.
        // A dateless file belongs to the day of its last write in the
        // business zone of the run, never to its UTC day.
        var discovered = await _source.DiscoverAsync(
            resourceId, range, fileProfile,
            plannedDates.Count > 0 ? plannedDates : null, ResolveBusinessZone(node.Config), ct);
        discovered = FileProfileDiscovery.Apply(fileProfile, discovered, discoveryRoot);
        var fileNamePattern = new NodeConfigReader(node.Config).GetString("fileNamePattern", string.Empty);
        if (!string.IsNullOrWhiteSpace(fileNamePattern))
        {
            var regex = new System.Text.RegularExpressions.Regex(
                "^" + System.Text.RegularExpressions.Regex.Escape(fileNamePattern)
                    .Replace("\\*", ".*").Replace("\\?", ".") + "$",
                System.Text.RegularExpressions.RegexOptions.IgnoreCase);
            discovered = discovered.Where(file =>
                regex.IsMatch(Path.GetFileName(file.FullPath))).ToArray();
        }
        if (plannedDates.Count > 0)
            discovered = discovered.Where(file => plannedDates.Contains(
                DateOnly.FromDateTime(file.SourceDate.UtcDateTime))).ToArray();
        var discoveredFiles = new List<DiscoveredFile>();
        var batchFiles = new List<BatchFileRef>();
        var skippedDates = new HashSet<DateOnly>();
        foreach (var file in discovered)
        {
            // Freeze the exact bytes before they enter the ledger. A
            // producer that changed the file after discovery is treated
            // as "not ready" and re-probed, not recorded with a stale hash.
            var snapshot = await ImmutableFileSnapshot.CreateAsync(
                file.FullPath, file.Identity, _snapshotRoot, ct);
            if (snapshot is null)
            {
                skippedDates.Add(DateOnly.FromDateTime(file.SourceDate.UtcDateTime));
                continue;
            }
            var snapshotFile = file with
            {
                FullPath = snapshot.FullPath,
                Identity = snapshot.Identity,
            };
            var known = await _ledger.GetFileByIdentityAsync(
                snapshotFile.ResourceId, snapshotFile.Identity.Key, ct);
            var ledgerFile = known ?? await _ledger.DiscoverAsync(_runId!, snapshotFile, ct);
            _ledgerFiles[snapshotFile.Identity.Key] = ledgerFile;
            discoveredFiles.Add(snapshotFile);
            batchFiles.Add(new BatchFileRef(ledgerFile.Id, snapshotFile.ResourceId,
                snapshotFile.Identity.Key, snapshotFile.Identity.RelativePath,
                snapshotFile.Identity.ContentHash, snapshotFile.SourceDate,
                snapshotFile.Identity.Length, snapshotFile.Identity.LastWriteUtc,
                snapshot.FullPath));
        }
        _files[node.Id] = discoveredFiles;
        View(node.Id).Files = discoveredFiles.Count;
        _onSourceDates?.Invoke(discoveredFiles
            .GroupBy(file => DateOnly.FromDateTime(file.SourceDate.UtcDateTime))
            .ToDictionary(group => group.Key, group => group.Count()));
        if (skippedDates.Count > 0) _onSkippedDates?.Invoke(skippedDates);
        await _stage.CommitAsync(_instanceId, node.Id, Fingerprint(node),
            new FileBatchRef($"batch-{Guid.NewGuid():N}", _instanceId, node.Id,
                Fingerprint(node), batchFiles, _runId), ct);
    }

    private async ValueTask ExecuteReaderAsync(WorkflowNode node, CancellationToken ct)
    {
        var cached = await CachedAsync<DatasetRef>(node, ct);
        if (cached is not null)
        {
            var cachedSample = new SampleAccumulator();
            await foreach (var record in _stage.ReadAsync(cached, ct).WithCancellation(ct))
            {
                cachedSample.Add(record);
            }
            View(node.Id).Status = "Reused";
            View(node.Id).Records = cachedSample.Count;
            View(node.Id).Samples = cachedSample.Values;
            return;
        }

        var reader = node.Type.Contains("reader.csv", StringComparison.OrdinalIgnoreCase)
            ? new CsvRecordReader(node.Config)
            : node.Type.Contains("reader.excel", StringComparison.OrdinalIgnoreCase)
                ? new ExcelRecordReader(node.Config)
                : _reader;
        var sample = new SampleAccumulator();
        async IAsyncEnumerable<RecordEnvelope> ReadFiles(
            [EnumeratorCancellation] CancellationToken token)
        {
            foreach (var file in FilesFrom(node.Id))
            {
                var fileRows = 0L;
                await foreach (var record in reader.ReadAsync(file, token).WithCancellation(token))
                {
                    sample.Add(record);
                    fileRows++;
                    yield return record;
                }
                // The parsed count is the middle number in the consistency
                // verdict: file matrix vs ledger vs sink. Persist it before
                // any sink can complete the file.
                if (_ledgerFiles.TryGetValue(file.Identity.Key, out var ledgerFile))
                    await _ledger.RecordParsedRowsAsync(ledgerFile.Id, fileRows, token);
            }
        }
        await _stage.SpoolAsync(_instanceId, node.Id, Fingerprint(node), ReadFiles(ct), ct);
        View(node.Id).Records = sample.Count;
        View(node.Id).Samples = sample.Values;
    }

    private async ValueTask ExecuteMappingAsync(WorkflowNode node, CancellationToken ct)
    {
        var cached = await CachedAsync<TransformResultRef>(node, ct);
        if (cached is not null)
        {
            var cachedSample = new SampleAccumulator();
            await foreach (var record in _stage.ReadAsync(cached.Dataset, ct).WithCancellation(ct))
            {
                cachedSample.Add(record);
            }
            View(node.Id).Status = "Reused";
            View(node.Id).Records = cachedSample.Count;
            View(node.Id).Samples = cachedSample.Values;
            return;
        }
        var transform = new MappingTransform(node.Config);
        var sample = new SampleAccumulator();
        async IAsyncEnumerable<RecordEnvelope> Map(
            [EnumeratorCancellation] CancellationToken token)
        {
            await foreach (var record in RecordsFromAsync(node.Id, token).WithCancellation(token))
            {
                var mapped = transform.Apply(record);
                sample.Add(mapped);
                yield return mapped;
            }
        }
        var dataset = await _stage.SpoolAsync(
            _instanceId, node.Id + "-dataset", Fingerprint(node), Map(ct), ct);
        await _stage.CommitAsync(_instanceId, node.Id, Fingerprint(node),
            new TransformResultRef($"transform-{Guid.NewGuid():N}", _instanceId, node.Id,
                Fingerprint(node), dataset, sample.Count, 0), ct);
        View(node.Id).Records = sample.Count;
        View(node.Id).Samples = sample.Values;
    }

    private async ValueTask ExecuteValidationAsync(WorkflowNode node, CancellationToken ct)
    {
        var cached = await CachedAsync<TransformResultRef>(node, ct);
        if (cached is not null)
        {
            var cachedSample = new SampleAccumulator();
            await foreach (var record in _stage.ReadAsync(cached.Dataset, ct).WithCancellation(ct))
            {
                cachedSample.Add(record);
            }
            View(node.Id).Status = "Reused";
            View(node.Id).Records = cachedSample.Count;
            View(node.Id).Samples = cachedSample.Values;
            return;
        }

        var transform = new ValidationTransform(node.Config);
        var sample = new SampleAccumulator();
        var rejected = 0;
        var warnings = 0;

        async IAsyncEnumerable<RecordEnvelope> Valid(
            [EnumeratorCancellation] CancellationToken token)
        {
            await foreach (var record in RecordsFromAsync(node.Id, token).WithCancellation(token))
            {
                if (transform.TryApply(record, out var applied, out var reason) && applied is not null)
                {
                    sample.Add(applied);
                    yield return applied;
                    continue;
                }
                rejected++;
                if (transform.OnInvalid == "fail")
                {
                    throw new InvalidOperationException(
                        $"validation failed for {record.Source.Key}: {reason}");
                }
                if (transform.OnInvalid == "warn")
                {
                    warnings++;
                    sample.Add(record);
                    yield return record;
                }
            }
        }

        var dataset = await _stage.SpoolAsync(
            _instanceId, node.Id + "-dataset", Fingerprint(node), Valid(ct), ct);
        // Re-evaluate the staged input for quarantine instead of retaining
        // rejected records in memory during the first pass.
        if (transform.OnInvalid == "quarantine" && rejected > 0)
        {
            async IAsyncEnumerable<RecordEnvelope> Quarantine(
                [EnumeratorCancellation] CancellationToken token)
            {
                await foreach (var record in RecordsFromAsync(node.Id, token).WithCancellation(token))
                {
                    if (!transform.TryApply(record, out var applied, out _) || applied is null)
                        yield return record;
                }
            }
            await _stage.SpoolAsync(_instanceId, node.Id + "-quarantine", Fingerprint(node),
                Quarantine(ct), ct);
        }

        View(node.Id).Records = sample.Count;
        View(node.Id).Samples = sample.Values;
        if (rejected > 0) View(node.Id).Error = $"{rejected} record(s) rejected";
        await _stage.CommitAsync(_instanceId, node.Id, Fingerprint(node),
            new TransformResultRef($"transform-{Guid.NewGuid():N}", _instanceId, node.Id,
                Fingerprint(node), dataset, sample.Count, rejected), ct);
    }

    private async ValueTask<IRecordSink> ResolveSinkAsync(WorkflowNode node, CancellationToken ct)
    {
        var targetId = node.Config.TryGetValue("targetResourceId", out var value)
            ? value?.ToString()
            : null;
        if (string.IsNullOrWhiteSpace(targetId)) return _defaultSink;
        var resource = await _resources.GetAsync(targetId, ct)
                       ?? throw new InvalidOperationException($"target resource '{targetId}' is not registered");
        var factory = _factories.Providers.FirstOrDefault(candidate =>
                          string.Equals(candidate.ResourceType, resource.Type, StringComparison.OrdinalIgnoreCase))
                      ?? throw new InvalidOperationException(
                          $"no sink factory is registered for resource type '{resource.Type}'");
        return await factory.CreateAsync(resource, _vault, node.Config, ct);
    }

    private async ValueTask ExecuteSinkAsync(WorkflowNode node, CancellationToken ct)
    {
        var cachedResult = await CachedAsync<DeliveryResultRef>(node, ct);
        if (cachedResult is not null && _retryDeliveryId is null && _retryTargetId is null)
        {
            View(node.Id).Status = "Reused";
            View(node.Id).Records = cachedResult.Records;
            await FinishRunIfComplete(ct);
            return;
        }
        var sink = await ResolveSinkAsync(node, ct);
        var delivered = 0;
        var stageComplete = true;
        var sinkSample = new SampleAccumulator();
        async IAsyncEnumerable<RecordEnvelope> Observed(
            [EnumeratorCancellation] CancellationToken token)
        {
            await foreach (var record in RecordsFromAsync(node.Id, token).WithCancellation(token))
            {
                sinkSample.Add(record);
                yield return record;
            }
        }
        var partitionIndex = 0;
        var datasets = await SinkRecordPartitioner.PartitionAsync(
            Observed(ct),
            (_, stream, token) => _stage.SpoolAsync(
                _instanceId, $"{node.Id}-partition-{partitionIndex++}",
                Fingerprint(node), stream, token),
            ct);
        View(node.Id).Samples = sinkSample.Values;
        foreach (var sourceKey in datasets.Keys)
        {
            if (!_ledgerFiles.TryGetValue(sourceKey, out var ledgerFile))
            {
                // A partition with no ledger file cannot be a completed node.
                stageComplete = false;
                continue;
            }
            var (completed, records) = await DeliverFileAsync(node, ledgerFile, sink.TargetId, "record",
                async token => (await sink.WriteAsync(ledgerFile.Id,
                    _stage.ReadAsync(datasets[sourceKey], token),
                    $"{sourceKey}->{sink.TargetId}", token)).Records, ct);
            if (!completed) stageComplete = false;
            else delivered += records;
        }
        // A file without data rows (header only, or every row dropped by a
        // validation rule) is a finished day, not a missing delivery. It gets
        // a zero-row delivery so the ledger, the run status and the business
        // date agree that the file was collected.
        foreach (var file in FilesFrom(node.Id))
        {
            if (datasets.ContainsKey(file.Identity.Key)) continue;
            if (!_ledgerFiles.TryGetValue(file.Identity.Key, out var ledgerFile))
            {
                stageComplete = false;
                continue;
            }
            var (completed, _) = await DeliverFileAsync(node, ledgerFile, sink.TargetId, "record",
                _ => new ValueTask<int>(0), ct);
            if (!completed) stageComplete = false;
        }
        View(node.Id).Records = delivered;
        if (stageComplete)
        {
            await _stage.CommitAsync(_instanceId, node.Id, Fingerprint(node),
                new DeliveryResultRef($"delivery-stage-{Guid.NewGuid():N}", sink.TargetId, delivered,
                    IdempotencyKey: string.Empty), ct);
        }
        await FinishRunIfComplete(ct);
    }

    /// <summary>One file to one target under the ledger claim. A write failure
    /// marks ONLY this file's business date as failed; a delivery held by
    /// another run, or whose completion the ledger rejects, is outstanding
    /// work and is never reported as a success.</summary>
    private async ValueTask<(bool Completed, int Records)> DeliverFileAsync(
        WorkflowNode node, CollectionFile ledgerFile, string targetId, string targetKind,
        Func<CancellationToken, ValueTask<int>> write, CancellationToken ct)
    {
        var key = $"{ledgerFile.Identity.Key}->{targetId}";
        var delivery = await _ledger.StartDeliveryAsync(
            ledgerFile.Id, targetId, key, targetKind, _runId, ct);
        if (_retryDeliveryId is not null && delivery.Id != _retryDeliveryId)
            return (delivery.Status == "Succeeded", 0);
        if (_retryTargetId is not null &&
            !string.Equals(targetId, _retryTargetId, StringComparison.Ordinal))
            return (delivery.Status == "Succeeded", 0);
        if (delivery.Status == "Succeeded") return (true, 0);
        var claim = await _ledger.TryClaimDeliveryAsync(
            _runId!, delivery.Id, TimeSpan.FromMinutes(5), ct);
        if (claim is null)
        {
            const string contested = "delivery is held by another run";
            await _ledger.MarkDeliveryContestedAsync(
                _runId!, delivery.Id, contested, ct);
            _failedSources.TryAdd(ledgerFile.Identity.Key, contested);
            return (false, 0);
        }
        try
        {
            // One time-based heartbeat covers the WHOLE write, not every
            // 250 records: a stalled or slow sink still keeps its claim.
            var records = await DeliveryLeaseHeartbeat.RunAsync(
                delivery.Id,
                write,
                token => _ledger.RenewDeliveryLeaseAsync(
                    delivery.Id, claim.ClaimToken, DeliveryLease, token),
                _leaseHeartbeat, ct);
            var outcome = await _ledger.CompleteDeliveryAsync(
                delivery.Id, claim.ClaimToken, records, ct);
            if (!outcome.Accepted)
            {
                // The rows were written but the claim was fenced meanwhile.
                // The delivery stays unfinished in the ledger; the retry
                // path (keyed by file + target) makes it safe to replay.
                _failedSources.TryAdd(ledgerFile.Identity.Key, outcome.Reason);
                var view = View(node.Id);
                view.Status = "Failed";
                view.Error = SensitiveDataRedactor.Redact(outcome.Reason);
                return (false, 0);
            }
            return (true, records);
        }
        catch (OperationCanceledException)
        {
            FatalExit = true;
            throw;
        }
        catch (Exception ex)
        {
            var safeError = SensitiveDataRedactor.Redact(ex.Message);
            Interlocked.Exchange(ref _anyFailure, 1);
            _failedSources.TryAdd(ledgerFile.Identity.Key, safeError);
            var view = View(node.Id);
            view.Status = "Failed";
            view.Error = safeError;
            await _ledger.FailDeliveryAsync(delivery.Id, claim.ClaimToken, safeError, ct);
            return (false, 0);
        }
    }

    /// <summary>The business zone of a run. The binding runner writes the
    /// binding's zone into every source node; a run without one uses the
    /// deployment default, and a deployment without one the host's zone.</summary>
    private TimeZoneInfo ResolveBusinessZone(IReadOnlyDictionary<string, object?> config)
    {
        var configured = new NodeConfigReader(config).GetString("businessTimeZone", string.Empty);
        if (string.IsNullOrWhiteSpace(configured)) return _defaultBusinessZone ?? TimeZoneInfo.Local;
        return TimeZoneInfo.FindSystemTimeZoneById(configured);
    }

    private async ValueTask ExecuteArchiveAsync(WorkflowNode node, CancellationToken ct)
    {
        var cachedArchive = await CachedAsync<DeliveryResultRef>(node, ct);
        if (cachedArchive is not null && _retryDeliveryId is null && _retryTargetId is null)
        {
            View(node.Id).Status = "Reused";
            View(node.Id).Files = cachedArchive.Records;
            await FinishRunIfComplete(ct);
            return;
        }
        var archived = 0;
        var stageComplete = true;
        var archiveFiles = FilesFrom(node.Id);
        View(node.Id).Samples = archiveFiles.Take(3)
            .Select(file => file.Identity.Key).ToArray();
        foreach (var file in archiveFiles)
        {
            if (!_ledgerFiles.TryGetValue(file.Identity.Key, out var ledgerFile))
            {
                stageComplete = false;
                continue;
            }
            var (completed, _) = await DeliverFileAsync(node, ledgerFile, _archive.TargetId, "archive",
                async token =>
                {
                    // Archive delivery uses the same single ledger lease and
                    // the same time-based heartbeat as record delivery.
                    await _archive.ArchiveAsync(file, $"{file.Identity.Key}->{_archive.TargetId}", token);
                    return 1;
                }, ct);
            if (!completed) stageComplete = false;
            else archived++;
        }
        View(node.Id).Files = archived;
        if (stageComplete)
        {
            await _stage.CommitAsync(_instanceId, node.Id, Fingerprint(node),
                new DeliveryResultRef($"archive-stage-{Guid.NewGuid():N}", _archive.TargetId, archived,
                    IdempotencyKey: string.Empty), ct);
        }
        await FinishRunIfComplete(ct);
    }

    /// <summary>Keeps a long delivery alive while the sink consumes it.
    /// Renewal is bound to the claim token, so a fenced writer cannot
    /// extend somebody else's lease.</summary>
    private async IAsyncEnumerable<RecordEnvelope> RecordsForSourceAsync(
        string nodeId, string sourceKey, [EnumeratorCancellation] CancellationToken ct = default)
    {
        await foreach (var record in RecordsFromAsync(nodeId, ct).WithCancellation(ct))
        {
            if (string.Equals(record.Source.Key, sourceKey, StringComparison.Ordinal))
                yield return record;
        }
    }

    private static async IAsyncEnumerable<RecordEnvelope> Stream(IEnumerable<RecordEnvelope> source)
    {
        foreach (var record in source)
        {
            await ValueTask.CompletedTask;
            yield return record;
        }
    }

    private async ValueTask FinishRunIfComplete(CancellationToken ct)
    {
        if (_runId is null || Interlocked.Decrement(ref _remainingConsequences) != 0) return;
        await _ledger.FinalizeRunAsync(_runId, ct);
    }
}
