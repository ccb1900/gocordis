using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Platform;
using Gocordis.Plugins;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.TestSupport;
using Industrial.Plugins;

namespace Industrial.Tests;

/// <summary>The named paged query variants must be real windows over the
/// ledger, not copies or mutations: truncation is bounded and the underlying
/// run/file/binding history stays byte-for-byte available to the default UI.</summary>
public sealed class IndustrialQueryPaginationTests
{
    [Fact]
    public async Task PagedQueriesTruncateResultsWithoutChangingUnderlyingData()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-paging-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        try
        {
            await using var runtime = new Runtime();
            var console = new ConsoleHost(runtime);
            await using var registry = new PluginRegistry(runtime);
            console.AttachRegistry(registry);
            registry.ExternalCapabilities.Add(UiContributionRegistry.Key);
            registry.ExternalCapabilities.Add(ApiGateway.Key);
            registry.ExternalCapabilities.Add(TimerKeys.Service);
            await runtime.LoadAsync(new ConsoleCapabilitiesComponent(console));
            await runtime.LoadAsync(new TimerExtensionComponent());
            IndustrialComponents.RegisterFactories(registry, CreateConfig(root));
            await registry.ApplyAsync(IndustrialComponents.Types
                .Select(type => IndustrialComponents.Declaration(type)).ToArray());

            var api = console.Api;
            var ledger = runtime.RequireCapability(IndustrialKeys.CollectionLedger);
            var bindings = runtime.RequireCapability(IndustrialKeys.CollectionBindings);

            var runs = new List<CollectionRun>();
            for (var i = 0; i < 5; i++) runs.Add(await ledger.StartAsync($"workflow-{i}"));
            for (var i = 0; i < 3; i++)
            {
                var path = Path.Combine(root, $"file-{i}.csv");
                await File.WriteAllTextAsync(path, "record_id\n1\n");
                await ledger.DiscoverAsync(runs[0].Id, new DiscoveredFile(
                    FileIdentityFactory.Create(path, root, "source-1"), path,
                    DateTimeOffset.UtcNow, "source-1"));
            }
            var discovered = await ledger.ListAllFilesAsync();
            for (var i = 0; i < discovered.Count; i++)
            {
                await ledger.StartDeliveryAsync(discovered[i].Id, $"target-a-{i}",
                    $"key-a-{discovered[i].Id}", runId: runs[1].Id);
                await ledger.StartDeliveryAsync(discovered[i].Id, $"target-b-{i}",
                    $"key-b-{discovered[i].Id}", runId: runs[2].Id);
            }
            for (var i = 0; i < 4; i++)
            {
                await bindings.RegisterAsync(new CollectionBindingDefinition(
                    $"binding-{i}", $"Binding {i}", $"machine-{i}", "workflow-1", 1,
                    "profile-1", "source-1", ["target-1"],
                    new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                    true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            }

            var fullCenter = Assert.IsType<JsonObject>(api.Query("industrial/execution-center"));
            var fullRuns = fullCenter["runs"]!.AsArray();
            var fullDeliveries = fullCenter["deliveries"]!.AsArray();
            var fullFiles = Assert.IsType<JsonArray>(api.Query("industrial/file-details"));
            var fullBindings = Assert.IsType<JsonArray>(api.Query("industrial/bindings"));
            Assert.Equal(5, fullRuns.Count);
            Assert.Equal(3, fullFiles.Count);
            Assert.Equal(4, fullBindings.Count);

            // industrialPageSize = 2: page 0 and 1 are full, page 2 has one row,
            // and page 3 is empty. Same window applies to every paged query.
            Assert.Equal(2, RunsOnPage(api, "industrial/execution-center", 0).Count);
            Assert.Equal(2, RunsOnPage(api, "industrial/execution-center", 1).Count);
            Assert.Single(RunsOnPage(api, "industrial/execution-center", 2));
            Assert.Empty(RunsOnPage(api, "industrial/execution-center", 3));
            Assert.Equal(2, Assert.IsType<JsonArray>(api.Query("industrial/file-details/page/0")).Count);
            Assert.Single(Assert.IsType<JsonArray>(api.Query("industrial/file-details/page/1")));
            Assert.Equal(2, Assert.IsType<JsonArray>(api.Query("industrial/bindings/page/0")).Count);

            // Database windows contain exactly the same ids as the default
            // query's window, and each delivery keeps its discovery run id.
            Assert.Equal(Ids(fullRuns).Take(2), Ids(RunsOnPage(api, "industrial/execution-center", 0)));
            Assert.Equal(Ids(fullRuns).Skip(2).Take(2), Ids(RunsOnPage(api, "industrial/execution-center", 1)));
            var fullRunIds = discovered.ToDictionary(file => file.Id, file => file.CollectionId,
                StringComparer.Ordinal);
            for (var page = 0; page < 4; page++)
            {
                var rows = Assert.IsType<JsonObject>(api.Query($"industrial/execution-center/page/{page}"))
                    ["deliveries"]!.AsArray();
                Assert.Equal(Ids(fullDeliveries).Skip(page * 2).Take(2), Ids(rows));
                foreach (var row in rows)
                {
                    var fileId = row!["collectionFileId"]!.GetValue<string>();
                    Assert.Equal(fullRunIds[fileId], row["runId"]!.GetValue<string>());
                }
            }
            var pageZeroFiles = Assert.IsType<JsonArray>(api.Query("industrial/file-details/page/0"));
            Assert.Equal(Ids(fullFiles).Take(2), Ids(pageZeroFiles));
            foreach (var row in pageZeroFiles)
            {
                var fileId = row!["id"]!.GetValue<string>();
                var deliveries = row["deliveries"]!.AsArray();
                Assert.Equal(2, deliveries.Count);
                Assert.Equal(fullRunIds[fileId], row["runId"]!.GetValue<string>());
                Assert.All(deliveries, delivery =>
                    Assert.Equal(fullRunIds[fileId], delivery!["runId"]!.GetValue<string>()));
            }
            Assert.Equal(2, Assert.IsType<JsonArray>(api.Query("industrial/bindings/page/1")).Count);

            // Paging is read-only: the default query and the ledger still see
            // every row after the paged variants have been used.
            Assert.Equal(5, Assert.IsType<JsonObject>(api.Query("industrial/execution-center"))["runs"]!.AsArray().Count);
            Assert.Equal(3, Assert.IsType<JsonArray>(api.Query("industrial/file-details")).Count);
            Assert.Equal(4, Assert.IsType<JsonArray>(api.Query("industrial/bindings")).Count);
            var bindingPage = Assert.IsType<JsonObject>(api.Query("industrial/bindings-query",
                new Dictionary<string, string>
                {
                    ["page"] = "0", ["pageSize"] = "2", ["filter"] = "",
                }));
            Assert.Equal(4, bindingPage["total"]!.GetValue<int>());
            Assert.Equal(2, bindingPage["items"]!.AsArray().Count);
            Assert.Equal(4, bindingPage["summary"]!["byWorkflow"]!["workflow-1"]!.GetValue<int>());
            var filteredPage = Assert.IsType<JsonObject>(api.Query("industrial/bindings-query",
                new Dictionary<string, string>
                {
                    ["page"] = "0", ["pageSize"] = "20", ["filter"] = "Binding 3",
                }));
            Assert.Equal(1, filteredPage["total"]!.GetValue<int>());
            Assert.Equal("binding-3", filteredPage["items"]![0]!["id"]!.GetValue<string>());

            // Deep links resolve exact rows on the server: one fileId returns
            // one file (wrong runId → empty), one runId returns only that
            // run's files. The browser never loads the whole ledger.
            var deepFile = Assert.IsType<JsonArray>(api.Query("industrial/file-details-query",
                new Dictionary<string, string>
                {
                    ["fileId"] = fullFiles[0]!["id"]!.GetValue<string>(),
                    ["runId"] = fullFiles[0]!["runId"]!.GetValue<string>(),
                }));
            Assert.Single(deepFile);
            var wrongRun = Assert.IsType<JsonArray>(api.Query("industrial/file-details-query",
                new Dictionary<string, string>
                {
                    ["fileId"] = fullFiles[0]!["id"]!.GetValue<string>(),
                    ["runId"] = "run-does-not-exist",
                }));
            Assert.Empty(wrongRun);
            var firstRunFiles = Assert.IsType<JsonArray>(api.Query("industrial/file-details-query",
                new Dictionary<string, string> { ["runId"] = fullRuns[0]!["id"]!.GetValue<string>() }));
            Assert.Equal(firstRunFiles.Count,
                (await ledger.ListFilesAsync(fullRuns[0]!["id"]!.GetValue<string>())).Count);
            Assert.Equal(5, (await ledger.ListRunsAsync()).Count);
            Assert.Equal(3, (await ledger.ListAllFilesAsync()).Count);
            Assert.Equal(4, (await bindings.ListAsync()).Count);

            // Diagnosis chains expose the exact ledger identities instead of
            // forcing the UI to guess from workflow id or file path.
            var run = fullRuns[0]!;
            Assert.Equal(run["id"]!.GetValue<string>(), run["runId"]!.GetValue<string>());
            var file = fullFiles[0]!.AsObject();
            Assert.Equal(runs[0].Id, file["collectionId"]!.GetValue<string>());
            Assert.Equal(runs[0].Id, file["runId"]!.GetValue<string>());
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    private static IEnumerable<string> Ids(JsonArray rows) =>
        rows.Select(row => row!["id"]!.GetValue<string>()).ToArray();

    private static JsonArray RunsOnPage(ApiGateway api, string query, int page) =>
        Assert.IsType<JsonObject>(api.Query($"{query}/page/{page}"))["runs"]!.AsArray();

    private static IReadOnlyDictionary<string, object?> CreateConfig(string root) =>
        new Dictionary<string, object?>
        {
            ["root"] = root,
            ["allowDevelopmentKey"] = "true",
            ["industrialPageSize"] = "2",
        };
}
