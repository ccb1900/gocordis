using FluentFTP;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>FTP source. Remote files are downloaded into a local cache and then
/// use the SAME identity, snapshot, stage and ledger pipeline as local files.
/// No second execution or delivery mechanism is introduced.</summary>
public sealed class FtpFileSource : IFileSource
{
    private static readonly TimeSpan DownloadQuietPeriod = TimeSpan.FromMilliseconds(200);

    private readonly IResourceRegistry _resources;
    private readonly ICredentialVault _vault;
    private readonly Func<IReadOnlyList<string>>? _extensions;

    public FtpFileSource(
        IResourceRegistry resources, ICredentialVault vault,
        Func<IReadOnlyList<string>>? extensions = null)
    {
        _resources = resources;
        _vault = vault;
        _extensions = extensions;
    }

    public ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, CancellationToken ct = default) =>
        DiscoverAsync(resourceId, range, null, null, ct);

    public ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, CancellationToken ct = default) =>
        DiscoverAsync(resourceId, range, profile, businessDates, null, ct);

    public async ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, TimeZoneInfo? businessZone, CancellationToken ct = default)
    {
        var resource = await _resources.GetAsync(resourceId, ct)
                       ?? throw new InvalidOperationException($"resource '{resourceId}' not found");
        var (user, password) = await ResourceConnection.CredentialsAsync(resource, _vault, ct);
        var (client, remoteRoot, cacheRoot, extensions) = Connect(resource, user, password, profile);
        try
        {
            await client.Connect(ct);
            var listing = await client.GetListing(remoteRoot, ct);
            var candidates = new List<(FtpListItem Item, DateTimeOffset SourceDate, string Relative)>();
            foreach (var item in listing.Where(entry => entry.Type == FtpObjectType.File))
            {
                var extension = Path.GetExtension(item.Name);
                if (!extensions.Contains(extension, StringComparer.OrdinalIgnoreCase)) continue;
                var relative = item.FullName.TrimStart('/').Replace('\\', '/');
                var date = FileProfileDiscovery.BusinessDateFor(item.FullName, remoteRoot, profile);
                var written = new DateTimeOffset(item.Modified.ToUniversalTime());
                var sourceDate = date.HasValue
                    ? new DateTimeOffset(date.Value.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc))
                    : businessZone is null
                        ? written
                        : new DateTimeOffset(FileProfileDiscovery.BusinessDateOf(written, businessZone)
                            .ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));
                if (!Included(sourceDate, written, businessDates, range)) continue;
                if (profile is not null &&
                    !FileProfileDiscovery.MatchesPath(profile, item.FullName, remoteRoot)) continue;
                candidates.Add((item, sourceDate, relative));
            }
            if (candidates.Count == 0) return [];

            var files = new List<DiscoveredFile>();
            var downloaded = new List<(FtpListItem Item, DateTimeOffset SourceDate, string Relative, string LocalPath)>();
            foreach (var (item, sourceDate, relative) in candidates)
            {
                var localPath = CachePath(cacheRoot, relative);
                Directory.CreateDirectory(Path.GetDirectoryName(localPath)!);
                var partial = localPath + ".partial-" + Guid.NewGuid().ToString("N");
                try
                {
                    // Always re-download: a remote file replaced with the same
                    // name/mtime/size must not reuse stale cached bytes.
                    await client.DownloadFile(partial, item.FullName,
                        FtpLocalExists.Overwrite, FtpVerify.None, null, ct);
                    File.Move(partial, localPath, overwrite: true);
                }
                finally
                {
                    if (File.Exists(partial)) File.Delete(partial);
                }
                downloaded.Add((item, sourceDate, relative, localPath));
            }

            // A local quiet period only observes the FINISHED copy; it says
            // nothing about the remote file. Re-read the directory once after
            // the downloads: a size or timestamp that moved means the producer
            // was still uploading, so this pass drops the file instead of
            // freezing a truncated copy under a stable identity. The business
            // date stays NoData and is re-probed on a later run.
            var latest = (await client.GetListing(remoteRoot, ct))
                .Where(entry => entry.Type == FtpObjectType.File)
                .ToDictionary(entry => entry.FullName, entry => entry, StringComparer.Ordinal);
            foreach (var (item, sourceDate, relative, localPath) in downloaded)
            {
                if (!latest.TryGetValue(item.FullName, out var current) ||
                    current.Size != item.Size || current.Modified != item.Modified)
                {
                    if (File.Exists(localPath)) File.Delete(localPath);
                    continue;
                }
                if (!await FileStability.IsStableAsync(localPath, DownloadQuietPeriod, ct)) continue;

                var identity = FileIdentityFactory.Create(localPath, cacheRoot, resource.Id, sourceDate);
                identity = identity with
                {
                    RelativePath = relative,
                    Key = $"{resource.Id}|{relative}|{identity.Length}|{identity.ContentHash}",
                };
                files.Add(new DiscoveredFile(identity, localPath, sourceDate, resource.Id));
            }
            return files.OrderBy(file => file.SourceDate)
                .ThenBy(file => file.Identity.RelativePath, StringComparer.Ordinal)
                .ToArray();
        }
        finally
        {
            try
            {
                if (client.IsConnected) await client.Disconnect(ct);
            }
            finally
            {
                await client.DisposeAsync();
            }
        }
    }

    public ValueTask<bool> IsStableAsync(
        DiscoveredFile file, TimeSpan quietPeriod, CancellationToken ct = default) =>
        FileStability.IsStableAsync(file.FullPath, quietPeriod, ct);

    public static async ValueTask<ResourceTestResult> TestConnectionAsync(
        ResourceDefinition resource, ICredentialVault vault, CancellationToken ct = default)
    {
        try
        {
            var (user, password) = await ResourceConnection.CredentialsAsync(resource, vault, ct);
            var (client, _, _, _) = Connect(resource, user, password, null);
            try
            {
                await client.Connect(ct);
                return client.IsConnected
                    ? new ResourceTestResult(true, "FTP 连接成功")
                    : new ResourceTestResult(false, "FTP 连接未建立");
            }
            finally
            {
                try
                {
                    if (client.IsConnected) await client.Disconnect(ct);
                }
                finally
                {
                    await client.DisposeAsync();
                }
            }
        }
        catch (OperationCanceledException) { throw; }
        catch (Exception ex)
        {
            // Driver messages can contain host/user details; keep the user-facing
            // result classified like every other resource test.
            return new ResourceTestResult(false, $"FTP 连接失败：{ex.GetType().Name}");
        }
    }

    private static (AsyncFtpClient Client, string RemoteRoot, string CacheRoot,
        IReadOnlyList<string> Extensions) Connect(
            ResourceDefinition resource, string user, string password,
            FileProfileDefinition? profile)
    {
        var host = ResourceConnection.Require(resource, "host", "server");
        var encryption = ResourceConnection.Value(resource, "encryption") ?? "explicit";
        var defaultPort = encryption.Equals("implicit", StringComparison.OrdinalIgnoreCase) ? 990 : 21;
        var port = int.TryParse(ResourceConnection.Value(resource, "port"), out var parsed)
            ? parsed
            : defaultPort;
        var remoteRoot = ResourceConnection.Value(resource, "root", "directory") ?? "/";
        var cacheRoot = ResourceConnection.Value(resource, "cacheRoot") ??
                        Path.Combine(Path.GetTempPath(), "gocordis-ftp", resource.Id);
        Directory.CreateDirectory(cacheRoot);

        var mode = encryption.ToLowerInvariant() switch
        {
            "none" => FtpEncryptionMode.None,
            "implicit" => FtpEncryptionMode.Implicit,
            _ => FtpEncryptionMode.Explicit,
        };
        var allowInvalid = string.Equals(
            ResourceConnection.Value(resource, "allowInvalidCertificate"),
            "true", StringComparison.OrdinalIgnoreCase);
        var client = new AsyncFtpClient(host, user, password, port)
        {
            Config = new FtpConfig
            {
                EncryptionMode = mode,
                ValidateAnyCertificate = allowInvalid,
            },
        };
        return (client, remoteRoot, cacheRoot, FileProfileDiscovery.ExtensionsFor(profile, null));
    }

    private static string CachePath(string cacheRoot, string relative)
    {
        var segments = relative.Split('/', StringSplitOptions.RemoveEmptyEntries)
            .Select(segment => segment.Replace('\\', '_').Replace(':', '_'))
            .Where(segment => segment.Length > 0 && segment is not ("." or ".."))
            .ToArray();
        return segments.Length == 0
            ? Path.Combine(cacheRoot, "file")
            : Path.Combine(new[] { cacheRoot }.Concat(segments).ToArray());
    }

    private static bool Included(
        DateTimeOffset sourceDate, DateTimeOffset written,
        IReadOnlySet<DateOnly>? businessDates, SourceDateRange range) =>
        businessDates is not null
            ? businessDates.Contains(DateOnly.FromDateTime(sourceDate.UtcDateTime))
            : written >= range.FromInclusive && written < range.ToExclusive;
}
