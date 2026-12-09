using Gocordis.Desktop;

namespace Gocordis.Desktop.Tests;

public sealed class DesktopEnvironmentConfigTests
{
    [Fact]
    public void LoadResolvesRelativeValuesBesideTheConfigFile()
    {
        var root = Path.Combine(Path.GetTempPath(), $"gocordis-desktop-env-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        try
        {
            var manifest = Path.Combine(root, "gocordis.app.json");
            File.WriteAllText(manifest, "{}");
            File.WriteAllText(Path.Combine(root, DesktopEnvironmentConfig.FileName),
                "{\"GOCORDIS_INDUSTRIAL_ROOT\":\"./data\",\"GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY\":\"true\"}");

            var config = DesktopEnvironmentConfig.Load(manifest, Path.Combine(root, "desktop"));

            Assert.Equal(Path.Combine(root, "data"), config.Variables["GOCORDIS_INDUSTRIAL_ROOT"]);
            Assert.Equal("true", config.Variables["GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY"]);
        }
        finally { Directory.Delete(root, recursive: true); }
    }

    [Fact]
    public void LoadFindsTheReleaseConfigFromTheDesktopSubfolder()
    {
        var root = Path.Combine(Path.GetTempPath(), $"gocordis-desktop-env-{Guid.NewGuid():N}");
        Directory.CreateDirectory(Path.Combine(root, "desktop"));
        try
        {
            var desktop = Path.Combine(root, "desktop");
            File.WriteAllText(Path.Combine(desktop, "gocordis.app.json"), "{}");
            File.WriteAllText(Path.Combine(root, DesktopEnvironmentConfig.FileName),
                "{\"GOCORDIS_INDUSTRIAL_ROOT\":\"./data\"}");

            var config = DesktopEnvironmentConfig.Load(
                Path.Combine(desktop, "gocordis.app.json"), desktop);

            Assert.Equal(Path.Combine(root, "data"), config.Variables["GOCORDIS_INDUSTRIAL_ROOT"]);
        }
        finally { Directory.Delete(root, recursive: true); }
    }

    [Fact]
    public void MissingConfigIsEmptyAndApplyOnlySetsDeclaredVariables()
    {
        var root = Path.Combine(Path.GetTempPath(), $"gocordis-desktop-env-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        const string key = "GOCORDIS_DESKTOP_ENV_TEST";
        var previous = Environment.GetEnvironmentVariable(key);
        try
        {
            var manifest = Path.Combine(root, "gocordis.app.json");
            File.WriteAllText(manifest, "{}");
            Assert.Empty(DesktopEnvironmentConfig.Load(manifest, root).Variables);

            new DesktopEnvironmentConfig(new Dictionary<string, string> { [key] = "set" }).Apply();
            Assert.Equal("set", Environment.GetEnvironmentVariable(key));
        }
        finally
        {
            Environment.SetEnvironmentVariable(key, previous);
            Directory.Delete(root, recursive: true);
        }
    }
}
