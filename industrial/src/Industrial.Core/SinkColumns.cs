using System.Globalization;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace Industrial.Core;

/// <summary>Business fields become real target columns. The record identity
/// columns are fixed metadata; a legacy payload column is never populated with
/// record data again.</summary>
internal static class SinkColumns
{
    private static readonly HashSet<string> Reserved = new(StringComparer.OrdinalIgnoreCase)
    {
        "record_id", "record_time", "source_identity", "payload", "payloadjson",
    };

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

    public static string Sqlite(string name) => $"\"{name.Replace("\"", "\"\"")}\"";
    public static string SqlServer(string name) => $"[{name.Replace("]", "]]")}]";
    public static string PostgreSql(string name) => $"\"{name.Replace("\"", "\"\"")}\"";
    public static string MySql(string name) => $"`{name.Replace("`", "``")}`";
}
