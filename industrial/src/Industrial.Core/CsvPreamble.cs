using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>The extracted key-value block plus a reader that still yields the
/// first CSV table line. Values are keyed by the mapped field name.</summary>
public sealed record CsvPreambleResult(
    IReadOnlyDictionary<string, string> Values,
    TextReader Remainder,
    int LinesRead,
    IReadOnlyList<string> MissingRequired);

/// <summary>Reads the optional key-value block that industrial exports put
/// before the table (工单号/设备/班次). The block is line-oriented: only the
/// first separator occurrence splits key and value, so paths and timestamps
/// remain intact. The first line that cannot be parsed is pushed back unchanged
/// and becomes the table header (or first data row in headerless mode), which is
/// what keeps a preamble from silently eating data.</summary>
public static class CsvPreamble
{
    public static readonly string[] DefaultSeparators = [":", "：", "=", "\t"];

    /// <summary>Accepts a contract record, the in-memory node config shape, a
    /// JsonObject/JsonElement, or a JSON string, so the reader, the trial parse
    /// and the persisted profile all go through one parser.</summary>
    public static FilePreambleOptions? From(object? raw)
    {
        switch (raw)
        {
            case null:
                return null;
            case FilePreambleOptions options:
                return options;
            case JsonElement element:
                return FromJson(element);
            case string text when text.TrimStart().StartsWith('{'):
            {
                using var document = JsonDocument.Parse(text);
                return FromJson(document.RootElement);
            }
            default:
            {
                var json = JsonSerializer.Serialize(raw, new JsonSerializerOptions(JsonSerializerDefaults.Web));
                using var document = JsonDocument.Parse(json);
                return FromJson(document.RootElement);
            }
        }
    }

    public static FilePreambleOptions? FromConfiguration(
        IReadOnlyDictionary<string, object?>? config) =>
        config is not null && config.TryGetValue("preamble", out var raw) ? From(raw) : null;

    /// <summary><paramref name="csvDelimiter"/> is ambiguous: a Tab- or
    /// colon-delimited CSV table row is shaped exactly like
    /// "key&lt;delimiter&gt;value". Such a separator is therefore accepted only
    /// for an explicitly mapped key and a line with exactly one occurrence,
    /// which keeps the table header from being consumed without disabling an
    /// operator-authored KV line. The caller has already normalized the
    /// delimiter to one character.</summary>
    public static async ValueTask<CsvPreambleResult> ReadAsync(
        TextReader reader,
        FilePreambleOptions? options,
        string commentPrefix,
        string? csvDelimiter = null,
        CancellationToken ct = default)
    {
        var empty = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        if (options is null || !options.Enabled)
            return new CsvPreambleResult(empty, reader, 0, []);

        var separators = (options.Separators is { Count: > 0 } configured
                ? configured
                : DefaultSeparators)
            .Where(separator => !string.IsNullOrEmpty(separator))
            .ToArray();
        var keyMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var (key, value) in options.KeyMap ?? new Dictionary<string, string>())
        {
            if (!string.IsNullOrWhiteSpace(key))
                keyMap[key.Trim()] = value?.Trim() ?? string.Empty;
        }
        var required = (options.Required ?? [])
            .Where(key => !string.IsNullOrWhiteSpace(key))
            .Select(key => key.Trim())
            .ToArray();
        var endPattern = string.IsNullOrWhiteSpace(options.EndPattern)
            ? null
            : new Regex(options.EndPattern, RegexOptions.CultureInvariant,
                TimeSpan.FromSeconds(1));

        var values = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        var prefix = new StringBuilder();
        var linesRead = 0;
        var sawPair = false;

        while (linesRead < Math.Max(1, options.MaxLines))
        {
            var line = await reader.ReadLineAsync(ct);
            if (line is null) break;
            linesRead++;

            var raw = line.TrimEnd('\r');
            var probe = raw.Trim();
            if (commentPrefix.Length > 0 &&
                probe.StartsWith(commentPrefix, StringComparison.Ordinal))
                probe = probe[commentPrefix.Length..].TrimStart();

            if (probe.Length == 0)
            {
                // Leading blank lines are ignored; a blank line after a pair is
                // the conventional end of the block and is consumed.
                if (sawPair) break;
                continue;
            }

            if (endPattern is not null && endPattern.IsMatch(probe))
                break; // explicit section terminator is consumed

            if (TryParse(probe, separators, keyMap, csvDelimiter, out var key, out var value))
            {
                sawPair = true;
                var target = keyMap.TryGetValue(key, out var mapped) ? mapped : key;
                if (target.Length == 0) continue;
                if (keyMap.Count == 0 || options.KeepUnmapped || keyMap.ContainsKey(key))
                    values[target] = value;
                continue;
            }

            // Not a pair: this is the first table line. Hand it back unchanged.
            prefix.Append(raw).Append('\n');
            break;
        }

        var missing = required
            .Where(key => !values.TryGetValue(key, out var value) || string.IsNullOrWhiteSpace(value))
            .ToArray();
        var remainder = prefix.Length == 0 ? reader : new PrependTextReader(prefix.ToString(), reader);
        return new CsvPreambleResult(values, remainder, linesRead, missing);
    }

    private static FilePreambleOptions FromJson(JsonElement root)
    {
        if (root.ValueKind != JsonValueKind.Object) return new FilePreambleOptions();
        var endPattern = Text(root, "endPattern");
        if (!string.IsNullOrWhiteSpace(endPattern))
        {
            try
            {
                _ = new Regex(endPattern, RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1));
            }
            catch (ArgumentException ex)
            {
                throw new InvalidOperationException(
                    $"preamble endPattern '{endPattern}' is invalid: {ex.Message}", ex);
            }
        }
        var separators = Strings(root, "separators");
        var required = Strings(root, "required");
        var keyMap = Map(root, "keyMap");
        return new FilePreambleOptions(
            Bool(root, "enabled"),
            Math.Clamp(Number(root, "maxLines", 20), 1, 1000),
            separators.Length == 0 ? null : separators,
            keyMap.Count == 0 ? null : keyMap,
            required.Length == 0 ? null : required,
            Bool(root, "keepUnmapped", true),
            string.IsNullOrWhiteSpace(endPattern) ? null : endPattern);
    }

    private static bool TryParse(
        string line,
        IReadOnlyList<string> separators,
        IReadOnlyDictionary<string, string> keyMap,
        string? csvDelimiter,
        out string key,
        out string value)
    {
        // The separator that occurs FIRST is the key separator. Trying the
        // configured order instead would split 采集时间：2026-12-03T07:00
        // on the colon inside the timestamp. If the earliest separator yields
        // a data-shaped left side, fall through to the next candidate, which
        // also covers a timestamp appearing before the real separator.
        var candidates = separators
            .Select(separator => (Separator: separator,
                Index: line.IndexOf(separator, StringComparison.Ordinal)))
            .Where(candidate => candidate.Index > 0)
            .OrderBy(candidate => candidate.Index)
            .ThenByDescending(candidate => candidate.Separator.Length);
        foreach (var (separator, index) in candidates)
        {
            var candidateKey = line[..index].Trim();
            var candidateValue = line[(index + separator.Length)..].Trim();
            if (!LooksLikeKey(candidateKey, keyMap)) continue;
            // A table row is shaped exactly like "key<delimiter>value" when
            // this separator is the CSV delimiter (or a comma, which is the
            // default table delimiter). Only an explicitly mapped key on a
            // line with exactly one occurrence may consume such a line; this
            // keeps Tab/colon headers intact while preserving operator-written
            // comma/tab KV lines.
            var ambiguous = separator == "," ||
                            (!string.IsNullOrEmpty(csvDelimiter) &&
                             string.Equals(separator, csvDelimiter, StringComparison.Ordinal));
            if (ambiguous)
            {
                if (!keyMap.ContainsKey(candidateKey)) continue;
                if (separator.Length != 1 ||
                    line.Count(character => character == separator[0]) != 1) continue;
            }
            key = candidateKey;
            value = Unquote(candidateValue);
            return true;
        }
        key = string.Empty;
        value = string.Empty;
        return false;
    }

    /// <summary>Rejects shapes that are almost certainly data rather than a
    /// label: paths, pure numbers, dates, and single ASCII letters (the "C" in
    /// "C:\data\file.csv"). Keys explicitly mapped by the operator always win.</summary>
    private static bool LooksLikeKey(string key, IReadOnlyDictionary<string, string> keyMap)
    {
        if (key.Length == 0 || key.Length > 64) return false;
        if (keyMap.ContainsKey(key)) return true;
        if (key.Contains('\\') || key.Contains('/')) return false;
        if (key.IndexOfAny([',', ';', '|']) >= 0) return false;
        // Data values such as timestamps and counts almost always start with a
        // digit; a label does not. This is the second guard (after the blank
        // line / first-non-pair stop) against swallowing the first table row.
        if (char.IsDigit(key[0])) return false;
        if (key.All(char.IsDigit)) return false;
        if (key.Length == 1 && char.IsAsciiLetter(key[0])) return false;
        return !DateTimeOffset.TryParse(key, CultureInfo.InvariantCulture,
            DateTimeStyles.None, out _);
    }

    private static string Unquote(string value)
    {
        if (value.Length >= 2 && value[0] == '"' && value[^1] == '"')
            return value[1..^1].Replace("\"\"", "\"", StringComparison.Ordinal);
        if (value.Length >= 2 && value[0] == '\'' && value[^1] == '\'')
            return value[1..^1];
        return value;
    }

    private static bool Bool(JsonElement root, string name, bool fallback = false)
    {
        if (!root.TryGetProperty(name, out var value)) return fallback;
        return value.ValueKind switch
        {
            JsonValueKind.True => true,
            JsonValueKind.False => false,
            JsonValueKind.String when bool.TryParse(value.GetString(), out var parsed) => parsed,
            _ => fallback,
        };
    }

    private static int Number(JsonElement root, string name, int fallback)
    {
        if (!root.TryGetProperty(name, out var value)) return fallback;
        return value.ValueKind switch
        {
            JsonValueKind.Number when value.TryGetInt32(out var parsed) => parsed,
            JsonValueKind.String when int.TryParse(value.GetString(), out var parsed) => parsed,
            _ => fallback,
        };
    }

    private static string? Text(JsonElement root, string name)
    {
        if (!root.TryGetProperty(name, out var value)) return null;
        return value.ValueKind == JsonValueKind.String ? value.GetString() : value.ToString();
    }

    private static string[] Strings(JsonElement root, string name)
    {
        if (!root.TryGetProperty(name, out var value) || value.ValueKind != JsonValueKind.Array)
            return [];
        return value.EnumerateArray()
            .Where(item => item.ValueKind == JsonValueKind.String)
            .Select(item => item.GetString() ?? string.Empty)
            .Where(item => item.Length > 0)
            .ToArray();
    }

    private static Dictionary<string, string> Map(JsonElement root, string name)
    {
        var result = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        if (!root.TryGetProperty(name, out var value) || value.ValueKind != JsonValueKind.Object)
            return result;
        foreach (var property in value.EnumerateObject())
        {
            if (string.IsNullOrWhiteSpace(property.Name)) continue;
            result[property.Name.Trim()] = property.Value.ValueKind == JsonValueKind.String
                ? property.Value.GetString()?.Trim() ?? string.Empty
                : property.Value.ToString();
        }
        return result;
    }

    /// <summary>Returns the buffered first table line, then delegates to the
    /// stream. Only one line is ever buffered, so large files stay streaming.</summary>
    private sealed class PrependTextReader(string prefix, TextReader inner) : TextReader
    {
        private int _index;

        public override int Peek() => _index < prefix.Length ? prefix[_index] : inner.Peek();

        public override int Read() => _index < prefix.Length ? prefix[_index++] : inner.Read();

        public override int Read(char[] buffer, int index, int count)
        {
            ArgumentNullException.ThrowIfNull(buffer);
            var copied = 0;
            while (copied < count && _index < prefix.Length)
                buffer[index + copied++] = prefix[_index++];
            if (copied < count)
                copied += inner.Read(buffer, index + copied, count - copied);
            return copied;
        }

        public override string? ReadLine()
        {
            if (_index >= prefix.Length) return inner.ReadLine();
            var newline = prefix.IndexOf('\n', _index);
            var line = newline < 0 ? prefix[_index..] : prefix[_index..newline];
            _index = newline < 0 ? prefix.Length : newline + 1;
            return line.TrimEnd('\r');
        }

        public override Task<int> ReadAsync(char[] buffer, int index, int count) =>
            Task.FromResult(Read(buffer, index, count));

        public override Task<string?> ReadLineAsync() =>
            Task.FromResult(ReadLine());
    }
}
