using System.Text.Json;
using NuGet.Versioning;

namespace Gocordis.Packaging;

public sealed record InstalledPlugin(PluginPackageManifest Manifest, string InstallPath)
{
    public string Id => Manifest.Id;
    public string Version => Manifest.Version;
}

internal sealed record StoreState(List<InstalledPlugin> Plugins)
{
    public static StoreState Empty() => new([]);
}

internal sealed record DirectoryMove(string Source, string Backup);

/// <summary>
/// Directory-backed plugin store. Installation is serialized; every mutation
/// uses staging + backup directories so a failed commit restores both bytes
/// and lock state.
/// </summary>
public sealed class PluginStore
{
    private static readonly JsonSerializerOptions JsonOptions = new() { WriteIndented = true };
    private static readonly StringComparison PathComparison =
        OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

    private readonly SemaphoreSlim _gate = new(1, 1);
    private readonly string _root;
    private readonly string _hostVersion;

    public PluginStore(string root, string hostVersion)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(root);
        _root = Path.GetFullPath(root);
        _hostVersion = hostVersion;
        Directory.CreateDirectory(_root);
    }

    public string Root => _root;
    public string HostVersion => _hostVersion;

    public async Task<IReadOnlyList<InstalledPlugin>> ListAsync(CancellationToken cancellationToken = default)
    {
        await _gate.WaitAsync(cancellationToken);
        try
        {
            var state = await ReadStateAsync(cancellationToken);
            return state.Plugins.OrderBy(p => p.Id, StringComparer.Ordinal)
                .ThenBy(p => NuGetVersion.Parse(p.Version)).ToArray();
        }
        finally
        {
            _gate.Release();
        }
    }

    public async Task<InstalledPlugin?> ResolveAsync(
        string id, string versionRange, CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(id);
        var range = VersionRange.Parse(versionRange);
        return (await ListAsync(cancellationToken))
            .Where(p => string.Equals(p.Id, id, StringComparison.Ordinal) && range.Satisfies(NuGetVersion.Parse(p.Version)))
            .OrderByDescending(p => NuGetVersion.Parse(p.Version))
            .FirstOrDefault();
    }

    public async Task<PluginStoreResult> InstallAsync(
        string packagePath,
        CancellationToken cancellationToken = default,
        PluginTrustPolicy? trust = null) =>
        await InstallCoreAsync(packagePath, upgrade: false, cancellationToken, trust);

    public async Task<PluginStoreResult> UpgradeAsync(
        string packagePath,
        CancellationToken cancellationToken = default,
        PluginTrustPolicy? trust = null) =>
        await InstallCoreAsync(packagePath, upgrade: true, cancellationToken, trust);

    public Task<PluginStoreResult> UninstallAsync(
        string id, string? version = null, CancellationToken cancellationToken = default) =>
        UninstallCoreAsync(id, version, cancellationToken, exactOnly: false, skipDependents: false);

    /// <summary>
    /// Compensation-only inverse: removes one exact version without repeating
    /// the forward dependency check that rejected the original mutation.
    /// </summary>
    internal Task<PluginStoreResult> UninstallExactAsync(
        string id, string version, CancellationToken cancellationToken = default) =>
        UninstallCoreAsync(id, version, cancellationToken, exactOnly: true, skipDependents: true);

    private async Task<PluginStoreResult> UninstallCoreAsync(
        string id,
        string? version,
        CancellationToken cancellationToken,
        bool exactOnly,
        bool skipDependents)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(id);
        await _gate.WaitAsync(cancellationToken);
        try
        {
            var state = await ReadStateAsync(cancellationToken);
            var candidates = state.Plugins.Where(p =>
                string.Equals(p.Id, id, StringComparison.Ordinal)).ToArray();
            InstalledPlugin[] targets;
            if (version is null)
            {
                targets = candidates;
            }
            else
            {
                // Exact versions keep their old semantics; the UI also sends the
                // declaration's version range, which is resolved here instead.
                var exact = candidates.Where(p =>
                    string.Equals(p.Version, version, StringComparison.Ordinal)).ToArray();
                if (exact.Length > 0)
                {
                    targets = exact;
                }
                else if (!exactOnly && VersionRange.TryParse(version, out var range))
                {
                    targets = candidates.Where(p =>
                        NuGetVersion.TryParse(p.Version, out var parsed) && range.Satisfies(parsed)).ToArray();
                }
                else
                {
                    targets = [];
                }
            }

            if (targets.Length == 0)
            {
                return new PluginStoreResult([]);
            }

            // Dependents are still satisfied when another installed version of the
            // same plugin remains within their declared range. Compensation skips
            // this forward check so an inverse can always remove what it added.
            if (!skipDependents)
            {
                var survivors = state.Plugins.Where(p =>
                    !targets.Contains(p) && string.Equals(p.Id, id, StringComparison.Ordinal)).ToArray();
                // ONE reverse-dependency algorithm for upgrade and uninstall.
                var dependents = PluginDependencyPlanner.FindUnsatisfiedDependents(
                    state.Plugins,
                    id,
                    targets.Select(p => NuGetVersion.Parse(p.Version)).ToArray(),
                    survivors.Select(p => NuGetVersion.Parse(p.Version)).ToArray());
                if (dependents.Count > 0)
                {
                    throw new InvalidOperationException(
                        $"cannot uninstall '{id}': required by {string.Join(", ", dependents)}");
                }
            }

            var backup = await ReadLockBytesAsync(cancellationToken);
            var transaction = Guid.NewGuid().ToString("N");
            var backupRoot = EnsureUnderRoot(_root, ".staging", transaction + "-backup");
            Directory.CreateDirectory(backupRoot);
            var moves = new List<DirectoryMove>();

            try
            {
                for (var i = 0; i < targets.Length; i++)
                {
                    var source = EnsureUnderRoot(_root, targets[i].Id, targets[i].Version);
                    var destination = Path.Combine(backupRoot, i.ToString());
                    if (Directory.Exists(source))
                    {
                        Directory.Move(source, destination);
                        moves.Add(new DirectoryMove(source, destination));
                    }

                    state.Plugins.Remove(targets[i]);
                }

                await WriteStateAsync(state, cancellationToken);
                Directory.Delete(backupRoot, recursive: true);
                foreach (var source in moves.Select(move => move.Source).Distinct(StringComparer.Ordinal))
                {
                    SafeDeleteEmptyParent(Path.GetDirectoryName(source));
                }
                return new PluginStoreResult(targets
                    .Select(p => new PluginChange(PluginChangeKind.Removed, p.Id, p.Version)).ToArray());
            }
            catch
            {
                RestoreDirectories(moves);
                SafeDeleteDirectory(backupRoot);
                await WriteLockBytesAsync(backup, CancellationToken.None);
                throw;
            }
        }
        finally
        {
            _gate.Release();
        }
    }

    private async Task<PluginStoreResult> InstallCoreAsync(
        string packagePath, bool upgrade, CancellationToken cancellationToken,
        PluginTrustPolicy? trust = null)
    {
        var content = await PluginPackageReader.ReadAsync(packagePath, _hostVersion, cancellationToken);
        if (trust?.RequireSignature == true)
        {
            var keys = trust.TrustedPublicKeys;
            if (keys is null || keys.Count == 0 || keys.Any(string.IsNullOrWhiteSpace))
            {
                throw new InvalidPluginPackageException(
                    "trust policy requires a signature but no trusted public key was pinned");
            }

            if (content.Signature is null)
            {
                throw new InvalidPluginPackageException(
                    $"package '{content.Manifest.Id}' is unsigned and trust policy requires a signature");
            }

            var accepted = false;
            foreach (var key in keys)
            {
                try
                {
                    await PluginPackageSigner.VerifyAsync(packagePath, key, cancellationToken);
                    accepted = true;
                    break;
                }
                catch (Exception ex) when (ex is InvalidPluginPackageException or PackageSignatureException)
                {
                }
            }

            if (!accepted)
            {
                throw new InvalidPluginPackageException(
                    $"package '{content.Manifest.Id}' is not signed by a trusted publisher");
            }
        }
        await _gate.WaitAsync(cancellationToken);
        try
        {
            var state = await ReadStateAsync(cancellationToken);
            CheckDependencies(content.Manifest, state);

            var existing = state.Plugins.FirstOrDefault(p =>
                string.Equals(p.Id, content.Manifest.Id, StringComparison.Ordinal) &&
                string.Equals(p.Version, content.Manifest.Version, StringComparison.Ordinal));
            if (existing is not null && !upgrade)
            {
                return new PluginStoreResult([new PluginChange(PluginChangeKind.Unchanged, existing.Id, existing.Version)]);
            }

            if (upgrade)
            {
                // An upgrade removes lower versions of the same plugin. Verify
                // that no installed consumer loses its only satisfying version.
                var upgraded = NuGetVersion.Parse(content.Manifest.Version);
                var removed = state.Plugins
                    .Where(p => string.Equals(p.Id, content.Manifest.Id, StringComparison.Ordinal) &&
                                NuGetVersion.Parse(p.Version) < upgraded)
                    .Select(p => NuGetVersion.Parse(p.Version))
                    .ToArray();
                var surviving = state.Plugins
                    .Where(p => string.Equals(p.Id, content.Manifest.Id, StringComparison.Ordinal) &&
                                NuGetVersion.Parse(p.Version) >= upgraded)
                    .Select(p => NuGetVersion.Parse(p.Version))
                    .Append(upgraded)
                    .Distinct()
                    .ToArray();
                var dependents = PluginDependencyPlanner.FindUnsatisfiedDependents(
                    state.Plugins, content.Manifest.Id, removed, surviving);
                if (dependents.Count > 0)
                {
                    throw new InvalidOperationException(
                        $"cannot upgrade '{content.Manifest.Id}': required by {string.Join(", ", dependents)}");
                }
            }

            var backup = await ReadLockBytesAsync(cancellationToken);
            var transaction = Guid.NewGuid().ToString("N");
            var staging = EnsureUnderRoot(_root, ".staging", transaction);
            var backupRoot = EnsureUnderRoot(_root, ".staging", transaction + "-backup");
            var finalDirectory = EnsureUnderRoot(_root, content.Manifest.Id, content.Manifest.Version);
            var moves = new List<DirectoryMove>();
            var finalMoved = false;

            try
            {
                Directory.CreateDirectory(staging);
                foreach (var (relative, bytes) in content.Files)
                {
                    PluginPackageWriter.EnsureSafeRelativePath(relative);
                    var target = EnsureUnderRoot(staging, relative);
                    Directory.CreateDirectory(Path.GetDirectoryName(target)!);
                    await File.WriteAllBytesAsync(target, bytes, cancellationToken);
                    if (content.Manifest.FilesOrEmpty.First(f =>
                            string.Equals(f.Path, relative, StringComparison.Ordinal)).Executable &&
                        !OperatingSystem.IsWindows())
                    {
                        // Restore the author-declared execute bit, nothing more:
                        // the installer keeps only this controlled permission.
                        File.SetUnixFileMode(target,
                            UnixFileMode.UserRead | UnixFileMode.UserWrite |
                            UnixFileMode.UserExecute);
                    }
                }

                // Derived declaration for the host binder: it lives in the
                // version directory and is removed with it on upgrade/uninstall.
                PluginPackageUi.WriteInstalled(staging, content.Manifest, content.Files);

                Directory.CreateDirectory(backupRoot);
                var affected = new List<InstalledPlugin>();
                if (existing is not null)
                {
                    affected.Add(existing);
                }

                if (upgrade)
                {
                    affected.AddRange(state.Plugins.Where(p =>
                        string.Equals(p.Id, content.Manifest.Id, StringComparison.Ordinal) &&
                        NuGetVersion.Parse(p.Version) < NuGetVersion.Parse(content.Manifest.Version)));
                }

                var index = 0;
                foreach (var old in affected.Distinct())
                {
                    var source = EnsureUnderRoot(_root, old.Id, old.Version);
                    var destination = Path.Combine(backupRoot, index.ToString());
                    if (Directory.Exists(source))
                    {
                        Directory.Move(source, destination);
                        moves.Add(new DirectoryMove(source, destination));
                        index++;
                    }
                }

                Directory.CreateDirectory(Path.GetDirectoryName(finalDirectory)!);
                Directory.Move(staging, finalDirectory);
                finalMoved = true;

                var changes = new List<PluginChange>();
                foreach (var old in affected.Distinct())
                {
                    state.Plugins.Remove(old);
                    changes.Add(new PluginChange(PluginChangeKind.Removed, old.Id, old.Version));
                }

                if (existing is not null)
                {
                    changes.Add(new PluginChange(PluginChangeKind.Updated, existing.Id, existing.Version));
                }

                var installed = new InstalledPlugin(content.Manifest, finalDirectory);
                state.Plugins.Add(installed);
                changes.Add(new PluginChange(existing is null ? PluginChangeKind.Added : PluginChangeKind.Updated,
                    installed.Id, installed.Version));

                await WriteStateAsync(state, cancellationToken);
                Directory.Delete(backupRoot, recursive: true);
                SafeDeleteDirectory(staging);
                return new PluginStoreResult(changes.Distinct().ToArray());
            }
            catch
            {
                if (finalMoved)
                {
                    SafeDeleteDirectory(finalDirectory);
                }

                RestoreDirectories(moves);
                SafeDeleteDirectory(backupRoot);
                SafeDeleteDirectory(staging);
                await WriteLockBytesAsync(backup, CancellationToken.None);
                throw;
            }
        }
        finally
        {
            _gate.Release();
        }
    }

    private static void CheckDependencies(PluginPackageManifest manifest, StoreState state)
    {
        foreach (var dependency in manifest.DependenciesOrEmpty)
        {
            var found = state.Plugins.Any(p =>
                string.Equals(p.Id, dependency.Id, StringComparison.Ordinal) &&
                VersionRange.Parse(dependency.VersionRange).Satisfies(NuGetVersion.Parse(p.Version)));
            if (!found)
            {
                throw new MissingPluginDependencyException(
                    $"plugin '{manifest.Id}' requires '{dependency.Id}' {dependency.VersionRange}");
            }
        }
    }

    private string EnsureUnderRoot(string root, params string[] segments)
    {
        var combined = Path.GetFullPath(Path.Combine(root, Path.Combine(segments)));
        var normalizedRoot = Path.GetFullPath(root).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!combined.StartsWith(normalizedRoot, PathComparison))
        {
            throw new InvalidOperationException($"path '{combined}' escapes store root '{root}'");
        }

        return combined;
    }

    private static void RestoreDirectories(IEnumerable<DirectoryMove> moves)
    {
        foreach (var move in moves.Reverse())
        {
            SafeDeleteDirectory(move.Source);
            if (Directory.Exists(move.Backup))
            {
                Directory.CreateDirectory(Path.GetDirectoryName(move.Source)!);
                Directory.Move(move.Backup, move.Source);
            }
        }
    }

    private static void SafeDeleteEmptyParent(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return;
        }

        try
        {
            if (Directory.Exists(path) && !Directory.EnumerateFileSystemEntries(path).Any())
            {
                Directory.Delete(path);
            }
        }
        catch (IOException) { }
        catch (UnauthorizedAccessException) { }
    }

    private static void SafeDeleteDirectory(string path)
    {
        try
        {
            if (Directory.Exists(path))
            {
                Directory.Delete(path, recursive: true);
            }
        }
        catch (IOException) { }
        catch (UnauthorizedAccessException) { }
    }

    private string LockPath => Path.Combine(_root, "installed.json");

    private static async Task<StoreState> ParseStateAsync(byte[] bytes)
    {
        if (bytes.Length == 0)
        {
            return StoreState.Empty();
        }

        return JsonSerializer.Deserialize<StoreState>(bytes, JsonOptions) ?? StoreState.Empty();
    }

    private async Task<StoreState> ReadStateAsync(CancellationToken cancellationToken)
    {
        if (!File.Exists(LockPath))
        {
            return StoreState.Empty();
        }

        var state = await ParseStateAsync(await File.ReadAllBytesAsync(LockPath, cancellationToken));
        for (var i = 0; i < state.Plugins.Count; i++)
        {
            state.Plugins[i] = state.Plugins[i] with
            {
                InstallPath = ResolveInstallPath(state.Plugins[i])
            };
        }

        return state;
    }

    /// <summary>
    /// The store is self-contained: an installed plugin always lives at
    /// &lt;root&gt;/&lt;id&gt;/&lt;version&gt;. Older lock files recorded an absolute
    /// path from the machine that produced the package; rebasing here keeps a
    /// copied/moved store usable and gives every consumer (payload source,
    /// shared-contract candidates, client modules) a current absolute path.
    /// </summary>
    private string ResolveInstallPath(InstalledPlugin plugin)
    {
        var recorded = plugin.InstallPath;
        return Path.IsPathRooted(recorded)
            ? EnsureUnderRoot(_root, plugin.Id, plugin.Version)
            : EnsureUnderRoot(_root, recorded);
    }

    private async Task<byte[]> ReadLockBytesAsync(CancellationToken cancellationToken) =>
        File.Exists(LockPath) ? await File.ReadAllBytesAsync(LockPath, cancellationToken) : [];

    private async Task WriteStateAsync(StoreState state, CancellationToken cancellationToken)
    {
        // Persist store-relative locations only. A release store may be copied
        // to another machine or another drive; absolute paths must never leak
        // into the lock file again.
        var persisted = new StoreState(state.Plugins
            .Select(plugin => plugin with
            {
                InstallPath = Path.GetRelativePath(_root, ResolveInstallPath(plugin))
            })
            .ToList());
        await WriteLockBytesAsync(JsonSerializer.SerializeToUtf8Bytes(persisted, JsonOptions), cancellationToken);
    }

    private async Task WriteLockBytesAsync(byte[] bytes, CancellationToken cancellationToken)
    {
        var temp = LockPath + ".tmp";
        await File.WriteAllBytesAsync(temp, bytes, cancellationToken);
        File.Move(temp, LockPath, overwrite: true);
    }
}
