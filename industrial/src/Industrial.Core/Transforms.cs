using System.Globalization;
using System.Text.Json;
using System.Text.RegularExpressions;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>Schema-driven field mapping. The mapping dictionary is
/// targetField -> sourceField; the technical source identity is untouched.</summary>
public sealed class MappingTransform
{
    private static readonly TimeSpan MetadataRegexTimeout = TimeSpan.FromMilliseconds(100);
    private readonly IReadOnlyDictionary<string, string> _mapping;
    private readonly bool _dropUnmapped;
    private readonly IReadOnlyList<FileColumnDefinition> _columns;
    private readonly string _headerCheck;
    private readonly bool _autoColumns;
    private readonly IReadOnlyList<MetadataRule> _metadataRules;

    public MappingTransform(IReadOnlyDictionary<string, object?> config)
    {
        var reader = new NodeConfigReader(config);
        _mapping = reader.GetStringMap("mapping");
        _dropUnmapped = reader.GetBool("dropUnmapped", true);
        _columns = config.TryGetValue("columns", out var columns) && columns is not null
            ? JsonSerializer.Deserialize<List<FileColumnDefinition>>(
                JsonSerializer.Serialize(columns),
                new JsonSerializerOptions(JsonSerializerDefaults.Web)) ?? []
            : [];
        _headerCheck = reader.GetString("headerCheck", "strict");
        _autoColumns = reader.GetBool("autoColumns", false);
        _metadataRules = config.TryGetValue("metadataRules", out var rules) && rules is not null
            ? JsonSerializer.Deserialize<List<MetadataRule>>(JsonSerializer.Serialize(rules),
                new JsonSerializerOptions { PropertyNameCaseInsensitive = true }) ?? []
            : [];
    }

    private static object? ValueFor(IReadOnlyDictionary<string, object?> values,
        FileColumnDefinition column)
    {
        var names = new List<string> { column.Source };
        names.AddRange(column.Aliases ?? []);
        foreach (var name in names)
        {
            if (string.IsNullOrWhiteSpace(name)) continue;
            var key = column.Occurrence <= 0 ? name : $"{name}__{column.Occurrence + 1}";
            if (values.TryGetValue(key, out var value)) return value;
        }
        return null;
    }

    private void CheckHeader(IReadOnlyList<string> header)
    {
        var declared = new HashSet<string>(_columns.SelectMany(column =>
            new[] { column.Source }.Concat(column.Aliases ?? [])),
            StringComparer.OrdinalIgnoreCase)
        {
            "record_id", "record_time", "row_number", "collection_date",
            "source_id", "file_id", "source_identity", "payload", "payloadjson",
        };
        foreach (var rule in _metadataRules) declared.Add(rule.Key);
        var unknown = header.Where(name => !declared.Contains(name))
            .Distinct(StringComparer.OrdinalIgnoreCase).ToArray();
        if (unknown.Length > 0)
            throw new InvalidOperationException(
                $"header check: undeclared column(s) {string.Join(", ", unknown)}; " +
                "declare them or set headerCheck=warn/autoColumns=true");
    }

    public RecordEnvelope Apply(RecordEnvelope record)
    {
        var mapped = new Dictionary<string, object?>(StringComparer.OrdinalIgnoreCase);
        if (_columns.Count > 0)
        {
            if (!_autoColumns && string.Equals(_headerCheck, "strict", StringComparison.OrdinalIgnoreCase) &&
                record.Header is { Count: > 0 } header)
                CheckHeader(header);
            foreach (var column in _columns)
                mapped[column.Target] = ValueFor(record.Values, column);
        }
        else
        {
            foreach (var (target, source) in _mapping)
            {
                record.Values.TryGetValue(source, out var value);
                mapped[target] = value;
            }
        }

        foreach (var rule in _metadataRules)
        {
            // RelativePath is the authoritative path field on the identity;
            // splitting the key would couple metadata to key formatting.
            var relative = (record.Source.RelativePath ?? string.Empty).Replace('\\', '/');
            var text = string.Equals(rule.From, "path", StringComparison.OrdinalIgnoreCase)
                ? relative : Path.GetFileName(relative);
            Match match;
            try
            {
                match = Regex.Match(text, rule.Pattern, RegexOptions.IgnoreCase, MetadataRegexTimeout);
            }
            catch (RegexMatchTimeoutException)
            {
                // An operator pattern must not stall the whole collection.
                match = Match.Empty;
            }
            var value = match.Success
                ? (match.Groups["value"].Success ? match.Groups["value"].Value : match.Value)
                : null;
            if (value is not null || rule.Required) mapped[rule.Key] = value;
        }

        mapped["record_id"] = record.Values.GetValueOrDefault("record_id");
        mapped["record_time"] = record.Values.GetValueOrDefault("record_time");
        mapped["row_number"] = record.Values.GetValueOrDefault("row_number");
        if (!_dropUnmapped)
        {
            foreach (var (key, value) in record.Values)
            {
                if (!mapped.ContainsKey(key)) mapped[key] = value;
            }
        }
        return record with { Values = mapped };
    }
}

/// <summary>Required-field and type validation. Invalid records are dropped
/// with a reason; the caller can surface the count through execution status.</summary>
public sealed class ValidationTransform
{
    private readonly string[] _required;
    private readonly IReadOnlyDictionary<string, string> _types;

    private readonly NodeConfigReader _config;
    private readonly string _onInvalid;

    public ValidationTransform(IReadOnlyDictionary<string, object?> config)
    {
        _config = new NodeConfigReader(config);
        _required = _config.GetStringList("required").ToArray();
        _types = _config.GetStringMap("types");
        _onInvalid = _config.GetString("onInvalid", "drop");
    }

    public string OnInvalid => _onInvalid;

    private static bool IsBlank(object value) => value switch
    {
        string text => string.IsNullOrWhiteSpace(text),
        // Stage spool round-trips turn plain strings into JsonElement values.
        JsonElement element => element.ValueKind == JsonValueKind.Null ||
                               element.ValueKind == JsonValueKind.Undefined ||
                               (element.ValueKind == JsonValueKind.String &&
                                string.IsNullOrWhiteSpace(element.GetString())),
        _ => false,
    };

    public bool TryApply(RecordEnvelope record, out RecordEnvelope? validated, out string? reason)
    {
        validated = null;
        reason = null;
        foreach (var field in _required)
        {
            if (!record.Values.TryGetValue(field, out var value) || value is null || IsBlank(value))
            {
                reason = $"missing required field '{field}'";
                return false;
            }
        }

        foreach (var (field, expected) in _types)
        {
            if (!record.Values.TryGetValue(field, out var value) || value is null)
            {
                continue;
            }

            var ok = expected switch
            {
                "int" or "integer" => long.TryParse(value.ToString(), NumberStyles.Integer,
                    CultureInfo.InvariantCulture, out _),
                "decimal" or "double" => double.TryParse(value.ToString(), NumberStyles.Float,
                    CultureInfo.InvariantCulture, out _),
                "datetime" => DateTimeOffset.TryParse(value.ToString(), CultureInfo.InvariantCulture,
                    DateTimeStyles.None, out _),
                _ => true,
            };
            if (!ok)
            {
                reason = $"field '{field}' is not a valid {expected}";
                return false;
            }
        }

        validated = record;
        return true;
    }
}
