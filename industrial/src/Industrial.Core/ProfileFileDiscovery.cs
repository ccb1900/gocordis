using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>Shared discovery order for local and UNC sources. The profile's
/// date-directory/date-filename rules decide the business date BEFORE the
/// caller's date range is applied, so late files with stale mtimes remain
/// discoverable.</summary>
internal static class ProfileFileDiscovery
{
    public static readonly TimeSpan DefaultQuietPeriod = TimeSpan.FromMilliseconds(200);

    public static async ValueTask<IReadOnlyList<DiscoveredFile>> FindAsync(
        string root,
        string resourceId,
        Func<IReadOnlyList<string>>? extensions,
        SourceDateRange range,
        FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates,
        TimeSpan quietPeriod,
        Action<string>? afterQuietPeriod,
        CancellationToken ct = default) =>
        await FindAsync(root, resourceId, extensions, range, profile, businessDates, null,
            quietPeriod, afterQuietPeriod, ct);

    public static async ValueTask<IReadOnlyList<DiscoveredFile>> FindAsync(
        string root,
        string resourceId,
        Func<IReadOnlyList<string>>? extensions,
        SourceDateRange range,
        FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates,
        TimeZoneInfo? businessZone,
        TimeSpan quietPeriod,
        Action<string>? afterQuietPeriod,
        CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(root)) return [];
        if (File.Exists(root))
        {
            var parent = Path.GetDirectoryName(Path.GetFullPath(root)) ?? root;
            var date = FileProfileDiscovery.BusinessDateFor(root, parent, profile);
            var (sourceDate, instant) = SourceDates(date, root, businessZone);
            if (!Included(sourceDate, instant, businessDates, range)) return [];
            if (profile is not null && !FileProfileDiscovery.MatchesPath(profile, root, parent)) return [];
            var identity = await FileStability.CreateStableIdentityAsync(
                root, parent, resourceId, quietPeriod, afterQuietPeriod, ct);
            return identity is null
                ? []
                : [new DiscoveredFile(identity, root, sourceDate, resourceId)];
        }
        if (!Directory.Exists(root)) return [];

        var result = new List<DiscoveredFile>();
        foreach (var path in DiscoveredFilePatterns.Enumerate(root, extensions, ct))
        {
            var date = FileProfileDiscovery.BusinessDateFor(path, root, profile);
            var (sourceDate, instant) = SourceDates(date, path, businessZone);
            if (!Included(sourceDate, instant, businessDates, range)) continue;
            if (profile is not null && !FileProfileDiscovery.MatchesPath(profile, path, root)) continue;
            var identity = await FileStability.CreateStableIdentityAsync(
                path, root, resourceId, quietPeriod, afterQuietPeriod, ct);
            if (identity is null) continue;
            result.Add(new DiscoveredFile(identity, path, sourceDate, resourceId));
        }
        return result.OrderBy(file => file.SourceDate)
            .ThenBy(file => file.FullPath, StringComparer.Ordinal)
            .ToArray();
    }

    /// <summary>A file's business date and the instant a wall-clock range is
    /// measured against. A date encoded in the path is authoritative and its
    /// instant is the UTC midnight of that date. A dateless file belongs to the
    /// calendar day of its last write in the business zone (the UTC day when no
    /// zone is given), while its range instant stays the real write time, so a
    /// lookback window keeps selecting by when the file actually landed.</summary>
    internal static (DateTimeOffset SourceDate, DateTimeOffset Instant) SourceDates(
        DateOnly? pathDate, string path, TimeZoneInfo? businessZone)
    {
        if (pathDate is { } dated) return Midnight(dated);
        if (FileIdentityFactory.ParseSourceDate(Path.GetFileName(path)) is { } named) return (named, named);
        var written = new DateTimeOffset(new FileInfo(path).LastWriteTimeUtc);
        if (businessZone is null) return (written, written);
        var business = FileProfileDiscovery.BusinessDateOf(written, businessZone);
        return (new DateTimeOffset(business.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc)), written);
    }

    private static (DateTimeOffset SourceDate, DateTimeOffset Instant) Midnight(DateOnly date)
    {
        var instant = new DateTimeOffset(date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));
        return (instant, instant);
    }

    private static bool Included(
        DateTimeOffset sourceDate, DateTimeOffset instant,
        IReadOnlySet<DateOnly>? businessDates, SourceDateRange range)
    {
        if (businessDates is not null)
            return businessDates.Contains(DateOnly.FromDateTime(sourceDate.UtcDateTime));
        return instant >= range.FromInclusive && instant < range.ToExclusive;
    }
}
