namespace Industrial.Tests;

/// <summary>Industrial tree follows the same dependency direction as the
/// framework: contracts/core/execution/plugins never depend on a composition
/// root. Exactly ONE product entry exists — Industrial.PackagedHost, a pure
/// launch adapter (how the app starts, never what the app is); the plugin
/// composition lives in gocordis.app.json and the package store.</summary>
public sealed class IndustrialBoundaryTests
{
    private static readonly string[] NonHostProjects =
    [
        "Industrial.Contracts.csproj",
        "Industrial.Persistence.csproj",
        "Industrial.Core.csproj",
        "Industrial.Elsa.csproj",
        "Industrial.Plugins.csproj",
    ];

    [Fact]
    public void NonHostProjectsDoNotReferenceAHost()
    {
        foreach (var projectName in NonHostProjects)
        {
            var project = ReadProject(projectName);
            Assert.DoesNotContain("Gocordis.Platform.csproj", project, StringComparison.Ordinal);
            Assert.DoesNotContain("Gocordis.Builtin.", project, StringComparison.Ordinal);
            Assert.DoesNotContain("Industrial.Host.csproj", project, StringComparison.Ordinal);
            Assert.DoesNotContain("Industrial.PackagedHost.csproj", project, StringComparison.Ordinal);
            Assert.DoesNotContain("Industrial.TestSupport.csproj", project, StringComparison.Ordinal);
        }
    }

    [Fact]
    public void DomainProjectsDoNotReferenceExecutionOrPlugins()
    {
        foreach (var projectName in new[]
        {
            "Industrial.Contracts.csproj", "Industrial.Persistence.csproj", "Industrial.Core.csproj",
        })
        {
            var project = ReadProject(projectName);
            Assert.DoesNotContain("Gocordis.Plugins.csproj", project, StringComparison.Ordinal);
            Assert.DoesNotContain("Industrial.Elsa.csproj", project, StringComparison.Ordinal);
        }
    }

    [Fact]
    public void TheLaunchAdapterIsTheOnlyCompositionRoot()
    {
        Assert.Contains("Gocordis.Platform.csproj", ReadProject("Industrial.PackagedHost.csproj"),
            StringComparison.Ordinal);
        foreach (var projectName in NonHostProjects)
            Assert.DoesNotContain("Gocordis.Platform.csproj", ReadProject(projectName),
                StringComparison.Ordinal);
    }

    [Fact]
    public void TestSupportIsNotACompositionRoot()
    {
        // The shared test harness registers component factories in-process for
        // component-level tests. It must never grow into a second product
        // host: no Platform, no builtin UI, no real composition authority.
        var project = ReadTestProject("Industrial.TestSupport.csproj");
        Assert.DoesNotContain("Gocordis.Platform.csproj", project, StringComparison.Ordinal);
        Assert.DoesNotContain("Gocordis.Builtin.", project, StringComparison.Ordinal);
        Assert.DoesNotContain("Industrial.PackagedHost.csproj", project, StringComparison.Ordinal);
    }

    [Fact]
    public void PluginsConsumeStageMaintenanceThroughTheSharedContract()
    {
        var ui = File.ReadAllText(Path.Combine(FindRepositoryRoot(), "src",
            "Industrial.Plugins", "IndustrialUiComponent.cs"));
        Assert.DoesNotContain("as StageOutputStore", ui, StringComparison.Ordinal);
        Assert.Contains("IStageOutputStore stageStore", ui, StringComparison.Ordinal);
    }

    private static string ReadProject(string projectName)
    {
        var path = Path.Combine(FindRepositoryRoot(), "src");
        var match = Directory.GetFiles(path, projectName, SearchOption.AllDirectories).Single();
        return File.ReadAllText(match);
    }

    private static string ReadTestProject(string projectName)
    {
        var path = Path.Combine(FindRepositoryRoot(), "tests");
        var match = Directory.GetFiles(path, projectName, SearchOption.AllDirectories).Single();
        return File.ReadAllText(match);
    }

    private static string FindRepositoryRoot()
    {
        var directory = new DirectoryInfo(AppContext.BaseDirectory);
        while (directory is not null)
        {
            if (File.Exists(Path.Combine(directory.FullName, "industrial", "Industrial.slnx")))
                return Path.Combine(directory.FullName, "industrial");
            directory = directory.Parent;
        }
        throw new DirectoryNotFoundException("Industrial.slnx not found above the test output directory.");
    }
}
