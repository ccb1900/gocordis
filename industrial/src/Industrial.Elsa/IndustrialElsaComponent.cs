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
public sealed partial class IndustrialElsaComponent : Component
{
    private Broker<IIndustrialNodeHandler>? _nodeHandlers;
    private INodeCatalog? _nodeCatalog;
    private ICollectionBindingRegistry? _bindings;
    private static readonly System.Text.Json.JsonSerializerOptions WebJson =
        new(System.Text.Json.JsonSerializerDefaults.Web);

    private readonly ElsaActivityCatalog _catalog = new();
    private readonly IReadOnlyDictionary<string, object?> _config;

    // Query-facing only. Never consulted when deciding the outcome of a run:
    // concurrent runs would otherwise read each other's status and source dates.
    private ElsaWorkflowExecutor.Result? _lastExecution;
    private string? _lastInstanceId;
    private string? _lastDefinitionId;
    private string? _lastError;
    private string? _lastRecovery;

    /// <summary>Diagnostics are query-facing, so they are written through to
    /// the ledger and hydrated on the next start; they never drive activation.</summary>
    private static async ValueTask PersistDiagnosticAsync(
        ICollectionLedger ledger, string key, string payload, CancellationToken ct = default) =>
        await ledger.RecordDiagnosticAsync("runtime", key, payload, ct);

    private IReadOnlyList<NodeExecutionView> _lastNodeViews = [];
    private readonly SemaphoreSlim _recoveryLock = new(1, 1);
    private readonly SemaphoreSlim _publishLock = new(1, 1);
    private readonly SemaphoreSlim _bindingScheduleLock = new(1, 1);
    private readonly ConcurrentDictionary<string, string> _lastScheduleError = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _fileWatchStates = new(StringComparer.Ordinal);
    private DateTimeOffset _lastFirePrune = DateTimeOffset.MinValue;

    /// <summary>Fire rows are scheduler bookkeeping (one per cron occurrence),
    /// not audit data. Once a day the finished ones older than the retention
    /// window are deleted, so a minute-level cron cannot grow the ledger
    /// forever. Runs and deliveries are never pruned.</summary>
    private static readonly TimeSpan FireRetention = TimeSpan.FromDays(90);

    private async ValueTask PruneScheduleFiresAsync(ICollectionLedger ledger, CancellationToken ct)
    {
        var now = DateTimeOffset.UtcNow;
        if (now - _lastFirePrune < TimeSpan.FromDays(1)) return;
        _lastFirePrune = now;
        try
        {
            await ledger.PruneScheduleFiresAsync(now - FireRetention, ct);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            // Housekeeping only; the next day tries again.
            _lastScheduleError["schedule-fires"] = SensitiveDataRedactor.Redact(ex.Message);
            await PersistDiagnosticAsync(ledger, "schedule:schedule-fires",
                _lastScheduleError["schedule-fires"], ct);
        }
    }
    private IMachineRegistry? _machines;
    private IFileCheckStore? _fileChecks;
    private JsonObject? _lastBackfillPreview;
    private JsonObject? _lastBindingTick;
    private JsonObject? _lastBindingValues;
    private int _bindingConcurrency = 8;
    // A long sink/archive delivery is kept alive by a time-based heartbeat,
    // not by a record count. Bounded and injectable so a slow delivery can be
    // exercised without waiting a full minute.
    private TimeSpan _leaseHeartbeat = TimeSpan.FromSeconds(60);
    private TimeZoneInfo? _defaultBusinessZone;
    private bool _defaultBusinessZoneResolved;

    /// <summary>Deployment-wide default business timezone: service config key
    /// <c>timezone</c>, then <c>GOCORDIS_INDUSTRIAL_TIMEZONE</c>, then the
    /// host's own zone, so on a plant PC "yesterday" and a cron hour mean
    /// local time without any configuration. A misspelled zone is a
    /// configuration error: Apply fails with the reason instead of silently
    /// moving every business-date boundary by hours.</summary>
    private TimeZoneInfo DefaultZone
    {
        get
        {
            if (!_defaultBusinessZoneResolved)
            {
                _defaultBusinessZone = BusinessDatePlanner.DeploymentDefaultZone(
                    _config.TryGetValue("timezone", out var configured) &&
                    !string.IsNullOrWhiteSpace(configured?.ToString())
                        ? configured!.ToString()
                        : Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_TIMEZONE"));
                _defaultBusinessZoneResolved = true;
            }
            return _defaultBusinessZone!;
        }
    }

    /// <summary>Identity/derived values owned by the binding or its profile.
    /// Run parameters must never shadow them, case-insensitively.</summary>
    private static readonly HashSet<string> ReservedParameters = new(StringComparer.OrdinalIgnoreCase)
    {
        "Binding", "Machine", "Profile", "FileProfile", "SourceResource",
        "BusinessDate", "BusinessTimeZone", "BusinessDates", "FileNamePattern",
        "Format", "Delimiter", "HasHeader",
        "Encoding", "Mapping", "Required",
    };

    private static bool IsReservedParameter(string key) =>
        ReservedParameters.Contains(key) ||
        (key.StartsWith("TargetResource", StringComparison.OrdinalIgnoreCase) &&
         key.Length > "TargetResource".Length &&
         key["TargetResource".Length..].All(char.IsDigit));

    /// <summary>All state produced by one execution. Returned to each caller so
    /// scheduler, binding and retry decisions use that run's own outcome.
    /// <c>Deferred</c> marks a tick that ran nothing because a failed business
    /// day is waiting out its retry delay: the work is not done, a later fire
    /// retries it.</summary>
    private sealed record RunOutcome(
        string InstanceId,
        string DefinitionId,
        string Status,
        IReadOnlyList<string> Executed,
        IReadOnlyDictionary<DateOnly, int> SourceDates,
        IReadOnlySet<DateOnly> SkippedDates,
        IReadOnlyList<NodeExecutionView> NodeViews,
        string? Error,
        string? RunId,
        string? LedgerStatus,
        string? LedgerError,
        bool AnyFailure,
        string DefinitionJson,
        string DefinitionHash,
        IReadOnlyDictionary<DateOnly, string>? FailedDateErrors = null,
        bool Deferred = false)
    {
        /// <summary>Business date → why its file did not reach the target.
        /// Only these dates fail when the run itself finished.</summary>
        public IReadOnlyDictionary<DateOnly, string> FailedDateErrors { get; } =
            FailedDateErrors ?? new Dictionary<DateOnly, string>();

        public bool Completed => Status is "Completed" or "Finished";

        public bool DeliveryFailed => Error is not null || AnyFailure ||
            LedgerStatus is CollectionStatus.Failed or CollectionStatus.PartialFailure or
                CollectionStatus.Interrupted or CollectionStatus.Cancelled;

        public string? FailureError => Error ?? LedgerError ??
            (AnyFailure ? "one or more deliveries failed" : $"workflow did not complete ({Status})");
    }

    public IndustrialElsaComponent() : this(null) { }

    public IndustrialElsaComponent(IReadOnlyDictionary<string, object?>? config) =>
        _config = config ?? new Dictionary<string, object?>();

    private static bool AllowDevelopmentRoot(IReadOnlyDictionary<string, object?> config) =>
        config.TryGetValue("allowDevelopmentKey", out var flag) &&
        string.Equals(flag?.ToString(), "true", StringComparison.OrdinalIgnoreCase) ||
        string.Equals(
            Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY"),
            "true", StringComparison.OrdinalIgnoreCase);

    private string Root
    {
        get
        {
            var configured = _config.TryGetValue("root", out var root) && root is not null &&
                             !string.IsNullOrWhiteSpace(root.ToString())
                ? root.ToString()!
                : Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_ROOT")
                  ?? Path.Combine(Path.GetTempPath(), "gocordis-industrial");
            return IndustrialPaths.NormalizeRoot(configured, AllowDevelopmentRoot(_config));
        }
    }

    private string ElsaDbPath => Path.Combine(Root, "industrial-elsa.db");

    private string SnapshotRoot => Path.Combine(Root, "industrial-snapshots");

    public override string Name => "industrial-elsa";
    public override IReadOnlyList<ICapabilityKey> Inject() =>
        [IndustrialKeys.NodeCatalog, IndustrialKeys.WorkflowValidator,
         IndustrialKeys.WorkflowRegistry, ApiGateway.Key,
         IndustrialKeys.CollectionLedger, IndustrialKeys.MachineRegistry,
         IndustrialKeys.ResourceRegistry, IndustrialKeys.CredentialVault,
         IndustrialKeys.HistoricalRangePlanner, IndustrialKeys.FileSource,
         IndustrialKeys.RecordReader, IndustrialKeys.RecordSinkFactories,
         IndustrialKeys.StageOutputStore, TimerKeys.Service,
         IndustrialKeys.RecordSink, IndustrialKeys.ArchiveSink,
         IndustrialKeys.NodeExecutionHandlers, IndustrialKeys.CollectionBindings,
         IndustrialKeys.FileProfiles, IndustrialKeys.FileChecks];
    public override IReadOnlyList<ICapabilityKey> Provide() => [IndustrialKeys.ElsaActivityCatalog];

    public override async ValueTask<Cleanup?> ApplyAsync(Context context)
    {
        var nodes = context.Require(IndustrialKeys.NodeCatalog);
        _nodeCatalog = nodes;
        var validator = context.Require(IndustrialKeys.WorkflowValidator);
        var workflows = context.Require(IndustrialKeys.WorkflowRegistry);
        var api = context.Require(ApiGateway.Key);
        var ledger = context.Require(IndustrialKeys.CollectionLedger);
        _machines = context.Require(IndustrialKeys.MachineRegistry);
        var resources = context.Require(IndustrialKeys.ResourceRegistry);
        var vault = context.Require(IndustrialKeys.CredentialVault);
        var planner = context.Require(IndustrialKeys.HistoricalRangePlanner);
        var source = context.Require(IndustrialKeys.FileSource);
        var reader = context.Require(IndustrialKeys.RecordReader);
        var stage = context.Require(IndustrialKeys.StageOutputStore);
        var sinkFactories = context.Require(IndustrialKeys.RecordSinkFactories);
        var sink = context.Require(IndustrialKeys.RecordSink);
        var archive = context.Require(IndustrialKeys.ArchiveSink);
        _nodeHandlers = context.Require(IndustrialKeys.NodeExecutionHandlers);
        var bindings = context.Require(IndustrialKeys.CollectionBindings);
        var profiles = context.Require(IndustrialKeys.FileProfiles);
        _fileChecks = context.Require(IndustrialKeys.FileChecks);
        _bindings = bindings;
        var configuredConcurrency = _config.TryGetValue("bindingConcurrency", out var configuredLimit)
                                    && int.TryParse(configuredLimit?.ToString(), out var parsedLimit)
            ? parsedLimit
            : int.TryParse(
                Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_BINDING_CONCURRENCY"),
                out var envLimit)
                ? envLimit
                : 8;
        _bindingConcurrency = Math.Clamp(configuredConcurrency, 1, 64);
        var heartbeatSeconds = _config.TryGetValue("leaseHeartbeatSeconds", out var configuredHeartbeat)
                               && int.TryParse(configuredHeartbeat?.ToString(), out var parsedHeartbeat)
            ? parsedHeartbeat
            : int.TryParse(
                Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_LEASE_HEARTBEAT_SECONDS"),
                out var envHeartbeat)
                ? envHeartbeat
                : 60;
        _leaseHeartbeat = TimeSpan.FromSeconds(Math.Clamp(heartbeatSeconds, 1, 3600));
        // Fail here, with the reason, instead of on the first scheduled run.
        _ = DefaultZone;
        var schedulerSeconds = _config.TryGetValue("schedulerIntervalSeconds", out var configuredInterval)
                               && int.TryParse(configuredInterval?.ToString(), out var parsedInterval)
            ? parsedInterval
            : int.TryParse(
                Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_SCHEDULER_INTERVAL_SECONDS"),
                out var envInterval)
                ? envInterval
                : 15;
        var schedulerInterval = TimeSpan.FromSeconds(Math.Clamp(schedulerSeconds, 1, 3600));
        var timers = context.Require(TimerKeys.Service);
        var owner = ContributionOwner.ForContext(context, "industrial", "elsa-publish");
        foreach (var type in IndustrialActivityTypes.All)
        {
            _catalog.Register(type);
        }

        foreach (var descriptor in await nodes.ListAsync())
        {
            _catalog.Register(descriptor.ActivityType);
        }

        var previous = new ElsaActivityCatalog();
        foreach (var type in _catalog.List())
        {
            previous.Register(type);
        }

        context.Provide(IndustrialKeys.ElsaActivityCatalog, _catalog);
        validator.UseActivityCatalog(_catalog);
        await context.EffectAsync(
            () => ValueTask.CompletedTask,
            () =>
            {
                _catalog.Clear();
                foreach (var type in previous.List())
                {
                    _catalog.Register(type);
                }

                validator.UseActivityCatalog(previous);
                return ValueTask.CompletedTask;
            });

        await context.EffectAsync(
            async () =>
            {
                // Hydrate query-facing diagnostics before recovery: a restarted
                // host must still answer what the previous process last saw.
                foreach (var diagnostic in await ledger.ListDiagnosticsAsync("runtime", context.CancellationToken))
                {
                    if (diagnostic.Key == "recovery") _lastRecovery = diagnostic.Payload;
                    else if (diagnostic.Key == "binding-tick")
                        _lastBindingTick = JsonNode.Parse(diagnostic.Payload) as JsonObject;
                    else if (diagnostic.Key.StartsWith("schedule:", StringComparison.Ordinal))
                        _lastScheduleError[diagnostic.Key["schedule:".Length..]] = diagnostic.Payload;
                }
                // Recovery is diagnostics-bearing, never an activation gate:
                // a broken historical instance must not withdraw this plugin's
                // commands and queries from a fresh process.
                try
                {
                    await RecoverAllAsync(workflows, ledger, resources, vault, planner,
                        source, reader, stage, sinkFactories, sink, archive, startup: true,
                        callerCt: context.CancellationToken);
                }
                catch (Exception ex)
                {
                    _lastRecovery = System.Text.Json.JsonSerializer.Serialize(new JsonObject
                    {
                        ["expiredLeases"] = 0,
                        ["recovered"] = 0,
                        ["failures"] = new JsonArray(JsonValue.Create(SensitiveDataRedactor.Redact(ex.Message))),
                    });
                    await PersistDiagnosticAsync(ledger, "recovery", _lastRecovery,
                        context.CancellationToken);
                }
            },
            () => ValueTask.CompletedTask);
        timers.IntervalOwned(context, schedulerInterval, async () =>
        {
            // Three independent scans. They start together so a long binding
            // run never holds back a workflow-level schedule or a file watch;
            // the tick still waits for all of them, so ticks never pile up.
            await Task.WhenAll(
                RunDueSchedulesAsync(workflows, ledger, resources, vault,
                    planner, source, reader, stage, sinkFactories, sink, archive, bindings,
                    context.CancellationToken).AsTask(),
                RunDueBindingSchedulesAsync(bindings, profiles, workflows,
                    ledger, resources, vault, planner, source, reader, stage, sinkFactories,
                    sink, archive, context.CancellationToken).AsTask(),
                RunFileWatchesAsync(workflows, ledger, resources, vault, planner, source,
                    reader, stage, sinkFactories, sink, archive, bindings,
                    context.CancellationToken).AsTask());
            await PruneScheduleFiresAsync(ledger, context.CancellationToken);
        });
        await context.EffectAsync(
            () =>
            {
                api.RegisterCommand("industrial/save-workflow", async payload =>
                {
                    var body = payload as JsonObject
                               ?? throw new InvalidOperationException("JSON definition required");
                    var definition = System.Text.Json.JsonSerializer.Deserialize<WorkflowDefinition>(
                        body.ToJsonString(), WebJson)
                                     ?? throw new InvalidOperationException("invalid workflow definition");
                    await workflows.SaveDraftAsync(definition);
                }, owner);
                api.RegisterCommand("industrial/publish-workflow", async payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    var id = body["workflowId"]?.GetValue<string>();
                    if (string.IsNullOrWhiteSpace(id))
                    {
                        throw new InvalidOperationException("workflowId is required");
                    }

                    var definition = await workflows.GetAsync(id)
                                     ?? throw new InvalidOperationException($"workflow '{id}' not found");
                    await _publishLock.WaitAsync();
                    try
                    {
                        var version = await workflows.NextPublishVersionAsync(id);
                        var snapshot = definition with { Version = version };
                        var elsJson = await ElsaDefinitionConverter.ToElsaJson(snapshot);
                        await workflows.PublishAsync(id, snapshot, version, elsJson);
                    }
                    finally
                    {
                        _publishLock.Release();
                    }
                }, owner);
                api.RegisterCommand("industrial/run-workflow", async payload =>
                {
                    try
                    {
                        await RunWorkflowAsync(
                            payload, workflows, ledger, resources, vault, planner,
                            source, reader, stage, sinkFactories, sink, archive, ElsaDbPath,
                            callerCt: context.CancellationToken);
                    }
                    catch (Exception ex) when (ex is not OperationCanceledException)
                    {
                        var safeError = SensitiveDataRedactor.Redact(ex.Message);
                        _lastError = safeError;
                        throw new InvalidOperationException(safeError);
                    }
                }, owner);
                api.RegisterCommand("industrial/run-binding", async payload =>
                {
                    try
                    {
                        await RunBindingAsync(payload, bindings, profiles, workflows,
                            ledger, resources, vault, planner, source, reader, stage,
                            sinkFactories, sink, archive, ElsaDbPath, context.CancellationToken);
                    }
                    catch (Exception ex) when (ex is not OperationCanceledException)
                    {
                        var safeError = SensitiveDataRedactor.Redact(ex.Message);
                        _lastError = safeError;
                        throw new InvalidOperationException(safeError);
                    }
                }, owner);
                // Operator-triggered re-check. It uses the same verifier as the
                // post-collection path and the run's exact definition snapshot,
                // so a repaired target can be re-verified without inheriting a
                // newer template.
                api.RegisterCommand("industrial/verify-run", async payload =>
                {
                    var body = payload as JsonObject
                               ?? throw new InvalidOperationException("JSON payload required");
                    var runId = body["runId"]?.GetValue<string>();
                    if (string.IsNullOrWhiteSpace(runId))
                        throw new InvalidOperationException("runId is required");
                    var definitionJson = await ledger.GetRunDefinitionAsync(runId, context.CancellationToken)
                                         ?? throw new InvalidOperationException(
                                             $"run '{runId}' has no definition snapshot");
                    var definition = JsonSerializer.Deserialize<WorkflowDefinition>(
                                         definitionJson, WebJson)
                                     ?? throw new InvalidOperationException(
                                         $"run '{runId}' definition snapshot is invalid");
                    var verifier = new FileConsistencyVerifier(ledger);
                    var checks = await verifier.VerifyRunAsync(runId, definition, sink,
                        sinkFactories, resources, vault, context.CancellationToken);
                    if (_fileChecks is not null && checks.Count > 0)
                        await _fileChecks.RecordAsync(checks, context.CancellationToken);
                    if (checks.Count == 0)
                        throw new InvalidOperationException(
                            $"run '{runId}' has no completed file to verify");
                }, owner);
                api.RegisterCommand("industrial/recover-instances", async _ =>
                    await RecoverAllAsync(workflows, ledger, resources, vault, planner,
                        source, reader, stage, sinkFactories, sink, archive,
                        callerCt: context.CancellationToken), owner);
                // Deterministic scheduler tick for diagnostics and integration
                // tests. Uses the same single path as the timer, never a second
                // scheduler implementation.
                api.RegisterCommand("industrial/scheduler-tick", async _ =>
                {
                    await RunDueSchedulesAsync(workflows, ledger, resources, vault,
                        planner, source, reader, stage, sinkFactories, sink, archive, bindings,
                        context.CancellationToken);
                }, owner);
                api.RegisterCommand("industrial/binding-scheduler-tick", async _ =>
                {
                    await RunDueBindingSchedulesAsync(bindings, profiles, workflows,
                        ledger, resources, vault, planner, source, reader, stage,
                        sinkFactories, sink, archive, context.CancellationToken);
                }, owner);
                api.RegisterQuery("industrial/binding-run-parameters", () =>
                    _lastBindingValues is null ? null : (JsonNode)_lastBindingValues.DeepClone(), owner);
                api.RegisterQuery("industrial/binding-scheduler-status", () =>
                    _lastBindingTick is null
                        ? null
                        : (JsonNode)new JsonObject
                        {
                            ["concurrencyLimit"] = _bindingConcurrency,
                            ["scanned"] = _lastBindingTick["scanned"]?.DeepClone(),
                            ["fired"] = _lastBindingTick["fired"]?.DeepClone(),
                            ["succeeded"] = _lastBindingTick["succeeded"]?.DeepClone(),
                            ["failed"] = _lastBindingTick["failed"]?.DeepClone(),
                            ["peakInFlight"] = _lastBindingTick["peakInFlight"]?.DeepClone(),
                            ["lastError"] = _lastBindingTick["lastError"]?.DeepClone(),
                        }, owner);
                api.RegisterQuery("industrial/storage-paths", () =>
                {
                    var root = Root;
                    return (JsonNode)new JsonObject
                    {
                        ["root"] = root,
                        ["elsaDb"] = Path.Combine(root, "industrial-elsa.db"),
                        ["ledgerDb"] = Path.Combine(root, "industrial-ledger.db"),
                        ["stageRoot"] = root,
                    };
                }, owner);
                api.RegisterQuery("industrial/recovery", () => _lastRecovery is null
                    ? (JsonNode)new JsonObject
                    {
                        ["expiredLeases"] = 0,
                        ["recovered"] = 0,
                        ["failures"] = new JsonArray(),
                    }
                    : JsonNode.Parse(_lastRecovery)!, owner);
                api.RegisterCommand("industrial/inspect-instance", async payload =>
                {
                    var body = payload as JsonObject;
                    var instanceId = body?["instanceId"]?.GetValue<string>()
                                     ?? _lastInstanceId
                                     ?? throw new InvalidOperationException("instanceId is required");
                    var state = await ElsaPersistedExecution.InspectAsync(instanceId, ElsaDbPath);
                    if (state is null)
                    {
                        throw new InvalidOperationException($"Elsa instance '{instanceId}' was not found");
                    }

                    _lastInstanceId = state.InstanceId;
                    _lastDefinitionId = state.DefinitionId;
                }, owner);
                api.RegisterQuery("industrial/triggers", () => new JsonArray(
                    workflows.ListAllPublishedAsync().GetAwaiter().GetResult()
                        .GroupBy(item => item.WorkflowId)
                        .Select(group => group.OrderByDescending(item => item.Version).First())
                        .Where(item => item.Definition.Trigger.Kind != "manual")
                        .Select(item => (JsonNode?)new JsonObject
                        {
                            ["workflowId"] = item.WorkflowId,
                            ["version"] = item.Version,
                            ["kind"] = item.Definition.Trigger.Kind,
                            ["cron"] = item.Definition.Trigger.Cron is null
                                ? null
                                : JsonValue.Create(item.Definition.Trigger.Cron),
                            ["eventName"] = item.Definition.Trigger.EventName is null
                                ? null
                                : JsonValue.Create(item.Definition.Trigger.EventName),
                        }).ToArray()), owner);
                api.RegisterCommand("industrial/trigger-event", async payload =>
                {
                    var body = payload as JsonObject;
                    var eventName = body?["eventName"]?.GetValue<string>()
                                    ?? throw new InvalidOperationException("eventName is required");
                    var resourceId = body?["resourceId"]?.GetValue<string>()
                                     ?? Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_RESOURCE")
                                     ?? "source-1";
                    var matches = (await workflows.ListAllPublishedAsync())
                        .GroupBy(item => item.WorkflowId)
                        .Select(group => group.OrderByDescending(item => item.Version).First())
                        .Where(item => item.Definition.Trigger.Kind == "event" &&
                                       string.Equals(item.Definition.Trigger.EventName, eventName,
                                           StringComparison.Ordinal))
                        .ToArray();
                    foreach (var match in matches)
                    {
                        await RunWorkflowAsync(new JsonObject
                        {
                            ["workflowId"] = match.WorkflowId,
                            ["version"] = match.Version,
                            ["resourceId"] = resourceId,
                        }, workflows, ledger, resources, vault, planner, source, reader,
                            stage, sinkFactories, sink, archive, ElsaDbPath,
                            callerCt: context.CancellationToken);
                    }
                }, owner);
                api.RegisterCommand("industrial/retry-failed", async payload =>
                {
                    var body = payload as JsonObject ?? new JsonObject();
                    await RetryDeliveryAsync(
                        body["deliveryId"]?.GetValue<string>(),
                        body["targetId"]?.GetValue<string>(),
                        workflows, ledger, resources, vault, planner, source, reader,
                        stage, sinkFactories, sink, archive, context.CancellationToken);
                }, owner);
                api.RegisterCommand("industrial/mark-date-maintenance", async payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    var bindingId = body["bindingId"]?.GetValue<string>()
                                    ?? throw new InvalidOperationException("bindingId is required");
                    var date = DateOnly.Parse(body["date"]?.GetValue<string>()
                                              ?? throw new InvalidOperationException("date is required"),
                        CultureInfo.InvariantCulture);
                    await ledger.MarkDateMaintenanceAsync(bindingId, date,
                        body["reason"]?.GetValue<string>() ?? "machine maintenance",
                        context.CancellationToken);
                }, owner);
                api.RegisterCommand("industrial/reopen-date", async payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    var bindingId = body["bindingId"]?.GetValue<string>()
                                    ?? throw new InvalidOperationException("bindingId is required");
                    var date = DateOnly.Parse(body["date"]?.GetValue<string>()
                                              ?? throw new InvalidOperationException("date is required"),
                        CultureInfo.InvariantCulture);
                    var state = await ledger.ReopenDateAsync(
                        bindingId, date, context.CancellationToken);
                    // The ledger never rewrites a succeeded day. Saying so is
                    // the whole point: a silent success would leave the
                    // operator waiting for a corrected file that no run picks up.
                    if (state is { Status: CollectionDateStatus.Succeeded })
                        throw new InvalidOperationException(
                            $"业务日 {date:yyyy-MM-dd} 已采集成功，不能重开。重开只用于" +
                            "「无数据 / 停机 / 失败 / 中断」的日期；已成功日期的更正文件目前不会被自动采集。");
                }, owner);
                api.RegisterQuery("industrial/trigger-status", () =>
                    TriggerStatus(workflows, ledger), owner);
                api.RegisterCommand("industrial/preview-backfill", async payload =>
                {
                    var body = payload as JsonObject ?? new JsonObject();
                    var workflowId = body["workflowId"]?.GetValue<string>() ?? string.Empty;
                    var resourceId = body["resourceId"]?.GetValue<string>() ?? string.Empty;
                    var days = body["lookbackDays"] is JsonValue number &&
                               number.TryGetValue<int>(out var parsed)
                        ? parsed
                        : 1;
                    _lastBackfillPreview = await PreviewBackfillAsync(
                        workflows, source, ledger, planner, resources, vault, sinkFactories,
                        sink, archive, workflowId, resourceId, days, context.CancellationToken);
                }, owner);
                api.RegisterQuery("industrial/backfill-preview", () => _lastBackfillPreview, owner);
                api.RegisterQuery("industrial/instance", () => _lastInstanceId is null
                    ? null
                    : new JsonObject
                    {
                        ["instanceId"] = _lastInstanceId,
                        ["definitionId"] = _lastDefinitionId,
                    }, owner);
                api.RegisterQuery("industrial/workflow-versions", () => new JsonArray(
                    workflows.ListAllPublishedAsync().GetAwaiter().GetResult()
                        .Select(version => (JsonNode?)new JsonObject
                        {
                            ["workflowId"] = version.WorkflowId,
                            ["version"] = version.Version,
                            ["publishedAt"] = version.PublishedAt.ToString("O"),
                        }).ToArray()), owner);
                api.RegisterQuery("industrial/execution", () => _lastExecution is null
                    ? null
                    : new JsonObject
                    {
                        ["status"] = _lastExecution.Status,
                        ["executed"] = new JsonArray(_lastExecution.Executed
                            .Select(step => (JsonNode?)JsonValue.Create(step)).ToArray()),
                        ["error"] = _lastError is null ? null : JsonValue.Create(_lastError),
                        ["instanceId"] = _lastInstanceId is null ? null : JsonValue.Create(_lastInstanceId),
                        ["definitionId"] = _lastDefinitionId is null ? null : JsonValue.Create(_lastDefinitionId),
                        ["nodes"] = new JsonArray(_lastNodeViews.Select(node => (JsonNode)new JsonObject
                        {
                            ["nodeId"] = node.NodeId,
                            ["status"] = node.Status,
                            ["records"] = node.Records,
                            ["files"] = node.Files,
                            ["error"] = node.Error is null ? null : JsonValue.Create(node.Error),
                            ["samples"] = new JsonArray(node.Samples
                                .Select(sample => (JsonNode?)JsonValue.Create(sample)).ToArray()),
                        }).ToArray()),
                    }, owner);
                return ValueTask.CompletedTask;
            },
            () => { api.UnregisterAll(owner); return ValueTask.CompletedTask; });
        return null;
    }

    /// <summary>Updates the last-status queries only. The caller keeps the
    /// returned outcome for its own decisions; these fields are never read back
    /// to decide another run's status.</summary>
    private void RecordLast(RunOutcome outcome)
    {
        _lastInstanceId = outcome.InstanceId;
        _lastDefinitionId = outcome.DefinitionId;
        _lastExecution = new ElsaWorkflowExecutor.Result(outcome.Executed, outcome.Status);
        _lastNodeViews = outcome.NodeViews;
        var error = outcome.Error ?? outcome.LedgerError;
        _lastError = error is null ? null : SensitiveDataRedactor.Redact(error);
    }

    private static PublishedNodeExecutor CreateExecutor(
        WorkflowDefinition definition, string resourceId, ICollectionLedger ledger,
        IResourceRegistry resources, ICredentialVault vault, IHistoricalRangePlanner planner,
        IFileSource source, IRecordReader reader, IStageOutputStore stage,
        Broker<IRecordSinkFactory> factories, IRecordSink defaultSink, IArchiveSink archive,
        string? retryDeliveryId = null, string? retryTargetId = null,
        Broker<IIndustrialNodeHandler>? handlers = null,
        Action<IReadOnlyDictionary<DateOnly, int>>? onSourceDates = null,
        Action<IReadOnlySet<DateOnly>>? onSkippedDates = null,
        string? definitionJson = null, string? definitionHash = null,
        string? snapshotRoot = null, TimeSpan? leaseHeartbeat = null,
        IReadOnlyDictionary<string, NodeDescriptor>? nodeTypes = null,
        TimeZoneInfo? defaultBusinessZone = null,
        string? bindingId = null, string? machineId = null, string? businessDates = null) =>
        new(definition.WorkflowId, resourceId, definition, ledger, resources, vault,
            planner, source, reader, stage, factories, defaultSink, archive,
            retryDeliveryId, retryTargetId, handlers, onSourceDates, onSkippedDates,
            definitionJson, definitionHash, snapshotRoot, leaseHeartbeat, nodeTypes,
            defaultBusinessZone, bindingId, machineId, businessDates);

    /// <summary>Node descriptors for this definition's node types, resolved
    /// from the catalog so data-edge classification follows declared port
    /// types everywhere (publish validation and runtime agree by
    /// construction).</summary>
    private async ValueTask<IReadOnlyDictionary<string, NodeDescriptor>> ResolveNodeTypesAsync(
        WorkflowDefinition definition, CancellationToken ct)
    {
        var map = new Dictionary<string, NodeDescriptor>(StringComparer.Ordinal);
        if (_nodeCatalog is null) return map;
        foreach (var type in definition.Nodes
                     .Select(node => node.Type).Distinct(StringComparer.Ordinal))
        {
            var descriptor = await _nodeCatalog.GetAsync(type, ct);
            if (descriptor is not null) map[type] = descriptor;
        }
        return map;
    }

    private async ValueTask<RunOutcome> RunWorkflowAsync(
        JsonNode? payload,
        IWorkflowRegistry workflows,
        ICollectionLedger ledger,
        IResourceRegistry resources,
        ICredentialVault vault,
        IHistoricalRangePlanner planner,
        IFileSource source,
        IRecordReader reader,
        IStageOutputStore stage,
        Broker<IRecordSinkFactory> sinkFactories,
        IRecordSink defaultSink,
        IArchiveSink archive,
        string elsaDbPath,
        WorkflowDefinition? overrideDefinition = null,
        CancellationToken callerCt = default)
    {
        var body = payload as JsonObject ?? new JsonObject();
        using var activity = IndustrialTelemetry.Source.StartActivity("collection.run");
        // Register an execution lease atomically with the cleanup check, then
        // start its heartbeat before any loading, source-session or Elsa work.
        // The heartbeat token becomes `ct` for the entire method lifetime.
        var executionOwner = body["instanceId"]?.GetValue<string>() ?? $"new-{Guid.NewGuid():N}";
        await using var executionLease = await MaintenanceCoordination.BeginExecutionAsync(
            ledger, executionOwner, callerCt);
        await using var executionHeartbeat = executionLease.StartHeartbeat(
            executionOwner, callerCt, _leaseHeartbeat);
        var ct = executionHeartbeat.Token;
        var id = body["workflowId"]?.GetValue<string>()
                 ?? Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_WORKFLOW") ?? "daily-collection";
        var resourceId = body["resourceId"]?.GetValue<string>()
                         ?? Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_RESOURCE") ?? "source-1";
        var bindingId = body["bindingId"]?.GetValue<string>();
        var machineId = body["machineId"]?.GetValue<string>();
        var businessDates = body["businessDates"] is JsonArray dates
            ? string.Join(",", dates.Select(date => date?.GetValue<string>())
                .Where(value => !string.IsNullOrWhiteSpace(value)))
            : null;
        var requestedVersion = body["version"] is JsonValue version && version.TryGetValue<int>(out var v)
            ? v
            : (int?)null;
        var published = requestedVersion.HasValue
            ? await workflows.GetPublishedVersionAsync(id, requestedVersion.Value, ct)
            : await workflows.GetPublishedAsync(id, ct);
        if (published is null)
        {
            var suffix = requestedVersion.HasValue ? $" version {requestedVersion.Value}" : string.Empty;
            throw new InvalidOperationException($"workflow '{id}'{suffix} has no published version");
        }

        if (await resources.GetAsync(resourceId, ct) is null)
        {
            throw new InvalidOperationException($"resource '{resourceId}' not found");
        }

        var instanceId = body["instanceId"]?.GetValue<string>();
        var resume = body["resume"] is JsonValue flag && flag.TryGetValue<bool>(out var shouldResume) && shouldResume;
        // The RUN input is the persisted published artifact unless a bound
        // snapshot was supplied. A plain resume must also keep the instance's
        // original definition, never the template that happens to be current.
        var definition = overrideDefinition;
        if (definition is null && resume && !string.IsNullOrWhiteSpace(instanceId))
        {
            var existing = await ElsaPersistedExecution.InspectAsync(instanceId!, elsaDbPath, ct);
            if (!string.IsNullOrWhiteSpace(existing?.DefinitionJson))
            {
                definition = JsonSerializer.Deserialize<WorkflowDefinition>(existing!.DefinitionJson!, WebJson);
            }
        }
        definition ??= published.Definition;
        var definitionJson = JsonSerializer.Serialize(definition, WebJson);
        var definitionHash = ElsaPersistedExecution.DefinitionHash(definitionJson);

        // Per-run storage: never write these into component fields that another
        // run could read back after an await.
        var sourceDates = new ConcurrentDictionary<DateOnly, int>();
        var skippedDates = new ConcurrentDictionary<DateOnly, byte>();
        var executor = CreateExecutor(definition, resourceId, ledger, resources, vault,
            planner, source, reader, stage, sinkFactories, defaultSink, archive,
            handlers: _nodeHandlers,
            onSourceDates: dates =>
            {
                foreach (var pair in dates) sourceDates[pair.Key] = pair.Value;
            },
            onSkippedDates: dates =>
            {
                foreach (var date in dates) skippedDates.TryAdd(date, 0);
            },
            definitionJson: definitionJson, definitionHash: definitionHash,
            snapshotRoot: SnapshotRoot, leaseHeartbeat: _leaseHeartbeat,
            nodeTypes: await ResolveNodeTypesAsync(definition, ct),
            defaultBusinessZone: DefaultZone,
            bindingId: bindingId, machineId: machineId, businessDates: businessDates);

        // Every source node's resource gets its own credentialed session, and
        // all leases live until the whole workflow has finished.
        await using var sourceSessions = await SourceSessionScope.AcquireAsync(
            source, definition, resourceId, _nodeCatalog, ct);
        var result = await ElsaPersistedExecution.RunAsync(
            published, executor, resourceId, elsaDbPath, instanceId, resume,
            definitionJson, definitionHash, ct);
        var productStatus = string.Equals(result.Status, "Finished", StringComparison.Ordinal)
            ? "Completed"
            : result.Status;
        // Definitions without delivery nodes never trigger FinishRunIfComplete.
        // Finalize from the ledger at the workflow boundary so a discovered
        // file with no target is reported instead of leaving the run Running.
        if (executor.RunId is not null && !executor.HasDeliveryNodes)
            await ledger.FinalizeRunAsync(executor.RunId, ct);
        var ledgerRun = executor.RunId is null
            ? null : await ledger.GetRunAsync(executor.RunId, ct);
        var outcome = new RunOutcome(
            result.InstanceId, result.DefinitionId, productStatus, result.Executed,
            new Dictionary<DateOnly, int>(sourceDates),
            new HashSet<DateOnly>(skippedDates.Keys), executor.NodeViews,
            result.Error, executor.RunId, ledgerRun?.Status, ledgerRun?.Error,
            executor.AnyFailure, result.DefinitionJson ?? definitionJson,
            result.DefinitionHash ?? definitionHash, executor.FailedDateErrors);
        // Post-collection evidence: re-measure completed files against the
        // sink. It never changes run status, delivery or retry; a verifier
        // failure must not turn a completed collection into a failed one.
        if (_fileChecks is not null && executor.RunId is not null)
        {
            try
            {
                var verifier = new FileConsistencyVerifier(ledger);
                var checks = await verifier.VerifyRunAsync(executor.RunId, definition,
                    defaultSink, sinkFactories, resources, vault,
                    CancellationToken.None);
                if (checks.Count > 0)
                    await _fileChecks.RecordAsync(checks, CancellationToken.None);
            }
            catch (Exception) when (!callerCt.IsCancellationRequested)
            {
                // Evidence is best-effort by design; the collection outcome
                // remains the authority and the failure is visible on the
                // next verification run.
            }
        }
        RecordLast(outcome);
        return outcome;
    }
}
