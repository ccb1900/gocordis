using System.Globalization;
using System.Text;
using System.Text.Json;
using CsvHelper;
using CsvHelper.Configuration;
using Gocordis.Extensions;
using Industrial.Contracts;
using Industrial.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Core;

/// <summary>Latest file-versus-sink verdicts. Upsert per (file, target) keeps
/// the operator view current without turning every re-check into history noise.</summary>
public sealed class FileCheckStore(Func<IndustrialDbContext> db) : IFileCheckStore
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    public async ValueTask RecordAsync(
        IReadOnlyList<FileCheck> checks, CancellationToken ct = default)
    {
        if (checks.Count == 0) return;
        await using var context = db();
        await using var transaction = await context.Database.BeginTransactionAsync(ct);
        var fileIds = checks.Select(check => check.CollectionFileId)
            .Distinct(StringComparer.Ordinal).ToArray();
        var existing = await context.FileChecks
            .Where(row => fileIds.Contains(row.CollectionFileId))
            .ToDictionaryAsync(row => (row.CollectionFileId, row.TargetId), ct);
        foreach (var check in checks)
        {
            if (!existing.TryGetValue((check.CollectionFileId, check.TargetId), out var row))
            {
                row = new FileCheckEntity
                {
                    Id = string.IsNullOrWhiteSpace(check.Id)
                        ? $"check-{Guid.NewGuid():N}" : check.Id,
                    CollectionFileId = check.CollectionFileId,
                    TargetId = check.TargetId,
                };
                context.FileChecks.Add(row);
            }
            row.RunId = check.RunId;
            row.ResourceId = check.ResourceId;
            row.SourceDate = check.SourceDate;
            row.IdentityKey = check.IdentityKey;
            row.RelativePath = check.RelativePath;
            row.Status = check.Status;
            row.FileRows = check.FileRows;
            row.ParsedRows = check.ParsedRows;
            row.DatabaseRows = check.DatabaseRows;
            row.FileColumns = check.FileColumns;
            row.StoredColumns = check.StoredColumns;
            row.RaggedRows = check.RaggedRows;
            row.UnmappedJson = JsonSerializer.Serialize(check.Unmapped, Json);
            row.Note = check.Note;
            row.CheckedAt = check.CheckedAt;
        }
        await context.SaveChangesAsync(ct);
        await transaction.CommitAsync(ct);
    }

    public async ValueTask<IReadOnlyList<FileCheck>> ListAsync(
        FileCheckFilter? filter = null, CancellationToken ct = default)
    {
        filter ??= new FileCheckFilter();
        await using var context = db();
        var query = context.FileChecks.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(filter.RunId))
            query = query.Where(row => row.RunId == filter.RunId);
        if (!string.IsNullOrWhiteSpace(filter.ResourceId))
            query = query.Where(row => row.ResourceId == filter.ResourceId);
        if (!string.IsNullOrWhiteSpace(filter.TargetId))
            query = query.Where(row => row.TargetId == filter.TargetId);
        if (!string.IsNullOrWhiteSpace(filter.SourceDate))
            query = query.Where(row => row.SourceDate == filter.SourceDate);
        if (!string.IsNullOrWhiteSpace(filter.Status))
            query = query.Where(row => row.Status == filter.Status);
        var rows = await query.ToListAsync(ct);
        return rows.OrderByDescending(row => row.CheckedAt)
            .Take(Math.Clamp(filter.Limit, 1, 2000))
            .Select(ToContract)
            .ToArray();
    }

    private static FileCheck ToContract(FileCheckEntity row) => new(
        row.Id, row.RunId, row.CollectionFileId, row.TargetId, row.ResourceId,
        row.SourceDate, row.IdentityKey, row.RelativePath, row.Status,
        row.FileRows, row.ParsedRows, row.DatabaseRows, row.FileColumns,
        row.StoredColumns, row.RaggedRows, Decode(row.UnmappedJson), row.Note,
        row.CheckedAt);

    private static IReadOnlyList<string> Decode(string json)
    {
        if (string.IsNullOrWhiteSpace(json)) return [];
        try
        {
            return JsonSerializer.Deserialize<string[]>(json, Json) ?? [];
        }
        catch (JsonException)
        {
            return [];
        }
    }
}

public sealed record FileShape(long Rows, int Columns, long RaggedRows, IReadOnlyList<string> Header);

/// <summary>Measures the file matrix using the same delimiter/header/encoding
/// settings as the production reader. Comments and preamble are removed before
/// the measurement so the count describes data rows, not file lines.</summary>
public static class CsvFileShapeScanner
{
    public static async ValueTask<FileShape> ScanAsync(
        string path, IReadOnlyDictionary<string, object?>? configuration,
        CancellationToken ct = default)
    {
        var config = new NodeConfigReader(configuration);
        var delimiter = config.GetString("delimiter", ",");
        if (delimiter.Length != 1) delimiter = ",";
        var hasHeader = config.GetBool("hasHeaderRecord", true);
        var encoding = EncodingCatalog.ResolveForFile(path, config.GetString("encoding", "utf-8"));
        var skipLines = Math.Max(0, config.GetInt("skipLines", 0));
        var commentPrefix = config.GetString("commentPrefix", string.Empty);

        await using var stream = File.OpenRead(path);
        using var reader = new StreamReader(stream, encoding, detectEncodingFromByteOrderMarks: true);
        for (var skipped = 0; skipped < skipLines; skipped++)
            if (await reader.ReadLineAsync(ct) is null) return new FileShape(0, 0, 0, []);

        // The shape verdict must describe the table, not the preamble lines:
        // use the same extractor as the production reader.
        var preamble = await CsvPreamble.ReadAsync(
            reader, CsvPreamble.FromConfiguration(configuration), commentPrefix, delimiter, ct);
        TextReader text = preamble.Remainder;
        if (!string.IsNullOrWhiteSpace(commentPrefix))
        {
            var kept = new List<string>();
            while (await text.ReadLineAsync(ct) is { } line)
                if (!line.StartsWith(commentPrefix, StringComparison.Ordinal)) kept.Add(line);
            text = new StringReader(string.Join('\n', kept));
        }

        var csvConfig = new CsvConfiguration(CultureInfo.InvariantCulture)
        {
            Delimiter = delimiter,
            IgnoreBlankLines = true,
            BadDataFound = null,
            MissingFieldFound = null,
        };
        using var parser = new CsvParser(text, csvConfig);
        var rows = 0L;
        var widths = new Dictionary<int, long>();
        string[]? header = null;
        var first = true;
        while (parser.Read())
        {
            ct.ThrowIfCancellationRequested();
            var record = parser.Record ?? [];
            if (first && hasHeader)
            {
                header = record;
                first = false;
                continue;
            }
            first = false;
            rows++;
            var width = record.Length;
            widths[width] = widths.GetValueOrDefault(width) + 1;
        }
        var columns = header?.Length ?? 0;
        if (columns == 0) columns = widths.Count == 0 ? 0 : widths.Keys.Max();
        var shapedRows = widths.GetValueOrDefault(columns);
        return new FileShape(rows, columns, rows - shapedRows,
            header ?? []);
    }
}

/// <summary>Re-measures each completed file of a run against the sink. The
/// verifier is read-only: a mismatch is persisted as evidence and never changes
/// the run, a delivery or a retry decision.</summary>
public sealed class FileConsistencyVerifier(ICollectionLedger ledger)
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    public async ValueTask<IReadOnlyList<FileCheck>> VerifyRunAsync(
        string runId,
        WorkflowDefinition definition,
        IRecordSink defaultSink,
        Broker<IRecordSinkFactory> factories,
        IResourceRegistry resources,
        ICredentialVault vault,
        CancellationToken ct = default)
    {
        var source = definition.Nodes.FirstOrDefault(node =>
            IndustrialNodeKinds.IsSource(node.Type));
        if (source is null) return [];
        var enabled = new NodeConfigReader(source.Config).GetBool("verifyAfterCollect", true);
        if (!enabled) return [];

        var files = await ledger.ListFilesAsync(runId, ct);
        if (files.Count == 0) return [];
        var deliveries = await ledger.ListDeliveriesByFilesAsync(
            files.Select(file => file.Id).ToArray(), ct);
        var succeeded = deliveries
            .Where(delivery => string.Equals(delivery.Status, CollectionStatus.Succeeded,
                                 StringComparison.Ordinal) &&
                             string.Equals(delivery.TargetKind, "record", StringComparison.Ordinal))
            .ToArray();
        if (succeeded.Length == 0) return [];

        var profile = ReadProfile(source.Config);
        var readerConfig = definition.Nodes.FirstOrDefault(node =>
            node.Type.Contains("reader", StringComparison.OrdinalIgnoreCase))?.Config;
        var sinks = new Dictionary<string, IRecordSink>(StringComparer.Ordinal);
        var counts = new Dictionary<(string Target, string Source, DateOnly Date),
            IReadOnlyDictionary<string, long>?>();
        var shapes = new Dictionary<string, (FileShape? Shape, string? Error)>(StringComparer.Ordinal);
        var checks = new List<FileCheck>();

        foreach (var file in files)
        {
            var delivery = succeeded.FirstOrDefault(candidate =>
                string.Equals(candidate.CollectionFileId, file.Id, StringComparison.Ordinal));
            if (delivery is null) continue;
            var sourceDate = DateOnly.FromDateTime(file.SourceDate.UtcDateTime);
            var sourceId = file.Identity.SourceResourceId;
            var notePrefix = string.Empty;
            var status = FileCheckStatus.Ok;
            long fileRows = 0, dbRows = 0, ragged = 0;
            var fileColumns = 0;
            var storedColumns = 0;
            IReadOnlyList<string> unmapped = [];
            var hard = new List<string>();
            var soft = new List<string>();

            if (!sinks.TryGetValue(delivery.TargetId, out var sink))
            {
                sink = await ResolveSinkAsync(delivery.TargetId, definition, resources, vault,
                    factories, defaultSink, ct);
                if (sink is not null) sinks[delivery.TargetId] = sink;
            }
            if (sink is not IRecordSinkInspector inspector)
            {
                status = FileCheckStatus.Skipped;
                notePrefix = "目标未提供行数统计";
            }
            else
            {
                var countKey = (delivery.TargetId, sourceId, sourceDate);
                if (!counts.TryGetValue(countKey, out var fileCounts))
                {
                    try
                    {
                        fileCounts = await inspector.CountFileRowsAsync(sourceId, sourceDate, ct);
                    }
                    catch (Exception exception) when (exception is not OperationCanceledException)
                    {
                        status = FileCheckStatus.Error;
                        notePrefix = "统计库中行数失败：" + SensitiveDataRedactor.Redact(exception.Message);
                        fileCounts = null;
                    }
                    counts[countKey] = fileCounts;
                }
                dbRows = fileCounts?.GetValueOrDefault(file.Identity.Key) ?? 0;
            }

            if (!shapes.TryGetValue(file.Id, out var measured))
            {
                measured = await MeasureAsync(file, readerConfig, ct);
                shapes[file.Id] = measured;
            }
            if (status != FileCheckStatus.Error)
            {
                if (measured.Error is not null)
                {
                    status = FileCheckStatus.Error;
                    notePrefix = measured.Error;
                }
                else if (measured.Shape is null)
                {
                    status = FileCheckStatus.Skipped;
                    notePrefix = "该文件格式无法按行测量";
                }
                else
                {
                    var shape = measured.Shape;
                    fileRows = shape.Rows;
                    fileColumns = shape.Columns;
                    ragged = shape.RaggedRows;
                    var coverage = Coverage(shape.Header, profile);
                    storedColumns = coverage.Stored;
                    unmapped = coverage.Unmapped;
                    var lossAllowed = coverage.LossAllowed;

                    if (shape.Rows != dbRows)
                        hard.Add($"行数不符：文件 {shape.Rows} 行，库中 {dbRows} 行");
                    if (file.ParsedRows > 0 && shape.Rows != file.ParsedRows)
                        hard.Add($"行数不符：文件 {shape.Rows} 行，台账 {file.ParsedRows} 行");
                    if (shape.RaggedRows > 0)
                        hard.Add($"残缺行 {shape.RaggedRows} 行（共 {shape.Rows} 行）");
                    if (coverage.Unmapped.Count > 0)
                    {
                        var message =
                            $"列数不符：文件 {shape.Columns} 列，入库 {coverage.Stored} 列" +
                            $"（未入库：{string.Join("、", coverage.Unmapped)}）";
                        if (lossAllowed) soft.Add(message);
                        else hard.Add(message);
                    }
                    status = hard.Count > 0 ? FileCheckStatus.Mismatch
                        : soft.Count > 0 ? FileCheckStatus.Warning
                        : FileCheckStatus.Ok;
                    notePrefix = string.Join("；", hard.Concat(soft));
                }
            }

            checks.Add(new FileCheck(
                $"check-{file.Id}-{delivery.TargetId}",
                runId, file.Id, delivery.TargetId, sourceId,
                sourceDate.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
                file.Identity.Key, file.Identity.RelativePath, status,
                fileRows, file.ParsedRows, dbRows, fileColumns, storedColumns, ragged,
                unmapped, notePrefix, DateTimeOffset.UtcNow));
        }
        return checks;
    }

    private static FileProfileDefinition? ReadProfile(IReadOnlyDictionary<string, object?> config)
    {
        if (!config.TryGetValue("fileProfile", out var raw) || raw is null) return null;
        try
        {
            return raw switch
            {
                FileProfileDefinition profile => profile,
                string json => JsonSerializer.Deserialize<FileProfileDefinition>(json, Json),
                JsonElement element => element.ValueKind == JsonValueKind.Null
                    ? null : element.Deserialize<FileProfileDefinition>(Json),
                _ => JsonSerializer.Deserialize<FileProfileDefinition>(
                    JsonSerializer.Serialize(raw, Json), Json),
            };
        }
        catch (JsonException)
        {
            return null;
        }
    }

    private static async ValueTask<(FileShape? Shape, string? Error)> MeasureAsync(
        CollectionFile file, IReadOnlyDictionary<string, object?>? readerConfig,
        CancellationToken ct)
    {
        var path = file.SnapshotPath;
        if (string.IsNullOrWhiteSpace(path) || !File.Exists(path))
            return (null, "无法重新读取文件：快照不存在");
        if (Path.GetExtension(path).Equals(".xlsx", StringComparison.OrdinalIgnoreCase))
            return (null, null);
        try
        {
            return (await CsvFileShapeScanner.ScanAsync(path, readerConfig, ct), null);
        }
        catch (Exception exception) when (exception is not OperationCanceledException)
        {
            return (null, "文件扫描失败：" + SensitiveDataRedactor.Redact(exception.Message));
        }
    }

    private sealed record CoverageResult(
        int Stored, IReadOnlyList<string> Unmapped, bool LossAllowed);

    /// <summary>Identity fields are written to the sink's fixed metadata
    /// columns, not lost, so they count as covered even though they are not
    /// business columns.</summary>
    private static readonly string[] ReservedColumns =
    [
        "record_id", "record_time", "row_number", "collection_date",
        "source_id", "file_id", "source_identity", "payload", "payloadjson",
    ];

    private static CoverageResult Coverage(
        IReadOnlyList<string> header, FileProfileDefinition? profile)
    {
        if (profile is null || (profile.Columns is null or { Count: 0 } && profile.Mapping.Count == 0))
            return new CoverageResult(header.Count, [], true);
        if (profile.AutoColumns)
            return new CoverageResult(header.Count, [], true);

        var declared = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        foreach (var reserved in ReservedColumns) declared[reserved] = int.MaxValue;
        // A reserved identity name stays at the sentinel: incrementing
        // int.MaxValue would overflow into a negative count and report a
        // delivered identity column as "unmapped" (observed on site files
        // whose record_id column is also declared by the profile).
        void Declare(string? name)
        {
            if (string.IsNullOrWhiteSpace(name)) return;
            var current = declared.GetValueOrDefault(name);
            if (current != int.MaxValue) declared[name] = current + 1;
        }
        if (profile.Columns is { Count: > 0 } columns)
        {
            foreach (var column in columns)
            {
                Declare(column.Source);
                foreach (var alias in column.Aliases ?? [])
                    Declare(alias);
            }
        }
        else
        {
            foreach (var raw in profile.Mapping.Values)
                Declare(raw?.ToString());
        }

        var seen = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        var order = new List<string>();
        foreach (var name in header)
        {
            if (string.IsNullOrWhiteSpace(name)) continue;
            if (!seen.TryGetValue(name, out var count)) order.Add(name);
            seen[name] = count + 1;
        }
        var stored = 0;
        var unmapped = new List<string>();
        foreach (var name in order)
        {
            var kept = Math.Min(declared.GetValueOrDefault(name), seen[name]);
            stored += kept;
            if (seen[name] > declared.GetValueOrDefault(name)) unmapped.Add(name);
        }
        var lossAllowed = !string.Equals(profile.HeaderCheck, "strict",
            StringComparison.OrdinalIgnoreCase);
        return new CoverageResult(stored, unmapped, lossAllowed);
    }

    private static async ValueTask<IRecordSink?> ResolveSinkAsync(
        string targetId, WorkflowDefinition definition, IResourceRegistry resources,
        ICredentialVault vault, Broker<IRecordSinkFactory> factories,
        IRecordSink defaultSink, CancellationToken ct)
    {
        if (string.Equals(defaultSink.TargetId, targetId, StringComparison.Ordinal))
            return defaultSink;
        var node = definition.Nodes.FirstOrDefault(candidate =>
            candidate.Type.Contains("sink", StringComparison.OrdinalIgnoreCase) &&
            !candidate.Type.Contains("archive", StringComparison.OrdinalIgnoreCase) &&
            candidate.Config.TryGetValue("targetResourceId", out var configured) &&
            string.Equals(configured?.ToString(), targetId, StringComparison.Ordinal));
        var resource = await resources.GetAsync(targetId, ct);
        if (resource is null) return null;
        var factory = factories.Providers.FirstOrDefault(candidate =>
            string.Equals(candidate.ResourceType, resource.Type, StringComparison.OrdinalIgnoreCase));
        return factory is null
            ? null
            : await factory.CreateAsync(resource, vault, node?.Config, ct);
    }
}
