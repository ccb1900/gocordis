using System.Globalization;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>The operator-tunable parameters of a binding, checked where the
/// value is typed in (create, save, CSV import, configuration package). The
/// planner enforces the same bounds when a binding runs; this only moves the
/// report from an unattended 02:00 run to the operator's screen.</summary>
public static class BindingParameterRules
{
    /// <summary>Identity and derived values owned by the binding or its
    /// profile. A run parameter never shadows them, case-insensitively.</summary>
    private static readonly HashSet<string> Reserved = new(StringComparer.OrdinalIgnoreCase)
    {
        "Binding", "Machine", "Profile", "FileProfile", "SourceResource",
        "BusinessDate", "BusinessTimeZone", "BusinessDates", "FileNamePattern",
        "Format", "Delimiter", "HasHeader", "Encoding", "Mapping", "Required",
    };

    public static IReadOnlyList<string> Validate(
        IReadOnlyDictionary<string, object?>? parameters)
    {
        if (parameters is null) return [];
        var problems = new List<string>();
        foreach (var (key, value) in parameters)
        {
            var text = value?.ToString() ?? string.Empty;
            if (Reserved.Contains(key) || IsNumberedTarget(key))
            {
                problems.Add($"parameter '{key}' is set by the binding itself and cannot be overridden");
            }
            else if (string.Equals(key, "catchUpDays", StringComparison.OrdinalIgnoreCase))
            {
                if (!IsInteger(text, out var days) || days < 0 ||
                    days > BusinessDatePlanner.MaxExplicitHistoryDays)
                    problems.Add(
                        $"catchUpDays must be an integer between 0 and " +
                        $"{BusinessDatePlanner.MaxExplicitHistoryDays}; got '{text}'");
            }
            else if (string.Equals(key, "lateProbeDays", StringComparison.OrdinalIgnoreCase))
            {
                if (!IsInteger(text, out var days) || days < 1 ||
                    days > BusinessDatePlanner.MaxExplicitHistoryDays)
                    problems.Add(
                        $"lateProbeDays must be an integer between 1 and " +
                        $"{BusinessDatePlanner.MaxExplicitHistoryDays}; got '{text}'");
            }
            else if (string.Equals(key, "timezone", StringComparison.OrdinalIgnoreCase))
            {
                if (!string.IsNullOrWhiteSpace(text) &&
                    !TimeZoneInfo.TryFindSystemTimeZoneById(text, out _))
                    problems.Add(
                        $"unknown timezone '{text}'; use an IANA id such as 'Asia/Shanghai'");
            }
        }
        return problems;
    }

    /// <summary>Throws one message naming every problem, so an operator fixes
    /// a form in a single round trip.</summary>
    public static void EnsureValid(
        IReadOnlyDictionary<string, object?>? parameters, string where)
    {
        var problems = Validate(parameters);
        if (problems.Count > 0)
            throw new InvalidOperationException($"{where}: {string.Join("; ", problems)}");
    }

    private static bool IsNumberedTarget(string key) =>
        key.StartsWith("TargetResource", StringComparison.OrdinalIgnoreCase) &&
        key.Length > "TargetResource".Length &&
        key["TargetResource".Length..].All(char.IsDigit);

    private static bool IsInteger(string text, out int value) =>
        int.TryParse(text.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out value);
}
