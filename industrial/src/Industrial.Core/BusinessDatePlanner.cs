using System.Globalization;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>Industrial business-date recovery planning. This is deliberately
/// separate from cron-fire catch-up: a fired schedule is not proof that a
/// business date was collected. Known incomplete dates are always retried;
/// terminal dates are never silently re-collected; gaps up to the last
/// completed business date are synthesized within an explicit bound.
/// </summary>
public static class BusinessDatePlanner
{
    /// <summary>Normal catch-up window used by unattended (automatic) runs.</summary>
    public const int DefaultCatchUpDays = 30;

    /// <summary>Unattended runs never widen the normal window.</summary>
    public const int MaxAutomaticCatchUpDays = 30;

    /// <summary>Hard ceiling for an explicit manual history backfill.</summary>
    public const int MaxExplicitHistoryDays = 366;

    /// <summary>A NoData day stays re-probeable for this window because upstream
    /// producers can write yesterday's file late. After the window it becomes
    /// terminal and requires an explicit reopen.</summary>
    public const int DefaultLateProbeDays = 30;

    /// <summary>Delay before an AUTOMATIC run retries a business date whose last
    /// attempt failed. It doubles per attempt and is capped at one day, so a
    /// permanently failing file is re-tried a falling number of times instead
    /// of on every tick, while a target that was down for a few minutes is
    /// retried soon. A manual run is an explicit operator decision and never
    /// waits.</summary>
    public static readonly TimeSpan FailedRetryInitialDelay = TimeSpan.FromMinutes(5);

    public static readonly TimeSpan FailedRetryMaxDelay = TimeSpan.FromDays(1);

    public static TimeSpan FailedRetryDelay(int attempts)
    {
        var exponent = Math.Clamp(attempts, 1, 16) - 1;
        var minutes = FailedRetryInitialDelay.TotalMinutes * Math.Pow(2, exponent);
        return TimeSpan.FromMinutes(Math.Min(minutes, FailedRetryMaxDelay.TotalMinutes));
    }

    /// <summary>Resolves the business timezone of a binding. An explicitly
    /// configured but unknown id is rejected so a typo cannot silently move
    /// the business-date boundary. Without configuration the deployment
    /// default applies, and a deployment without one uses the host's own
    /// zone: on a plant PC "yesterday" and a cron hour mean local time.</summary>
    public static TimeZoneInfo ResolveBusinessZone(
        IReadOnlyDictionary<string, object?>? triggerConfig,
        IReadOnlyDictionary<string, object?>? parameters = null,
        TimeZoneInfo? defaultZone = null)
    {
        if (TryResolveBusinessZone(triggerConfig, parameters, defaultZone, out var zone, out var error))
            return zone;
        throw new InvalidOperationException(error);
    }

    /// <summary>Non-throwing form for loops that list many workflows: one
    /// misspelled timezone must not hide the status of the others.</summary>
    public static bool TryResolveBusinessZone(
        IReadOnlyDictionary<string, object?>? triggerConfig,
        IReadOnlyDictionary<string, object?>? parameters,
        TimeZoneInfo? defaultZone,
        out TimeZoneInfo zone,
        out string? error)
    {
        object? configured = null;
        if (triggerConfig?.TryGetValue("timezone", out var triggerZone) == true)
        {
            configured = triggerZone;
        }

        if ((configured is null || string.IsNullOrWhiteSpace(configured.ToString())) &&
            parameters?.TryGetValue("timezone", out var parameterZone) == true)
        {
            configured = parameterZone;
        }

        var id = configured?.ToString();
        if (string.IsNullOrWhiteSpace(id))
        {
            zone = defaultZone ?? TimeZoneInfo.Local;
            error = null;
            return true;
        }
        if (TimeZoneInfo.TryFindSystemTimeZoneById(id!, out var found))
        {
            zone = found;
            error = null;
            return true;
        }
        zone = defaultZone ?? TimeZoneInfo.Local;
        error = $"unknown business timezone '{id}'";
        return false;
    }

    /// <summary>The deployment-wide default business timezone (service config
    /// key <c>timezone</c>, or <c>GOCORDIS_INDUSTRIAL_TIMEZONE</c>). An unset
    /// default is the host's zone; a misspelled one is a configuration error.</summary>
    public static TimeZoneInfo DeploymentDefaultZone(string? configured)
    {
        if (string.IsNullOrWhiteSpace(configured)) return TimeZoneInfo.Local;
        if (TimeZoneInfo.TryFindSystemTimeZoneById(configured.Trim(), out var zone)) return zone;
        throw new InvalidOperationException(
            $"unknown default business timezone '{configured}'; use an IANA id such as 'Asia/Shanghai'");
    }

    /// <summary>The last business date whose production window is closed. A
    /// binding never targets its local "today": production is still writing it.
    /// The default policy is yesterday in the binding's own business timezone.
    /// </summary>
    public static DateOnly LastCompletedBusinessDate(
        TimeZoneInfo zone, DateTimeOffset? now = null)
    {
        var local = TimeZoneInfo.ConvertTime(now ?? DateTimeOffset.UtcNow, zone);
        return DateOnly.FromDateTime(local.DateTime).AddDays(-1);
    }

    /// <summary>Parses the manual-only businessDate/date override. Returns false
    /// for absent values and rejects non-empty values that are not a calendar
    /// date, so a malformed override cannot be mistaken for "no override".</summary>
    public static bool TryParseOverride(object? raw, out DateOnly date)
    {
        date = default;
        var text = raw switch
        {
            null => null,
            string value => value,
            System.Text.Json.Nodes.JsonValue value
                when value.TryGetValue<string>(out var jsonText) => jsonText,
            _ => raw.ToString(),
        };
        if (string.IsNullOrWhiteSpace(text)) return false;
        if (!DateOnly.TryParseExact(text!.Trim(), "yyyy-MM-dd",
                CultureInfo.InvariantCulture, DateTimeStyles.None, out date))
        {
            throw new InvalidOperationException(
                $"businessDate must use yyyy-MM-dd; got '{text}'");
        }
        return true;
    }

    /// <summary>Plans the business dates of one run. <paramref name="catchUpDays"/>
    /// is the window ending at <paramref name="target"/> and always includes the
    /// target itself: 0 and 1 both mean "no catch-up beyond the target", never
    /// "nothing on the first deployment" and never "everything since the last
    /// success". With <paramref name="deferFailedRetries"/> a date whose last
    /// attempt failed waits for <see cref="FailedRetryDelay"/>; an operator's
    /// manual run passes false and retries at once.</summary>
    public static IReadOnlyList<DateOnly> Plan(
        IReadOnlyList<CollectionDateState> dates,
        string bindingId,
        DateOnly target,
        int catchUpDays,
        DateTimeOffset? now = null,
        int? lateProbeDays = null,
        bool deferFailedRetries = false)
    {
        if (catchUpDays < 0) throw new ArgumentOutOfRangeException(nameof(catchUpDays));
        var moment = now ?? DateTimeOffset.UtcNow;
        var window = Math.Max(1, lateProbeDays ?? DefaultLateProbeDays);
        var lateStart = target.AddDays(-(window - 1));
        var relevant = dates.Where(date => string.Equals(date.BindingId, bindingId, StringComparison.Ordinal)
                                          && date.BusinessDate <= target).ToArray();
        var planned = new SortedSet<DateOnly>();
        foreach (var date in relevant.Where(date =>
                     IsIncomplete(date, moment, lateStart) &&
                     !(deferFailedRetries && IsDeferred(date, moment))))
            planned.Add(date.BusinessDate);

        // Only a real collection is a gap anchor. NoData and Maintenance are
        // auditable terminal-expected rows: they stop daily retry storms and
        // can be reopened explicitly when a late/corrected file appears.
        var terminal = relevant
            .Where(date => date.Status == CollectionDateStatus.Succeeded)
            .OrderByDescending(date => date.BusinessDate)
            .FirstOrDefault();
        var start = terminal is null ? target : terminal.BusinessDate.AddDays(1);
        var earliest = target.AddDays(-Math.Max(0, catchUpDays - 1));
        if (terminal is null || start < earliest) start = earliest;

        for (var date = start; date <= target; date = date.AddDays(1))
        {
            var row = relevant.FirstOrDefault(row => row.BusinessDate == date);
            if (row is not null && (IsTerminalExpected(row, date, lateStart) ||
                                    (deferFailedRetries && IsDeferred(row, moment))))
                continue;
            planned.Add(date);
        }
        return planned.ToArray();
    }

    /// <summary>Maintenance is terminal. NoData is re-probeable only inside the
    /// late-file window; outside it a row is terminal until reopened.</summary>
    private static bool IsTerminalExpected(CollectionDateState row, DateOnly date, DateOnly lateStart) =>
        row.Status == CollectionDateStatus.Maintenance ||
        (row.Status == CollectionDateStatus.NoData && date < lateStart);

    private static bool IsIncomplete(CollectionDateState date, DateTimeOffset now, DateOnly lateStart) =>
        date.Status switch
        {
            CollectionDateStatus.Pending => true,
            CollectionDateStatus.NoData => date.BusinessDate >= lateStart,
            CollectionDateStatus.Failed => true,
            CollectionDateStatus.Interrupted => true,
            CollectionDateStatus.Running => date.LeaseExpiresAt is null || date.LeaseExpiresAt <= now,
            _ => false,
        };

    /// <summary>A failed attempt is retried by automatic runs only after its
    /// backoff. An interruption (a stopped host) is infrastructure, not a
    /// failing file, and a row without a timestamp keeps the old behaviour.</summary>
    private static bool IsDeferred(CollectionDateState date, DateTimeOffset now) =>
        date.Status == CollectionDateStatus.Failed && date.UpdatedAt is { } updated &&
        now < updated.Add(FailedRetryDelay(date.Attempts));
}
