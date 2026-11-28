using FluentFTP;
using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>FTP source. Remote files are downloaded into a local cache and then
/// use the SAME identity, snapshot, stage and ledger pipeline as local files.
/// No second execution or delivery mechanism is introduced.</summary>
public sealed class FtpFileSource : IFileSource
{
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

    public async ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, CancellationToken ct = default)
    {
        var resource = await _resources.GetAsync(resourceId, ct)
                       ?? throw new InvalidOperationException($"resource '{resourceId}' not found");
        var (user, password) = await ResourceConnection.CredentialsAsync(resource, _vault, ct);
        var (client, remoteRoot, cacheRoot, extensions) = Connect(resource, user, password, profile, ct);
        await client.Connect(ct);
        try
        {
            var listing = await client.GetListing(remoteRoot, ct);
            var files = new List<DiscoveredFile>();
            foreach (var item in listing.Where(entry => entry.Type == FtpObjectType.File))
            {
                var extension = Path.GetExtension(item.Name);
                if (!extensions.Contains(extension, StringComparer.OrdinalIgnoreCase)) continue;
                var relative = item.FullName.TrimStart('/').Replace('\\', '/');
                var date = FileProfileDiscovery.BusinessDateFor(item.FullName, remoteRoot, profile);
                var sourceDate = date.HasValue
                    ? date.Value.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc)
                    : item.Modified.ToUniversalTime();
                if (!Included(sourceDate, businessDates, range)) continue;
                if (profile is not null &&
                    !FileProfileDiscovery.MatchesPath(profile, item.FullName, remoteRoot)) continue;

                var localName = $"{Path.GetFileNameWithoutExtension(item.Name)}-" +
                                $"{item.Modified.ToUniversalTime().Ticks}-{item.Size}{extension}";
                var localPath = Path.Combine(cacheRoot, localName);
                if (!File.Exists(localPath))
                {
                    await client.DownloadFile(localPath, item.FullName,
                        FtpLocalExists.Overwrite, FtpVerify.None, null, ct);
                }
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
            if (client.IsConnected) await client.Disconnect(ct);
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
            var (client, _, _, _) = Connect(resource, user, password, null, ct);
            await client.Connect(ct);
            try
            {
                return client.IsConnected
                    ? new ResourceTestResult(true, "FTP 连接成功")
                    : new ResourceTestResult(false, "FTP 连接未建立");
            }
            finally
            {
                if (client.IsConnected) await client.Disconnect(ct);
            }
        }
        catch (Exception ex)
        {
            return new ResourceTestResult(false, ex.Message);
        }
    }

    private static (AsyncFtpClient Client, string RemoteRoot, string CacheRoot,
        IReadOnlyList<string> Extensions) Connect(
            ResourceDefinition resource, string user, string password,
            FileProfileDefinition? profile, CancellationToken ct)
    {
        var host = ResourceConnection.Require(resource, "host", "server");
        var portRaw = ResourceConnection.Value(resource, "port");
        var port = int.TryParse(portRaw, out var parsedPort) ? parsedPort : 21;
        var remoteRoot = ResourceConnection.Value(resource, "root", "directory") ?? "/";
        var cacheRoot = ResourceConnection.Value(resource, "cacheRoot") ??
                        Path.Combine(Path.GetTempPath(), "gocordis-ftp", resource.Id);
        Directory.CreateDirectory(cacheRoot);
        var client = new AsyncFtpClient(host, user, password, port)
        {
            Config = new FtpConfig
            {
                EncryptionMode = string.Equals(
                    ResourceConnection.Value(resource, "encryption"), "explicit",
                    StringComparison.OrdinalIgnoreCase)
                    ? FtpEncryptionMode.Explicit
                    : FtpEncryptionMode.None,
                ValidateAnyCertificate = true,
            },
        };
        var extensions = FileProfileDiscovery.ExtensionsFor(profile, null);
        return (client, remoteRoot, cacheRoot, extensions);
    }

    private static bool Included(
        DateTimeOffset sourceDate, IReadOnlySet<DateOnly>? businessDates, SourceDateRange range) =>
        businessDates is not null
            ? businessDates.Contains(DateOnly.FromDateTime(sourceDate.UtcDateTime))
            : sourceDate >= range.FromInclusive && sourceDate < range.ToExclusive;
}
