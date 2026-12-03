using System.Diagnostics;
using System.Reflection;
using Microsoft.Win32;

namespace Gocordis.Desktop;

/// <summary>Per-user Windows integration: Run-key autostart and a desktop
/// shortcut. It writes only HKCU and the user's Desktop, never machine-wide
/// state and never an install-trust decision.</summary>
internal sealed class DesktopEnvironment
{
    private readonly string _localApplicationData;
    private readonly DesktopLog _log;

    public DesktopEnvironment(
        DesktopOptions options, string localApplicationData, DesktopLog log)
    {
        Options = options;
        _localApplicationData = Path.GetFullPath(localApplicationData);
        _log = log;
    }

    public DesktopOptions Options { get; }

    public string DataDirectory
    {
        get
        {
            var parent = Path.GetDirectoryName(Path.GetFullPath(Options.StorePath));
            return string.IsNullOrWhiteSpace(parent)
                ? DesktopPaths.Root(_localApplicationData)
                : parent;
        }
    }

    public string LogPath => DesktopPaths.LogPath(_localApplicationData);

    public bool EnsureFirstRunSetup()
    {
        var marker = DesktopPaths.FirstRunMarker(_localApplicationData);
        if (File.Exists(marker)) return true;
        return Install();
    }

    /// <summary>Always rewrite the shortcut and Run value. Used by --install
    /// so a deleted shortcut is repaired even when the marker remains.</summary>
    public bool Install()
    {
        var shortcut = CreateShortcut();
        var autoStart = SetAutostart(true);
        if (!shortcut || !autoStart) return false;
        var marker = DesktopPaths.FirstRunMarker(_localApplicationData);
        Directory.CreateDirectory(Path.GetDirectoryName(marker)!);
        File.WriteAllText(marker,
            $"installed={DateTimeOffset.Now:O}{Environment.NewLine}" +
            $"manifest={Options.ManifestPath}{Environment.NewLine}" +
            $"store={Options.StorePath}{Environment.NewLine}");
        _log.Write("desktop integration installed");
        return true;
    }

    public bool CreateShortcut()
    {
        try
        {
            var desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
            if (string.IsNullOrWhiteSpace(desktop))
            {
                _log.Write("desktop folder is unavailable; shortcut not created");
                return false;
            }
            var path = DesktopPaths.ShortcutPath(desktop);
            var launch = ResolveLaunch();
            var shellType = Type.GetTypeFromProgID("WScript.Shell");
            if (shellType is null)
            {
                _log.Write("WScript.Shell is unavailable; shortcut not created");
                return false;
            }
            dynamic shell = Activator.CreateInstance(shellType)!;
            dynamic shortcut = shell.CreateShortcut(path);
            shortcut.TargetPath = launch.Executable;
            shortcut.Arguments = string.Join(" ",
                launch.Arguments.Select(WindowsCommandLine.Quote));
            shortcut.WorkingDirectory = Path.GetDirectoryName(launch.Executable)!;
            shortcut.IconLocation = launch.Executable;
            shortcut.Description = "Gocordis";
            shortcut.Save();
            _log.Write($"desktop shortcut created: {path}");
            return true;
        }
        catch (Exception exception)
        {
            _log.Error("creating the desktop shortcut failed", exception);
            return false;
        }
    }

    public bool RemoveShortcut()
    {
        try
        {
            var desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
            if (string.IsNullOrWhiteSpace(desktop)) return true;
            var path = DesktopPaths.ShortcutPath(desktop);
            if (File.Exists(path)) File.Delete(path);
            _log.Write($"desktop shortcut removed: {path}");
            return true;
        }
        catch (Exception exception)
        {
            _log.Error("removing the desktop shortcut failed", exception);
            return false;
        }
    }

    public bool SetAutostart(bool enabled)
    {
        try
        {
            using var key = Registry.CurrentUser.CreateSubKey(
                @"Software\Microsoft\Windows\CurrentVersion\Run", writable: true);
            if (key is null) return false;
            if (!enabled)
            {
                key.DeleteValue(DesktopPaths.AutostartValueName, throwOnMissingValue: false);
                _log.Write("autostart disabled");
                return true;
            }
            var launch = ResolveLaunch();
            var command = WindowsCommandLine.Build(
                launch.Executable, [.. launch.Arguments, "--autostart"]);
            key.SetValue(DesktopPaths.AutostartValueName, command, RegistryValueKind.String);
            _log.Write("autostart enabled");
            return true;
        }
        catch (Exception exception)
        {
            _log.Error("changing autostart failed", exception);
            return false;
        }
    }

    public bool IsAutostartEnabled()
    {
        try
        {
            using var key = Registry.CurrentUser.OpenSubKey(
                @"Software\Microsoft\Windows\CurrentVersion\Run", writable: false);
            var value = key?.GetValue(DesktopPaths.AutostartValueName)?.ToString();
            return !string.IsNullOrWhiteSpace(value);
        }
        catch (Exception exception)
        {
            _log.Error("reading autostart failed", exception);
            return false;
        }
    }

    public void Uninstall()
    {
        RemoveShortcut();
        SetAutostart(false);
        var marker = DesktopPaths.FirstRunMarker(_localApplicationData);
        try
        {
            if (File.Exists(marker)) File.Delete(marker);
        }
        catch (IOException exception)
        {
            _log.Error("removing the first-run marker failed", exception);
        }
    }

    public void OpenDataDirectory()
    {
        Directory.CreateDirectory(DataDirectory);
        OpenThing(DataDirectory);
    }

    public void OpenLogDirectory()
    {
        var directory = Path.GetDirectoryName(LogPath)!;
        Directory.CreateDirectory(directory);
        OpenThing(directory);
    }

    private void OpenThing(string path)
    {
        try
        {
            Process.Start(new ProcessStartInfo(path) { UseShellExecute = true });
        }
        catch (Exception exception)
        {
            _log.Error($"opening '{path}' failed", exception);
        }
    }

    /// <summary>The published app is an exe. A developer `dotnet run` is still
    /// supported by pointing the shortcut at dotnet plus the entry assembly.</summary>
    private LaunchCommand ResolveLaunch()
    {
        var process = Environment.ProcessPath
                      ?? throw new InvalidOperationException("the desktop process path is unavailable");
        var name = Path.GetFileNameWithoutExtension(process);
        if (string.Equals(name, "dotnet", StringComparison.OrdinalIgnoreCase))
        {
            var assemblyName = Assembly.GetEntryAssembly()?.GetName().Name;
            var entry = string.IsNullOrWhiteSpace(assemblyName)
                ? null
                : Path.Combine(AppContext.BaseDirectory, assemblyName + ".dll");
            if (entry is not null && File.Exists(entry))
                return new LaunchCommand(process, [entry, .. Options.ShortcutArguments]);
        }
        return new LaunchCommand(process, [.. Options.ShortcutArguments]);
    }

    private sealed record LaunchCommand(string Executable, IReadOnlyList<string> Arguments);
}
