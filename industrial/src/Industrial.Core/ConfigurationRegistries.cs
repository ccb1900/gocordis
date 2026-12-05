using System.Globalization;
using System.Text.Json;
using Industrial.Contracts;
using Industrial.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Core;

/// <summary>File format profiles are reusable across machines. Secrets are
/// never stored here: mapping/validation only describes data shape.</summary>
public sealed class FileProfileRegistry(Func<IndustrialDbContext> db) : IFileProfileRegistry
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    public async ValueTask<FileProfileDefinition> RegisterAsync(
        FileProfileDefinition profile, CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(profile.Id);
        ArgumentException.ThrowIfNullOrWhiteSpace(profile.Name);
        await using var context = db();
        var existing = await GetAsync(profile.Id, ct);
        var next = profile with { Version = (existing?.Version ?? 0) + 1, UpdatedAt = DateTimeOffset.UtcNow };
        if (existing is not null)
        {
            // Preserve the exact definition this version replaced so a binding
            // pinned to it can still execute after later shared upgrades.
            await context.Database.ExecuteSqlRawAsync(
                """
                INSERT OR IGNORE INTO FileProfileVersions (Id, Version, DefinitionJson)
                VALUES ({0}, {1}, {2});
                """,
                [existing.Id, existing.Version, JsonSerializer.Serialize(existing, Json)], ct);
        }
        var created = next.CreatedAt == default ? DateTimeOffset.UtcNow : next.CreatedAt;
        await context.Database.ExecuteSqlRawAsync(
            """
            INSERT OR REPLACE INTO FileProfiles
              (Id, Name, Version, FileNamePattern, Format, Delimiter, HasHeader, Encoding,
               MappingJson, RequiredJson, Enabled, DirectoryPattern, DatePattern, Flat,
               MetadataJson, ReaderJson, TargetTable, BusinessGroup, FileTable,
               ColumnsJson, HeaderCheck, AutoColumns, CreatedAt, UpdatedAt)
            VALUES ({0},{1},{2},{3},{4},{5},{6},{7},{8},{9},{10},{11},{12},{13},{14},{15},{16},{17},{18},{19},{20},{21},{22},{23});
            """,
            new object[] {next.Id, next.Name, next.Version, next.FileNamePattern, next.Format, next.Delimiter,
             next.HasHeader ? 1 : 0, next.Encoding, JsonSerializer.Serialize(next.Mapping, Json),
             JsonSerializer.Serialize(next.RequiredFields, Json), next.Enabled ? 1 : 0,
             next.DirectoryPattern, next.DatePattern, next.Flat ? 1 : 0,
             JsonSerializer.Serialize(next.MetadataRules ?? [], Json),
             JsonSerializer.Serialize(next.ReaderOptions ?? new FileReaderOptions(), Json),
             next.TargetTable, next.BusinessGroup, next.FileTable,
             JsonSerializer.Serialize(next.Columns ?? [], Json),
             next.HeaderCheck, next.AutoColumns ? 1 : 0,
             created.ToString("O"), next.UpdatedAt.ToString("O")}, ct);
        return next with { CreatedAt = created };
    }

    public async ValueTask<FileProfileDefinition?> GetAsync(string id, CancellationToken ct = default)
    {
        await using var context = db();
        var rows = await context.Database.SqlQueryRaw<FileProfileRow>(
            "SELECT * FROM FileProfiles WHERE Id = {0};", id).ToListAsync(ct);
        return rows.Count == 0 ? null : ToDefinition(rows[0]);
    }

    public async ValueTask<FileProfileDefinition?> GetAsync(
        string id, int version, CancellationToken ct = default)
    {
        await using var context = db();
        var rows = await context.Database.SqlQueryRaw<FileProfileVersionRow>(
            "SELECT DefinitionJson FROM FileProfileVersions WHERE Id = {0} AND Version = {1};",
            id, version).ToListAsync(ct);
        if (rows.Count == 0) return null;
        var definition = JsonSerializer.Deserialize<FileProfileDefinition>(rows[0].DefinitionJson, Json);
        return definition is null ? null : definition with { Version = version };
    }

    public async ValueTask<IReadOnlyList<FileProfileDefinition>> ListAsync(CancellationToken ct = default)
    {
        await using var context = db();
        var rows = await context.Database.SqlQueryRaw<FileProfileRow>(
            "SELECT * FROM FileProfiles ORDER BY Id;").ToListAsync(ct);
        return rows.Select(ToDefinition).ToArray();
    }

    public async ValueTask<bool> RemoveAsync(string id, CancellationToken ct = default)
    {
        await using var context = db();
        var references = await context.Database.SqlQueryRaw<CountRow>(
            "SELECT COUNT(*) AS Value FROM CollectionBindings WHERE FileProfileId = {0};", id)
            .ToListAsync(ct);
        if (references.FirstOrDefault()?.Value > 0)
            throw new InvalidOperationException($"file profile '{id}' is referenced by collection bindings");
        await using var tx = await context.Database.BeginTransactionAsync(ct);
        var rows = await context.Database.ExecuteSqlRawAsync(
            "DELETE FROM FileProfiles WHERE Id = {0};", [id], ct);
        // A deleted id may be reused. Keeping its old immutable versions would
        // let a new binding pin a definition from a profile that no longer exists.
        await context.Database.ExecuteSqlRawAsync(
            "DELETE FROM FileProfileVersions WHERE Id = {0};", [id], ct);
        await tx.CommitAsync(ct);
        return rows > 0;
    }

    private static FileProfileDefinition ToDefinition(FileProfileRow row) => new(
        row.Id, row.Name, row.Version, row.FileNamePattern, row.Format, row.Delimiter,
        row.HasHeader != 0, row.Encoding,
        JsonSerializer.Deserialize<Dictionary<string, object?>>(row.MappingJson, Json) ?? [],
        JsonSerializer.Deserialize<List<string>>(row.RequiredJson, Json) ?? [],
        row.Enabled != 0,
        DateTimeOffset.Parse(row.CreatedAt, CultureInfo.InvariantCulture),
        DateTimeOffset.Parse(row.UpdatedAt, CultureInfo.InvariantCulture),
        row.DirectoryPattern, row.DatePattern, row.Flat != 0,
        JsonSerializer.Deserialize<List<MetadataRule>>(row.MetadataJson, Json) ?? [],
        JsonSerializer.Deserialize<FileReaderOptions>(row.ReaderJson, Json),
        string.IsNullOrWhiteSpace(row.TargetTable) ? "records" : row.TargetTable,
        row.BusinessGroup ?? string.Empty,
        row.FileTable ?? string.Empty,
        JsonSerializer.Deserialize<List<FileColumnDefinition>>(row.ColumnsJson, Json) ?? [],
        row.HeaderCheck ?? "strict",
        row.AutoColumns != 0);

    private sealed class CountRow { public int Value { get; set; } }

    private sealed class FileProfileVersionRow
    {
        public string DefinitionJson { get; set; } = "{}";
    }

    private sealed class FileProfileRow
    {
        public string Id { get; set; } = ""; public string Name { get; set; } = "";
        public int Version { get; set; } public string FileNamePattern { get; set; } = "";
        public string Format { get; set; } = ""; public string Delimiter { get; set; } = "";
        public int HasHeader { get; set; } public string Encoding { get; set; } = "";
        public string MappingJson { get; set; } = "{}"; public string RequiredJson { get; set; } = "[]";
        public string DirectoryPattern { get; set; } = "";
        public string DatePattern { get; set; } = "";
        public int Flat { get; set; }
        public string MetadataJson { get; set; } = "[]";
        public string ReaderJson { get; set; } = "{}";
        public string TargetTable { get; set; } = "records";
        public string BusinessGroup { get; set; } = "";
        public string FileTable { get; set; } = "";
        public string ColumnsJson { get; set; } = "[]";
        public string HeaderCheck { get; set; } = "strict";
        public int AutoColumns { get; set; }
        public int Enabled { get; set; } public string CreatedAt { get; set; } = "";
        public string UpdatedAt { get; set; } = "";
    }
}

/// <summary>Bindings are the 80x10 configuration unit: one row per
/// machine/file/template combination, never a copied workflow definition.</summary>
public sealed class CollectionBindingRegistry(Func<IndustrialDbContext> db) : ICollectionBindingRegistry
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    public async ValueTask<CollectionBindingDefinition> RegisterAsync(
        CollectionBindingDefinition binding, CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(binding.Id);
        await using var context = db();
        var existing = await GetAsync(binding.Id, ct);
        var next = binding with { CreatedAt = existing?.CreatedAt ?? DateTimeOffset.UtcNow };
        await context.Database.ExecuteSqlRawAsync(
            """
            INSERT OR REPLACE INTO CollectionBindings
              (Id, Name, MachineId, WorkflowId, WorkflowVersion, FileProfileId,
               SourceResourceId, TargetJson, TriggerJson, ParametersJson, Enabled, CreatedAt, UpdatedAt,
               FileProfileVersion)
            VALUES ({0},{1},{2},{3},{4},{5},{6},{7},{8},{9},{10},{11},{12},{13});
            """,
            [next.Id, next.Name, next.MachineId, next.WorkflowId, next.WorkflowVersion,
             next.FileProfileId, next.SourceResourceId,
             JsonSerializer.Serialize(next.TargetResourceIds, Json),
             JsonSerializer.Serialize(next.Trigger, Json),
             JsonSerializer.Serialize(next.Parameters ?? new Dictionary<string, object?>(), Json),
             next.Enabled ? 1 : 0,
             next.CreatedAt.ToString("O"), DateTimeOffset.UtcNow.ToString("O"),
             next.FileProfileVersion], ct);
        return next;
    }

    public async ValueTask<CollectionBindingDefinition?> GetAsync(string id, CancellationToken ct = default)
    {
        await using var context = db();
        var rows = await context.Database.SqlQueryRaw<BindingRow>(
            "SELECT * FROM CollectionBindings WHERE Id = {0};", id).ToListAsync(ct);
        return rows.Count == 0 ? null : ToDefinition(rows[0]);
    }

    public async ValueTask<IReadOnlyList<CollectionBindingDefinition>> ListAsync(CancellationToken ct = default)
    {
        await using var context = db();
        var rows = await context.Database.SqlQueryRaw<BindingRow>(
            "SELECT * FROM CollectionBindings ORDER BY Id;").ToListAsync(ct);
        return rows.Select(ToDefinition).ToArray();
    }

    public async ValueTask<BindingPage> ListPageAsync(
        int skip, int take, string? filter = null, string? workflowId = null,
        CancellationToken ct = default)
    {
        await using var context = db();
        take = Math.Clamp(take, 1, 1000);
        skip = Math.Max(0, skip);
        var conjunction = new List<string>();
        var arguments = new List<object>();
        // Exact workflow scope (designer usage view) ANDs with the free-text
        // filter so one query serves both the console page and the designer.
        if (!string.IsNullOrWhiteSpace(workflowId))
        {
            conjunction.Add($"WorkflowId = {{{arguments.Count}}}");
            arguments.Add(workflowId);
        }
        var needle = (filter ?? string.Empty).Trim();
        if (needle.Length > 0)
        {
            var where = new List<string>();
            void Like(string column)
            {
                where.Add($"{column} LIKE {{{arguments.Count}}}");
                arguments.Add($"%{needle}%");
            }
            Like("Id");
            Like("Name");
            Like("MachineId");
            Like("WorkflowId");
            Like("CAST(WorkflowVersion AS TEXT)");
            Like("FileProfileId");
            Like("SourceResourceId");
            Like("TargetJson");
            Like("ParametersJson");
            Like("TriggerJson");
            where.Add($"CASE WHEN Enabled = 1 THEN '恢复' ELSE '暂停' END LIKE {{{arguments.Count}}}");
            arguments.Add($"%{needle}%");
            conjunction.Add("(" + string.Join(" OR ", where) + ")");
        }
        var predicate = conjunction.Count == 0
            ? string.Empty
            : " WHERE " + string.Join(" AND ", conjunction);

        var totalSql = "SELECT COUNT(*) AS Value FROM CollectionBindings" + predicate;
        var total = (await context.Database.SqlQueryRaw<CountRow>(
            totalSql, arguments.ToArray()).ToListAsync(ct)).Single().Value;

        var pageArguments = new List<object>(arguments) { take, skip };
        var pageSql = "SELECT * FROM CollectionBindings" + predicate
                      + $" ORDER BY Id LIMIT {{{pageArguments.Count - 2}}} OFFSET {{{pageArguments.Count - 1}}};";
        var rows = await context.Database.SqlQueryRaw<BindingRow>(
            pageSql, pageArguments.ToArray()).ToListAsync(ct);

        var byWorkflow = await context.Database.SqlQueryRaw<BindingCountRow>(
            "SELECT WorkflowId AS Key, COUNT(*) AS Value FROM CollectionBindings "
            + "GROUP BY WorkflowId ORDER BY WorkflowId;").ToListAsync(ct);
        var byProfile = await context.Database.SqlQueryRaw<BindingCountRow>(
            "SELECT FileProfileId AS Key, COUNT(*) AS Value FROM CollectionBindings "
            + "GROUP BY FileProfileId ORDER BY FileProfileId;").ToListAsync(ct);
        var byMachine = await context.Database.SqlQueryRaw<BindingCountRow>(
            "SELECT MachineId AS Key, COUNT(*) AS Value FROM CollectionBindings "
            + "GROUP BY MachineId ORDER BY MachineId;").ToListAsync(ct);
        var enabled = await context.Database.SqlQueryRaw<CountRow>(
            "SELECT COUNT(*) AS Value FROM CollectionBindings WHERE Enabled = 1;").ToListAsync(ct);
        var disabled = await context.Database.SqlQueryRaw<CountRow>(
            "SELECT COUNT(*) AS Value FROM CollectionBindings WHERE Enabled = 0;").ToListAsync(ct);

        return new BindingPage(
            rows.Select(ToDefinition).ToArray(), total, skip / take, take,
            byWorkflow.Select(row => new BindingCount(row.Key, row.Value)).ToArray(),
            byProfile.Select(row => new BindingCount(row.Key, row.Value)).ToArray(),
            byMachine.Select(row => new BindingCount(row.Key, row.Value)).ToArray(),
            enabled.Single().Value, disabled.Single().Value);
    }

    public ValueTask<BindingPreview> PreviewBulkAsync(
        IReadOnlyList<string> machineIds, IReadOnlyList<string> fileProfileIds,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, IReadOnlyList<string>? exclusions = null,
        CancellationToken ct = default) =>
        PreviewPairsAsync(machineIds, fileProfileIds,
            Expand(machineIds, fileProfileIds, exclusions), workflowId, workflowVersion,
            sourceResourcePattern, targetResourceIds, ct);

    public ValueTask<BindingPreview> CreateBulkAsync(
        IReadOnlyList<string> machineIds, IReadOnlyList<string> fileProfileIds,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, string triggerKind = "manual",
        string? cron = null, IReadOnlyDictionary<string, object?>? parameters = null,
        IReadOnlyList<string>? exclusions = null, string? timezone = null,
        CancellationToken ct = default) =>
        CreatePairsAsync(Expand(machineIds, fileProfileIds, exclusions), workflowId,
            workflowVersion, sourceResourcePattern, targetResourceIds, triggerKind,
            cron, parameters, timezone, ct);

    public ValueTask<BindingPreview> PreviewCombinationsAsync(
        IReadOnlyList<(string MachineId, string FileProfileId)> combinations,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, CancellationToken ct = default) =>
        PreviewPairsAsync(combinations.Select(pair => pair.MachineId).Distinct().ToArray(),
            combinations.Select(pair => pair.FileProfileId).Distinct().ToArray(),
            DistinctPairs(combinations), workflowId, workflowVersion,
            sourceResourcePattern, targetResourceIds, ct);

    public ValueTask<BindingPreview> CreateCombinationsAsync(
        IReadOnlyList<(string MachineId, string FileProfileId)> combinations,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, string triggerKind = "manual",
        string? cron = null, IReadOnlyDictionary<string, object?>? parameters = null,
        string? timezone = null, CancellationToken ct = default) =>
        CreatePairsAsync(DistinctPairs(combinations), workflowId, workflowVersion,
            sourceResourcePattern, targetResourceIds, triggerKind, cron, parameters, timezone, ct);

    private async ValueTask<BindingPreview> PreviewPairsAsync(
        IReadOnlyList<string> machineIds, IReadOnlyList<string> fileProfileIds,
        IReadOnlyList<(string Machine, string Profile)> pairs,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, CancellationToken ct)
    {
        await using var context = db();
        var errors = new List<string>();
        var existingMachines = (await context.Machines.AsNoTracking()
            .Where(m => machineIds.Contains(m.Id)).Select(m => m.Id).ToListAsync(ct)).ToHashSet();
        var existingProfiles = (await context.Database.SqlQueryRaw<IdRow>(
            "SELECT Id FROM FileProfiles;").ToListAsync(ct)).Select(r => r.Id).ToHashSet();
        var resources = await context.Resources.AsNoTracking().ToListAsync(ct);
        var resourceIds = resources.Select(r => r.Id).ToHashSet(StringComparer.Ordinal);
        var published = await context.Workflows.AsNoTracking().AnyAsync(
            w => w.WorkflowId == workflowId && w.Version == workflowVersion &&
                 w.Kind == "Published", ct);
        if (!published) errors.Add($"workflow {workflowId}:v{workflowVersion} is not published");
        foreach (var machine in machineIds.Where(id => !existingMachines.Contains(id)))
            errors.Add($"machine {machine} does not exist");
        foreach (var profile in fileProfileIds.Where(id => !existingProfiles.Contains(id)))
            errors.Add($"file profile {profile} does not exist");
        var missing = new HashSet<string>(StringComparer.Ordinal);
        foreach (var target in targetResourceIds)
            if (!resourceIds.Contains(target)) missing.Add(target);
        var existingIds = (await context.Database.SqlQueryRaw<IdRow>(
            "SELECT Id FROM CollectionBindings;").ToListAsync(ct))
            .Select(row => row.Id).ToHashSet(StringComparer.Ordinal);

        var items = new List<BindingPreviewItem>();
        foreach (var (machine, profile) in pairs)
        {
            var id = BindingId(workflowId, workflowVersion, machine, profile);
            var (sourceId, origin) = ResolveSource(machine, sourceResourcePattern, resources, errors);
            string status;
            if (existingIds.Contains(id)) status = "conflict";
            else if (sourceId is null)
            {
                status = "missing-resource";
                missing.Add(sourceResourcePattern.Replace("{machine}", machine, StringComparison.Ordinal));
            }
            else if (!published || !existingMachines.Contains(machine) || !existingProfiles.Contains(profile))
                status = "error";
            else status = "create";
            items.Add(new BindingPreviewItem(id, machine, profile, sourceId ?? string.Empty,
                origin, status));
        }
        var conflicts = items.Where(item => item.Status == "conflict")
            .Select(item => item.BindingId).ToList();
        var creatable = items.Count(item => item.Status == "create");
        return new BindingPreview(pairs.Count, creatable, conflicts,
            missing.OrderBy(id => id, StringComparer.Ordinal).ToArray(), errors, items);
    }

    private async ValueTask<BindingPreview> CreatePairsAsync(
        IReadOnlyList<(string Machine, string Profile)> pairs,
        string workflowId, int workflowVersion, string sourceResourcePattern,
        IReadOnlyList<string> targetResourceIds, string triggerKind, string? cron,
        IReadOnlyDictionary<string, object?>? parameters, string? timezone, CancellationToken ct)
    {
        var preview = await PreviewPairsAsync(
            pairs.Select(pair => pair.Machine).Distinct().ToArray(),
            pairs.Select(pair => pair.Profile).Distinct().ToArray(),
            pairs, workflowId, workflowVersion, sourceResourcePattern, targetResourceIds, ct);
        if (preview.Errors.Count > 0 || preview.MissingResources.Count > 0)
            return preview with { Created = 0 };
        await using var context = db();
        await using var tx = await context.Database.BeginTransactionAsync(ct);
        var created = 0;
        var triggerConfig = new Dictionary<string, object?>();
        if (!string.IsNullOrWhiteSpace(timezone)) triggerConfig["timezone"] = timezone;
        var trigger = JsonSerializer.Serialize(
            new TriggerDefinition(triggerKind, cron, null, triggerConfig), Json);
        var targets = JsonSerializer.Serialize(targetResourceIds, Json);
        var parametersJson = JsonSerializer.Serialize(parameters ?? new Dictionary<string, object?>(), Json);
        foreach (var item in preview.Items ?? [])
        {
            if (item.Status != "create") continue;
            var now = DateTimeOffset.UtcNow.ToString("O");
            created += await context.Database.ExecuteSqlRawAsync(
                """
                INSERT OR IGNORE INTO CollectionBindings
                  (Id, Name, MachineId, WorkflowId, WorkflowVersion, FileProfileId,
                   SourceResourceId, TargetJson, TriggerJson, ParametersJson, Enabled, CreatedAt, UpdatedAt,
                   FileProfileVersion)
                VALUES ({0},{1},{2},{3},{4},{5},{6},{7},{8},{9},{10},{11},{12},0);
                """,
                [item.BindingId, $"{item.MachineId} / {item.FileProfileId}",
                 item.MachineId, workflowId, workflowVersion, item.FileProfileId,
                 item.SourceResourceId, targets, trigger, parametersJson, 1, now, now], ct);
        }
        await tx.CommitAsync(ct);
        return preview with { Created = created };
    }

    private static (string? Id, string Origin) ResolveSource(
        string machine, string pattern, IReadOnlyList<ResourceEntity> resources,
        ICollection<string> errors)
    {
        var associated = resources.Where(resource => resource.MachineId == machine && resource.Enabled &&
                SourceResourceTypes.IsSource(resource.Type))
            .ToArray();
        if (associated.Length == 1) return (associated[0].Id, "machine-association");
        if (associated.Length > 1)
        {
            var ids = string.Join(", ", associated.Select(resource => resource.Id));
            errors.Add($"machine '{machine}' has multiple source resources ({ids}); unbind extras");
            return (null, "ambiguous-machine-association");
        }
        var fromPattern = pattern.Replace("{machine}", machine, StringComparison.Ordinal);
        return resources.Any(resource => resource.Id == fromPattern && resource.Enabled &&
                SourceResourceTypes.IsSource(resource.Type))
            ? (fromPattern, "pattern")
            : (null, "pattern");
    }

    private static IReadOnlyList<(string Machine, string Profile)> Expand(
        IReadOnlyList<string> machineIds, IReadOnlyList<string> fileProfileIds,
        IReadOnlyList<string>? exclusions) => DistinctPairs(
            machineIds.SelectMany(machine => fileProfileIds.Select(profile => (machine, profile)))
                .Where(pair => !IsExcluded(pair.machine, pair.profile, exclusions)));

    private static IReadOnlyList<(string Machine, string Profile)> DistinctPairs(
        IEnumerable<(string Machine, string Profile)> pairs) =>
        pairs.Distinct().ToArray();

    public async ValueTask<CollectionBindingDefinition> RekeyAsync(
        CollectionBindingDefinition definition, string newId, CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(newId);
        await using var context = db();
        await using var tx = await context.Database.BeginTransactionAsync(ct);
        var next = definition with { Id = newId, UpdatedAt = DateTimeOffset.UtcNow };
        var rows = await context.Database.ExecuteSqlRawAsync(
            """
            UPDATE CollectionBindings
               SET Id = {0}, Name = {1}, MachineId = {2}, WorkflowId = {3},
                   WorkflowVersion = {4}, FileProfileId = {5}, SourceResourceId = {6},
                   TargetJson = {7}, TriggerJson = {8}, ParametersJson = {9},
                   Enabled = {10}, CreatedAt = {11}, UpdatedAt = {12},
                   FileProfileVersion = {13}
             WHERE Id = {14};
            """,
            [next.Id, next.Name, next.MachineId, next.WorkflowId, next.WorkflowVersion,
             next.FileProfileId, next.SourceResourceId,
             JsonSerializer.Serialize(next.TargetResourceIds, Json),
             JsonSerializer.Serialize(next.Trigger, Json),
             JsonSerializer.Serialize(next.Parameters ?? new Dictionary<string, object?>(), Json),
             next.Enabled ? 1 : 0,
             next.CreatedAt.ToString("O"), next.UpdatedAt.ToString("O"),
             next.FileProfileVersion, definition.Id], ct);
        if (rows != 1)
            throw new InvalidOperationException(
                $"binding '{definition.Id}' changed concurrently while changing its identity");
        await tx.CommitAsync(ct);
        return next;
    }

    public async ValueTask<bool> RemoveAsync(string id, CancellationToken ct = default)
    {
        await using var context = db();
        return await context.Database.ExecuteSqlRawAsync(
            "DELETE FROM CollectionBindings WHERE Id = {0};", [id], ct) > 0;
    }

    private static bool IsExcluded(string machine, string profile, IReadOnlyList<string>? exclusions) =>
        exclusions?.Contains($"{machine}:{profile}", StringComparer.Ordinal) == true;

    public static string BindingId(string workflowId, int version, string machine, string profile) =>
        $"binding:{workflowId}:v{version}:{machine}:{profile}";

    private static CollectionBindingDefinition ToDefinition(BindingRow row) => new(
        row.Id, row.Name, row.MachineId, row.WorkflowId, row.WorkflowVersion, row.FileProfileId,
        row.SourceResourceId,
        JsonSerializer.Deserialize<List<string>>(row.TargetJson, Json) ?? [],
        JsonSerializer.Deserialize<TriggerDefinition>(row.TriggerJson, Json)
        ?? new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
        row.Enabled != 0,
        DateTimeOffset.Parse(row.CreatedAt, CultureInfo.InvariantCulture),
        DateTimeOffset.Parse(row.UpdatedAt, CultureInfo.InvariantCulture),
        JsonSerializer.Deserialize<Dictionary<string, object?>>(
            string.IsNullOrWhiteSpace(row.ParametersJson) ? "{}" : row.ParametersJson, Json) ?? [],
        row.FileProfileVersion);

    private sealed class BindingRow
    {
        public string Id { get; set; } = ""; public string Name { get; set; } = "";
        public string MachineId { get; set; } = ""; public string WorkflowId { get; set; } = "";
        public int WorkflowVersion { get; set; } public string FileProfileId { get; set; } = "";
        public string SourceResourceId { get; set; } = ""; public string TargetJson { get; set; } = "[]";
        public string TriggerJson { get; set; } = "{}";
        public string ParametersJson { get; set; } = "{}"; public int Enabled { get; set; }
        public string CreatedAt { get; set; } = ""; public string UpdatedAt { get; set; } = "";
        public int FileProfileVersion { get; set; }
    }

    private sealed class IdRow { public string Id { get; set; } = ""; }
    private sealed class CountRow { public int Value { get; set; } }
    private sealed class BindingCountRow { public string Key { get; set; } = ""; public int Value { get; set; } }
}
