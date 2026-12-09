using Gocordis.Desktop;

namespace Gocordis.Desktop.Tests;

public sealed class DesktopOptionsTests
{
    private static string TempDirectory()
    {
        var path = Path.Combine(Path.GetTempPath(), $"gocordis-desktop-{Guid.NewGuid():N}");
        Directory.CreateDirectory(path);
        return path;
    }

    [Fact]
    public void DefaultsPreferThePortableAppFolderAndStore()
    {
        var root = TempDirectory();
        var local = Path.Combine(root, "local");
        Directory.CreateDirectory(root);
        Directory.CreateDirectory(local);
        try
        {
            File.WriteAllText(Path.Combine(root, "gocordis.app.json"), "{}");
            Directory.CreateDirectory(Path.Combine(root, "store"));

            var options = DesktopOptions.Parse([], root, local, root);

            Assert.Equal(DesktopCommand.Run, options.Command);
            Assert.Equal(Path.Combine(root, "gocordis.app.json"), options.ManifestPath);
            Assert.Equal(Path.Combine(root, "store"), options.StorePath);
            Assert.Equal(DesktopOptions.DefaultAddress, options.Address);
            Assert.True(options.OpenBrowser);
            Assert.True(options.FirstRunSetup);
        }
        finally { Directory.Delete(root, true); }
    }

    [Fact]
    public void DefaultsFindTheReleaseStoreBesideTheDesktopFolder()
    {
        var root = TempDirectory();
        var local = Path.Combine(root, "local");
        var desktop = Path.Combine(root, "desktop");
        Directory.CreateDirectory(local);
        Directory.CreateDirectory(desktop);
        try
        {
            File.WriteAllText(Path.Combine(desktop, "gocordis.app.json"), "{}");
            Directory.CreateDirectory(Path.Combine(root, "store"));

            var options = DesktopOptions.Parse([], desktop, local, root);

            Assert.Equal(Path.Combine(desktop, "gocordis.app.json"), options.ManifestPath);
            Assert.Equal(Path.Combine(root, "store"), options.StorePath);
        }
        finally { Directory.Delete(root, true); }
    }

    [Fact]
    public void ReleaseMarkerSelectsTheStoreBeforeFirstRunCreatesIt()
    {
        var root = TempDirectory();
        var local = Path.Combine(root, "local");
        var desktop = Path.Combine(root, "desktop");
        Directory.CreateDirectory(local);
        Directory.CreateDirectory(desktop);
        try
        {
            File.WriteAllText(Path.Combine(desktop, "gocordis.app.json"), "{}");
            File.WriteAllText(Path.Combine(root, DesktopEnvironmentConfig.FileName), "{}");

            var options = DesktopOptions.Parse([], desktop, local, root);

            Assert.Equal(Path.Combine(root, "store"), options.StorePath);
        }
        finally { Directory.Delete(root, true); }
    }

    [Fact]
    public void DefaultsFallBackToThePerUserAppLocation()
    {
        var root = TempDirectory();
        var local = Path.Combine(root, "local");
        Directory.CreateDirectory(local);
        try
        {
            var options = DesktopOptions.Parse([], root, local, root);

            Assert.Equal(Path.Combine(local, "Gocordis", "app", "gocordis.app.json"),
                options.ManifestPath);
            Assert.Equal(Path.Combine(local, "Gocordis", "plugins"), options.StorePath);
        }
        finally { Directory.Delete(root, true); }
    }

    [Fact]
    public void ExplicitPathsAutostartAndCommandsAreStable()
    {
        var root = TempDirectory();
        var local = Path.Combine(root, "local");
        Directory.CreateDirectory(local);
        try
        {
            var options = DesktopOptions.Parse(
            [
                "--manifest", Path.Combine(root, "app", "gocordis.app.json"),
                "--store", Path.Combine(root, "app", "store"),
                "--address", "http://127.0.0.1:8180",
                "--autostart",
            ], root, local, root);

            Assert.True(options.AutoStartLaunch);
            Assert.False(options.OpenBrowser);
            Assert.Equal(
            [
                "--manifest", Path.Combine(root, "app", "gocordis.app.json"),
                "--store", Path.Combine(root, "app", "store"),
                "--address", "http://127.0.0.1:8180",
                "--autostart",
            ], options.AutostartArguments);
            Assert.DoesNotContain("--autostart", options.ShortcutArguments);
        }
        finally { Directory.Delete(root, true); }
    }

    [Fact]
    public void InstallAndUninstallAreMutuallyExclusiveCommands()
    {
        var root = TempDirectory();
        try
        {
            Assert.Equal(DesktopCommand.Install,
                DesktopOptions.Parse(["--install"], root, root, root).Command);
            Assert.Equal(DesktopCommand.Uninstall,
                DesktopOptions.Parse(["--uninstall"], root, root, root).Command);
            Assert.Throws<ArgumentException>(() =>
                DesktopOptions.Parse(["--install", "--uninstall"], root, root, root));
        }
        finally { Directory.Delete(root, true); }
    }

    [Fact]
    public void UnknownOptionsFailInsteadOfBeingIgnored()
    {
        var root = TempDirectory();
        try
        {
            var error = Assert.Throws<ArgumentException>(() =>
                DesktopOptions.Parse(["--typo"], root, root, root));
            Assert.Contains("--typo", error.Message, StringComparison.Ordinal);
        }
        finally { Directory.Delete(root, true); }
    }
}
