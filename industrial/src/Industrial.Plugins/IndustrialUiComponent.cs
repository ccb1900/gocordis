using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Globalization;
using CsvHelper;
using CsvHelper.Configuration;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using ExcelDataReader;
using Industrial.Contracts;
using Industrial.Core;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using MySqlConnector;
using Npgsql;

namespace Industrial.Plugins;

/// <summary>Industrial application pages and API are Cordis UI contributions:
/// enabling the plugin registers them, disabling withdraws every registration
/// through the owning Fiber's effect stack.</summary>
public sealed class IndustrialUiComponent : Component
{
    // One plugin identity contributes BOTH the backend service/data and the
    // frontend page composition (Koishi shape). The browser bundle is shipped
    // as a client-module UI resource of THIS package; UiPackageBinder owns its
    // lifecycle, so this component must not register a second module entry.

    private static readonly JsonSerializerOptions WireJson = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        // PortType is a wire NAME, not an ordinal. The browser parser only
        // accepts the canonical names from Industrial.Contracts.
        Converters = { new JsonStringEnumConverter() },
    };

    private readonly IReadOnlyDictionary<string, object?> _config;
    private readonly ConcurrentDictionary<string, ResourceTestResult> _resourceTests = new(StringComparer.Ordinal);
    // Preview results are per-request: the command stores a report under the
    // caller's request id and publishes a short-lived query under that id. No
    // tab can read another tab's preview, and a stale id cannot gate creation.
    private readonly ConcurrentDictionary<string, JsonObject> _previewResults = new(StringComparer.Ordinal);
    private readonly ConcurrentQueue<string> _previewOrder = new();
    private readonly object _previewLock = new();
    private const int MaxPreviewResults = 16;
    // Named paged query variants keep the existing (unpaged) queries intact for
    // the current UI. Page size is configurable but always bounded so a single
    // request cannot materialise unbounded history.
    private const int DefaultPageSize = 200;
    private const int MaxPageSize = 1000;
    private const int MaxPageVariants = 20;
    private JsonObject? _lastImportPreview;
    private JsonObject? _lastBindingPreview;
    private SnapshotCleanupReport? _lastSnapshotReport;
    private string? _snapshotMaintenanceError;
    private StageCleanupReport? _lastStageReport;
    private string? _stageMaintenanceError;

    public IndustrialUiComponent() : this(FromEnvironment()) { }

    public IndustrialUiComponent(IReadOnlyDictionary<string, object?> config) => _config = config;

    private static IReadOnlyDictionary<string, object?> FromEnvironment() =>
        new Dictionary<string, object?>
        {
            ["workflowId"] = Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_WORKFLOW") ?? "daily-collection",
            ["resourceId"] = Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_RESOURCE") ?? "source-1",
        };

    private string Setting(string key, string fallback) =>
        _config.TryGetValue(key, out var value) && value is not null && !string.IsNullOrWhiteSpace(value.ToString())
            ? value.ToString()!
            : fallback;

    private int IndustrialPageSize => Math.Clamp(
        int.TryParse(Setting("industrialPageSize", DefaultPageSize.ToString()), out var size)
            ? size : DefaultPageSize, 1, MaxPageSize);

    private static (int Skip, int Take) PageWindow(int? limit, int? offset)
    {
        // No limit means the legacy query's full history; a supplied limit is
        // always clamped so a paged request cannot request unbounded rows.
        var take = limit is null ? int.MaxValue : Math.Clamp(limit.Value, 1, MaxPageSize);
        return (Math.Max(0, offset ?? 0), take);
    }

    private static JsonArray BindingScheduleSummary(IEnumerable<ScheduleFireView> fires)
    {
        var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        var groups = fires
            .Select(fire => (Fire: fire, BindingId: BindingSchedule.BindingIdFromFireWorkflowId(fire.WorkflowId)))
            .Where(item => item.BindingId is not null)
            .GroupBy(item => item.BindingId!, StringComparer.Ordinal)
            .OrderBy(group => group.Key, StringComparer.Ordinal);
        return new JsonArray(groups.Select(group =>
        {
            var ordered = group.Select(item => item.Fire).OrderBy(fire => fire.DueAtUtc).ToArray();
            var latestSuccess = ordered.LastOrDefault(fire => fire.Status == ScheduleFireStatus.Succeeded);
            var failuresSinceSuccess = ordered
                .Where(fire => latestSuccess is null || fire.DueAtUtc > latestSuccess.DueAtUtc)
                .Where(fire => fire.Status == ScheduleFireStatus.Failed ||
                               fire.Status == ScheduleFireStatus.Running && fire.Attempts > 1)
                .ToArray();
            var latestFailure = failuresSinceSuccess.LastOrDefault();
            var activeRetry = ordered.LastOrDefault(fire =>
                fire.Status == ScheduleFireStatus.Running && fire.LeaseExpiresAtUnixMs > now);
            var latest = ordered[^1];
            return (JsonNode?)new JsonObject
            {
                ["bindingId"] = group.Key,
                ["consecutiveFailures"] = failuresSinceSuccess.Length,
                ["failureSinceDueAtUtc"] = failuresSinceSuccess.FirstOrDefault() is { } firstFailure
                    ? JsonValue.Create(firstFailure.DueAtUtc.ToString("O")) : null,
                ["lastSucceededAtUtc"] = latestSuccess?.FinishedAtUtc?.ToString("O"),
                ["lastSucceededDueAtUtc"] = latestSuccess?.DueAtUtc.ToString("O"),
                ["lastAttemptDueAtUtc"] = latest.DueAtUtc.ToString("O"),
                ["lastStatus"] = latest.Status,
                ["attempts"] = latest.Attempts,
                ["retryInProgress"] = activeRetry is not null,
                ["retryDueAtUtc"] = activeRetry?.DueAtUtc.ToString("O"),
                ["lastError"] = latestFailure?.Error,
            };
        }).ToArray());
    }

    private string SnapshotRoot
    {
        get
        {
            var configured = Setting("root",
                Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_ROOT")
                ?? Path.Combine(Path.GetTempPath(), "gocordis-industrial"));
            var allowDevelopment =
                (_config.TryGetValue("allowDevelopmentKey", out var flag) &&
                 string.Equals(flag?.ToString(), "true", StringComparison.OrdinalIgnoreCase)) ||
                string.Equals(
                    Environment.GetEnvironmentVariable("GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY"),
                    "true", StringComparison.OrdinalIgnoreCase);
            return Path.Combine(
                IndustrialPaths.NormalizeRoot(configured, allowDevelopment), "industrial-snapshots");
        }
    }

    public override string Name => "industrial-ui";

    public override IReadOnlyList<ICapabilityKey> Inject() =>
    [
        UiContributionRegistry.Key,
        ApiGateway.Key,
        IndustrialKeys.ResourceRegistry,
        IndustrialKeys.ResourceConnectionTester,
        IndustrialKeys.MachineRegistry,
        IndustrialKeys.FileProfiles, IndustrialKeys.CollectionBindings,
        IndustrialKeys.WorkflowRegistry,
        IndustrialKeys.NodeCatalog,
        IndustrialKeys.CollectionLedger,
        IndustrialKeys.StageOutputStore,
        IndustrialKeys.FileChecks,
        IndustrialKeys.CredentialVault,
        TimerKeys.Service,
    ];

    public override async ValueTask<Cleanup?> ApplyAsync(Context context)
    {
        var ui = context.Require(UiContributionRegistry.Key);
        var api = context.Require(ApiGateway.Key);
        var resources = context.Require(IndustrialKeys.ResourceRegistry);
        var resourceTester = context.Require(IndustrialKeys.ResourceConnectionTester);
        var machines = context.Require(IndustrialKeys.MachineRegistry);
        var fileProfiles = context.Require(IndustrialKeys.FileProfiles);
        var bindings = context.Require(IndustrialKeys.CollectionBindings);
        var configBindings = bindings;
        var workflows = context.Require(IndustrialKeys.WorkflowRegistry);
        var nodes = context.Require(IndustrialKeys.NodeCatalog);
        var ledger = context.Require(IndustrialKeys.CollectionLedger);
        var stageStore = context.Require(IndustrialKeys.StageOutputStore);
        var fileChecks = context.Require(IndustrialKeys.FileChecks);
        var stageRetention = TimeSpan.FromDays(Math.Clamp(
            int.TryParse(Setting("stageRetentionDays", "7"), out var parsedDays) ? parsedDays : 7,
            0, 365));
        var credentials = context.Require(IndustrialKeys.CredentialVault);
        var owner = ContributionOwner.ForContext(context, "industrial.ui", "industrial-ui");
        var timers = context.Require(TimerKeys.Service);
        var maintenanceMinutes = int.TryParse(
            Setting("snapshotMaintenanceIntervalMinutes", "60"), out var parsedMinutes)
            ? Math.Clamp(parsedMinutes, 1, 1440)
            : 60;
        timers.IntervalOwned(context, TimeSpan.FromMinutes(maintenanceMinutes), async () =>
        {
            try
            {
                _lastSnapshotReport = await SnapshotMaintenance.RunAsync(
                    ledger, SnapshotRoot, context.CancellationToken);
                _snapshotMaintenanceError = null;
            }
            catch (Exception ex)
            {
                // Maintenance is best-effort and retryable on the next tick.
                _snapshotMaintenanceError = SensitiveDataRedactor.Redact(ex.Message);
            }
            // One maintenance failure must not suppress the other cleanup.
            await RunStageMaintenanceAsync(ledger, stageStore, stageRetention, context.CancellationToken);
        });

        var pages = new[]
        {
            Page("industrial.dashboard", "采集概览", "/industrial", "dashboard", "Dashboard",
                "industrial/dashboard-rows", 10, "工业采集",
                [("metric", "指标"), ("value", "数值")]),
            new UiPageDefinition(
                "industrial.resources", "资源管理", "/industrial/resources", "generic", "Database",
                "配置数据源与目标资源",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-resource-console",
                    ["query"] = "industrial/resources",
                }),
                Order: 20, Group: "工业采集"),
            // User-owned workflow creation lives in the client module; the
            // page and its data query remain backend contributions.
            new UiPageDefinition(
                "industrial.workflows", "采集工作流", "/industrial/workflows", "generic", "Apartment",
                "创建并打开采集工作流",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-workflow-list",
                    ["query"] = "industrial/workflows",
                }),
                Order: 30, Group: "工业采集", Home: true),
            // The backend owns the PAGE; the packaged client module only
            // contributes the renderer for this declarative block kind. This
            // is the Koishi-shaped split: one plugin, backend service + UI data.
            new UiPageDefinition(
                "industrial.designer", "工作流设计器", "/industrial/designer", "generic", "Branches",
                "工业采集工作流设计器",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-workflow-canvas",
                    ["title"] = "工作流",
                    ["query"] = "industrial/workflow-definitions",
                }),
                Order: 40, Group: "工业采集", HiddenFromMenu: true),
            new UiPageDefinition(
                "industrial.executions", "执行中心", "/industrial/executions", "generic", "Activity",
                "运行记录、文件与各目标交付结果",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-execution-center",
                    ["query"] = "industrial/execution-center",
                }),
                Order: 50, Group: "工业采集"),
            new UiPageDefinition(
                "industrial.file-details", "文件处理", "/industrial/files", "generic", "FileText",
                "文件列表与单文件交付明细",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-file-details",
                    ["query"] = "industrial/file-details",
                }),
                Order: 60, Group: "工业采集"),
            new UiPageDefinition(
                "industrial.machines", "机台管理", "/industrial/machines", "generic", "Desktop",
                "管理机台及其绑定的资源",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-machine-console",
                    ["query"] = "industrial/machines",
                    ["resourcesQuery"] = "industrial/machine-resources",
                }),
                Order: 70, Group: "工业采集"),
            new UiPageDefinition(
                "industrial.file-profiles", "文件配置", "/industrial/file-profiles", "generic", "FileText",
                "可复用的解析、映射与校验配置",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-file-profiles",
                    ["query"] = "industrial/file-profiles",
                }),
                Order: 78, Group: "工业采集"),
            new UiPageDefinition(
                "industrial.bindings", "采集绑定", "/industrial/bindings", "generic", "DeploymentUnit",
                "绑定机台、文件配置与工作流模板，无需复制工作流",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-binding-console",
                    ["query"] = "industrial/bindings-query",
                }),
                Order: 79, Group: "工业采集"),
            new UiPageDefinition(
                "industrial.targets", "目标数据", "/industrial/targets", "generic", "Database",
                "浏览目标数据表和文件登记表",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-target-browser",
                    ["query"] = "industrial/resources",
                }),
                Order: 85, Group: "工业采集"),
            new UiPageDefinition(
                "industrial.wizard", "快速采集", "/industrial/wizard", "generic", "Thunderbolt",
                "快速创建从目录到数据库的采集任务",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-collection-wizard",
                    ["query"] = "industrial/resources",
                    ["nodesQuery"] = "industrial/nodes",
                }),
                Order: 90, Group: "工业采集", HiddenFromMenu: true),
            new UiPageDefinition(
                "industrial.credentials", "凭证管理", "/industrial/credentials", "generic", "Key",
                "管理凭证引用且不暴露密钥",
                new JsonArray(new JsonObject
                {
                    ["kind"] = "industrial-credential-console",
                    ["query"] = "industrial/credentials",
                }),
                Order: 80, Group: "工业采集"),
        };
        foreach (var page in pages)
        {
            await context.RegisterUiPageAsync(ui, owner, page);
            await context.RegisterUiRouteAsync(ui, owner, new UiRouteDefinition(
                $"industrial.route.{page.Id}", page.Route, page.Id, Order: page.Order));
            await context.RegisterUiNavigationAsync(ui, owner, new UiNavigationDefinition(
                $"industrial.nav.{page.Id}", page.Title, page.Route, page.Icon, page.Group,
                page.Id, page.Order));
        }

        // Shared projections for the default queries and their paged variants.
        // A page variant is a bounded limit/offset window over the same rows;
        // the underlying ledger is read-only and is never mutated by paging.
        JsonNode? ExecutionCenter(int? limit = null, int? offset = null)
        {
            var (skip, take) = PageWindow(limit, offset);
            IReadOnlyList<CollectionRun> runs;
            IReadOnlyList<(FileDelivery Delivery, string RunId)> rows;
            if (limit is null)
            {
                runs = ledger.ListRunsAsync().GetAwaiter().GetResult()
                    .Skip(skip).Take(take).ToArray();
                var runByFile = ledger.ListAllFilesAsync().GetAwaiter().GetResult()
                    .ToDictionary(file => file.Id, file => file.CollectionId, StringComparer.Ordinal);
                rows = ledger.ListAllDeliveriesAsync().GetAwaiter().GetResult()
                    .Skip(skip).Take(take)
                    .Select(delivery => (delivery,
                        runByFile.GetValueOrDefault(delivery.CollectionFileId, string.Empty)))
                    .ToArray();
            }
            else
            {
                // Page variants push limit/offset into the ledger queries and
                // resolve run identity with one bounded secondary lookup.
                runs = ledger.ListRunsPageAsync(skip, take).GetAwaiter().GetResult();
                rows = ledger.ListDeliveriesPageAsync(skip, take).GetAwaiter().GetResult()
                    .Select(page => (page.Delivery, page.RunId)).ToArray();
            }
            var bindingNames = bindings.ListAsync().GetAwaiter().GetResult()
                .ToDictionary(binding => binding.Id, binding => binding.Name, StringComparer.Ordinal);
            var machineNames = machines.ListAsync().GetAwaiter().GetResult()
                .ToDictionary(machine => machine.Id, machine => machine.Name, StringComparer.Ordinal);
            return new JsonObject
            {
                ["runs"] = new JsonArray(runs.Select(run => (JsonNode?)new JsonObject
                {
                    ["id"] = run.Id,
                    ["runId"] = run.Id,
                    ["collectionId"] = run.Id,
                    ["workflowId"] = run.WorkflowId,
                    ["bindingId"] = run.BindingId,
                    ["bindingName"] = run.BindingId is null
                        ? null : JsonValue.Create(bindingNames.GetValueOrDefault(run.BindingId, run.BindingId)),
                    ["machineId"] = run.MachineId,
                    ["machineName"] = run.MachineId is null
                        ? null : JsonValue.Create(machineNames.GetValueOrDefault(run.MachineId, run.MachineId)),
                    ["businessDates"] = run.BusinessDates,
                    ["status"] = run.Status,
                    ["startedAt"] = run.StartedAt.ToString("O"),
                    ["finishedAt"] = run.FinishedAt?.ToString("O"),
                    ["error"] = run.Error is null ? null : JsonValue.Create(run.Error),
                }).ToArray()),
                ["deliveries"] = new JsonArray(rows.Select(row => (JsonNode?)new JsonObject
                {
                    ["id"] = row.Delivery.Id,
                    ["collectionFileId"] = row.Delivery.CollectionFileId,
                    ["runId"] = row.RunId,
                    ["targetId"] = row.Delivery.TargetId,
                    ["targetKind"] = row.Delivery.TargetKind,
                    ["status"] = row.Delivery.Status,
                    ["attempts"] = row.Delivery.Attempts,
                    ["records"] = row.Delivery.Records,
                    ["error"] = row.Delivery.Error is null ? null : JsonValue.Create(row.Delivery.Error),
                    ["diagnosis"] = Diagnosis(row.Delivery.Error),
                }).ToArray()),
            };
        }

        JsonNode? FileDetailRows(IReadOnlyList<CollectionFile> files)
        {
            var fileIds = files.Select(file => file.Id).ToArray();
            var byFile = fileIds.Length == 0
                ? new Dictionary<string, FileDelivery[]>(StringComparer.Ordinal)
                : ledger.ListDeliveriesByFilesAsync(fileIds).GetAwaiter().GetResult()
                    .GroupBy(delivery => delivery.CollectionFileId, StringComparer.Ordinal)
                    .ToDictionary(group => group.Key, group => group.ToArray(), StringComparer.Ordinal);
            var checks = fileChecks.ListAsync(new FileCheckFilter(Limit: 2000))
                .GetAwaiter().GetResult()
                .GroupBy(check => check.CollectionFileId, StringComparer.Ordinal)
                .ToDictionary(group => group.Key, group => group.ToArray(), StringComparer.Ordinal);
            return new JsonArray(files.Select(file =>
            {
                var rows = byFile.TryGetValue(file.Id, out var deliveries)
                    ? deliveries.Select(delivery => (JsonNode?)new JsonObject
                    {
                        ["id"] = delivery.Id,
                        ["collectionFileId"] = delivery.CollectionFileId,
                        ["runId"] = file.CollectionId,
                        ["targetId"] = delivery.TargetId,
                        ["targetKind"] = delivery.TargetKind,
                        ["status"] = delivery.Status,
                        ["attempts"] = delivery.Attempts,
                        ["records"] = delivery.Records,
                        ["accepted"] = delivery.Accepted,
                        ["rejected"] = delivery.Rejected,
                        ["warnings"] = delivery.Warnings,
                        ["error"] = delivery.Error is null ? null : JsonValue.Create(delivery.Error),
                        ["diagnosis"] = Diagnosis(delivery.Error),
                    }).ToArray()
                    : Array.Empty<JsonNode?>();
                var fileCheckRows = checks.TryGetValue(file.Id, out var fileCheckList)
                    ? fileCheckList.Select(check => (JsonNode?)new JsonObject
                    {
                        ["id"] = check.Id,
                        ["targetId"] = check.TargetId,
                        ["status"] = check.Status,
                        ["fileRows"] = check.FileRows,
                        ["parsedRows"] = check.ParsedRows,
                        ["databaseRows"] = check.DatabaseRows,
                        ["fileColumns"] = check.FileColumns,
                        ["storedColumns"] = check.StoredColumns,
                        ["raggedRows"] = check.RaggedRows,
                        ["unmapped"] = new JsonArray(check.Unmapped
                            .Select(name => (JsonNode?)JsonValue.Create(name)).ToArray()),
                        ["note"] = check.Note,
                        ["checkedAt"] = check.CheckedAt.ToString("O"),
                    }).ToArray()
                    : Array.Empty<JsonNode?>();
                return (JsonNode)new JsonObject
                {
                    ["id"] = file.Id,
                    ["collectionId"] = file.CollectionId,
                    ["runId"] = file.CollectionId,
                    ["path"] = file.Identity.RelativePath,
                    ["identityKey"] = file.Identity.Key,
                    ["sourceResourceId"] = file.Identity.SourceResourceId,
                    ["length"] = file.Identity.Length,
                    ["sourceDate"] = file.SourceDate.ToString("O"),
                    ["collectedAt"] = file.CollectedAt.ToString("O"),
                    ["status"] = file.Status,
                    ["deliveries"] = new JsonArray(rows),
                    ["checks"] = new JsonArray(fileCheckRows),
                };
            }).ToArray());
        }

        JsonNode? FileDetails(int? limit = null, int? offset = null)
        {
            var (skip, take) = PageWindow(limit, offset);
            IReadOnlyList<CollectionFile> files = limit is null
                ? ledger.ListAllFilesAsync().GetAwaiter().GetResult()
                    .Skip(skip).Take(take).ToArray()
                : ledger.ListFilesPageAsync(skip, take).GetAwaiter().GetResult();
            return FileDetailRows(files);
        }

        /// <summary>Deep links filter on the server: `fileId` resolves one file
        /// directly, `runId` scopes that file (or the page window) to its run.
        /// The browser never loads the whole ledger to locate one row.</summary>
        JsonNode? FileDetailsQuery(IReadOnlyDictionary<string, string> query)
        {
            var fileId = (query.GetValueOrDefault("fileId") ?? string.Empty).Trim();
            var runId = (query.GetValueOrDefault("runId") ?? string.Empty).Trim();
            var (skip, take) = PageWindow(
                int.TryParse(query.GetValueOrDefault("pageSize"), out var size)
                    ? size : null,
                int.TryParse(query.GetValueOrDefault("offset"), out var offset)
                    ? offset : null);
            if (fileId.Length > 0)
            {
                var file = ledger.GetFileAsync(fileId).GetAwaiter().GetResult();
                var matched = file is not null &&
                              (runId.Length == 0 || file.CollectionId == runId);
                IReadOnlyList<CollectionFile> single = matched
                    ? new[] { file! } : Array.Empty<CollectionFile>();
                return FileDetailRows(single);
            }
            if (runId.Length > 0)
            {
                // Run-scoped files are a bounded per-run list (one run's files),
                // paged here so a pathological run still cannot flood the view.
                var runFiles = ledger.ListFilesAsync(runId).GetAwaiter().GetResult()
                    .OrderBy(file => file.CollectedAt).ToArray();
                return FileDetailRows(runFiles.Skip(skip).Take(take).ToArray());
            }
            return FileDetails(take, skip);
        }

        JsonNode? Bindings(int? limit = null, int? offset = null)
        {
            var (skip, take) = PageWindow(limit, offset);
            return new JsonArray(bindings.ListAsync().GetAwaiter().GetResult()
                .Skip(skip).Take(take)
                .Select(binding => JsonSerializer.SerializeToNode(binding, WireJson)).ToArray());
        }

        JsonNode? BusinessDatesQuery(IReadOnlyDictionary<string, string> query)
        {
            DateOnly? ParseDate(string key)
            {
                var raw = query.GetValueOrDefault(key);
                return DateOnly.TryParseExact(raw, "yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture,
                    System.Globalization.DateTimeStyles.None, out var date) ? date : null;
            }
            var page = int.TryParse(query.GetValueOrDefault("page"), out var requestedPage)
                ? Math.Clamp(requestedPage, 0, 100_000) : 0;
            var limit = int.TryParse(query.GetValueOrDefault("limit"), out var requestedLimit)
                ? Math.Clamp(requestedLimit, 1, 500) : IndustrialPageSize;
            var bindingId = (query.GetValueOrDefault("bindingId") ?? string.Empty).Trim();
            var status = (query.GetValueOrDefault("status") ?? string.Empty).Trim();
            var result = ledger.ListDatesPageAsync(new CollectionDateFilter(
                string.IsNullOrWhiteSpace(bindingId) ? null : bindingId,
                ParseDate("from"), ParseDate("to"),
                string.IsNullOrWhiteSpace(status) ? null : status,
                limit, page * limit)).GetAwaiter().GetResult();
            var bindingRows = bindings.ListAsync().GetAwaiter().GetResult();
            var bindingNames = bindingRows
                .ToDictionary(binding => binding.Id, binding => binding.Name, StringComparer.Ordinal);
            var machineNames = machines.ListAsync().GetAwaiter().GetResult()
                .ToDictionary(machine => machine.Id, machine => machine.Name, StringComparer.Ordinal);
            var bindingMachines = bindingRows
                .ToDictionary(binding => binding.Id, binding => binding.MachineId, StringComparer.Ordinal);
            return new JsonObject
            {
                ["total"] = result.Total,
                ["page"] = page,
                ["limit"] = limit,
                ["items"] = new JsonArray(result.Items.Select(row =>
                {
                    var machineId = bindingMachines.GetValueOrDefault(row.BindingId, string.Empty);
                    return (JsonNode?)new JsonObject
                    {
                        ["id"] = row.Id,
                        ["bindingId"] = row.BindingId,
                        ["bindingName"] = bindingNames.GetValueOrDefault(row.BindingId, row.BindingId),
                        ["machineId"] = machineId,
                        ["machineName"] = machineNames.GetValueOrDefault(machineId, machineId),
                        ["businessDate"] = row.BusinessDate.ToString("yyyy-MM-dd"),
                        ["status"] = row.Status,
                        ["attempts"] = row.Attempts,
                        ["files"] = row.Files,
                        ["lastRunId"] = row.LastRunId,
                        ["error"] = row.Error is null ? null : JsonValue.Create(row.Error),
                        ["updatedAt"] = row.UpdatedAt?.ToString("O"),
                        ["lastSourceProbeAtUtc"] = row.LastSourceProbeAtUtc?.ToString("O"),
                    };
                }).ToArray()),
            };
        }

        JsonNode? DateCorrectionsQuery(IReadOnlyDictionary<string, string> query)
        {
            var bindingId = (query.GetValueOrDefault("bindingId") ?? string.Empty).Trim();
            var limit = int.TryParse(query.GetValueOrDefault("limit"), out var requestedLimit)
                ? Math.Clamp(requestedLimit, 1, 500) : IndustrialPageSize;
            var corrections = ledger.ListDateCorrectionsAsync(
                string.IsNullOrWhiteSpace(bindingId) ? null : bindingId, limit)
                .GetAwaiter().GetResult();
            return new JsonArray(corrections.Select(correction => (JsonNode?)new JsonObject
            {
                ["id"] = correction.Id,
                ["bindingId"] = correction.BindingId,
                ["businessDate"] = correction.BusinessDate.ToString("yyyy-MM-dd"),
                ["resourceId"] = correction.ResourceId,
                ["relativePath"] = correction.RelativePath,
                ["previousIdentityKey"] = correction.PreviousIdentityKey,
                ["currentIdentityKey"] = correction.CurrentIdentityKey,
                ["status"] = correction.Status,
                ["detectedAtUtc"] = correction.DetectedAtUtc.ToString("O"),
                ["runId"] = correction.RunId,
            }).ToArray());
        }

        JsonNode? BindingPageQuery(IReadOnlyDictionary<string, string> query)
        {
            var page = int.TryParse(query.GetValueOrDefault("page"), out var requestedPage)
                ? Math.Clamp(requestedPage, 0, 100_000) : 0;
            var pageSize = int.TryParse(query.GetValueOrDefault("pageSize"), out var requestedSize)
                ? Math.Clamp(requestedSize, 1, 200) : 20;
            var filter = query.GetValueOrDefault("filter") ?? string.Empty;
            var workflowId = query.GetValueOrDefault("workflowId") ?? string.Empty;
            var result = bindings.ListPageAsync(page * pageSize, pageSize, filter, workflowId)
                .GetAwaiter().GetResult();
            static JsonObject Counts(IReadOnlyList<BindingCount> counts) =>
                new(counts.Select(count =>
                    KeyValuePair.Create<string, JsonNode?>(count.Key, JsonValue.Create(count.Count))));
            return new JsonObject
            {
                ["items"] = new JsonArray(result.Items.Select(item =>
                    (JsonNode?)JsonSerializer.SerializeToNode(item, WireJson)).ToArray()),
                ["total"] = result.Total,
                ["page"] = result.Page,
                ["pageSize"] = result.PageSize,
                ["summary"] = new JsonObject
                {
                    ["byWorkflow"] = Counts(result.ByWorkflow),
                    ["byFileProfile"] = Counts(result.ByFileProfile),
                    ["byMachine"] = Counts(result.ByMachine),
                    ["enabled"] = result.Enabled,
                    ["disabled"] = result.Disabled,
                },
            };
        }

        var queries = new (string Name, Func<JsonNode?> Handler)[]
        {
            ("industrial/dashboard", () => new JsonObject
            {
                ["resources"] = resources.ListAsync().GetAwaiter().GetResult().Count,
                ["workflows"] = workflows.ListAsync().GetAwaiter().GetResult().Count,
                ["nodes"] = nodes.ListAsync().GetAwaiter().GetResult().Count,
                ["collections"] = ledger.ListAllFilesAsync().GetAwaiter().GetResult().Count,
                ["checkMismatches"] = fileChecks.ListAsync(
                    new FileCheckFilter(Status: FileCheckStatus.Mismatch, Limit: 2000))
                    .GetAwaiter().GetResult().Count,
                ["checkWarnings"] = fileChecks.ListAsync(
                    new FileCheckFilter(Status: FileCheckStatus.Warning, Limit: 2000))
                    .GetAwaiter().GetResult().Count,
            }),
            ("industrial/file-checks", () => new JsonArray(fileChecks
                .ListAsync(new FileCheckFilter(Limit: 500)).GetAwaiter().GetResult()
                .Select(check => (JsonNode?)new JsonObject
                {
                    ["id"] = check.Id,
                    ["runId"] = check.RunId,
                    ["collectionFileId"] = check.CollectionFileId,
                    ["targetId"] = check.TargetId,
                    ["resourceId"] = check.ResourceId,
                    ["sourceDate"] = check.SourceDate,
                    ["path"] = check.RelativePath,
                    ["status"] = check.Status,
                    ["fileRows"] = check.FileRows,
                    ["parsedRows"] = check.ParsedRows,
                    ["databaseRows"] = check.DatabaseRows,
                    ["fileColumns"] = check.FileColumns,
                    ["storedColumns"] = check.StoredColumns,
                    ["raggedRows"] = check.RaggedRows,
                    ["unmapped"] = new JsonArray(check.Unmapped
                        .Select(name => (JsonNode?)JsonValue.Create(name)).ToArray()),
                    ["note"] = check.Note,
                    ["checkedAt"] = check.CheckedAt.ToString("O"),
                }).ToArray())),
            ("industrial/dashboard-rows", () => new JsonArray(
                (JsonNode?)new JsonObject { ["metric"] = "资源", ["value"] = resources.ListAsync().GetAwaiter().GetResult().Count },
                (JsonNode?)new JsonObject { ["metric"] = "工作流", ["value"] = workflows.ListAsync().GetAwaiter().GetResult().Count },
                (JsonNode?)new JsonObject { ["metric"] = "节点类型", ["value"] = nodes.ListAsync().GetAwaiter().GetResult().Count },
                (JsonNode?)new JsonObject { ["metric"] = "文件", ["value"] = ledger.ListAllFilesAsync().GetAwaiter().GetResult().Count })),
            ("industrial/resources", () =>
            {
                var credentialNames = credentials.ListAsync().GetAwaiter().GetResult()
                    .ToDictionary(credential => credential.Id, credential => credential.Name);
                return new JsonArray(resources.ListAsync()
                    .GetAwaiter().GetResult()
                    .Select(resource => (JsonNode?)new JsonObject
                    {
                        ["id"] = resource.Id,
                        ["name"] = resource.Name,
                        ["type"] = resource.Type,
                        ["provider"] = resource.Provider,
                        ["enabled"] = resource.Enabled,
                        ["version"] = resource.Version,
                        ["credentialId"] = resource.CredentialId is null
                            ? null
                            : JsonValue.Create(resource.CredentialId),
                        ["credentialName"] = resource.CredentialId is { } id &&
                                             credentialNames.TryGetValue(id, out var name)
                            ? JsonValue.Create(name)
                            : null,
                        ["machineId"] = resource.MachineId is null
                            ? null : JsonValue.Create(resource.MachineId),
                        // Configuration contains no secrets; credentials are separate.
                        ["config"] = JsonSerializer.SerializeToNode(resource.Configuration, WireJson),
                    }).ToArray());
            }),
            ("industrial/workflows", () => new JsonArray(workflows.ListAsync()
                .GetAwaiter().GetResult()
                .Select(workflow => (JsonNode?)new JsonObject
                {
                    ["workflowId"] = workflow.WorkflowId,
                    ["version"] = workflow.Version,
                    ["name"] = workflow.Name,
                }).ToArray())),
            // Full descriptors (ports, config schema, activity type) are the
            // contract between the backend catalog and the browser block. The
            // UI never hardcodes node types: a new plugin contributes a node
            // description and the palette updates without a frontend rebuild.
            ("industrial/nodes", () => new JsonArray(nodes.ListAsync()
                .GetAwaiter().GetResult()
                .Select(node => JsonSerializer.SerializeToNode(node, WireJson)!)
                .ToArray())),
            ("industrial/workflow-definitions", () => new JsonArray(workflows.ListAsync()
                .GetAwaiter().GetResult()
                .Select(workflow => JsonSerializer.SerializeToNode(workflow, WireJson)!)
                .ToArray())),
            ("industrial/credentials", () => new JsonArray(credentials.ListAsync()
                .GetAwaiter().GetResult()
                .Select(credential => (JsonNode?)new JsonObject
                {
                    ["id"] = credential.Id,
                    ["name"] = credential.Name,
                    ["kind"] = credential.Kind,
                    ["version"] = credential.Version,
                }).ToArray())),
            ("industrial/credential-types", () => new JsonArray(CredentialKinds.All
                .Select(kind => (JsonNode?)new JsonObject
                {
                    ["kind"] = kind,
                    ["fields"] = new JsonArray(CredentialFields(kind)
                        .Select(field => (JsonNode?)new JsonObject
                        {
                            ["name"] = field, ["label"] = field,
                        }).ToArray()),
                }).ToArray())),
            ("industrial/collections", () => new JsonArray(ledger.ListAllFilesAsync()
                .GetAwaiter().GetResult()
                .Select(file => (JsonNode?)new JsonObject
                {
                    ["id"] = file.Id,
                    ["collectionId"] = file.CollectionId,
                    ["runId"] = file.CollectionId,
                    ["path"] = file.Identity.RelativePath,
                    ["sourceResourceId"] = file.Identity.SourceResourceId,
                    ["sourceDate"] = file.SourceDate.ToString("O"),
                    ["status"] = file.Status,
                }).ToArray())),
            ("industrial/deliveries", () => new JsonArray(ledger.ListAllDeliveriesAsync()
                .GetAwaiter().GetResult()
                .Select(delivery => (JsonNode?)new JsonObject
                {
                    ["id"] = delivery.Id,
                    ["collectionFileId"] = delivery.CollectionFileId,
                    ["targetId"] = delivery.TargetId,
                    ["targetKind"] = delivery.TargetKind,
                    ["status"] = delivery.Status,
                    ["attempts"] = delivery.Attempts,
                    ["records"] = delivery.Records,
                    ["error"] = delivery.Error is null ? null : JsonValue.Create(delivery.Error),
                    ["diagnosis"] = Diagnosis(delivery.Error),
                }).ToArray())),
            ("industrial/machines", () => new JsonArray(machines.ListAsync()
                .GetAwaiter().GetResult()
                .Select(machine => (JsonNode?)new JsonObject
                {
                    ["id"] = machine.Id,
                    ["name"] = machine.Name,
                    ["endpoint"] = machine.Endpoint,
                    ["credentialId"] = machine.CredentialId is null
                        ? null
                        : JsonValue.Create(machine.CredentialId),
                    ["enabled"] = machine.Enabled,
                    ["group"] = machine.Group is null ? null : JsonValue.Create(machine.Group),
                }).ToArray())),
            ("industrial/machine-resources", () => new JsonArray(resources.ListAsync()
                .GetAwaiter().GetResult()
                .Where(resource => !string.IsNullOrWhiteSpace(resource.MachineId))
                .Select(resource => (JsonNode?)new JsonObject
                {
                    ["id"] = resource.Id,
                    ["name"] = resource.Name,
                    ["type"] = resource.Type,
                    ["machineId"] = resource.MachineId,
                }).ToArray())),
            ("industrial/execution-center", () => ExecutionCenter()),
            ("industrial/file-details", () => FileDetails()),
            ("industrial/file-samples", () =>
            {
                // Diagnostic preview only: never read an arbitrary configured
                // path, and never echo raw file content outside approved roots.
                var result = new JsonObject();
                var approved = ApprovedRoots();
                if (approved.Length == 0) return result;
                foreach (var resource in resources.ListAsync().GetAwaiter().GetResult())
                {
                    if (!resource.Enabled || resource.Type is not ("filesystem.local" or "filesystem.unc")) continue;
                    try
                    {
                        var root = resource.Configuration.TryGetValue("root", out var configured)
                            ? configured?.ToString() : null;
                        if (string.IsNullOrWhiteSpace(root) || !Directory.Exists(root)) continue;
                        var fullRoot = Path.GetFullPath(root);
                        if (!IsApproved(fullRoot, approved)) continue;
                        var file = Directory.GetFiles(fullRoot, "*.*", SearchOption.TopDirectoryOnly)
                            .Where(path => IsApproved(Path.GetFullPath(path), approved))
                            .OrderByDescending(path => File.GetLastWriteTimeUtc(path)).FirstOrDefault();
                        if (file is null) continue;
                        result[resource.Id] = new JsonArray(File.ReadLines(file).Take(4)
                            .Select(line => (JsonNode?)JsonValue.Create(RedactSample(line))).ToArray());
                    }
                    catch (IOException) { /* sample is diagnostics only */ }
                    catch (UnauthorizedAccessException) { }
                    catch (ArgumentException) { /* malformed path is not a sample */ }
                    catch (NotSupportedException) { }
                }
                return result;
            }),
            ("industrial/export-config", () => (JsonNode)ConfigurationPackage(
                workflows, nodes, resources, fileProfiles, configBindings, machines, credentials)),
            ("industrial/binding-preview", () => _lastBindingPreview is null
                ? null : (JsonNode)_lastBindingPreview.DeepClone()),
            ("industrial/import-preview", () => _lastImportPreview is null
                ? null : (JsonNode)_lastImportPreview.DeepClone()),
            ("industrial/snapshot-status", () => new JsonObject
            {
                ["report"] = _lastSnapshotReport is null
                    ? null : JsonSerializer.SerializeToNode(_lastSnapshotReport, WireJson),
                ["error"] = _snapshotMaintenanceError is null
                    ? null : JsonValue.Create(_snapshotMaintenanceError),
                // Keep the snapshot fields above; stage lifecycle is a separate
                // section so an operator can see counts/bytes/deletions/failures
                // of both cleanups in the one maintenance status query.
                ["stage"] = new JsonObject
                {
                    ["report"] = _lastStageReport is null
                        ? null : JsonSerializer.SerializeToNode(_lastStageReport, WireJson),
                    ["error"] = _stageMaintenanceError is null
                        ? null : JsonValue.Create(_stageMaintenanceError),
                    ["stageRows"] = _lastStageReport?.StageRows ?? 0,
                    ["stageBytes"] = _lastStageReport?.StageBytes ?? 0L,
                    ["candidates"] = _lastStageReport?.Candidates ?? 0,
                    ["rowsDeleted"] = _lastStageReport?.RowsDeleted ?? 0,
                    ["filesDeleted"] = _lastStageReport?.FilesDeleted ?? 0,
                    ["deletedBytes"] = _lastStageReport?.DeletedBytes ?? 0L,
                    ["failures"] = new JsonArray(_lastStageReport?.Failures
                        .Select(failure => (JsonNode?)JsonValue.Create(failure)).ToArray()
                        ?? Array.Empty<JsonNode?>()),
                },
            }),
            ("industrial/file-profiles", () => new JsonArray(fileProfiles.ListAsync()
                .GetAwaiter().GetResult()
                .Select(profile => (JsonNode?)JsonSerializer.SerializeToNode(profile, WireJson)).ToArray())),
            ("industrial/binding-status", () =>
            {
                var fires = ledger.ListScheduleFiresAsync().GetAwaiter().GetResult();
                return new JsonObject
                {
                    ["bindings"] = new JsonArray(bindings.ListAsync().GetAwaiter().GetResult()
                        .Select(binding => (JsonNode?)new JsonObject
                        {
                            ["id"] = binding.Id,
                            ["enabled"] = binding.Enabled,
                            ["machineId"] = binding.MachineId,
                            ["fileProfileId"] = binding.FileProfileId,
                            ["workflowVersion"] = binding.WorkflowVersion,
                        }).ToArray()),
                    ["runs"] = new JsonArray(ledger.ListRunsAsync().GetAwaiter().GetResult()
                        .Select(run => (JsonNode?)new JsonObject
                        {
                            ["id"] = run.Id, ["workflowId"] = run.WorkflowId,
                            ["status"] = run.Status, ["startedAt"] = run.StartedAt.ToString("O"),
                            ["error"] = run.Error is null ? null : JsonValue.Create(run.Error),
                        }).ToArray()),
                    ["deliveries"] = new JsonArray(ledger.ListAllDeliveriesAsync().GetAwaiter().GetResult()
                        .Select(delivery => (JsonNode?)new JsonObject
                        {
                            ["id"] = delivery.Id, ["targetId"] = delivery.TargetId,
                            ["status"] = delivery.Status, ["error"] = delivery.Error is null
                                ? null : JsonValue.Create(delivery.Error),
                        }).ToArray()),
                    ["scheduledFires"] = new JsonArray(fires
                        .Select(fire => (JsonNode?)new JsonObject
                        {
                            ["bindingId"] = BindingSchedule.BindingIdFromFireWorkflowId(fire.WorkflowId),
                            ["dueAtUtc"] = fire.DueAtUtc.ToString("O"),
                            ["status"] = fire.Status,
                            ["attempts"] = fire.Attempts,
                            ["error"] = fire.Error is null ? null : JsonValue.Create(fire.Error),
                        }).Where(node => node!["bindingId"] is not null).ToArray()),
                    ["scheduleSummary"] = BindingScheduleSummary(fires),
                };
            }),
            ("industrial/bindings", () => Bindings()),
            ("industrial/resource-tests", () => new JsonArray(_resourceTests
                .Select(pair => (JsonNode?)new JsonObject
                {
                    ["resourceId"] = pair.Key,
                    ["ok"] = pair.Value.Ok,
                    ["detail"] = pair.Value.Detail,
                    ["code"] = pair.Value.Code,
                    ["testedAt"] = pair.Value.TestedAt?.ToString("O"),
                }).OrderBy(node => node!["resourceId"]!.GetValue<string>(), StringComparer.Ordinal).ToArray())),
        };
        foreach (var (name, handler) in queries)
        {
            await context.EffectAsync(
                () => { api.RegisterQuery(name, handler, owner); return ValueTask.CompletedTask; },
                () => { api.UnregisterQuery(owner, name); return ValueTask.CompletedTask; });
        }
        foreach (var (name, handler) in new
                 (string Name, Func<IReadOnlyDictionary<string, string>, JsonNode?> Handler)[]
                 {
                     ("industrial/bindings-query", BindingPageQuery),
                     ("industrial/file-details-query", FileDetailsQuery),
                     ("industrial/business-dates-query", BusinessDatesQuery),
                     ("industrial/date-corrections-query", DateCorrectionsQuery),
                 })
        {
            await context.EffectAsync(
                () => { api.RegisterQuery(name, handler, owner); return ValueTask.CompletedTask; },
                () => { api.UnregisterQuery(owner, name); return ValueTask.CompletedTask; });
        }

        // Named paged variants: a caller that needs history in windows can use
        // "<query>/page/{n}" (0-based) with the bounded industrialPageSize.
        // Registration is an effect too, so disabling withdraws every variant.
        var pageSize = IndustrialPageSize;
        foreach (var (name, project) in new (string Name, Func<int?, int?, JsonNode?> Project)[]
        {
            ("industrial/execution-center", ExecutionCenter),
            ("industrial/file-details", FileDetails),
            ("industrial/bindings", Bindings),
        })
        {
            for (var page = 0; page <= MaxPageVariants; page++)
            {
                var pageName = $"{name}/page/{page}";
                var offset = page * pageSize;
                await context.EffectAsync(
                    () =>
                    {
                        api.RegisterQuery(pageName, () => project(pageSize, offset), owner);
                        return ValueTask.CompletedTask;
                    },
                    () => { api.UnregisterQuery(owner, pageName); return ValueTask.CompletedTask; });
            }
        }

        // One scoped effect installs both commands; its inverse removes only
        // this owner's registrations once.
        await context.EffectAsync(
            () =>
            {
                // Collection execution lives ONLY in the Elsa command path
                // (industrial/run-workflow, industrial/run-binding). This
                // component contributes configuration/UI; it must never start
                // or retry a collection directly.
                // Delivery retry is owned by the Elsa plugin: it must resume the
                // original published workflow instead of bypassing transforms.
                api.RegisterCommand("industrial/test-resource", payload =>
                {
                    var body = payload as JsonObject;
                    var id = Text(body, "id") ?? Text(body, "resourceId")
                             ?? throw new InvalidOperationException("resource id is required");
                    return new ValueTask(TestResourceAsync(id, resources, resourceTester, _resourceTests).AsTask());
                }, owner);
                api.RegisterCommand("industrial/save-machine", payload =>
                    new ValueTask(SaveMachineAsync(payload, machines).AsTask()), owner);
                api.RegisterCommand("industrial/delete-machine", payload =>
                    new ValueTask(DeleteMachineAsync(payload, machines, bindings).AsTask()), owner);
                api.RegisterCommand("industrial/save-resource", payload =>
                    new ValueTask(SaveResourceAsync(payload, resources, _resourceTests).AsTask()), owner);
                api.RegisterCommand("industrial/delete-resource", payload =>
                    new ValueTask(DeleteResourceAsync(payload, resources, workflows, bindings, _resourceTests).AsTask()), owner);
                api.RegisterCommand("industrial/save-credential", payload =>
                    new ValueTask(SaveCredentialAsync(payload, credentials, resources, _resourceTests).AsTask()), owner);
                api.RegisterCommand("industrial/rotate-credential", payload =>
                    new ValueTask(RotateCredentialAsync(payload, credentials, resources, _resourceTests).AsTask()), owner);
                api.RegisterCommand("industrial/delete-credential", payload =>
                    new ValueTask(DeleteCredentialAsync(payload, credentials, resources, machines, _resourceTests).AsTask()), owner);
                api.RegisterCommand("industrial/upgrade-binding-version", payload =>
                    new ValueTask(UpgradeBindingVersionAsync(payload, bindings, workflows).AsTask()), owner);
                api.RegisterCommand("industrial/set-binding-enabled", payload =>
                    new ValueTask(SetBindingEnabledAsync(payload, bindings).AsTask()), owner);
                api.RegisterCommand("industrial/import-config", payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    var requestId = ReadRequestId(body);
                    var report = ImportConfigAsync(body, workflows, nodes, fileProfiles, bindings,
                        machines, credentials, resources, _resourceTests).GetAwaiter().GetResult();
                    PublishPreview(api, owner, requestId, report);
                    return ValueTask.CompletedTask;
                }, owner);
                api.RegisterCommand("industrial/maintain-snapshots", _ =>
                {
                    _lastSnapshotReport = SnapshotMaintenance.RunAsync(
                        ledger, SnapshotRoot, context.CancellationToken).GetAwaiter().GetResult();
                    return ValueTask.CompletedTask;
                }, owner);
                api.RegisterCommand("industrial/stage-maintenance", _ =>
                    new ValueTask(RunStageMaintenanceAsync(
                        ledger, stageStore, stageRetention, context.CancellationToken).AsTask()), owner);
                api.RegisterCommand("industrial/target-browse", payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    TargetBrowseAsync(body, resources, credentials, api, owner,
                        context.CancellationToken).GetAwaiter().GetResult();
                    return ValueTask.CompletedTask;
                }, owner);
                api.RegisterCommand("industrial/import-file-profiles", payload =>
                    new ValueTask(ImportFileProfilesAsync(payload, fileProfiles).AsTask()), owner);
                api.RegisterCommand("industrial/import-bindings", payload =>
                    new ValueTask(ImportBindingsAsync(payload, bindings).AsTask()), owner);
                api.RegisterCommand("industrial/import-machines", payload =>
                    new ValueTask(ImportMachinesAsync(payload, machines).AsTask()), owner);
                api.RegisterCommand("industrial/preview-import", payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    var requestId = ReadRequestId(body);
                    var report = PreviewImportReport(body);
                    PublishPreview(api, owner, requestId, report);
                    _lastImportPreview = report;
                    return ValueTask.CompletedTask;
                }, owner);
                api.RegisterCommand("industrial/save-file-profile", payload =>
                    new ValueTask(SaveFileProfileAsync(payload, fileProfiles).AsTask()), owner);
                api.RegisterCommand("industrial/preview-file-profile", payload =>
                    new ValueTask(PreviewFileProfileAsync(payload, api, owner).AsTask()), owner);
                api.RegisterCommand("industrial/preview-bindings", payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    var requestId = ReadRequestId(body);
                    var request = ReadBindingRequest(body);
                    ValidateBindingRequest("preview-bindings", request.TriggerKind, request.Cron,
                        RequestTimezone(body, request), request.Parameters);
                    var preview = bindings.PreviewBulkAsync(request.MachineIds, request.FileProfileIds,
                        request.WorkflowId, request.WorkflowVersion, request.SourceResourcePattern,
                        request.TargetResourceIds, request.Exclusions).GetAwaiter().GetResult();
                    var report = BindingPreviewReport(preview);
                    PublishPreview(api, owner, requestId, report);
                    _lastBindingPreview = report;
                    return ValueTask.CompletedTask;
                }, owner);
                api.RegisterCommand("industrial/create-bindings", payload =>
                    new ValueTask(CreateBindingsAsync(payload, bindings).AsTask()), owner);
                api.RegisterCommand("industrial/preview-combinations", payload =>
                {
                    var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
                    var requestId = ReadRequestId(body);
                    var request = ReadBindingRequest(body);
                    ValidateBindingRequest("preview-combinations", request.TriggerKind, request.Cron,
                        RequestTimezone(body, request), request.Parameters);
                    var preview = bindings.PreviewCombinationsAsync(ReadCombinations(body),
                        request.WorkflowId, request.WorkflowVersion, request.SourceResourcePattern,
                        request.TargetResourceIds).GetAwaiter().GetResult();
                    PublishPreview(api, owner, requestId, BindingPreviewReport(preview));
                    _lastBindingPreview = BindingPreviewReport(preview);
                    return ValueTask.CompletedTask;
                }, owner);
                api.RegisterCommand("industrial/create-combinations", payload =>
                    new ValueTask(CreateCombinationsAsync(payload, bindings).AsTask()), owner);
                api.RegisterCommand("industrial/save-binding", payload =>
                    new ValueTask(SaveBindingAsync(payload, bindings, workflows, resources,
                        fileProfiles, machines).AsTask()), owner);
                return ValueTask.CompletedTask;
            },
            () => { api.UnregisterAll(owner); return ValueTask.CompletedTask; });

        return null;
    }

    /// <summary>Stage cleanup is ledger-driven: the store owns files and stage
    /// rows, the ledger decides which workflow instances are terminal. Locking
    /// through the same ledger keeps cleanup from racing a workflow that is
    /// about to reuse committed stages. Failures are published in the report;
    /// maintenance itself never throws on a bad spool or row.</summary>
    private async ValueTask RunStageMaintenanceAsync(
        ICollectionLedger ledger, IStageOutputStore stageStore, TimeSpan retention, CancellationToken ct)
    {
        try
        {
            var lease = await MaintenanceCoordination.BeginCleanupAsync(ledger, ct);
            if (lease is null)
            {
                _lastStageReport = new StageCleanupReport(0, 0, 0, 0, 0, 0, [], [],
                    true, DateTimeOffset.UtcNow);
                _stageMaintenanceError = null;
                return;
            }
            try
            {
                var runs = await ledger.ListRunsAsync(ct);
                var active = runs.Where(run => run.InstanceId is not null &&
                                               !CollectionStatus.IsTerminal(run.Status))
                                 .Select(run => run.InstanceId!)
                                 .ToHashSet(StringComparer.Ordinal);
                // A terminal run can still own an incomplete delivery. Its
                // committed stage is the retry source; keep it until no
                // delivery can be claimed again.
                var retryableInstances = new HashSet<string>(StringComparer.Ordinal);
                foreach (var delivery in await ledger.GetRetriableDeliveriesAsync(null, ct))
                {
                    foreach (var runId in await ledger.GetRunIdsByDeliveryAsync(delivery.Id, ct))
                    {
                        var run = await ledger.GetRunAsync(runId, ct);
                        if (run?.InstanceId is not null) retryableInstances.Add(run.InstanceId);
                    }
                }
                var terminal = runs.Where(run => run.InstanceId is not null &&
                                                 CollectionStatus.IsTerminal(run.Status))
                                   .Select(run => run.InstanceId!)
                                   .Where(id => !active.Contains(id) && !retryableInstances.Contains(id))
                                   .ToHashSet(StringComparer.Ordinal);
                _lastStageReport = await stageStore.CleanupAsync(
                    terminal, retention, lease, ct);
            }
            finally
            {
                await lease.ReleaseAsync();
            }
            _stageMaintenanceError = _lastStageReport.Failures.Count == 0
                ? null : string.Join("; ", _lastStageReport.Failures.Take(5));
        }
        catch (Exception ex)
        {
            // A maintenance tick is retryable; record it for snapshot-status.
            _stageMaintenanceError = SensitiveDataRedactor.Redact(ex.Message);
        }
    }

    private static string? Text(JsonObject? body, string key) =>
        body?[key] is JsonValue value && value.TryGetValue<string>(out var text) ? text : null;

    private static string[] SplitList(string? value) =>
        (value ?? string.Empty).Split([',', ';', '\n', '\r'], StringSplitOptions.RemoveEmptyEntries)
            .Select(part => part.Trim()).Where(part => part.Length > 0).ToArray();

    private static string ProviderFor(string type) => type switch
    {
        "filesystem.local" or "filesystem.unc" => "local",
        "sqlserver" or "postgresql" or "mysql" or "sqlite" or "oracle" => type,
        _ => "manual",
    };

    // Keys that describe one connection shape. A type change must retire the
    // old shape's keys; an empty input deletes the specific key the user
    // cleared (instead of silently keeping a stale value).
    private static string[] TypeConfigKeys(string type) => type switch
    {
        "filesystem.local" or "filesystem.unc" => ["root", "path"],
        "sqlserver" => ["server", "host", "database", "initialCatalog", "initial_catalog", "table"],
        "postgresql" or "mysql" => ["host", "database", "port"],
        "oracle" => ["host", "service", "database", "port"],
        "sqlite" => ["database", "path", "port"],
        _ => [],
    };

    private static Dictionary<string, object?> MergedConfiguration(
        JsonNode? payload, ResourceDefinition? existing, string type)
    {
        var config = existing is null
            ? new Dictionary<string, object?>(StringComparer.Ordinal)
            : existing.Configuration.ToDictionary(pair => pair.Key, pair => pair.Value, StringComparer.Ordinal);
        Dictionary<string, object?>? incoming = payload switch
        {
            JsonObject map => JsonSerializer.Deserialize<Dictionary<string, object?>>(map.ToJsonString()),
            JsonValue value when value.TryGetValue<string>(out var json) && !string.IsNullOrWhiteSpace(json) =>
                JsonSerializer.Deserialize<Dictionary<string, object?>>(json),
            _ => null,
        };
        if (incoming is not null)
        {
            foreach (var (key, value) in incoming)
            {
                if (value is null || value is string text && string.IsNullOrWhiteSpace(text)) config.Remove(key);
                else config[key] = value;
            }
        }
        if (existing is not null && !string.Equals(existing.Type, type, StringComparison.Ordinal))
        {
            var retained = TypeConfigKeys(type).ToHashSet(StringComparer.Ordinal);
            foreach (var key in TypeConfigKeys(existing.Type))
                if (!retained.Contains(key)) config.Remove(key);
        }
        return config;
    }

    /// <summary>Pragmatic five-to-seven field cron check. Elsa/Cronos remains
    /// the execution authority; this guard only rejects values that can never
    /// parse, so a bad schedule cannot be stored without an error.</summary>
    private static bool CronIsValid(string? cron)
    {
        if (string.IsNullOrWhiteSpace(cron)) return false;
        var fields = cron.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (fields.Length is < 5 or > 7) return false;
        var months = new[] { "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC" };
        var days = new[] { "SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT" };
        int[] limits = fields.Length switch
        {
            5 => [59, 23, 31, 12, 7],
            6 => [59, 59, 23, 31, 12, 7],
            _ => [59, 59, 23, 31, 12, 7, 9999],
        };
        for (var position = 0; position < fields.Length; position++)
        {
            var field = fields[position];
            if (field.Length == 0 || field.Any(ch =>
                    !(char.IsAsciiLetterOrDigit(ch) || ch is '*' or '?' or ',' or '-' or '/' or '#' or 'L' or 'W')))
                return false;
            foreach (var piece in field.Split(',', StringSplitOptions.RemoveEmptyEntries))
            {
                var term = piece.Split('/').FirstOrDefault() ?? string.Empty;
                term = term.TrimEnd('L', 'W');
                if (term.Length == 0 || term is "*" or "?") continue;
                if (term.Contains('#'))
                {
                    var parts = term.Split('#');
                    var weekdayLimit = fields.Length == 5 ? limits[4] : fields.Length == 6 ? limits[5] : limits[6];
                    if (parts.Length != 2 || !int.TryParse(parts[0], out var ordinal) ||
                        !int.TryParse(parts[1], out var weekday) || ordinal < 1 || weekday > weekdayLimit) return false;
                    continue;
                }
                if (months.Contains(term, StringComparer.OrdinalIgnoreCase) ||
                    days.Contains(term, StringComparer.OrdinalIgnoreCase)) continue;
                var endpoints = term.Split('-');
                if (endpoints.Any(endpoint => !int.TryParse(endpoint, out var number) ||
                                              number < 0 || number > limits[position])) return false;
                if (term.All(char.IsAsciiDigit)) continue;
            }
        }
        return true;
    }

    private static void ValidateTrigger(string kind, string? cron, string? timezone, string where)
    {
        if (kind is not ("manual" or "schedule" or "event" or "file"))
            throw new InvalidOperationException($"{where}: unknown trigger kind '{kind}'");
        if (kind == "schedule" && !CronIsValid(cron))
            throw new InvalidOperationException($"{where}: schedule trigger requires a valid cron expression, got '{cron}'");
        if (!string.IsNullOrWhiteSpace(timezone) &&
            !TimeZoneInfo.TryFindSystemTimeZoneById(timezone, out _))
            throw new InvalidOperationException($"{where}: unknown timezone '{timezone}'");
    }

    /// <summary>A binding is started by an operator or by the clock. "event"
    /// and "file" are triggers of UNBOUND workflows, which the event bridge and
    /// the file watch find by their published trigger: nothing starts a binding
    /// with them, so they are refused instead of being stored as a trigger that
    /// never fires.</summary>
    private static void ValidateBindingTrigger(string kind, string? cron, string? timezone, string where)
    {
        if (kind is not ("manual" or "schedule"))
            throw new InvalidOperationException(
                $"{where}: triggerKind must be 'manual' or 'schedule'; '{kind}' is not supported for bindings");
        if (kind == "schedule" && !CronIsValid(cron))
            throw new InvalidOperationException($"{where}: schedule trigger requires a valid cron expression, got '{cron}'");
        if (!string.IsNullOrWhiteSpace(timezone) &&
            !TimeZoneInfo.TryFindSystemTimeZoneById(timezone, out _))
            throw new InvalidOperationException($"{where}: unknown timezone '{timezone}'");
    }

    /// <summary>Trigger and parameters of a binding about to be stored. Both
    /// are checked before any write.</summary>
    private static void ValidateBindingRequest(
        string where, string kind, string? cron, string? timezone,
        IReadOnlyDictionary<string, object?>? parameters)
    {
        ValidateBindingTrigger(kind, cron, timezone, where);
        BindingParameterRules.EnsureValid(parameters, where);
    }

    // The UI documents Python-style named groups; .NET uses (?<name>...).
    // Normalize at the boundary so the stored rule is executable as-is.
    private static string NormalizeRegex(string pattern) =>
        pattern.Replace("(?P<", "(?<", StringComparison.Ordinal);

    private static void ValidateMetadataPattern(string pattern, string where)
    {
        if (string.IsNullOrWhiteSpace(pattern)) return;
        try { _ = new Regex(NormalizeRegex(pattern)); }
        catch (ArgumentException ex)
        {
            throw new InvalidOperationException(SensitiveDataRedactor.Redact(
                $"{where}: invalid metadata regex '{pattern}': {ex.Message}"));
        }
    }

    private string[] ApprovedRoots()
    {
        var candidates = new List<string>();
        foreach (var key in new[] { "sampleDataRoots", "dataRoots", "dataRoot", "sourceRoot", "root" })
            if (_config.TryGetValue(key, out var configured) && configured is not null)
                candidates.AddRange(SplitList(configured.ToString()));
        // Packaged hosts load declarations from the app manifest, so the
        // component config may be empty even when the host exported these
        // roots as environment variables.
        foreach (var key in new[]
                 {
                     "GOCORDIS_INDUSTRIAL_DATA_ROOTS", "GOCORDIS_INDUSTRIAL_SOURCE_ROOT",
                     "GOCORDIS_INDUSTRIAL_ROOT",
                 })
        {
            var value = Environment.GetEnvironmentVariable(key);
            if (!string.IsNullOrWhiteSpace(value)) candidates.AddRange(SplitList(value));
        }
        return candidates.Select(path =>
        {
            try { return Path.GetFullPath(path); }
            catch { return null; }
        }).Where(path => path is not null).Select(path => path!)
            .Distinct(StringComparer.Ordinal).ToArray();
    }

    private static bool IsApproved(string fullPath, string[] approved)
    {
        var comparison = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        return approved.Any(root => fullPath.Equals(root, comparison) ||
            fullPath.StartsWith(root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar, comparison));
    }

    private static string RedactSample(string line)
    {
        const int limit = 240;
        var redacted = Regex.Replace(line,
            @"(?i)(password|passwd|secret|token|api[_-]?key|connectionstring)\s*[""']?\s*[=:]\s*[""']?[^,;\s""'}]+",
            "$1=***");
        return redacted.Length <= limit ? redacted : redacted[..limit] + "…（已截断）";
    }

    private static string PreviewQueryName(string requestId) => $"industrial/preview-result/{requestId}";

    private static string ReadRequestId(JsonObject body)
    {
        var id = Text(body, "requestId");
        if (string.IsNullOrWhiteSpace(id)) return Guid.NewGuid().ToString("N");
        if (id.Length > 80 || id.Any(ch => !(char.IsAsciiLetterOrDigit(ch) || ch is '-' or '_')))
            throw new InvalidOperationException("invalid preview requestId");
        return id;
    }

    private void PublishPreview(ApiGateway api, ContributionOwner owner, string requestId, JsonObject report)
    {
        lock (_previewLock)
        {
            var first = !_previewResults.ContainsKey(requestId);
            if (first)
                api.RegisterQuery(PreviewQueryName(requestId),
                    () => _previewResults.TryGetValue(requestId, out var stored)
                        ? (JsonNode?)stored.DeepClone() : null, owner);
            _previewResults[requestId] = report;
            if (first) _previewOrder.Enqueue(requestId);
            while (_previewResults.Count > MaxPreviewResults && _previewOrder.TryDequeue(out var oldest))
            {
                _previewResults.TryRemove(oldest, out _);
                api.UnregisterQuery(owner, PreviewQueryName(oldest));
            }
        }
    }

    /// <summary>One import surface for CSV text and .xlsx workbooks. The browser
    /// sends an Excel file as base64; both formats become the same header + rows
    /// shape so machine, profile and binding imports cannot drift apart.</summary>
    private static (string[] Header, List<string[]> Rows) Tabular(JsonObject body)
    {
        var workbook = Text(body, "xlsx") ?? Text(body, "excel");
        if (!string.IsNullOrWhiteSpace(workbook))
        {
            Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
            using var stream = new MemoryStream(Convert.FromBase64String(workbook));
            using var reader = ExcelReaderFactory.CreateOpenXmlReader(stream);
            var header = new List<string>();
            var rows = new List<string[]>();
            var first = true;
            while (reader.Read())
            {
                var cells = Enumerable.Range(0, reader.FieldCount)
                    .Select(index => reader.GetValue(index)?.ToString()?.Trim() ?? string.Empty)
                    .ToArray();
                if (first)
                {
                    header.AddRange(cells);
                    first = false;
                }
                else if (cells.Any(cell => cell.Length > 0))
                {
                    rows.Add(cells);
                }
            }
            if (header.Count == 0)
                throw new InvalidOperationException("Excel workbook has no header row");
            return (header.ToArray(), rows);
        }

        var csv = Text(body, "csv") ?? string.Empty;
        if (string.IsNullOrWhiteSpace(csv)) return ([], []);
        using var text = new StringReader(csv);
        var configuration = new CsvConfiguration(CultureInfo.InvariantCulture)
        {
            HeaderValidated = null,
            MissingFieldFound = null,
            TrimOptions = TrimOptions.Trim,
        };
        using var parser = new CsvParser(text, configuration);
        if (!parser.Read()) return ([], []);
        var csvHeader = parser.Record?.Select(value => value.Trim()).ToArray() ?? [];
        var csvRows = new List<string[]>();
        while (parser.Read())
        {
            csvRows.Add(parser.Record?.ToArray() ?? []);
        }
        return (csvHeader, csvRows);
    }

    private static string Cell(string[] header, string[] cells, string name, string fallback = "")
    {
        var index = Array.IndexOf(header, name);
        return index >= 0 && index < cells.Length && cells[index].Trim().Length > 0
            ? cells[index].Trim() : fallback;
    }

    /// <summary>A portable template/config package: explicit format version,
    /// node/resource/credential dependencies, and template parameter names. It
    /// never carries credential secrets or database connection strings.</summary>
    private static readonly string[] SafeResourceConfigKeys =
        ["root", "path", "server", "host", "database", "port", "table", "directoryPattern", "fileNamePattern",
         "encryption", "allowInvalidCertificate", "cacheRoot"];

    private static JsonObject ConfigurationPackage(
        IWorkflowRegistry workflows, INodeCatalog nodes, IResourceRegistry resources,
        IFileProfileRegistry profiles, ICollectionBindingRegistry bindings,
        IMachineRegistry machines, ICredentialVault credentials)
    {
        var definitions = workflows.ListAsync().GetAwaiter().GetResult();
        var descriptors = nodes.ListAsync().GetAwaiter().GetResult();
        var resourceRows = resources.ListAsync().GetAwaiter().GetResult();
        var profileRows = profiles.ListAsync().GetAwaiter().GetResult();
        var bindingRows = bindings.ListAsync().GetAwaiter().GetResult();
        var machineRows = machines.ListAsync().GetAwaiter().GetResult();
        var credentialRows = credentials.ListAsync().GetAwaiter().GetResult();
        var nodeIds = new SortedSet<string>(StringComparer.Ordinal);
        var resourceIds = new SortedSet<string>(StringComparer.Ordinal);
        var profileIds = new SortedSet<string>(StringComparer.Ordinal);
        var machineIds = new SortedSet<string>(StringComparer.Ordinal);
        var workflowIds = new SortedSet<string>(StringComparer.Ordinal);
        var credentialIds = new SortedSet<string>(StringComparer.Ordinal);
        var parameters = new SortedSet<string>(StringComparer.OrdinalIgnoreCase);

        void Scan(string? text)
        {
            if (string.IsNullOrEmpty(text)) return;
            foreach (Match match in Regex.Matches(text, @"\{\{([A-Za-z0-9_]+)\}\}"))
                parameters.Add(match.Groups[1].Value);
        }
        void Resource(string? id)
        {
            if (string.IsNullOrWhiteSpace(id) || id.Contains("{{", StringComparison.Ordinal)) return;
            resourceIds.Add(id);
        }

        foreach (var definition in definitions)
        {
            workflowIds.Add(definition.WorkflowId);
            foreach (var node in definition.Nodes)
            {
                nodeIds.Add(node.Type);
                foreach (var value in node.Config.Values) Scan(value?.ToString());
            }
            foreach (var reference in definition.ResourceReferences)
            {
                Scan(reference);
                Resource(reference);
            }
        }
        foreach (var binding in bindingRows)
        {
            Resource(binding.SourceResourceId);
            foreach (var target in binding.TargetResourceIds) Resource(target);
            if (!string.IsNullOrWhiteSpace(binding.FileProfileId)) profileIds.Add(binding.FileProfileId);
            if (!string.IsNullOrWhiteSpace(binding.MachineId)) machineIds.Add(binding.MachineId);
            if (!string.IsNullOrWhiteSpace(binding.WorkflowId)) workflowIds.Add(binding.WorkflowId);
            Scan(binding.FileProfileId);
        }
        foreach (var resource in resourceRows)
        {
            Resource(resource.Id);
            if (!string.IsNullOrWhiteSpace(resource.CredentialId)) credentialIds.Add(resource.CredentialId);
            if (!string.IsNullOrWhiteSpace(resource.MachineId)) machineIds.Add(resource.MachineId);
        }
        foreach (var machine in machineRows)
            if (!string.IsNullOrWhiteSpace(machine.CredentialId)) credentialIds.Add(machine.CredentialId);
        foreach (var credential in credentialRows) credentialIds.Add(credential.Id);

        var dependencies = new JsonArray();
        foreach (var id in nodeIds)
        {
            var descriptor = descriptors.FirstOrDefault(item =>
                string.Equals(item.NodeTypeId, id, StringComparison.Ordinal));
            dependencies.Add((JsonNode)new JsonObject
            {
                ["kind"] = "node", ["id"] = id,
                ["version"] = descriptor?.Version ?? string.Empty, ["required"] = true,
            });
        }
        foreach (var id in resourceIds)
            dependencies.Add((JsonNode)new JsonObject
            {
                ["kind"] = "resource", ["id"] = id, ["required"] = true,
            });
        foreach (var id in profileRows.Select(profile => profile.Id).Distinct(StringComparer.Ordinal))
            dependencies.Add((JsonNode)new JsonObject
            {
                ["kind"] = "fileProfile", ["id"] = id, ["required"] = profileIds.Contains(id),
            });
        foreach (var id in machineRows.Select(machine => machine.Id).Distinct(StringComparer.Ordinal))
            dependencies.Add((JsonNode)new JsonObject
            {
                ["kind"] = "machine", ["id"] = id, ["required"] = machineIds.Contains(id),
            });
        foreach (var id in workflowIds)
        {
            var declared = definitions.FirstOrDefault(item =>
                string.Equals(item.WorkflowId, id, StringComparison.Ordinal));
            dependencies.Add((JsonNode)new JsonObject
            {
                ["kind"] = "workflow", ["id"] = id,
                ["version"] = declared?.Version.ToString() ?? string.Empty, ["required"] = true,
            });
        }
        foreach (var id in credentialIds)
            dependencies.Add((JsonNode)new JsonObject
            {
                ["kind"] = "credential", ["id"] = id,
                ["required"] = true, ["secretIncluded"] = false,
            });

        return new JsonObject
        {
            ["format"] = "gocordis-industrial-config-v1",
            ["formatVersion"] = 2,
            ["generatedAt"] = DateTimeOffset.UtcNow.ToString("O"),
            ["dependencies"] = dependencies,
            ["templateParameters"] = new JsonArray(parameters
                .Select(name => (JsonNode?)JsonValue.Create(name)).ToArray()),
            ["workflows"] = new JsonArray(definitions
                .Select(item => (JsonNode?)JsonSerializer.SerializeToNode(item, WireJson)).ToArray()),
            ["fileProfiles"] = new JsonArray(profileRows
                .Select(item => (JsonNode?)JsonSerializer.SerializeToNode(item, WireJson)).ToArray()),
            ["machines"] = new JsonArray(machineRows
                .Select(item => (JsonNode?)JsonSerializer.SerializeToNode(item, WireJson)).ToArray()),
            ["resources"] = new JsonArray(resourceRows.Select(item => (JsonNode)new JsonObject
            {
                ["id"] = item.Id, ["name"] = item.Name, ["type"] = item.Type,
                ["provider"] = item.Provider, ["enabled"] = item.Enabled,
                ["version"] = item.Version, ["machineId"] = item.MachineId is null
                    ? null : JsonValue.Create(item.MachineId),
                ["credentialId"] = item.CredentialId is null
                    ? null : JsonValue.Create(item.CredentialId),
                // Allow-listed connection fields only: no secrets, no connection strings.
                ["config"] = JsonSerializer.SerializeToNode(item.Configuration
                    .Where(pair => SafeResourceConfigKeys.Contains(pair.Key))
                    .ToDictionary(pair => pair.Key, pair => pair.Value), WireJson),
            }).ToArray()),
            ["credentials"] = new JsonArray(credentialRows.Select(item => (JsonNode)new JsonObject
            {
                ["id"] = item.Id, ["name"] = item.Name, ["kind"] = item.Kind,
                ["version"] = item.Version,
            }).ToArray()),
            ["bindings"] = new JsonArray(bindingRows
                .Select(item => (JsonNode?)JsonSerializer.SerializeToNode(item, WireJson)).ToArray()),
        };
    }

    private static async ValueTask SaveMachineAsync(JsonNode? payload, IMachineRegistry machines)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("machine id is required");
        var existing = await machines.GetAsync(id);
        await machines.RegisterAsync(new MachineDefinition(
            id,
            Text(body, "name") ?? id,
            Text(body, "endpoint") ?? string.Empty,
            body.ContainsKey("credentialId") ? Text(body, "credentialId") : existing?.CredentialId,
            body["enabled"] is JsonValue enabled && enabled.TryGetValue<bool>(out var isEnabled)
                ? isEnabled : existing?.Enabled ?? true,
            existing?.CreatedAt ?? DateTimeOffset.UtcNow,
            DateTimeOffset.UtcNow,
            body.ContainsKey("group") ? Text(body, "group") : existing?.Group));
    }

    private static async ValueTask DeleteMachineAsync(
        JsonNode? payload, IMachineRegistry machines, ICollectionBindingRegistry bindings)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("machine id is required");
        var references = (await bindings.ListAsync())
            .Where(binding => string.Equals(binding.MachineId, id, StringComparison.Ordinal))
            .Select(binding => binding.Id).Take(5).ToArray();
        if (references.Length > 0)
            throw new InvalidOperationException(
                $"machine '{id}' is still referenced by bindings: {string.Join(", ", references)}; " +
                "remove those bindings before deleting it");
        await machines.RemoveAsync(id);
    }

    private static async ValueTask SaveResourceAsync(
        JsonNode? payload, IResourceRegistry resources,
        ConcurrentDictionary<string, ResourceTestResult> results)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("resource id is required");
        var existing = await resources.GetAsync(id);
        var type = Text(body, "type") ?? existing?.Type ?? "unknown";
        // An edit that only changes name/credential/enabled must not erase the
        // stored connection configuration; a supplied config deletes cleared
        // keys and retires keys belonging to the previous resource type.
        var configuration = MergedConfiguration(body["config"], existing, type);
        // ContainsKey distinguishes "field not submitted" from "explicitly
        // cleared with null": only the latter unbinds the credential.
        var credentialId = body.ContainsKey("credentialId")
            ? (body["credentialId"] is null ? null : Text(body, "credentialId"))
            : existing?.CredentialId;
        var enabled = body["enabled"] is JsonValue flag && flag.TryGetValue<bool>(out var isEnabled)
            ? isEnabled
            : existing?.Enabled ?? true;
        var provider = Text(body, "provider");
        if (string.IsNullOrWhiteSpace(provider) ||
            !string.Equals(provider, existing?.Provider, StringComparison.Ordinal) &&
            !string.Equals(type, existing?.Type, StringComparison.Ordinal))
            provider = ProviderFor(type);
        await resources.RegisterAsync(new ResourceDefinition(
            id,
            type,
            Text(body, "name") ?? id,
            provider ?? "manual",
            configuration,
            credentialId,
            existing?.Version ?? 0,
            enabled,
            existing?.CreatedAt ?? DateTimeOffset.UtcNow,
            DateTimeOffset.UtcNow,
            body.ContainsKey("machineId")
                ? (body["machineId"] is null ? null : Text(body, "machineId"))
                : existing?.MachineId));
        // A saved resource is a new connection: any prior test result is stale.
        results.TryRemove(id, out _);
    }

    private static async ValueTask DeleteResourceAsync(
        JsonNode? payload, IResourceRegistry resources,
        IWorkflowRegistry workflows, ICollectionBindingRegistry bindings,
        ConcurrentDictionary<string, ResourceTestResult> results)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("resource id is required");
        var references = new List<string>();
        foreach (var definition in await workflows.ListAsync())
        {
            var used = definition.ResourceReferences.Any(reference =>
                           string.Equals(reference, id, StringComparison.Ordinal)) ||
                       definition.Nodes.Any(node =>
                           new[] { "resourceId", "targetResourceId" }.Any(key =>
                               node.Config.TryGetValue(key, out var configured) &&
                               string.Equals(configured?.ToString(), id, StringComparison.Ordinal)));
            if (used) references.Add($"workflow {definition.WorkflowId}");
        }
        foreach (var binding in await bindings.ListAsync())
        {
            if (string.Equals(binding.SourceResourceId, id, StringComparison.Ordinal) ||
                binding.TargetResourceIds.Contains(id, StringComparer.Ordinal))
                references.Add($"binding {binding.Id}");
        }
        if (references.Count > 0)
            throw new InvalidOperationException(
                $"resource '{id}' is still referenced by {string.Join(", ", references.Distinct().Take(5))}; " +
                "remove those references before deleting it");
        await resources.RemoveAsync(id);
        results.TryRemove(id, out _);
    }

    private static async ValueTask SaveCredentialAsync(
        JsonNode? payload, ICredentialVault credentials,
        IResourceRegistry resources, ConcurrentDictionary<string, ResourceTestResult> results)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("credential id is required");
        var kind = Text(body, "kind") ?? CredentialKinds.UsernamePassword;
        if (!CredentialKinds.All.Contains(kind, StringComparer.Ordinal))
            throw new InvalidOperationException($"unsupported credential kind '{kind}'");
        var secret = Text(body, "secret");
        if (string.IsNullOrWhiteSpace(secret))
            throw new InvalidOperationException("credential secret must not be empty");
        await credentials.PutAsync(id, Text(body, "name") ?? id, kind, secret);
        InvalidateCredentialTests(id, resources, results);
    }

    private static async ValueTask RotateCredentialAsync(
        JsonNode? payload, ICredentialVault credentials,
        IResourceRegistry resources, ConcurrentDictionary<string, ResourceTestResult> results)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("credential id is required");
        var secret = Text(body, "secret");
        if (string.IsNullOrWhiteSpace(secret))
            throw new InvalidOperationException("credential secret must not be empty");
        await credentials.RotateAsync(id, secret);
        InvalidateCredentialTests(id, resources, results);
    }

    private static void InvalidateCredentialTests(
        string credentialId, IResourceRegistry resources,
        ConcurrentDictionary<string, ResourceTestResult> results)
    {
        foreach (var resource in resources.ListAsync().GetAwaiter().GetResult())
            if (string.Equals(resource.CredentialId, credentialId, StringComparison.Ordinal))
                results.TryRemove(resource.Id, out _);
    }

    private static Dictionary<string, string> ReadMap(JsonObject? body)
    {
        var map = new Dictionary<string, string>(StringComparer.Ordinal);
        if (body is null) return map;
        foreach (var pair in body)
        {
            var value = pair.Value?.GetValue<string>();
            if (!string.IsNullOrWhiteSpace(value)) map[pair.Key] = value;
        }
        return map;
    }

    private static async ValueTask UpgradeBindingVersionAsync(
        JsonNode? payload, ICollectionBindingRegistry bindings, IWorkflowRegistry workflows)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var version = body["version"] is JsonValue value && value.TryGetValue<int>(out var parsed)
            ? parsed : throw new InvalidOperationException("version is required");
        var ids = body["ids"] is JsonArray array
            ? array.Select(node => node?.GetValue<string>()).Where(id => id is not null).ToArray()
            : [];
        // The page is server-paged; the client cannot send "all ids". A
        // workflow-scoped upgrade is resolved on the server from the registry.
        if (ids.Length == 0 && Text(body, "workflowId") is { Length: > 0 } workflowId)
        {
            ids = (await bindings.ListAsync())
                .Where(binding => string.Equals(binding.WorkflowId, workflowId, StringComparison.Ordinal))
                .Select(binding => binding.Id)
                .ToArray();
        }
        foreach (var id in ids)
        {
            var binding = await bindings.GetAsync(id!)
                          ?? throw new InvalidOperationException($"binding '{id}' not found");
            if (await workflows.GetPublishedVersionAsync(binding.WorkflowId, version) is null)
                throw new InvalidOperationException(
                    $"workflow {binding.WorkflowId}:v{version} is not published");
            await bindings.RegisterAsync(binding with { WorkflowVersion = version });
        }
    }

    private static async ValueTask SetBindingEnabledAsync(
        JsonNode? payload, ICollectionBindingRegistry bindings)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("binding id is required");
        var binding = await bindings.GetAsync(id)
                      ?? throw new InvalidOperationException($"binding '{id}' not found");
        if (body["enabled"] is not JsonValue flag ||
            !flag.TryGetValue<bool>(out var enabled))
            throw new InvalidOperationException("enabled is required");
        await bindings.RegisterAsync(binding with { Enabled = enabled });
    }

    private static void ValidatePackageDependencies(
        JsonObject body, int formatVersion, IReadOnlyDictionary<string, HashSet<string>> available)
    {
        if (body["dependencies"] is not JsonArray dependencies)
        {
            if (formatVersion >= 2)
                throw new InvalidOperationException("formatVersion 2 requires a dependency manifest");
            return;
        }
        var missing = new List<string>();
        foreach (var entry in dependencies)
        {
            if (entry is not JsonObject dependency)
                throw new InvalidOperationException("dependency manifest entries must be objects");
            var kind = dependency["kind"]?.GetValue<string>();
            var id = dependency["id"]?.GetValue<string>();
            if (string.IsNullOrWhiteSpace(kind) || string.IsNullOrWhiteSpace(id))
                throw new InvalidOperationException("dependency manifest entries require kind and id");
            if (kind == "credential" &&
                dependency["secretIncluded"] is JsonValue secret && secret.TryGetValue<bool>(out var included) &&
                included)
                throw new InvalidOperationException("configuration packages must not include credential secrets");
            // An empty catalog is not proof that a required node is installed.
            if (dependency["required"] is JsonValue required && required.TryGetValue<bool>(out var mandatory) &&
                mandatory && (!available.TryGetValue(kind, out var ids) || !ids.Contains(id)))
                missing.Add($"{kind}:{id}");
        }
        if (missing.Count > 0)
            throw new InvalidOperationException(
                "configuration package has unsatisfied dependencies: " + string.Join(", ", missing.Distinct()) +
                "; install the provider, define/import the dependency, or supply an ID mapping before import");
    }

    private static async ValueTask<JsonObject> ImportConfigAsync(
        JsonNode? payload, IWorkflowRegistry workflows, INodeCatalog nodes,
        IFileProfileRegistry profiles, ICollectionBindingRegistry bindings,
        IMachineRegistry machines, ICredentialVault credentials, IResourceRegistry resources,
        ConcurrentDictionary<string, ResourceTestResult> results)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var format = Text(body, "format");
        if (format != "gocordis-industrial-config-v1")
            throw new InvalidOperationException("unsupported configuration package format");
        var formatVersion = body["formatVersion"] is JsonValue version &&
                            version.TryGetValue<int>(out var parsedVersion)
            ? parsedVersion
            : 1;
        if (formatVersion is < 1 or > 2)
            throw new InvalidOperationException($"unsupported configuration package formatVersion {formatVersion}");
        var resourceMap = ReadMap(body["resourceMap"] as JsonObject);
        var credentialMap = ReadMap(body["credentialMap"] as JsonObject);
        // Kind-aware mapping: a credential alias never rewrites a resource id.
        string MapResource(string? value)
        {
            if (string.IsNullOrWhiteSpace(value)) return string.Empty;
            return resourceMap.TryGetValue(value, out var mapped) ? mapped : value;
        }
        string MapCredential(string? value)
        {
            if (string.IsNullOrWhiteSpace(value)) return string.Empty;
            return credentialMap.TryGetValue(value, out var mapped) ? mapped : value;
        }

        HashSet<string> Ids(string key, Func<JsonObject, string?> pick, Func<string?, string> map)
        {
            var set = new HashSet<string>(StringComparer.Ordinal);
            if (body[key] is JsonArray array)
                foreach (var row in array)
                    if (row is JsonObject item)
                    {
                        var id = map(pick(item));
                        if (id.Length > 0) set.Add(id);
                    }
            return set;
        }
        var available = new Dictionary<string, HashSet<string>>(StringComparer.Ordinal)
        {
            ["node"] = nodes.ListAsync().GetAwaiter().GetResult()
                .Select(descriptor => descriptor.NodeTypeId).ToHashSet(StringComparer.Ordinal),
            ["machine"] = Ids("machines", row => Text(row, "id"), value => value ?? string.Empty).Union(
                machines.ListAsync().GetAwaiter().GetResult().Select(item => item.Id), StringComparer.Ordinal).ToHashSet(StringComparer.Ordinal),
            ["resource"] = Ids("resources", row => Text(row, "id"), MapResource).Union(
                resources.ListAsync().GetAwaiter().GetResult().Select(item => item.Id), StringComparer.Ordinal).ToHashSet(StringComparer.Ordinal),
            ["fileProfile"] = Ids("fileProfiles", row => Text(row, "id"), value => value ?? string.Empty).Union(
                profiles.ListAsync().GetAwaiter().GetResult().Select(item => item.Id), StringComparer.Ordinal).ToHashSet(StringComparer.Ordinal),
            ["credential"] = Ids("credentials", row => Text(row, "id"), MapCredential).Union(
                credentials.ListAsync().GetAwaiter().GetResult().Select(item => item.Id), StringComparer.Ordinal).ToHashSet(StringComparer.Ordinal),
            ["workflow"] = Ids("workflows", row => Text(row, "workflowId"), value => value ?? string.Empty).Union(
                workflows.ListAsync().GetAwaiter().GetResult().Select(item => item.WorkflowId), StringComparer.Ordinal).ToHashSet(StringComparer.Ordinal),
        };
        ValidatePackageDependencies(body, formatVersion, available);

        // Validate every binding reference before the first write: a package
        // that cannot build its bindings must not leave half-imported rows.
        var bindingProblems = new List<string>();
        if (body["bindings"] is JsonArray bindingRows)
        {
            foreach (var row in bindingRows)
            {
                var binding = JsonSerializer.Deserialize<CollectionBindingDefinition>(
                    row?.ToJsonString() ?? "{}", WireJson);
                if (binding is null) continue;
                void Reference(string kind, string? value)
                {
                    if (string.IsNullOrWhiteSpace(value)) return;
                    if (!available[kind].Contains(value))
                        bindingProblems.Add($"binding '{binding.Id}' references unknown {kind} '{value}'");
                }
                Reference("machine", binding.MachineId);
                Reference("fileProfile", binding.FileProfileId);
                Reference("workflow", binding.WorkflowId);
                Reference("resource", MapResource(binding.SourceResourceId));
                foreach (var target in binding.TargetResourceIds) Reference("resource", MapResource(target));
                ValidateBindingRequest($"binding '{binding.Id}'", binding.Trigger.Kind, binding.Trigger.Cron,
                    binding.Trigger.Config.TryGetValue("timezone", out var zone) ? zone?.ToString() : null,
                    binding.Parameters);
            }
        }
        if (body["workflows"] is JsonArray definitions)
        {
            foreach (var row in definitions)
            {
                var definition = JsonSerializer.Deserialize<WorkflowDefinition>(row?.ToJsonString() ?? "{}", WireJson);
                if (definition is null) continue;
                ValidateTrigger(definition.Trigger.Kind, definition.Trigger.Cron,
                    definition.Trigger.Config.TryGetValue("timezone", out var zone) ? zone?.ToString() : null,
                    $"workflow '{definition.WorkflowId}'");
            }
        }
        if (bindingProblems.Count > 0)
            throw new InvalidOperationException(
                "configuration package has invalid binding references: " + string.Join("; ", bindingProblems.Take(8)));

        var importedWorkflows = 0;
        if (body["workflows"] is JsonArray workflowRows)
        {
            foreach (var row in workflowRows)
            {
                var definition = JsonSerializer.Deserialize<WorkflowDefinition>(
                    row?.ToJsonString() ?? "{}", WireJson);
                if (definition is null) continue;
                definition = definition with
                {
                    Nodes = definition.Nodes.Select(node => node with
                    {
                        Config = node.Config.ToDictionary(pair => pair.Key, pair =>
                            pair.Key is "resourceId" or "targetResourceId" && pair.Value is string text
                                ? MapResource(text) : pair.Value, StringComparer.Ordinal),
                    }).ToArray(),
                    ResourceReferences = definition.ResourceReferences.Select(MapResource)
                        .Where(value => value.Length > 0).ToArray(),
                };
                await workflows.SaveDraftAsync(definition);
                importedWorkflows++;
            }
        }
        var importedMachines = 0;
        if (body["machines"] is JsonArray machineRows)
        {
            foreach (var row in machineRows)
            {
                var machine = JsonSerializer.Deserialize<MachineDefinition>(row?.ToJsonString() ?? "{}", WireJson);
                if (machine is null || await machines.GetAsync(machine.Id) is not null) continue;
                await machines.RegisterAsync(machine with { CredentialId = MapCredential(machine.CredentialId) });
                importedMachines++;
            }
        }
        var importedResources = 0;
        if (body["resources"] is JsonArray resourceRows)
        {
            foreach (var row in resourceRows)
            {
                var resource = JsonSerializer.Deserialize<ResourceDefinition>(row?.ToJsonString() ?? "{}", WireJson);
                if (resource is null || await resources.GetAsync(resource.Id) is not null) continue;
                await resources.RegisterAsync(resource with
                {
                    CredentialId = MapCredential(resource.CredentialId),
                    Configuration = resource.Configuration.Where(pair =>
                        SafeResourceConfigKeys.Contains(pair.Key)).ToDictionary(pair => pair.Key, pair => pair.Value),
                });
                importedResources++;
                results.TryRemove(resource.Id, out _);
            }
        }
        var importedProfiles = 0;
        if (body["fileProfiles"] is JsonArray profileRows)
        {
            foreach (var row in profileRows)
            {
                var profile = JsonSerializer.Deserialize<FileProfileDefinition>(
                    row?.ToJsonString() ?? "{}", WireJson);
                if (profile is not null)
                {
                    foreach (var rule in profile.MetadataRules ?? [])
                        ValidateMetadataPattern(rule.Pattern, $"file profile '{profile.Id}' metadata rule '{rule.Key}'");
                    await profiles.RegisterAsync(profile);
                    importedProfiles++;
                }
            }
        }
        var importedBindings = 0;
        if (body["bindings"] is JsonArray importBindingRows)
        {
            foreach (var row in importBindingRows)
            {
                var binding = JsonSerializer.Deserialize<CollectionBindingDefinition>(
                    row?.ToJsonString() ?? "{}", WireJson);
                if (binding is null) continue;
                await bindings.RegisterAsync(binding with
                {
                    SourceResourceId = MapResource(binding.SourceResourceId),
                    TargetResourceIds = binding.TargetResourceIds.Select(MapResource).ToArray(),
                });
                importedBindings++;
            }
        }
        // Drafts are honest: execution remains unavailable until the declared
        // version is published. This report is returned to the caller and
        // surfaced by the console after import.
        return new JsonObject
        {
            ["workflows"] = importedWorkflows, ["machines"] = importedMachines,
            ["resources"] = importedResources, ["fileProfiles"] = importedProfiles,
            ["bindings"] = importedBindings, ["publishRequired"] = importedWorkflows > 0,
            ["message"] = "Imported workflows are drafts; publish each declared version before bindings can run.",
        };
    }

    /// <summary>The UI edits metadata one rule per line; older CSV exports use
    /// semicolons. Commas stay legal inside a regex, so they never split rules.
    /// </summary>
    private static MetadataRule[] ParseMetadataRules(string text, string where)
    {
        var entries = text.Contains('\n')
            ? text.Split(['\n', '\r'], StringSplitOptions.RemoveEmptyEntries)
            : text.Split(';', StringSplitOptions.RemoveEmptyEntries);
        var rules = new List<MetadataRule>();
        for (var index = 0; index < entries.Length; index++)
        {
            var parts = entries[index].Split('|');
            if (parts.Length < 3) continue;
            var pattern = NormalizeRegex(parts[1].Trim());
            ValidateMetadataPattern(pattern, $"{where} metadata rule #{index + 1}");
            rules.Add(new MetadataRule(parts[0].Trim(), pattern, parts[2].Trim(),
                parts.Length < 4 || parts[3].Trim() != "false"));
        }
        return rules.ToArray();
    }

    private static async ValueTask ImportFileProfilesAsync(
        JsonNode? payload, IFileProfileRegistry profiles)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var (header, rows) = Tabular(body);
        if (rows.Count == 0) return;
        var idIndex = Array.IndexOf(header, "id");
        var nameIndex = Array.IndexOf(header, "name");
        if (idIndex < 0 || nameIndex < 0)
            throw new InvalidOperationException("file profile import requires id and name columns");
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var cells = rows[rowIndex];
            var id = Cell(header, cells, "id");
            if (id.Length == 0) continue;
            var where = $"row {rowIndex + 2}";
            string Field(string name, string fallback) => Cell(header, cells, name, fallback);
            var mapping = new Dictionary<string, object?>();
            foreach (var pair in SplitList(Field("mapping", string.Empty)))
            {
                var parts = pair.Split('=').Select(x => x.Trim()).ToArray();
                if (parts.Length == 2 && parts[0].Length > 0 && parts[1].Length > 0) mapping[parts[0]] = parts[1];
            }
            await profiles.RegisterAsync(new FileProfileDefinition(
                id, Field("name", id), 0,
                Field("fileNamePattern", "*.csv"), Field("format", "csv"),
                Field("delimiter", ","),
                bool.TryParse(Field("hasHeader", "true"), out var hasHeader) ? hasHeader : true,
                Field("encoding", "utf-8"), mapping,
                SplitList(Field("required", string.Empty)),
                true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow,
                Field("directoryPattern", string.Empty), Field("datePattern", string.Empty),
                bool.TryParse(Field("flat", "false"), out var flat) && flat,
                ParseMetadataRules(Field("metadataRules", string.Empty), where),
                TargetTable: Field("table", "records"),
                BusinessGroup: Field("businessGroup", string.Empty),
                FileTable: Field("fileTable", string.Empty),
                Columns: ParseColumns(Field("columns", "[]")),
                HeaderCheck: Field("headerCheck", "strict"),
                AutoColumns: bool.TryParse(Field("autoColumns", "false"), out var auto) && auto));
        }
    }

    /// <summary>Row-level binding import report. Nothing is written; the same
    /// validator runs again inside the import command so an advisory preview
    /// can never authorize an invalid workbook. Row 1 is the header.
    /// </summary>
    private static JsonObject PreviewImportReport(JsonObject body)
    {
        var (header, rows) = Tabular(body);
        var errors = new JsonArray();
        var accepted = new HashSet<string>(StringComparer.Ordinal);
        var valid = 0;
        if (!header.Contains("id"))
        {
            errors.Add((JsonNode)new JsonObject
            {
                ["row"] = 0, ["code"] = "HEADER_MISSING", ["message"] = "missing required column: id",
            });
        }
        else
        {
            for (var index = 0; index < rows.Count; index++)
            {
                var cells = rows[index];
                var id = Cell(header, cells, "id");
                var problems = new List<string>();
                if (id.Length == 0) problems.Add("id is required");
                else if (!accepted.Add(id)) problems.Add($"duplicate id '{id}'");
                if (Cell(header, cells, "machineId").Length == 0) problems.Add("machineId is required");
                if (Cell(header, cells, "workflowId").Length == 0) problems.Add("workflowId is required");
                var trigger = Cell(header, cells, "triggerKind", "manual");
                var cron = Cell(header, cells, "cron");
                var timezone = Cell(header, cells, "timezone");
                if (trigger is not ("manual" or "schedule"))
                    problems.Add($"triggerKind must be 'manual' or 'schedule'; '{trigger}' is not supported for bindings");
                if (trigger == "schedule" && !CronIsValid(cron))
                    problems.Add(trigger == "schedule" && cron.Length == 0
                        ? "schedule trigger requires cron" : $"invalid cron '{cron}'");
                if (!string.IsNullOrWhiteSpace(timezone) &&
                    !TimeZoneInfo.TryFindSystemTimeZoneById(timezone, out _))
                    problems.Add($"unknown timezone '{timezone}'");
                var versionText = Cell(header, cells, "workflowVersion", "1");
                if (!int.TryParse(versionText, out var version) || version < 1)
                    problems.Add($"invalid workflowVersion '{versionText}'");
                var rowParameters = ParseParameterCell(Cell(header, cells, "parameters"));
                if (!string.IsNullOrWhiteSpace(timezone)) rowParameters["timezone"] = timezone;
                problems.AddRange(BindingParameterRules.Validate(rowParameters));
                if (problems.Count > 0)
                {
                    errors.Add((JsonNode)new JsonObject
                    {
                        ["row"] = index + 2,
                        ["code"] = "INVALID_ROW",
                        ["message"] = string.Join("; ", problems),
                    });
                }
                else valid++;
            }
        }
        return new JsonObject
        {
            ["total"] = rows.Count,
            ["valid"] = valid,
            ["errors"] = errors,
        };
    }

    private static async ValueTask ImportBindingsAsync(
        JsonNode? payload, ICollectionBindingRegistry bindings)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var report = PreviewImportReport(body);
        var errors = report["errors"]?.AsArray() ?? [];
        if (errors.Count > 0)
        {
            // Name the row AND the reason: an API caller without the preview
            // must still be able to fix the sheet.
            var described = errors.Where(error => error is not null).Take(5)
                .Select(error => error!["row"]?.GetValue<int>() is > 0 and var row
                    ? $"row {row} ({error["message"]?.GetValue<string>()})"
                    : error["message"]?.GetValue<string>() ?? "invalid import");
            throw new InvalidOperationException(
                $"binding import rejected: {string.Join("; ", described)}; " +
                "fix the preview errors before importing");
        }
        var (header, rows) = Tabular(body);
        if (rows.Count == 0) return;
        foreach (var cells in rows)
        {
            var id = Cell(header, cells, "id");
            if (id.Length == 0) continue;
            var kind = Cell(header, cells, "triggerKind", "manual");
            var cron = Cell(header, cells, "cron");
            var timezone = Cell(header, cells, "timezone");
            var parameters = ParseParameterCell(Cell(header, cells, "parameters"));
            if (!string.IsNullOrWhiteSpace(timezone)) parameters["timezone"] = timezone;
            // Re-importing a binding updates its configuration, never the
            // switch an operator turned off on purpose. A new binding starts
            // enabled.
            var enabled = (await bindings.GetAsync(id))?.Enabled ?? true;
            await bindings.RegisterAsync(new CollectionBindingDefinition(
                id, Cell(header, cells, "name", id), Cell(header, cells, "machineId"),
                Cell(header, cells, "workflowId"),
                int.TryParse(Cell(header, cells, "workflowVersion", "1"), out var version) ? version : 1,
                Cell(header, cells, "fileProfileId"), Cell(header, cells, "sourceResourceId"),
                Cell(header, cells, "targetResourceIds").Split(';').Where(x => x.Trim().Length > 0)
                    .Select(x => x.Trim()).ToArray(),
                new TriggerDefinition(kind, string.IsNullOrWhiteSpace(cron) ? null : cron, null,
                    timezone.Length == 0 ? new Dictionary<string, object?>()
                        : new Dictionary<string, object?> { ["timezone"] = timezone }),
                enabled, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow, parameters));
        }
    }

    private static Dictionary<string, object?> ParseParameterCell(string cell)
    {
        var parameters = new Dictionary<string, object?>(StringComparer.Ordinal);
        foreach (var pair in cell.Split(';'))
        {
            var parts = pair.Split('=').Select(part => part.Trim()).ToArray();
            if (parts.Length == 2 && parts[0].Length > 0) parameters[parts[0]] = parts[1];
        }
        return parameters;
    }

    private static async ValueTask ImportMachinesAsync(JsonNode? payload, IMachineRegistry machines)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var (header, rows) = Tabular(body);
        if (rows.Count == 0) return;
        if (Array.IndexOf(header, "id") < 0 || Array.IndexOf(header, "name") < 0)
            throw new InvalidOperationException("machine import requires id and name columns");
        foreach (var cells in rows)
        {
            var id = Cell(header, cells, "id");
            if (id.Length == 0) continue;
            var existing = await machines.GetAsync(id);
            await machines.RegisterAsync(new MachineDefinition(
                id, Cell(header, cells, "name", id),
                Cell(header, cells, "endpoint"),
                Cell(header, cells, "credentialId", existing?.CredentialId ?? string.Empty),
                existing?.Enabled ?? true,
                existing?.CreatedAt ?? DateTimeOffset.UtcNow, DateTimeOffset.UtcNow,
                string.IsNullOrWhiteSpace(Cell(header, cells, "group"))
                    ? null : Cell(header, cells, "group")));
        }
    }

    /// <summary>Configuration trial run: parse a real sample with the same
    /// reader used in production and publish the result as a request-scoped query.</summary>
    private async ValueTask PreviewFileProfileAsync(
        JsonNode? payload, ApiGateway api, ContributionOwner owner)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var requestId = ReadRequestId(body);
        var sample = Text(body, "sample") ?? string.Empty;
        if (sample.Length > 1_000_000)
            throw new InvalidOperationException("sample is too large for a trial parse (1 MB limit)");
        var path = Path.Combine(Path.GetTempPath(), $"industrial-profile-preview-{Guid.NewGuid():N}.csv");
        try
        {
            var sampleOptions = new FileStreamOptions
            {
                Mode = FileMode.CreateNew, Access = FileAccess.Write, Share = FileShare.None,
                Options = FileOptions.Asynchronous,
            };
            if (!OperatingSystem.IsWindows())
                sampleOptions.UnixCreateMode = UnixFileMode.UserRead | UnixFileMode.UserWrite;
            await using (var sampleStream = new FileStream(path, sampleOptions))
            {
                await using var writer = new StreamWriter(sampleStream);
                await writer.WriteAsync(sample);
            }
            var root = Path.GetDirectoryName(path) ?? Path.GetTempPath();
            var identity = FileIdentityFactory.Create(path, root, "preview");
            var file = new DiscoveredFile(identity, path, DateTimeOffset.UtcNow, "preview");
            var config = new Dictionary<string, object?>
            {
                ["delimiter"] = Text(body, "delimiter") ?? ",",
                ["hasHeaderRecord"] = body["hasHeader"] is JsonValue header &&
                                      header.TryGetValue<bool>(out var hasHeader) ? hasHeader : true,
                ["encoding"] = Text(body, "encoding") ?? "utf-8",
                ["skipLines"] = body["skipLines"] is JsonValue skip &&
                                skip.TryGetValue<int>(out var lines)
                    ? Math.Clamp(lines, 0, 10_000)
                    : 0,
                ["commentPrefix"] = Text(body, "commentPrefix") ?? string.Empty,
                ["columnMap"] = body["columnMap"] is JsonObject map
                    ? JsonSerializer.Deserialize<Dictionary<string, string>>(map.ToJsonString())
                      ?? new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
                    : new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase),
                ["contentMetadataRules"] = body["contentMetadataRules"] is JsonArray rules
                    ? rules.Select(node => node?.AsObject())
                        .Where(node => node is not null)
                        .Select(node => new Dictionary<string, object?>
                        {
                            ["pattern"] = NormalizeRegex(Text(node, "pattern") ?? string.Empty),
                            ["key"] = Text(node, "key") ?? string.Empty,
                            ["required"] = node!["required"] is JsonValue flag &&
                                           flag.TryGetValue<bool>(out var required) && required,
                        })
                        .Where(rule => rule["key"] is string key && key.Length > 0)
                        .Select(rule =>
                        {
                            var pattern = (string)rule["pattern"]!;
                            if (pattern.Length > 0)
                                ValidateMetadataPattern(pattern, "file profile trial content rule");
                            return rule;
                        }).ToArray()
                    : [],
                ["preamble"] = body["preamble"] is JsonObject preamble
                    ? ParsePreamble(preamble)
                    : null,
            };
            var reader = new CsvRecordReader(config);
            var records = new List<JsonObject>();
            await foreach (var record in reader.ReadAsync(file))
            {
                if (records.Count >= 20) break;
                var row = new JsonObject();
                foreach (var (key, value) in record.Values)
                    row[key] = value is null ? null : JsonValue.Create(value.ToString());
                records.Add(row);
            }
            var preambleValues = new JsonObject();
            foreach (var (key, value) in reader.PreambleValues)
                preambleValues[key] = value;
            var report = new JsonObject
            {
                ["count"] = records.Count,
                ["warnings"] = reader.Warnings,
                ["columns"] = new JsonArray(reader.Columns
                    .Select(column => (JsonNode?)JsonValue.Create(column)).ToArray()),
                ["detectedHasHeader"] = reader.DetectedHasHeader,
                ["preamble"] = preambleValues,
                ["preambleMissing"] = new JsonArray(reader.MissingPreambleKeys
                    .Select(key => (JsonNode?)JsonValue.Create(key)).ToArray()),
                ["records"] = new JsonArray(records.Select(row => (JsonNode?)row).ToArray()),
            };
            PublishPreview(api, owner, requestId, report);
        }
        finally
        {
            if (File.Exists(path)) File.Delete(path);
        }
    }

    private async ValueTask TargetBrowseAsync(JsonObject body, IResourceRegistry resources,
        ICredentialVault vault, ApiGateway api, ContributionOwner owner, CancellationToken ct)
    {
        var requestId = ReadRequestId(body);
        var resourceId = Text(body, "resourceId")
                         ?? throw new InvalidOperationException("resourceId is required");
        var resource = await resources.GetAsync(resourceId, ct)
                       ?? throw new InvalidOperationException($"resource '{resourceId}' was not found");
        string Config(params string[] keys)
        {
            foreach (var key in keys)
                if (resource.Configuration.TryGetValue(key, out var value) &&
                    !string.IsNullOrWhiteSpace(value?.ToString()))
                    return value!.ToString()!;
            return string.Empty;
        }
        await using System.Data.Common.DbConnection connection = resource.Type switch
        {
            "sqlite" => new SqliteConnection($"Data Source={Config("database", "path")};Pooling=False"),
            "sqlserver" => new SqlConnection(
                await SqlServerSinkFactory.BuildConnectionStringAsync(resource, vault, ct)),
            "postgresql" => new NpgsqlConnection(
                await PostgreSqlSinkFactory.BuildConnectionStringAsync(resource, vault, ct)),
            "mysql" => new MySqlConnection(
                await MySqlSinkFactory.BuildConnectionStringAsync(resource, vault, ct)),
            "oracle" => new Oracle.ManagedDataAccess.Client.OracleConnection(
                await OracleSinkFactory.BuildConnectionStringAsync(resource, vault, ct)),
            _ => throw new InvalidOperationException(
                $"resource type '{resource.Type}' is not a browsable database"),
        };
        await connection.OpenAsync(ct);
        var tables = new JsonArray();
        await using (var command = connection.CreateCommand())
        {
            command.CommandText = resource.Type switch
            {
                "sqlite" => "SELECT name FROM sqlite_master WHERE type='table' "
                            + "AND name NOT LIKE 'sqlite_%' ORDER BY name;",
                "sqlserver" => "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES "
                               + "WHERE TABLE_TYPE='BASE TABLE' ORDER BY TABLE_NAME;",
                "postgresql" => "SELECT table_name FROM information_schema.tables "
                                + "WHERE table_schema=current_schema() AND table_type='BASE TABLE' "
                                + "ORDER BY table_name;",
                _ => "SELECT table_name FROM information_schema.tables "
                     + "WHERE table_schema=DATABASE() AND table_type='BASE TABLE' ORDER BY table_name;",
            };
            await using var reader = await command.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct)) tables.Add(reader.GetString(0));
        }
        var table = (Text(body, "table") ?? string.Empty).Trim();
        var offset = Math.Clamp(body["offset"]?.GetValue<int>() ?? 0, 0, 100_000);
        var columns = new JsonArray();
        var rows = new JsonArray();
        if (table.Length > 0)
        {
            var name = SqlIdentifier.Validate(table);
            var quoted = resource.Type switch
            {
                "sqlserver" => $"[{name}]",
                "mysql" => $"`{name}`",
                "oracle" => SinkColumns.Oracle(name),
                _ => $"\"{name}\"",
            };
            await using var command = connection.CreateCommand();
            command.CommandText = resource.Type switch
            {
                "sqlserver" => $"SELECT * FROM {quoted} ORDER BY (SELECT NULL) "
                               + $"OFFSET {offset} ROWS FETCH NEXT 200 ROWS ONLY;",
                // Oracle 11g has no OFFSET/FETCH: bound ROWNUM pagination.
                "oracle" => $"SELECT * FROM (SELECT x.*, ROWNUM AS GOCORDIS_RN FROM "
                            + $"(SELECT * FROM {quoted} ORDER BY 1) x "
                            + $"WHERE ROWNUM <= {offset + 200}) WHERE GOCORDIS_RN > {offset}",
                _ => $"SELECT * FROM {quoted} LIMIT 200 OFFSET {offset};",
            };
            await using var reader = await command.ExecuteReaderAsync(ct);
            for (var index = 0; index < reader.FieldCount; index++)
                columns.Add(new JsonObject
                {
                    ["key"] = reader.GetName(index),
                    ["title"] = reader.GetName(index),
                });
            while (await reader.ReadAsync(ct))
            {
                var row = new JsonObject();
                for (var index = 0; index < reader.FieldCount; index++)
                    row[reader.GetName(index)] = reader.IsDBNull(index)
                        ? null
                        : reader.GetValue(index)?.ToString();
                rows.Add(row);
            }
        }
        var report = new JsonObject
        {
            ["resourceId"] = resourceId,
            ["table"] = table,
            ["tables"] = tables,
            ["columns"] = columns,
            ["rows"] = rows,
            ["offset"] = offset,
            ["limit"] = 200,
        };
        // Request-scoped result: two operators browsing different targets must
        // never read each other's rows from a process-global slot.
        PublishPreview(api, owner, requestId, report);
    }

    private static List<FileColumnDefinition> ParseColumns(string json)
    {
        if (string.IsNullOrWhiteSpace(json)) return [];
        try
        {
            return JsonSerializer.Deserialize<List<FileColumnDefinition>>(json,
                new JsonSerializerOptions(JsonSerializerDefaults.Web)) ?? [];
        }
        catch (JsonException exception)
        {
            throw new InvalidOperationException(SensitiveDataRedactor.Redact(
                $"file profile columns are not valid JSON: {exception.Message}"));
        }
    }

    private static async ValueTask SaveFileProfileAsync(JsonNode? payload, IFileProfileRegistry registry)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("file profile id is required");
        var existing = await registry.GetAsync(id);
        var profile = new FileProfileDefinition(
            id,
            Text(body, "name") ?? id,
            existing?.Version ?? 0,
            Text(body, "fileNamePattern") ?? "*.csv",
            Text(body, "format") ?? "csv",
            Text(body, "delimiter") ?? ",",
            body["hasHeader"] is JsonValue header && header.TryGetValue<bool>(out var hasHeader)
                ? hasHeader : true,
            Text(body, "encoding") ?? "utf-8",
            body["mapping"] is JsonObject map
                ? JsonSerializer.Deserialize<Dictionary<string, object?>>(map.ToJsonString()) ?? []
                : existing?.Mapping ?? new Dictionary<string, object?>(),
            body["required"] is JsonArray required
                ? required.Select(node => node?.GetValue<string>() ?? string.Empty)
                    .Where(value => value.Length > 0).ToArray()
                : existing?.RequiredFields ?? [],
            body["enabled"] is JsonValue flag && flag.TryGetValue<bool>(out var enabled) ? enabled : true,
            existing?.CreatedAt ?? DateTimeOffset.UtcNow,
            DateTimeOffset.UtcNow,
            Text(body, "directoryPattern") ?? string.Empty,
            Text(body, "datePattern") ?? string.Empty,
            body["flat"] is JsonValue flat && flat.TryGetValue<bool>(out var isFlat) && isFlat,
            body["metadataRules"] is JsonArray metadata
                ? metadata.Select(node => node?.AsObject())
                    .Where(node => node is not null)
                    .Select(node => new MetadataRule(
                        Text(node, "from") ?? "filename", NormalizeRegex(Text(node, "pattern") ?? string.Empty),
                        Text(node, "key") ?? string.Empty,
                        node!["required"] is JsonValue requiredFlag &&
                        requiredFlag.TryGetValue<bool>(out var isRequired) ? isRequired : true))
                    .Where(rule => rule.Pattern.Length > 0 && rule.Key.Length > 0).ToArray()
                : existing?.MetadataRules ?? [],
            ReaderOptions: ParseReaderOptions(body, existing?.ReaderOptions),
            TargetTable: Text(body, "table") is { Length: > 0 } table
                ? SqlIdentifier.Validate(table.Trim())
                : existing?.TargetTable ?? "records",
            BusinessGroup: Text(body, "businessGroup") ?? existing?.BusinessGroup ?? string.Empty,
            FileTable: Text(body, "fileTable") is { Length: > 0 } fileTable
                ? SqlIdentifier.Validate(fileTable.Trim())
                : existing?.FileTable ?? string.Empty,
            Columns: body["columns"] is JsonArray columns
                ? ParseColumns(columns.ToJsonString())
                : existing?.Columns ?? [],
            HeaderCheck: Text(body, "headerCheck") is { Length: > 0 } headerCheck
                ? headerCheck : existing?.HeaderCheck ?? "strict",
            AutoColumns: body["autoColumns"] is JsonValue auto && auto.TryGetValue<bool>(out var autoColumns)
                ? autoColumns : existing?.AutoColumns ?? false);
        var rules = profile.MetadataRules ?? [];
        for (var index = 0; index < rules.Count; index++)
            ValidateMetadataPattern(rules[index].Pattern,
                $"file profile '{id}' metadata rule #{index + 1}");
        await registry.RegisterAsync(profile);
    }

    private static FileReaderOptions? ParseReaderOptions(JsonObject body, FileReaderOptions? existing)
    {
        if (body["reader"] is not JsonObject reader) return existing;
        var extensions = reader["extensions"] is JsonArray array
            ? array.Select(node => node?.GetValue<string>()?.Trim())
                .Where(value => !string.IsNullOrWhiteSpace(value))
                .Select(value => value!).ToArray()
            : existing?.Extensions;
        var columnMap = reader["columnMap"] is JsonObject map
            ? map.ToDictionary(pair => pair.Key,
                pair => pair.Value?.GetValue<string>() ?? string.Empty, StringComparer.OrdinalIgnoreCase)
            : existing?.ColumnMap;
        var contentRules = reader["contentMetadataRules"] is JsonArray rules
            ? rules.Select(node => node?.AsObject())
                .Where(node => node is not null)
                .Select(node => new MetadataRule(
                    "content", NormalizeRegex(Text(node, "pattern") ?? string.Empty),
                    Text(node, "key") ?? string.Empty,
                    node!["required"] is JsonValue flag && flag.TryGetValue<bool>(out var required) && required))
                .Where(rule => rule.Pattern.Length > 0 && rule.Key.Length > 0).ToArray()
            : existing?.ContentMetadataRules;
        for (var index = 0; index < (contentRules?.Count ?? 0); index++)
            ValidateMetadataPattern(contentRules![index].Pattern,
                $"file profile content metadata rule #{index + 1}");
        var preamble = reader["preamble"] is JsonObject preambleBody
            ? ParsePreamble(preambleBody)
            : existing?.Preamble;
        return new FileReaderOptions(
            extensions,
            reader["skipLines"] is JsonValue skip && skip.TryGetValue<int>(out var lines) ? Math.Max(0, lines) : 0,
            Text(reader, "commentPrefix") ?? string.Empty,
            columnMap,
            contentRules,
            preamble);
    }

    /// <summary>Wire shape for the leading key-value block. Validation happens
    /// here so a profile can never store a separator-less or empty-target map;
    /// an invalid endPattern is rejected instead of failing every file later.</summary>
    private static FilePreambleOptions ParsePreamble(JsonObject node)
    {
        var enabled = node["enabled"] is JsonValue flag &&
                      flag.TryGetValue<bool>(out var on) && on;
        var maxLines = node["maxLines"] is JsonValue max && max.TryGetValue<int>(out var lines)
            ? Math.Clamp(lines, 1, 1000)
            : 20;
        var separators = node["separators"] is JsonArray separatorArray
            ? separatorArray.Select(item => item?.GetValue<string>() ?? string.Empty)
                .Where(item => item.Length > 0)
                .Distinct(StringComparer.Ordinal)
                .ToArray()
            : null;
        if (separators is { Length: 0 }) separators = null;

        var keyMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        if (node["keyMap"] is JsonObject map)
        {
            foreach (var (key, value) in map)
            {
                var source = key.Trim();
                var target = value is JsonValue json
                    ? json.TryGetValue<string>(out var text) ? text.Trim() : json.ToString().Trim()
                    : string.Empty;
                if (source.Length == 0) continue;
                if (target.Length == 0)
                    throw new InvalidOperationException(
                        $"preamble keyMap entry '{source}' needs a target field name");
                keyMap[source] = target;
            }
        }

        var required = node["required"] is JsonArray requiredArray
            ? requiredArray.Select(item => item?.GetValue<string>()?.Trim())
                .Where(item => !string.IsNullOrWhiteSpace(item))
                .Select(item => item!).ToArray()
            : null;
        if (required is { Length: 0 }) required = null;

        var endPattern = Text(node, "endPattern") ?? string.Empty;
        if (endPattern.Length > 0)
            ValidateMetadataPattern(endPattern, "file profile preamble endPattern");
        var keepUnmapped = node["keepUnmapped"] is JsonValue keep &&
                           keep.TryGetValue<bool>(out var unmapped) ? unmapped : true;
        return new FilePreambleOptions(enabled, maxLines,
            separators, keyMap.Count == 0 ? null : keyMap, required, keepUnmapped,
            endPattern.Length == 0 ? null : endPattern);
    }

    private static BindingRequest ReadBindingRequest(JsonObject body)
    {
        string[] List(string name) => body[name] is JsonArray array
            ? array.Select(node => node?.GetValue<string>() ?? string.Empty)
                .Where(value => value.Length > 0).ToArray()
            : [];
        return new BindingRequest(
            List("machineIds"), List("fileProfileIds"),
            Text(body, "workflowId") ?? string.Empty,
            body["workflowVersion"] is JsonValue version && version.TryGetValue<int>(out var parsed)
                ? parsed : 1,
            Text(body, "sourceResourcePattern") ?? "resource-{machine}",
            List("targetResourceIds"), Text(body, "triggerKind") ?? "manual",
            Text(body, "cron"),
            body["parameters"] is JsonObject parameters
                ? parameters.ToDictionary(pair => pair.Key,
                    pair => (object?)pair.Value?.ToString(), StringComparer.Ordinal)
                : new Dictionary<string, object?>(StringComparer.Ordinal),
            body["exclusions"] is JsonArray exclusions
                ? exclusions.Select(node => node?.GetValue<string>() ?? string.Empty)
                    .Where(value => value.Length > 0).ToArray()
            : (Text(body, "exclusions") ?? string.Empty)
                .Split([',', '\n', ';'], StringSplitOptions.RemoveEmptyEntries)
                .Select(value => value.Trim()).Where(value => value.Length > 0).ToArray());
    }

    private sealed record BindingRequest(
        IReadOnlyList<string> MachineIds, IReadOnlyList<string> FileProfileIds,
        string WorkflowId, int WorkflowVersion, string SourceResourcePattern,
        IReadOnlyList<string> TargetResourceIds, string TriggerKind, string? Cron,
        IReadOnlyDictionary<string, object?> Parameters,
        IReadOnlyList<string> Exclusions);

    private static string? RequestTimezone(JsonObject body, BindingRequest request)
    {
        var direct = Text(body, "timezone");
        if (!string.IsNullOrWhiteSpace(direct)) return direct;
        return request.Parameters.TryGetValue("timezone", out var value) ? value?.ToString() : null;
    }

    private static JsonObject BindingPreviewReport(BindingPreview preview) => new()
    {
        ["total"] = preview.Total,
        ["create"] = preview.Created,
        ["conflicts"] = new JsonArray(preview.Conflicts.Select(id => (JsonNode?)id).ToArray()),
        ["missing"] = new JsonArray(preview.MissingResources.Select(id => (JsonNode?)id).ToArray()),
        ["errors"] = new JsonArray(preview.Errors.Select(message => (JsonNode?)message).ToArray()),
        ["items"] = new JsonArray((preview.Items ?? []).Select(item => (JsonNode?)new JsonObject
        {
            ["bindingId"] = item.BindingId, ["machineId"] = item.MachineId,
            ["fileProfileId"] = item.FileProfileId, ["sourceResourceId"] = item.SourceResourceId,
            ["sourceResolution"] = item.SourceResolution, ["status"] = item.Status,
        }).ToArray()),
    };

    private static async ValueTask CreateBindingsAsync(JsonNode? payload, ICollectionBindingRegistry bindings)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var request = ReadBindingRequest(body);
        ValidateBindingRequest("create-bindings", request.TriggerKind, request.Cron,
            RequestTimezone(body, request), request.Parameters);
        await bindings.CreateBulkAsync(request.MachineIds, request.FileProfileIds,
            request.WorkflowId, request.WorkflowVersion, request.SourceResourcePattern,
            request.TargetResourceIds, request.TriggerKind, request.Cron, request.Parameters,
            request.Exclusions, RequestTimezone(body, request));
    }

    private static IReadOnlyList<(string MachineId, string FileProfileId)> ReadCombinations(JsonObject body)
    {
        if (body["combinations"] is not JsonArray array || array.Count == 0)
            throw new InvalidOperationException("combinations are required; select explicit machine/file pairs");
        var result = new List<(string, string)>();
        foreach (var node in array)
        {
            string? machine = null;
            string? profile = null;
            if (node is JsonObject pair)
            {
                machine = Text(pair, "machineId");
                profile = Text(pair, "fileProfileId");
            }
            else
            {
                var parts = (node?.GetValue<string>() ?? string.Empty).Split(':');
                if (parts.Length == 2) { machine = parts[0].Trim(); profile = parts[1].Trim(); }
            }
            if (string.IsNullOrWhiteSpace(machine) || string.IsNullOrWhiteSpace(profile))
                throw new InvalidOperationException("each combination needs machineId and fileProfileId");
            result.Add((machine, profile));
        }
        return result.Distinct().ToArray();
    }

    private static async ValueTask CreateCombinationsAsync(
        JsonNode? payload, ICollectionBindingRegistry bindings)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var request = ReadBindingRequest(body);
        ValidateBindingRequest("create-combinations", request.TriggerKind, request.Cron,
            RequestTimezone(body, request), request.Parameters);
        await bindings.CreateCombinationsAsync(ReadCombinations(body), request.WorkflowId,
            request.WorkflowVersion, request.SourceResourcePattern, request.TargetResourceIds,
            request.TriggerKind, request.Cron, request.Parameters,
            RequestTimezone(body, request));
    }

    private static async ValueTask SaveBindingAsync(
        JsonNode? payload, ICollectionBindingRegistry bindings, IWorkflowRegistry workflows,
        IResourceRegistry resources, IFileProfileRegistry profiles, IMachineRegistry machines)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("binding id is required");
        var existing = await bindings.GetAsync(id)
                       ?? throw new InvalidOperationException($"binding '{id}' not found");
        var workflowId = Text(body, "workflowId") ?? existing.WorkflowId;
        var version = body["workflowVersion"] is JsonValue v && v.TryGetValue<int>(out var parsedVersion)
            ? parsedVersion : existing.WorkflowVersion;
        var machineId = Text(body, "machineId") ?? existing.MachineId;
        var profileId = Text(body, "fileProfileId") ?? existing.FileProfileId;
        var fileProfileVersion = body["fileProfileVersion"] is JsonValue profileVersion &&
                                 profileVersion.TryGetValue<int>(out var pinnedVersion)
            ? Math.Max(0, pinnedVersion)
            : existing.FileProfileVersion;
        var sourceResourceId = Text(body, "sourceResourceId") ?? existing.SourceResourceId;
        var targets = body["targetResourceIds"] is JsonArray targetArray
            ? targetArray.Select(node => node?.GetValue<string>() ?? string.Empty)
                .Where(value => value.Length > 0).ToArray()
            : existing.TargetResourceIds;
        var triggerKind = Text(body, "triggerKind") ?? existing.Trigger.Kind;
        var cron = body.ContainsKey("cron") ? Text(body, "cron") : existing.Trigger.Cron;
        var parameters = body["parameters"] is JsonObject map
            ? JsonSerializer.Deserialize<Dictionary<string, object?>>(map.ToJsonString()) ?? []
            : existing.Parameters ?? new Dictionary<string, object?>();
        // The request's own timezone wins; an empty one means "use the
        // deployment default" and clears a zone stored earlier. A request
        // that says nothing about it keeps the stored zone.
        var timezoneDefined = body.ContainsKey("timezone") || body["parameters"] is JsonObject;
        var timezone = Text(body, "timezone")
                       ?? parameters.GetValueOrDefault("timezone")?.ToString()
                       ?? existing.Trigger.Config.GetValueOrDefault("timezone")?.ToString();
        ValidateBindingRequest("save-binding", triggerKind, cron, timezone, parameters);
        if (await workflows.GetPublishedVersionAsync(workflowId, version) is null)
            throw new InvalidOperationException($"workflow {workflowId}:v{version} is not published");
        if (await machines.GetAsync(machineId) is null)
            throw new InvalidOperationException($"machine {machineId} does not exist");
        if (await profiles.GetAsync(profileId) is null)
            throw new InvalidOperationException($"file profile {profileId} does not exist");
        if (fileProfileVersion > 0 && await profiles.GetAsync(profileId, fileProfileVersion) is null)
            throw new InvalidOperationException(
                $"file profile {profileId} version {fileProfileVersion} does not exist");
        if (await resources.GetAsync(sourceResourceId) is null)
            throw new InvalidOperationException($"source resource {sourceResourceId} does not exist");
        var allResources = (await resources.ListAsync()).Select(resource => resource.Id)
            .ToHashSet(StringComparer.Ordinal);
        foreach (var target in targets.Where(target => !allResources.Contains(target)))
            throw new InvalidOperationException($"target resource {target} does not exist");
        var triggerConfig = existing.Trigger.Config is null
            ? new Dictionary<string, object?>()
            : new Dictionary<string, object?>(existing.Trigger.Config);
        if (timezoneDefined) triggerConfig.Remove("timezone");
        if (!string.IsNullOrWhiteSpace(timezone)) triggerConfig["timezone"] = timezone;
        var triggerEvent = body.ContainsKey("eventName") ? Text(body, "eventName") : existing.Trigger.EventName;
        var updated = existing with
        {
            Name = Text(body, "name") ?? existing.Name,
            WorkflowId = workflowId, WorkflowVersion = version,
            MachineId = machineId, FileProfileId = profileId,
            FileProfileVersion = fileProfileVersion,
            SourceResourceId = sourceResourceId, TargetResourceIds = targets,
            Trigger = new TriggerDefinition(triggerKind, cron, triggerEvent, triggerConfig),
            Parameters = parameters,
            Enabled = body["enabled"] is JsonValue flag && flag.TryGetValue<bool>(out var enabled)
                ? enabled : existing.Enabled,
            CreatedAt = existing.CreatedAt,
            UpdatedAt = DateTimeOffset.UtcNow,
        };
        // Keep imported/custom IDs stable when only configuration changes.
        // When an identity field really changes, move to the deterministic ID
        // in one transaction so the ID always describes the current relation.
        var identityChanged = workflowId != existing.WorkflowId ||
                              version != existing.WorkflowVersion ||
                              machineId != existing.MachineId ||
                              profileId != existing.FileProfileId;
        var targetId = identityChanged
            ? Industrial.Core.CollectionBindingRegistry.BindingId(
                workflowId, version, machineId, profileId)
            : existing.Id;
        await bindings.RekeyAsync(updated with { Id = targetId }, targetId);
    }

    private static async ValueTask DeleteCredentialAsync(
        JsonNode? payload, ICredentialVault credentials,
        IResourceRegistry resources, IMachineRegistry machines,
        ConcurrentDictionary<string, ResourceTestResult> results)
    {
        var body = payload as JsonObject ?? throw new InvalidOperationException("JSON payload required");
        var id = Text(body, "id") ?? throw new InvalidOperationException("credential id is required");
        var usedByResource = (await resources.ListAsync()).Any(resource => resource.CredentialId == id);
        var usedByMachine = (await machines.ListAsync()).Any(machine => machine.CredentialId == id);
        if (usedByResource || usedByMachine)
            throw new InvalidOperationException(
                $"credential '{id}' is still referenced by resources or machines");
        await credentials.RemoveAsync(id);
        InvalidateCredentialTests(id, resources, results);
    }

    private static string[] CredentialFields(string kind) => kind switch
    {
        CredentialKinds.UsernamePassword => ["username", "password"],
        CredentialKinds.DomainAccount => ["username", "password", "domain"],
        CredentialKinds.ApiToken => ["token"],
        _ => ["secret"],
    };

    private static JsonObject Diagnosis(string? error)
    {
        var diagnosis = FailureDiagnoses.Classify(error);
        return new JsonObject
        {
            ["code"] = diagnosis.Code,
            ["message"] = diagnosis.Message,
            ["action"] = diagnosis.Action,
        };
    }

    private static async ValueTask TestResourceAsync(
        string id, IResourceRegistry resources, IResourceConnectionTester tester,
        ConcurrentDictionary<string, ResourceTestResult> results)
    {
        var resource = await resources.GetAsync(id)
                       ?? throw new InvalidOperationException($"resource '{id}' was not found");
        var result = await tester.TestAsync(resource);
        results[id] = result;
        if (!result.Ok)
        {
            throw new InvalidOperationException(result.Detail);
        }
    }

    private static UiPageDefinition Page(
        string id, string title, string route, string renderer, string icon,
        string query, int order, string group,
        IReadOnlyList<(string Key, string Title)> columns,
        string? linkColumnKey = null, string? linkHref = null, bool home = false,
        string? emptyText = null, string? emptyLabel = null, string? emptyRoute = null)
    {
        // Views must be an ARRAY of declarative blocks. The shell consumes
        // these blocks directly; no TSX page is hardcoded in the UI host.
        var block = new JsonObject
        {
            ["kind"] = "table",
            ["title"] = string.Empty,
            ["query"] = query,
            ["columns"] = new JsonArray(columns.Select(column =>
            {
                var cell = new JsonObject { ["key"] = column.Key, ["title"] = column.Title };
                if (linkHref is not null && column.Key == linkColumnKey) cell["href"] = linkHref;
                return (JsonNode?)cell;
            }).ToArray()),
        };
        if (emptyText is not null)
            block["empty"] = new JsonObject
            {
                ["text"] = emptyText,
                ["label"] = emptyLabel,
                ["route"] = emptyRoute,
            };
        var views = new JsonArray(block);
        return new UiPageDefinition(
            id, title, route, renderer, icon, string.Empty, views,
            Order: order, Group: group, Home: home);
    }
}
