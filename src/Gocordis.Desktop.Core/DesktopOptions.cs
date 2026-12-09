namespace Gocordis.Desktop;

/// <summary>What the desktop executable was asked to do. Install/uninstall are
/// deliberate user commands; a normal double-click only runs the tray host.</summary>
public enum DesktopCommand
{
    Run,
    Install,
    Uninstall,
}

/// <summary>
/// Resolved desktop launch options. The desktop shell is a presentation shell:
/// it starts the one <c>PlatformApplication</c> and never owns a runtime,
/// registry, page table or second lifecycle.
/// </summary>
public sealed record DesktopOptions(
    DesktopCommand Command,
    string ManifestPath,
    string StorePath,
    string Address,
    bool OpenBrowser,
    bool AutoStartLaunch,
    bool FirstRunSetup,
    bool Quiet = false)
{
    public const string DefaultAddress = "http://127.0.0.1:8170";

    /// <summary>Arguments a desktop shortcut must preserve so a custom app
    /// folder does not silently fall back to defaults.</summary>
    public IReadOnlyList<string> ShortcutArguments =>
    [
        "--manifest", ManifestPath,
        "--store", StorePath,
        "--address", Address,
    ];

    /// <summary>Autostart starts hidden in the tray; a manual double-click
    /// opens the console once the listener is ready.</summary>
    public IReadOnlyList<string> AutostartArguments =>
    [
        .. ShortcutArguments,
        "--autostart",
    ];

    public static DesktopOptions Parse(
        string[] args,
        string baseDirectory,
        string localApplicationData,
        string currentDirectory)
    {
        ArgumentNullException.ThrowIfNull(args);
        string? manifest = null;
        string? store = null;
        string? address = null;
        var command = DesktopCommand.Run;
        var autoStart = false;
        var noBrowser = false;
        var noFirstRun = false;
        var install = false;
        var uninstall = false;
        var quiet = false;

        for (var index = 0; index < args.Length; index++)
        {
            switch (args[index])
            {
                case "--manifest":
                    manifest = Value(args, ref index);
                    break;
                case "--store":
                    store = Value(args, ref index);
                    break;
                case "--address":
                    address = Value(args, ref index);
                    break;
                case "--autostart":
                    autoStart = true;
                    break;
                case "--no-browser":
                    noBrowser = true;
                    break;
                case "--no-first-run":
                    noFirstRun = true;
                    break;
                case "--install":
                    install = true;
                    break;
                case "--uninstall":
                    uninstall = true;
                    break;
                case "--quiet":
                    quiet = true;
                    break;
                default:
                    throw new ArgumentException(
                        $"unknown desktop option '{args[index]}'", nameof(args));
            }
        }
        if (install && uninstall)
            throw new ArgumentException("--install and --uninstall are mutually exclusive");
        if (install) command = DesktopCommand.Install;
        if (uninstall) command = DesktopCommand.Uninstall;

        var root = Path.GetFullPath(baseDirectory);
        var local = Path.GetFullPath(localApplicationData);
        var cwd = Path.GetFullPath(currentDirectory);
        manifest = ResolveManifest(manifest, root, local, cwd);
        store = ResolveStore(store, root, local);

        return new DesktopOptions(
            command,
            Path.GetFullPath(manifest),
            Path.GetFullPath(store),
            string.IsNullOrWhiteSpace(address) ? DefaultAddress : address.Trim(),
            OpenBrowser: !noBrowser && !autoStart,
            AutoStartLaunch: autoStart,
            FirstRunSetup: command == DesktopCommand.Run && !noFirstRun,
            Quiet: quiet);
    }

    /// <summary>Explicit desktop options win. The app folder is the portable
    /// deployment shape; per-user data is the fallback.</summary>
    private static string ResolveManifest(
        string? configured, string baseDirectory, string localApplicationData, string currentDirectory)
    {
        if (!string.IsNullOrWhiteSpace(configured)) return configured;
        var candidates = new[]
        {
            Path.Combine(baseDirectory, "gocordis.app.json"),
            Path.Combine(localApplicationData, "Gocordis", "app", "gocordis.app.json"),
            Path.Combine(currentDirectory, "gocordis.app.json"),
        };
        // Portable deployments win when the manifest is beside the exe. If no
        // candidate exists, point at per-user configuration: Program Files is
        // commonly read-only, so it is not the canonical writable location.
        return candidates.FirstOrDefault(File.Exists) ?? candidates[1];
    }

    private static string ResolveStore(
        string? configured, string baseDirectory, string localApplicationData)
    {
        if (!string.IsNullOrWhiteSpace(configured)) return configured;
        var perUser = Path.Combine(localApplicationData, "Gocordis", "plugins");
        // A release keeps the tray shell in <root>\desktop while the installed
        // plugins live in <root>\store. Accept that portable layout before
        // falling back to per-user state so a double-click needs no arguments.
        var parent = Directory.GetParent(baseDirectory)?.FullName;
        var candidates = new List<string> { Path.Combine(baseDirectory, "store") };
        if (parent is not null)
        {
            var releaseStore = Path.Combine(parent, "store");
            // A portable release ships its composition marker beside the
            // packages; the store may not exist until first-run setup installs
            // it, but it must still win over per-user state.
            if (Directory.Exists(releaseStore) ||
                File.Exists(Path.Combine(parent, DesktopEnvironmentConfig.FileName)))
            {
                return releaseStore;
            }
            candidates.Add(releaseStore);
        }
        candidates.Add(perUser);
        return candidates.FirstOrDefault(Directory.Exists) ?? perUser;
    }

    private static string Value(string[] args, ref int index)
    {
        if (++index >= args.Length || string.IsNullOrWhiteSpace(args[index]))
        {
            throw new ArgumentException($"option '{args[index - 1]}' requires a value");
        }
        return args[index];
    }

    public static string UsageText => """
        Gocordis.Desktop [--manifest <file>] [--store <dir>] [--address <url>]
                         [--no-browser] [--no-first-run] [--autostart] [--quiet]
                         [--install | --uninstall]

        The desktop shell starts the same web platform host in this process.
        It does not create a second runtime, registry or UI contribution table.
        First run creates a desktop shortcut and enables per-user autostart.
        """;
}
