using System.Globalization;
using System.Text.Json;
using System.Text.Json.Nodes;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>Business fields become real target columns. The record identity
/// columns are fixed metadata; a legacy payload column is never populated with
/// record data again.</summary>
public static partial class SinkColumns
{
    private static readonly HashSet<string> Reserved = new(StringComparer.OrdinalIgnoreCase)
    {
        "record_id", "record_time", "row_number", "collection_date",
        "source_id", "file_id", "source_identity", "payload", "payloadjson",
    };

    public static string SourceId(RecordEnvelope record) =>
        string.IsNullOrWhiteSpace(record.Source.SourceResourceId)
            ? record.Source.Key.Split('|', 2)[0]
            : record.Source.SourceResourceId;

    public static string CollectionDate(RecordEnvelope record) =>
        (record.SourceDate ?? record.RecordTime).UtcDateTime.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);

    public static long RowNumber(RecordEnvelope record, long fallback) =>
        long.TryParse(record.Values.GetValueOrDefault("row_number")?.ToString(), out var parsed)
            ? parsed : fallback;

    public static string FileHeader(RecordEnvelope record) =>
        string.Join(",", record.Header ?? []);

    public static IReadOnlyList<(string Name, string? Value)> Business(
        IReadOnlyDictionary<string, object?> values)
    {
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var result = new List<(string, string?)>();
        foreach (var (name, value) in values)
        {
            if (string.IsNullOrWhiteSpace(name) || Reserved.Contains(name)) continue;
            if (!seen.Add(name)) continue;
            result.Add((name, Text(value)));
        }
        return result;
    }

    public static string? Text(object? value) => value switch
    {
        null => null,
        string text => text,
        DateTimeOffset time => time.ToString("O", CultureInfo.InvariantCulture),
        DateTime time => time.ToString("O", CultureInfo.InvariantCulture),
        bool flag => flag ? "true" : "false",
        JsonElement element => element.ValueKind switch
        {
            JsonValueKind.String => element.GetString(),
            JsonValueKind.Null or JsonValueKind.Undefined => null,
            _ => element.GetRawText(),
        },
        JsonNode node => node is JsonValue json && json.TryGetValue<string>(out var text)
            ? text : node.ToJsonString(),
        IFormattable formattable => formattable.ToString(null, CultureInfo.InvariantCulture),
        _ => JsonSerializer.Serialize(value),
    };

    public static string TypeName(string? type) => (type ?? "text").Trim().ToLowerInvariant();

    public static string SqliteType(string? type) => TypeName(type) switch
    {
        "int" or "integer" or "bigint" or "bool" or "boolean" => "INTEGER",
        "float" or "double" or "decimal" => "REAL",
        _ => "TEXT",
    };

    public static string SqlServerType(string? type) => TypeName(type) switch
    {
        "int" or "integer" => "INT",
        "bigint" => "BIGINT",
        "float" or "double" or "decimal" => "FLOAT",
        "bool" or "boolean" => "BIT",
        "timestamp" or "datetime" => "DATETIME2",
        "date" => "DATE",
        _ => "NVARCHAR(4000)",
    };

    public static string PostgreSqlType(string? type) => TypeName(type) switch
    {
        "int" or "integer" => "integer",
        "bigint" => "bigint",
        "float" or "double" or "decimal" => "double precision",
        "bool" or "boolean" => "boolean",
        "timestamp" or "datetime" => "timestamptz",
        "date" => "date",
        _ => "text",
    };

    public static string MySqlType(string? type) => TypeName(type) switch
    {
        "int" or "integer" => "INT",
        "bigint" => "BIGINT",
        "float" or "double" or "decimal" => "DOUBLE",
        "bool" or "boolean" => "TINYINT(1)",
        "timestamp" or "datetime" => "DATETIME",
        "date" => "DATE",
        _ => "LONGTEXT",
    };

    public static object? PostgreSqlValue(string? type, string? value)
    {
        if (value is null) return null;
        try
        {
            return TypeName(type) switch
            {
                "int" or "integer" => int.Parse(value, CultureInfo.InvariantCulture),
                "bigint" => long.Parse(value, CultureInfo.InvariantCulture),
                "float" or "double" or "decimal" =>
                    double.Parse(value, CultureInfo.InvariantCulture),
                "bool" or "boolean" => ParseBool(value),
                "timestamp" or "datetime" => ParseGoTimestamp(value),
                "date" => ParseGoDate(value),
                _ => value,
            };
        }
        catch (FormatException)
        {
            // A malformed value must reach the database so the delivery fails
            // with its own evidence instead of being silently rewritten.
            return value;
        }
    }

    public static object? MySqlValue(string? type, string? value)
    {
        if (value is null) return null;
        try
        {
            return TypeName(type) switch
            {
                "int" or "integer" => int.Parse(value, CultureInfo.InvariantCulture),
                "bigint" => long.Parse(value, CultureInfo.InvariantCulture),
                "float" or "double" or "decimal" =>
                    double.Parse(value, CultureInfo.InvariantCulture),
                "bool" or "boolean" => ParseBool(value),
                "timestamp" or "datetime" => ParseGoTimestamp(value).DateTime,
                "date" => ParseGoDate(value),
                _ => value,
            };
        }
        catch (FormatException)
        {
            return value;
        }
    }

    /// <summary>SQL Server receives most values through NVARCHAR and lets the
    /// typed column convert them; booleans need an explicit 1/0.</summary>
    public static object? SqlServerValue(string? type, string? value)
    {
        if (value is null) return null;
        return TypeName(type) is "bool" or "boolean"
            ? (ParseBool(value) ? 1 : 0)
            : value;
    }

    /// <summary>Accept exactly Go's strconv.ParseBool set; an unrecognised
    /// value is an error, never a silent false. An unparseable value must not
    /// become a different business value in a shared production table.</summary>
    public static bool ParseBool(string value) => value.Trim() switch
    {
        "1" or "t" or "T" or "TRUE" or "true" or "True" => true,
        "0" or "f" or "F" or "FALSE" or "false" or "False" => false,
        _ => throw new FormatException($"value '{value}' is not a valid bool"),
    };

    // Go's collector accepts an explicit layout set. Require an ISO date or
    // timestamp with an explicit zone so host locale/time zone cannot alter
    // values written to shared production tables.
    public static DateOnly ParseGoDate(string value) =>
        DateOnly.ParseExact(value.Trim(), "yyyy-MM-dd",
            CultureInfo.InvariantCulture, DateTimeStyles.None);

    public static DateTimeOffset ParseGoTimestamp(string value) =>
        DateTimeOffset.ParseExact(value.Trim(),
            ["yyyy-MM-dd'T'HH:mm:ssK", "yyyy-MM-dd'T'HH:mm:ss.FFFFFFFK",
             "yyyy-MM-dd'T'HH:mm:ss", "yyyy-MM-dd'T'HH:mm:ss.FFFFFFF",
             "yyyy-MM-dd HH:mm:ss", "yyyy-MM-dd HH:mm:ss.FFFFFFF"],
            CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal);

    public static string Sqlite(string name) => $"\"{name.Replace("\"", "\"\"")}\"";
    public static string SqlServer(string name) => $"[{name.Replace("]", "]]")}]";
    public static string PostgreSql(string name) => $"\"{name.Replace("\"", "\"\"")}\"";
    public static string MySql(string name) => $"`{name.Replace("`", "``")}`";
}
