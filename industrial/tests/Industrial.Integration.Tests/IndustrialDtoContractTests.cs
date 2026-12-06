using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Gocordis.Platform;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.TestSupport;
using Industrial.Plugins;

namespace Industrial.Tests;

/// <summary>The C# assertions and the real frontend parser must consume the
/// same canonical wire fixtures. A query field rename breaks both gates.</summary>
public sealed class IndustrialDtoContractTests
{
    [Fact]
    public async Task ExecutionCenterWireShapeMatchesTheSharedFixture()
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-dto-contract-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        try
        {
            await using var runtime = CreateRuntime(root, out var api, out var ledger);
            var run = await ledger.StartAsync("contract-workflow");
            var file = Path.Combine(root, "20261128.csv");
            await File.WriteAllTextAsync(file, "record_id,reading\n1,42\n");
            var discovered = await ledger.DiscoverAsync(run.Id, new DiscoveredFile(
                FileIdentityFactory.Create(file, root, "source-1"), file,
                DateTimeOffset.UtcNow, "source-1"));
            await ledger.StartDeliveryAsync(discovered.Id, "target-1", "contract-key",
                runId: run.Id);

            var fixture = Fixture("execution-center.json")!["data"];
            AssertShape(fixture, api.Query("industrial/execution-center"), "execution-center");
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    [Fact]
    public async Task FileDetailsWireShapeMatchesTheSharedFixture()
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-dto-files-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        try
        {
            await using var runtime = CreateRuntime(root, out var api, out var ledger);
            var run = await ledger.StartAsync("contract-workflow");
            var file = Path.Combine(root, "20261128.csv");
            await File.WriteAllTextAsync(file, "record_id,reading\n1,42\n");
            var discovered = await ledger.DiscoverAsync(run.Id, new DiscoveredFile(
                FileIdentityFactory.Create(file, root, "source-1"), file,
                DateTimeOffset.UtcNow, "source-1"));
            await ledger.StartDeliveryAsync(discovered.Id, "target-1", "contract-key",
                runId: run.Id);
            await runtime.RequireCapability(IndustrialKeys.FileChecks).RecordAsync(
            [
                new FileCheck("check-file-1-target-1", run.Id, discovered.Id, "target-1",
                    "source-1", "2026-11-28", discovered.Identity.Key, discovered.Identity.RelativePath,
                    FileCheckStatus.Ok, 1, 1, 1, 2, 2, 0, [], string.Empty, DateTimeOffset.UtcNow),
            ]);
            var directChecks = await runtime.RequireCapability(IndustrialKeys.FileChecks)
                .ListAsync(new FileCheckFilter(Limit: 10));
            Assert.Single(directChecks);

            var fixture = Fixture("file-details.json")!["data"];
            AssertShape(fixture, api.Query("industrial/file-details"), "file-details");
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    private static void AssertShape(JsonNode? expected, JsonNode? actual, string path)
    {
        if (expected is JsonObject expectedObject)
        {
            var actualObject = Assert.IsType<JsonObject>(actual);
            foreach (var (key, value) in expectedObject)
            {
                Assert.True(actualObject.ContainsKey(key), $"{path}.{key} is missing");
                AssertShape(value, actualObject[key], $"{path}.{key}");
            }
            return;
        }
        if (expected is JsonArray expectedArray)
        {
            var actualArray = Assert.IsType<JsonArray>(actual);
            if (expectedArray.Count == 0) return;
            Assert.NotEmpty(actualArray);
            AssertShape(expectedArray[0], actualArray[0], $"{path}[0]");
        }
    }

    private static JsonNode? Fixture(string name) => JsonNode.Parse(
        File.ReadAllText(Path.Combine(FindRepositoryRoot(), "industrial", "web",
            "test-fixtures", name)));

    private static Runtime CreateRuntime(string root, out ApiGateway api, out ICollectionLedger ledger)
    {
        var runtime = new Runtime();
        var console = new ConsoleHost(runtime);
        var registry = new PluginRegistry(runtime);
        console.AttachRegistry(registry);
        registry.ExternalCapabilities.Add(UiContributionRegistry.Key);
        registry.ExternalCapabilities.Add(ApiGateway.Key);
        registry.ExternalCapabilities.Add(TimerKeys.Service);
        runtime.LoadAsync(new ConsoleCapabilitiesComponent(console)).GetAwaiter().GetResult();
        runtime.LoadAsync(new TimerExtensionComponent()).GetAwaiter().GetResult();
        IndustrialComponents.RegisterFactories(registry, new Dictionary<string, object?>
        {
            ["root"] = root, ["allowDevelopmentKey"] = "true", ["seedResource"] = "true",
            ["sourceRoot"] = root, ["resourceId"] = "source-1",
        });
        registry.ApplyAsync(IndustrialComponents.Types
            .Select(type => IndustrialComponents.Declaration(type)).ToArray())
            .GetAwaiter().GetResult();
        api = console.Api;
        ledger = runtime.RequireCapability(IndustrialKeys.CollectionLedger);
        return runtime;
    }

    private static string FindRepositoryRoot()
    {
        var directory = new DirectoryInfo(AppContext.BaseDirectory);
        while (directory is not null)
        {
            if (File.Exists(Path.Combine(directory.FullName, "industrial", "Industrial.slnx")))
                return directory.FullName;
            directory = directory.Parent;
        }
        throw new DirectoryNotFoundException("repository root not found");
    }
}
