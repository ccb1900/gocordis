using System.Globalization;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>Oracle dialect helpers. Oracle folds unquoted identifiers to
/// uppercase and is case-sensitive for quoted ones, so every generated
/// identifier is quoted in uppercase — matching Go's oracle quoteIdent.</summary>
public static partial class SinkColumns
{
    public static string Oracle(string name) =>
        "\"" + name.Trim().ToUpperInvariant().Replace("\"", "\"\"") + "\"";

    public static string OracleType(string? type) => TypeName(type) switch
    {
        "int" or "integer" => "NUMBER(10)",
        "bigint" => "NUMBER(19)",
        "float" or "double" or "decimal" => "BINARY_DOUBLE",
        "bool" or "boolean" => "NUMBER(1)",
        "timestamp" or "datetime" => "TIMESTAMP",
        "date" => "DATE",
        _ => "VARCHAR2(2000 CHAR)",
    };

    /// <summary>Oracle has no BOOLEAN; bools bind as 1/0 NUMBER. Values arrive
    /// as sink text and are converted to the column's storage type so a type
    /// mismatch surfaces as database evidence, never as silent text.</summary>
    public static object? OracleValue(string? type, string? value)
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
                "bool" or "boolean" =>
                    value.Trim().Equals("true", StringComparison.OrdinalIgnoreCase) ||
                    value.Trim() == "1"
                        ? 1L
                        : 0L,
                "timestamp" or "datetime" => DateTime.Parse(
                    value, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
                "date" => DateTime.Parse(
                    value, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind),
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
}
