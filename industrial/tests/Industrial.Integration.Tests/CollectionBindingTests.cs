using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;

namespace Industrial.Tests;

/// <summary>80 machines x 10 file profiles must produce 800 reusable bindings,
/// not 800 workflow definitions.</summary>
public sealed class CollectionBindingTests
{
    [Fact]
    public async Task BulkBindingsCreateEightHundredRowsWithoutCopyingWorkflows()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"industrial-bindings-{Guid.NewGuid():N}.db");
        try
        {
            var newDb = () => IndustrialStore.Create(dbPath);
            await using (var db = newDb()) { }
            var machines = new MachineRegistry(newDb);
            var profiles = new FileProfileRegistry(newDb);
            var bindings = new CollectionBindingRegistry(newDb);
            var validator = new WorkflowValidator(new NodeCatalog(),
                new ResourceRegistry(newDb),
                new CredentialVault(newDb, allowDevelopmentKey: true));
            var workflows = new WorkflowRegistry(newDb, validator);
            await workflows.SaveDraftAsync(new WorkflowDefinition(
                "template", "Template", 1, [], [],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                [], new Dictionary<string, object?>()));
            await workflows.PublishAsync("template", "{}");

            var machineIds = Enumerable.Range(0, 80).Select(i => $"machine-{i}").ToArray();
            var profileIds = Enumerable.Range(0, 10).Select(i => $"profile-{i}").ToArray();
            var resourceIds = new HashSet<string>(machineIds.Select(m => $"resource-{m}"));
            resourceIds.Add("target-db");
            foreach (var machine in machineIds)
            {
                await machines.RegisterAsync(new MachineDefinition(machine, machine, "10.0.0.1",
                    null, true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
                // Source resources are validated by id; seed them through the registry.
                var resources = new ResourceRegistry(newDb);
                await resources.RegisterAsync(new ResourceDefinition($"resource-{machine}",
                    "filesystem.local", machine, "local",
                    new Dictionary<string, object?> { ["root"] = "/tmp" }, null, 0, true,
                    DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            }
            await resourcesSeedTarget(newDb);
            foreach (var profile in profileIds)
            {
                await profiles.RegisterAsync(new FileProfileDefinition(profile, profile, 0,
                    "*.csv", "csv", ",", true, "utf-8",
                    new Dictionary<string, object?> { ["value"] = "reading" },
                    ["value"], true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            }

            var preview = await bindings.PreviewBulkAsync(machineIds, profileIds,
                "template", 1, "resource-{machine}", ["target-db"]);
            Assert.Equal(800, preview.Total);
            Assert.Empty(preview.Errors);
            Assert.Empty(preview.MissingResources);
            Assert.Empty(preview.Conflicts);

            var result = await bindings.CreateBulkAsync(machineIds, profileIds,
                "template", 1, "resource-{machine}", ["target-db"]);
            Assert.Equal(800, result.Created);
            Assert.Equal(800, (await bindings.ListAsync()).Count);
            // One immutable published workflow; bindings do not create definitions.
            Assert.Single(await workflows.ListPublishedAsync("template"));
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }

    [Fact]
    public async Task ExplicitCombinationsAndPerBindingOverridesSurviveRestart()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"industrial-binding-pairs-{Guid.NewGuid():N}.db");
        try
        {
            var newDb = () => IndustrialStore.Create(dbPath);
            await using (var db = newDb()) { }
            var machines = new MachineRegistry(newDb);
            var profiles = new FileProfileRegistry(newDb);
            var resources = new ResourceRegistry(newDb);
            var bindings = new CollectionBindingRegistry(newDb);
            var validator = new WorkflowValidator(new NodeCatalog(), resources,
                new CredentialVault(newDb, allowDevelopmentKey: true));
            var workflows = new WorkflowRegistry(newDb, validator);
            foreach (var (id, version) in new[] { ("w1", 1), ("w1", 2), ("w2", 1) })
            {
                await workflows.SaveDraftAsync(new WorkflowDefinition(id, id, version, [], [],
                    new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                    [], new Dictionary<string, object?>()));
                await workflows.PublishAsync(id, "{}");
            }
            foreach (var id in new[] { "M01", "M02", "M03" })
            {
                await machines.RegisterAsync(new MachineDefinition(id, id, "10.0.0.1", null, true,
                    DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
                await resources.RegisterAsync(new ResourceDefinition($"resource-{id}",
                    "filesystem.local", id, "local",
                    new Dictionary<string, object?> { ["root"] = "/tmp" }, null, 0, true,
                    DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            }
            await resourcesSeedTarget(newDb);
            foreach (var id in new[] { "A", "B", "C", "D" })
            {
                await profiles.RegisterAsync(new FileProfileDefinition(id, id, 0, "*.csv", "csv", ",",
                    true, "utf-8", new Dictionary<string, object?>(), [], true,
                    DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            }

            // Non-Cartesian relation set: 6 pairs, not 3 x 4 = 12.
            var pairs = new[]
            {
                ("M01", "A", "w1", 1), ("M01", "B", "w1", 1), ("M02", "B", "w1", 2),
                ("M02", "C", "w2", 1), ("M03", "A", "w1", 1), ("M03", "D", "w2", 1),
            };
            foreach (var group in pairs.GroupBy(pair => (pair.Item3, pair.Item4)))
            {
                var preview = await bindings.PreviewCombinationsAsync(
                    group.Select(pair => ((string MachineId, string FileProfileId))(pair.Item1, pair.Item2))
                        .ToArray(),
                    group.Key.Item1, group.Key.Item2, "resource-{machine}", ["target-db"]);
                Assert.Empty(preview.Errors);
                Assert.Equal(group.Count(), preview.Total);
                var created = await bindings.CreateCombinationsAsync(
                    group.Select(pair => ((string MachineId, string FileProfileId))(pair.Item1, pair.Item2))
                        .ToArray(),
                    group.Key.Item1, group.Key.Item2, "resource-{machine}", ["target-db"],
                    parameters: new Dictionary<string, object?> { ["shift"] = "day" });
                Assert.Equal(group.Count(), created.Created);
            }

            var all = await bindings.ListAsync();
            Assert.Equal(6, all.Count);
            Assert.Equal(2, (await workflows.ListPublishedAsync("w1")).Count);
            Assert.DoesNotContain(all, binding => binding.MachineId == "M02" && binding.FileProfileId == "A");

            // Local override on one binding must not mutate its neighbours.
            var night = all.Single(binding => binding.MachineId == "M01" && binding.FileProfileId == "B");
            await bindings.RegisterAsync(night with
            {
                Parameters = new Dictionary<string, object?> { ["shift"] = "night" },
                TargetResourceIds = ["target-db"],
            });

            // Simulate restart with fresh registry instances over the same store.
            var reloaded = new CollectionBindingRegistry(newDb);
            var persisted = await reloaded.ListAsync();
            Assert.Equal(6, persisted.Count);
            Assert.Equal("night", persisted.Single(binding => binding.Id == night.Id)
                .Parameters!["shift"]?.ToString());
            Assert.Equal("day", persisted.Single(binding =>
                binding.MachineId == "M02" && binding.FileProfileId == "B")
                .Parameters!["shift"]?.ToString());
            Assert.Equal(3, persisted.Count(binding => binding.WorkflowVersion == 2 || binding.WorkflowId == "w2"));
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }

    [Fact]
    public async Task RekeyKeepsBindingIdentityConsistentWithEditableFields()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"industrial-binding-rekey-{Guid.NewGuid():N}.db");
        try
        {
            var newDb = () => IndustrialStore.Create(dbPath);
            await using (var db = newDb()) { }
            var bindings = new CollectionBindingRegistry(newDb);
            var original = new CollectionBindingDefinition("old-id", "old", "m1", "w", 1, "p1",
                "source", ["target"], new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow);
            await bindings.RegisterAsync(original);

            var moved = await bindings.RekeyAsync(original with
            {
                MachineId = "m2", FileProfileId = "p2", WorkflowVersion = 2,
            }, CollectionBindingRegistry.BindingId("w", 2, "m2", "p2"));

            Assert.Equal("binding:w:v2:m2:p2", moved.Id);
            Assert.Null(await bindings.GetAsync("old-id"));
            var loaded = await bindings.GetAsync(moved.Id);
            Assert.NotNull(loaded);
            Assert.Equal("m2", loaded!.MachineId);
            Assert.Equal("p2", loaded.FileProfileId);
            Assert.Equal(2, loaded.WorkflowVersion);
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }

    [Fact]
    public void TemplateParametersAreSubstitutedWithoutMutatingThePublishedDefinition()
    {
        var definition = new WorkflowDefinition(
            "t", "t", 1,
            [new WorkflowNode("sink", "industrial.sink.sqlite",
                new Dictionary<string, object?> { ["targetResourceId"] = "{{TargetResource}}" }, 0, 0)],
            [], new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            ["{{SourceResource}}"], new Dictionary<string, object?>());
        var bound = Industrial.Elsa.WorkflowBinding.BindParameters(definition,
            new Dictionary<string, string>
            {
                ["SourceResource"] = "machine-42-source", ["TargetResource"] = "target-db",
            });
        Assert.Equal("target-db", bound.Nodes[0].Config["targetResourceId"]);
        Assert.Equal(["machine-42-source"], bound.ResourceReferences);
        Assert.Equal("{{TargetResource}}", definition.Nodes[0].Config["targetResourceId"]);

        // Commands carry definitions through JSON, where object values become
        // JsonElement. The browser path must substitute them too.
        var fromWire = System.Text.Json.JsonSerializer.Deserialize<WorkflowDefinition>(
            System.Text.Json.JsonSerializer.Serialize(definition))!;
        var wireBound = Industrial.Elsa.WorkflowBinding.BindParameters(fromWire,
            new Dictionary<string, string>
            {
                ["SourceResource"] = "machine-42-source", ["TargetResource"] = "target-db",
            });
        Assert.Equal("target-db", wireBound.Nodes[0].Config["targetResourceId"]!.ToString());
        Assert.Equal("{{TargetResource}}", definition.Nodes[0].Config["targetResourceId"]);
    }

    [Fact]
    public async Task BulkPreviewReportsConflictsAndMissingResources()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"industrial-binding-preview-{Guid.NewGuid():N}.db");
        try
        {
            var newDb = () => IndustrialStore.Create(dbPath);
            await using (var db = newDb()) { }
            var bindings = new CollectionBindingRegistry(newDb);
            var preview = await bindings.PreviewBulkAsync(["missing-machine"], ["missing-profile"],
                "unknown", 7, "resource-{machine}", ["missing-target"]);
            Assert.Equal(1, preview.Total);
            Assert.Contains(preview.Errors, error => error.Contains("unknown"));
            Assert.Contains(preview.MissingResources, resource => resource == "missing-target");
            Assert.Contains(preview.Errors, error => error.Contains("missing-machine"));
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }

    [Fact]
    public async Task AssociatedSourceResourceWinsOverPatternAndAppearsInPreview()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"industrial-binding-source-{Guid.NewGuid():N}.db");
        try
        {
            var newDb = () => IndustrialStore.Create(dbPath);
            await using (var db = newDb()) { }
            var machines = new MachineRegistry(newDb);
            var profiles = new FileProfileRegistry(newDb);
            var resources = new ResourceRegistry(newDb);
            var bindings = new CollectionBindingRegistry(newDb);
            var validator = new WorkflowValidator(new NodeCatalog(), resources,
                new CredentialVault(newDb, allowDevelopmentKey: true));
            var workflows = new WorkflowRegistry(newDb, validator);
            await workflows.SaveDraftAsync(new WorkflowDefinition("w1", "w1", 1, [], [],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                [], new Dictionary<string, object?>()));
            await workflows.PublishAsync("w1", "{}");
            await machines.RegisterAsync(new MachineDefinition("M01", "M01", "10.0.0.1", null,
                true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            await profiles.RegisterAsync(new FileProfileDefinition("A", "A", 0, "*.csv", "csv", ",",
                true, "utf-8", new Dictionary<string, object?>(), [], true,
                DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            await resources.RegisterAsync(new ResourceDefinition("associated-source",
                "filesystem.local", "Associated", "local",
                new Dictionary<string, object?> { ["root"] = "/tmp" }, null, 0, true,
                DateTimeOffset.UtcNow, DateTimeOffset.UtcNow, MachineId: "M01"));
            await resources.RegisterAsync(new ResourceDefinition("pattern-source",
                "filesystem.local", "Pattern", "local",
                new Dictionary<string, object?> { ["root"] = "/tmp" }, null, 0, true,
                DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            await resourcesSeedTarget(newDb);

            var preview = await bindings.PreviewCombinationsAsync(
                [("M01", "A")], "w1", 1, "pattern-source", ["target-db"]);
            Assert.Empty(preview.Errors);
            Assert.Empty(preview.MissingResources);
            var item = Assert.Single(preview.Items!);
            Assert.Equal("associated-source", item.SourceResourceId);
            Assert.Equal("machine-association", item.SourceResolution);
            Assert.Equal("create", item.Status);

            var created = await bindings.CreateCombinationsAsync(
                [("M01", "A")], "w1", 1, "pattern-source", ["target-db"]);
            Assert.Equal(1, created.Created);
            Assert.Equal("associated-source",
                Assert.Single(await bindings.ListAsync()).SourceResourceId);
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }

    [Fact]
    public async Task FtpAssociatedSourceWinsOverPatternAndAppearsInPreview()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"industrial-binding-ftp-source-{Guid.NewGuid():N}.db");
        try
        {
            var newDb = () => IndustrialStore.Create(dbPath);
            await using (var db = newDb()) { }
            var machines = new MachineRegistry(newDb);
            var profiles = new FileProfileRegistry(newDb);
            var resources = new ResourceRegistry(newDb);
            var bindings = new CollectionBindingRegistry(newDb);
            var validator = new WorkflowValidator(new NodeCatalog(), resources,
                new CredentialVault(newDb, allowDevelopmentKey: true));
            var workflows = new WorkflowRegistry(newDb, validator);
            await workflows.SaveDraftAsync(new WorkflowDefinition("ftp-w", "ftp-w", 1, [], [],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                [], new Dictionary<string, object?>()));
            await workflows.PublishAsync("ftp-w", "{}");
            await machines.RegisterAsync(new MachineDefinition("M01", "M01", "10.0.0.1", null,
                true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            await profiles.RegisterAsync(new FileProfileDefinition("A", "A", 0, "*.csv", "csv", ",",
                true, "utf-8", new Dictionary<string, object?>(), [], true,
                DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            await resources.RegisterAsync(new ResourceDefinition("ftp-source", "ftp", "FTP source", "local",
                new Dictionary<string, object?>
                {
                    ["host"] = "ftp.example.test", ["port"] = "21", ["encryption"] = "explicit",
                }, null, 0, true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow, MachineId: "M01"));
            await resources.RegisterAsync(new ResourceDefinition("pattern-source",
                "filesystem.local", "Pattern", "local",
                new Dictionary<string, object?> { ["root"] = "/tmp" }, null, 0, true,
                DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
            await resourcesSeedTarget(newDb);

            var preview = await bindings.PreviewCombinationsAsync(
                [("M01", "A")], "ftp-w", 1, "pattern-source", ["target-db"]);
            Assert.Empty(preview.Errors);
            Assert.Empty(preview.MissingResources);
            var item = Assert.Single(preview.Items!);
            Assert.Equal("ftp-source", item.SourceResourceId);
            Assert.Equal("machine-association", item.SourceResolution);

            var created = await bindings.CreateCombinationsAsync(
                [("M01", "A")], "ftp-w", 1, "pattern-source", ["target-db"]);
            Assert.Equal(1, created.Created);
            Assert.Equal("ftp-source", Assert.Single(await bindings.ListAsync()).SourceResourceId);
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }

    private static async Task resourcesSeedTarget(Func<IndustrialDbContext> newDb)
    {
        var resources = new ResourceRegistry(newDb);
        await resources.RegisterAsync(new ResourceDefinition("target-db", "sqlite", "target", "local",
            new Dictionary<string, object?>(), null, 0, true,
            DateTimeOffset.UtcNow, DateTimeOffset.UtcNow));
    }


}
