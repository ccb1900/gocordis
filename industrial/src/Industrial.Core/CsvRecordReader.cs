using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using CsvHelper;
using CsvHelper.Configuration;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>Streaming CSV reader driven by the node's own configuration, so the
/// designer's delimiter/encoding/header/column settings are real runtime
/// settings rather than display-only metadata.</summary>
public sealed class CsvRecordReader : IRecordReader
{
    private readonly IReadOnlyDictionary<string, object?> _config;

    public CsvRecordReader(IReadOnlyDictionary<string, object?>? config = null) =>
        _config = config ?? new Dictionary<string, object?>();

    public int Warnings { get; private set; }

    /// <summary>Columns observed by the production parse. Header mode uses the
    /// real header row; headerless mode uses keys actually read from the first
    /// record, not the 64 synthetic names.</summary>
    public string[] Columns { get; private set; } = [];

    /// <summary>Header recommendation from the same parse. It never changes the
    /// runtime contract; the UI can offer it as an explicit suggestion.</summary>
    public bool DetectedHasHeader { get; private set; }

    /// <summary>Key-value metadata extracted before the table. The same values
    /// are seeded into every record's Values, so mapping/validation/sinks see
    /// them like any other field.</summary>
    public IReadOnlyDictionary<string, string> PreambleValues { get; private set; } =
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

    /// <summary>Required preamble keys that were not present. The file still
    /// parses; the missing keys are surfaced as warnings by the trial parse.</summary>
    public IReadOnlyList<string> MissingPreambleKeys { get; private set; } = [];

    private static IReadOnlyList<(Regex Pattern, string Key, bool Required)> ContentRules(
        IReadOnlyDictionary<string, object?> config)
    {
        if (!config.TryGetValue("contentMetadataRules", out var raw) || raw is null) return [];
        IEnumerable<IReadOnlyDictionary<string, object?>> items = raw switch
        {
            IEnumerable<Dictionary<string, object?>> dictionaries => dictionaries,
            IEnumerable<object?> objects => objects.OfType<IReadOnlyDictionary<string, object?>>(),
            JsonElement element when element.ValueKind == JsonValueKind.Array =>
                element.EnumerateArray().Select(item =>
                {
                    var dictionary = JsonSerializer.Deserialize<Dictionary<string, object?>>(item.GetRawText())
                                     ?? new Dictionary<string, object?>();
                    return (IReadOnlyDictionary<string, object?>)dictionary;
                }).ToArray(),
            _ => [],
        };
        var rules = new List<(Regex, string, bool)>();
        foreach (var item in items)
        {
            var pattern = item.TryGetValue("pattern", out var p) ? p?.ToString() : null;
            var key = item.TryGetValue("key", out var k) ? k?.ToString() : null;
            if (string.IsNullOrWhiteSpace(pattern) || string.IsNullOrWhiteSpace(key)) continue;
            var required = item.TryGetValue("required", out var r) &&
                           bool.TryParse(r?.ToString(), out var parsed) && parsed;
            try { rules.Add((new Regex(pattern, RegexOptions.IgnoreCase, TimeSpan.FromSeconds(1)), key, required)); }
            catch (ArgumentException) { /* ignore an invalid optional rule */ }
        }
        return rules;
    }

    private static bool LooksLikeHeader(
        IReadOnlyDictionary<string, object?> first, IReadOnlyDictionary<string, object?> second)
    {
        if (first.Count == 0 || second.Count == 0) return false;
        var firstHasOnlyLabels = first.Values.All(value =>
            !double.TryParse(value?.ToString(), NumberStyles.Any, CultureInfo.InvariantCulture, out _));
        var secondHasValue = second.Values.Any(value =>
            double.TryParse(value?.ToString(), NumberStyles.Any, CultureInfo.InvariantCulture, out _));
        return firstHasOnlyLabels && secondHasValue;
    }

    public async IAsyncEnumerable<RecordEnvelope> ReadAsync(
        DiscoveredFile file, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct = default)
    {
        var config = new NodeConfigReader(_config);
        var delimiter = config.GetString("delimiter", ",");
        if (delimiter.Length != 1) delimiter = ",";
        var hasHeader = config.GetBool("hasHeaderRecord", true);
        var encoding = EncodingCatalog.ResolveForFile(file.FullPath, config.GetString("encoding", "utf-8"));
        var recordIdColumn = config.GetString("recordIdColumn", "record_id");
        var recordTimeColumn = config.GetString("recordTimeColumn", "record_time");
        var onBadData = config.GetString("onBadData", "drop");
        var contentRules = ContentRules(_config);

        Warnings = 0;
        var csvConfig = new CsvConfiguration(CultureInfo.InvariantCulture)
        {
            Delimiter = delimiter,
            HasHeaderRecord = hasHeader,
            MissingFieldFound = null,
            BadDataFound = _ =>
            {
                Warnings++;
                if (onBadData == "fail") throw new InvalidDataException("malformed CSV row");
            },
        };

        var skipLines = Math.Max(0, config.GetInt("skipLines", 0));
        var commentPrefix = config.GetString("commentPrefix", string.Empty);
        await using var stream = File.OpenRead(file.FullPath);
        using var reader = new StreamReader(stream, encoding);
        for (var skipped = 0; skipped < skipLines; skipped++) await reader.ReadLineAsync();
        var preamble = await CsvPreamble.ReadAsync(
            reader, CsvPreamble.FromConfiguration(_config), commentPrefix, delimiter, ct);
        PreambleValues = preamble.Values;
        MissingPreambleKeys = preamble.MissingRequired;
        Warnings += preamble.MissingRequired.Count;
        TextReader textReader = preamble.Remainder;
        if (!string.IsNullOrWhiteSpace(commentPrefix))
        {
            var kept = new List<string>();
            while (await textReader.ReadLineAsync() is { } line)
            {
                if (!line.StartsWith(commentPrefix, StringComparison.Ordinal)) kept.Add(line);
            }
            textReader = new StringReader(string.Join('\n', kept));
        }
        using var csv = new CsvReader(textReader, csvConfig);
        if (!await csv.ReadAsync()) yield break;
        string[] headers;
        if (hasHeader)
        {
            csv.ReadHeader();
            headers = csv.HeaderRecord ?? [];
            if (!await csv.ReadAsync()) yield break;
        }
        else
        {
            headers = Enumerable.Range(1, 64)
                .Select(index => $"Column{index}").ToArray();
        }
        Columns = headers;
        DetectedHasHeader = hasHeader;
        var headerProbe = new List<Dictionary<string, object?>>();

        var index = 0;
        while (true)
        {
            ct.ThrowIfCancellationRequested();
            var values = new Dictionary<string, object?>(StringComparer.OrdinalIgnoreCase);
            // Preamble metadata is seeded first so a real table column of the
            // same name (more specific, per-row) can override it below.
            foreach (var (key, value) in PreambleValues) values[key] = value;
            // Always read by position. With HasHeaderRecord=false there is no
            // header row for CsvHelper to resolve "Column1" by name, so the
            // synthetic labels stay dictionary keys only.
            var tableKeys = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            for (var column = 0; column < headers.Length; column++)
            {
                if (csv.TryGetField<string>(column, out var field))
                {
                    var key = headers[column];
                    // Only duplicate TABLE headers are suffixed. A table
                    // column must override a same-named preamble key, not be
                    // renamed to "key__2".
                    if (!tableKeys.Add(key))
                    {
                        var suffix = 2;
                        while (!tableKeys.Add($"{key}__{suffix}")) suffix++;
                        key = $"{key}__{suffix}";
                    }
                    values[key] = field;
                }
            }

            if (!hasHeader)
            {
                if (index == 0) Columns = values.Keys.ToArray();
                if (index < 2) headerProbe.Add(new Dictionary<string, object?>(values, StringComparer.OrdinalIgnoreCase));
                if (headerProbe.Count == 2) DetectedHasHeader = LooksLikeHeader(headerProbe[0], headerProbe[1]);
            }

            var columnMap = config.GetStringMap("columnMap");
            foreach (var (target, source) in columnMap)
            {
                if (values.TryGetValue(source, out var mapped)) values[target] = mapped;
            }
            foreach (var rule in contentRules)
            {
                Match match;
                try { match = rule.Pattern.Match(csv.Parser.RawRecord); }
                catch (RegexMatchTimeoutException)
                {
                    Warnings++;
                    continue;
                }
                var extracted = match.Success
                    ? match.Groups["value"].Success ? match.Groups["value"].Value : match.Groups[1].Value
                    : string.Empty;
                if (!string.IsNullOrWhiteSpace(extracted)) values[rule.Key] = extracted;
                else if (rule.Required) Warnings++;
            }
            values.TryGetValue(recordIdColumn, out var recordId);
            var generatedId = recordId?.ToString();
            if (string.IsNullOrWhiteSpace(generatedId)) generatedId = $"{file.Identity.Key}#{index}";
            values["record_id"] = generatedId;
            var recordTime = values.TryGetValue(recordTimeColumn, out var rawTime) &&
                             DateTimeOffset.TryParse(rawTime?.ToString(), CultureInfo.InvariantCulture,
                                 DateTimeStyles.None, out var parsed)
                ? parsed
                : file.SourceDate;
            values["record_time"] = recordTime.ToString("O", CultureInfo.InvariantCulture);
            values["row_number"] = index + 1;

            yield return new RecordEnvelope(values, file.Identity, recordTime, headers, file.SourceDate);
            index++;
            if (!await csv.ReadAsync()) break;
        }
    }
}
