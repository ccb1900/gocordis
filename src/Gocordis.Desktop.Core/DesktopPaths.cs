namespace Gocordis.Desktop;

/// <summary>Files the desktop shell owns. Logs and the first-run marker live
/// under the user profile; the application manifest/store remain caller-owned.</summary>
public static class DesktopPaths
{
    public static string Root(string localApplicationData) =>
        Path.Combine(Path.GetFullPath(localApplicationData), "Gocordis");

    public static string LogDirectory(string localApplicationData) =>
        Path.Combine(Root(localApplicationData), "logs");

    public static string LogPath(string localApplicationData) =>
        Path.Combine(LogDirectory(localApplicationData), "desktop.log");

    public static string FirstRunMarker(string localApplicationData) =>
        Path.Combine(Root(localApplicationData), "desktop.installed");

    public static string ShortcutPath(string desktopDirectory) =>
        Path.Combine(Path.GetFullPath(desktopDirectory), "Gocordis.lnk");

    public static string AutostartValueName => "GocordisDesktop";
}
