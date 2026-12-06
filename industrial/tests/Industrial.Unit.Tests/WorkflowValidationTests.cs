using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;
using Industrial.TestSupport;

namespace Industrial.Tests;

/// <summary>Workflow definition is the single editable source. Validation
/// errors are located to node/edge paths, and adding a node never requires
/// changing the workflow core or the designer core.</summary>
public sealed class WorkflowValidationTests
{
    [Fact]
    public async Task ValidDefinitionCanBeSavedPublishedAndReadBack()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Reader());
        await fixture.Catalog.RegisterAsync(Sink());
        var definition = Definition();

        var saved = await fixture.Workflows.SaveDraftAsync(definition);
        Assert.Equal(definition, saved);
        var published = await fixture.Workflows.PublishAsync("daily", "{\"elsa\":\"definition\"}");
        Assert.NotNull(published);
        Assert.Equal(1, published.Version);
        var readBack = (await fixture.Workflows.GetPublishedAsync("daily"))!.Definition;
        Assert.Equal("daily", readBack.WorkflowId);
        Assert.Equal(1, readBack.Version);
        Assert.Equal(definition.Nodes.Count, readBack.Nodes.Count);
        Assert.Equal(definition.Edges.Count, readBack.Edges.Count);

        var republished = await fixture.Workflows.PublishAsync("daily", "{\"elsa\":\"v2\"}");
        Assert.NotNull(republished);
        Assert.Equal(2, (await fixture.Workflows.GetPublishedAsync("daily"))!.Version);
    }

    [Fact]
    public async Task IncompleteDraftCanBeSavedAndReloadedButCannotBePublished()
    {
        using var fixture = new Fixture();
        var incomplete = new WorkflowDefinition(
            "draft-only", "Draft only", 1,
            [new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 0, 0)],
            [],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());

        await fixture.Workflows.SaveDraftAsync(incomplete);
        var reloaded = await fixture.Workflows.GetAsync("draft-only");
        Assert.NotNull(reloaded);
        Assert.Equal(incomplete.WorkflowId, reloaded!.WorkflowId);
        Assert.Equal(incomplete.Nodes.Count, reloaded.Nodes.Count);
        Assert.Single(reloaded.Nodes);
        await Assert.ThrowsAsync<InvalidOperationException>(
            async () => await fixture.Workflows.PublishAsync("draft-only", "{}"));
    }

    [Fact]
    public async Task PublishedDefinitionVersionMatchesPublishedVersion()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Reader());
        await fixture.Catalog.RegisterAsync(Sink());
        await fixture.Workflows.SaveDraftAsync(Definition());
        for (var expected = 1; expected <= 3; expected++)
        {
            var version = await fixture.Workflows.NextPublishVersionAsync("daily");
            Assert.Equal(expected, version);
            var published = await fixture.Workflows.PublishAsync("daily", version, $"{{\"version\":{version}}}");
            Assert.NotNull(published);
            Assert.Equal(version, published!.Version);
            Assert.Equal(version, published.Definition.Version);
            var stored = (await fixture.Workflows.GetPublishedVersionAsync("daily", version))!;
            Assert.Equal(version, stored.Definition.Version);
        }
    }

    [Fact]
    public async Task PublishPersistsTheExplicitSnapshotEvenIfDraftChanges()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Reader());
        await fixture.Catalog.RegisterAsync(Sink());
        var original = Definition() with { WorkflowId = "race-flow", Name = "Original" };
        await fixture.Workflows.SaveDraftAsync(original);
        var originalElsa = "{\"version\":1,\"snapshot\":\"Original\"}";
        // Simulate a concurrent editor changing the draft after the Elsa graph
        // was produced but before publish was persisted.
        await fixture.Workflows.SaveDraftAsync(original with { Name = "Changed" });
        var published = await fixture.Workflows.PublishAsync("race-flow", original, originalElsa);
        Assert.NotNull(published);
        Assert.Equal("Original", published!.Definition.Name);
        Assert.Equal("Original", (await fixture.Workflows.GetPublishedAsync("race-flow"))!.Definition.Name);
        Assert.Equal(originalElsa, published.ElsaDefinitionJson);
        Assert.Equal("Changed", (await fixture.Workflows.GetAsync("race-flow"))!.Name);
    }

    [Fact]
    public async Task ValidationErrorsPointToTheExactNodeOrEdge()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Sink());

        var errors = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "daily", "Daily", 1,
            [new WorkflowNode("sink", "industrial.sink.sqlite", new Dictionary<string, object?>(), 0, 0)],
            [],
            new TriggerDefinition("schedule", "0 2 * * *", null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>()));

        Assert.Contains(errors, error => error.Path == "nodes.sink.inputs.records");
        Assert.DoesNotContain(errors, error => error.Path.StartsWith("trigger.", StringComparison.Ordinal));
    }

    [Fact]
    public async Task ResourceTypeMismatchAndInvalidTriggerAreLocated()
    {
        using var fixture = new Fixture();
        await fixture.Resources.RegisterAsync(new ResourceDefinition(
            "db", "database.sqlserver", "DB", "sqlserver",
            new Dictionary<string, object?>(), null, 0, true,
            DateTimeOffset.UnixEpoch, DateTimeOffset.UnixEpoch));
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "typed.source", "Typed Source", "Typed", "source", "Folder", "1.0.0",
            [], [], new Dictionary<string, object?> { ["resourceType"] = "filesystem.local" },
            IndustrialActivityTypes.All[1], []));

        var errors = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "bad", "Bad", 1,
            [new WorkflowNode("source", "typed.source",
                new Dictionary<string, object?> { ["resourceId"] = "db" }, 0, 0)],
            [], new TriggerDefinition("unknown", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>()));

        Assert.Contains(errors, error => error.Code == "RESOURCE_TYPE_MISMATCH");
        Assert.Contains(errors, error => error.Path == "trigger.kind" && error.Code == "INVALID_TRIGGER");
    }

    [Fact]
    public async Task FileTriggerRequiresASourceResource()
    {
        using var fixture = new Fixture();
        var missing = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "watch", "Watch", 1, [], [],
            new TriggerDefinition("file", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>()));
        Assert.Contains(missing, error =>
            error.Path == "trigger.resourceId" && error.Code == "MISSING_WATCH_RESOURCE");

        var valid = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "watch", "Watch", 1, [], [],
            new TriggerDefinition("file", null, null,
                new Dictionary<string, object?> { ["resourceId"] = "source-1" }),
            ["source-1"], new Dictionary<string, object?>()));
        Assert.DoesNotContain(valid, error => error.Code == "INVALID_TRIGGER" ||
                                              error.Code == "MISSING_WATCH_RESOURCE");
    }

    [Fact]
    public async Task MissingCronIsLocated()
    {
        using var fixture = new Fixture();
        var errors = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "scheduled", "Scheduled", 1, [],
            [], new TriggerDefinition("schedule", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>()));
        Assert.Contains(errors, error => error.Path == "trigger.cron" && error.Code == "MISSING_CRON");
    }

    [Fact]
    public async Task RemainingGatesAreLocated()
    {
        using var fixture = new Fixture();
        await fixture.Resources.RegisterAsync(new ResourceDefinition(
            "sql", "database.sqlserver", "SQL", "sqlserver",
            new Dictionary<string, object?>(), "missing-credential", 0, true,
            DateTimeOffset.UnixEpoch, DateTimeOffset.UnixEpoch));

        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "strict.sql", "Strict SQL", "Strict", "sink", "Database", "1.0.0",
            [], [new NodePort("files", PortType.FileBatch, true)],
            new Dictionary<string, object?>
            {
                ["resourceType"] = "database.sqlserver",
            },
            IndustrialActivityTypes.All[6], []));
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "cycle.node", "Cycle Node", "Cycle", "transform", "Swap", "1.0.0",
            [new NodePort("in", PortType.FileBatch, true)],
            [new NodePort("out", PortType.FileBatch, true)],
            new Dictionary<string, object?>(), "Not.Registered.Activity", []));

        var errors = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "remaining", "Remaining", 1,
            [
                new WorkflowNode("source", "strict.sql", new Dictionary<string, object?> { ["resourceId"] = "sql" }, 0, 0),
                new WorkflowNode("a", "cycle.node", new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("b", "cycle.node", new Dictionary<string, object?>(), 200, 0),
            ],
            [
                new WorkflowEdge("a", "out", "b", "in"),
                new WorkflowEdge("b", "out", "a", "in"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            ["missing-resource"], new Dictionary<string, object?>()));

        Assert.Contains(errors, error => error.Code == "CREDENTIAL_MISSING");
        Assert.Contains(errors, error => error.Code == "GRAPH_CYCLE");
        Assert.Contains(errors, error => error.Code == "ACTIVITY_NOT_REGISTERED");
        Assert.Contains(errors, error => error.Path == "resourceReferences.missing-resource");
    }

    [Fact]
    public async Task PortTypeMismatchIsRejectedAtTheEdge()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Reader());
        await fixture.Catalog.RegisterAsync(Sink());
        var definition = Definition() with
        {
            Edges = [new WorkflowEdge("source", "files", "sink", "records")],
        };

        var errors = await fixture.Validator.ValidateAsync(definition);
        Assert.Contains(errors, error => error.Path == "edges[0]" && error.Code == "PORT_TYPE_MISMATCH");
    }

    [Fact]
    public async Task NewNodePluginIsDiscoveredWithoutChangingCore()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "industrial.reader.parquet", "Parquet Reader", "Parse Parquet", "reader.parquet",
            "FileText", "1.0.0",
            [new NodePort("input", PortType.FileBatch, true)],
            [new NodePort("records", PortType.RecordSet, true)],
            new Dictionary<string, object?>(), IndustrialActivityTypes.All[2], []));

        var descriptor = await fixture.Catalog.GetAsync("industrial.reader.parquet");
        Assert.NotNull(descriptor);
        Assert.Equal(PortType.RecordSet, descriptor.Outputs[0].Type);

        var errors = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "parquet", "Parquet", 1,
            [new WorkflowNode("reader", "industrial.reader.parquet", new Dictionary<string, object?>(), 0, 0)],
            [], new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>()));
        Assert.DoesNotContain(errors, error => error.Code == "UNKNOWN_NODE_TYPE");
    }

    [Fact]
    public async Task AdditionalValidationGatesAreLocated()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "strict.reader", "Strict Reader", "Strict", "reader", "FileText", "2.0.0",
            [], [], new Dictionary<string, object?>
            {
                ["required"] = new[] { "resourceId" },
                ["resourceType"] = "filesystem.local",
            },
            IndustrialActivityTypes.All[2], [IndustrialActivityTypes.All[1]]));

        var errors = await fixture.Validator.ValidateAsync(new WorkflowDefinition(
            "strict", "Strict", 1,
            [
                new WorkflowNode("a", "strict.reader", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("a", "strict.reader", new Dictionary<string, object?>(), 0, 0),
            ],
            [], new TriggerDefinition("event", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>()));

        Assert.Contains(errors, error => error.Code == "DUPLICATE_NODE_ID");
        Assert.Contains(errors, error => error.Code == "NODE_VERSION_INCOMPATIBLE");
        Assert.Contains(errors, error => error.Code == "REQUIRED_CONFIG_MISSING");
        Assert.Contains(errors, error => error.Code == "DEPENDENCY_MISSING");
        Assert.Contains(errors, error => error.Code == "MISSING_EVENT");
        foreach (var gate in new[]
        {
            "node-exists", "node-version", "required-config", "resource-exists", "resource-type",
            "credential-ref", "port-exists", "port-type", "required-input", "graph-cycle",
            "data-source-reachable", "trigger", "plugin-dependencies", "activity-registrable",
        }) Assert.Contains(gate, fixture.Validator.Gates);
    }

    [Fact]
    public async Task DataNodeWiredOnlyToATriggerHasNoDataSourcePath()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(ManualTrigger());
        await fixture.Catalog.RegisterAsync(Sink());
        var definition = new WorkflowDefinition(
            "trigger-fed", "Trigger fed", 1,
            [
                new WorkflowNode("trigger", "industrial.trigger.manual", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("sink", "industrial.sink.sqlite", new Dictionary<string, object?>(), 100, 0),
            ],
            [new WorkflowEdge("trigger", "control", "sink", "control")],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());

        var errors = await fixture.Validator.ValidateAsync(definition);
        // The control edge orders execution but never carries data, so the
        // sink has no data path to a producer: exactly the shape the old
        // FilesFrom global fallback used to mask.
        Assert.Contains(errors, error =>
            error.Path == "nodes.sink" && error.Code == "NO_DATA_SOURCE_PATH");
        Assert.Contains(errors, error =>
            error.Path == "nodes.sink.inputs.records" && error.Code == "MISSING_INPUT");
    }

    [Fact]
    public async Task UnwiredArchiveIsRejectedButAWiredArchivePasses()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Archive());

        var unwired = new WorkflowDefinition(
            "archive-only", "Archive only", 1,
            [new WorkflowNode("archive", "industrial.sink.archive", new Dictionary<string, object?>(), 0, 0)],
            [],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());
        Assert.Contains(await fixture.Validator.ValidateAsync(unwired), error =>
            error.Path == "nodes.archive" && error.Code == "NO_DATA_SOURCE_PATH");

        // A declared file edge to a producer satisfies the gate; the old
        // global fallback made this optional wiring silently "work".
        var wired = unwired with
        {
            Nodes =
            [
                new WorkflowNode("source", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("archive", "industrial.sink.archive", new Dictionary<string, object?>(), 100, 0),
            ],
            Edges = [new WorkflowEdge("source", "files", "archive", "files")],
            ResourceReferences = ["source-1"],
        };
        Assert.DoesNotContain(await fixture.Validator.ValidateAsync(wired), error =>
            error.Code == "NO_DATA_SOURCE_PATH");
    }

    private static WorkflowDefinition Definition() => new(
        "daily", "Daily collection", 1,
        [
            new WorkflowNode("source", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 0),
            new WorkflowNode("reader", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
            new WorkflowNode("sink", "industrial.sink.sqlite", new Dictionary<string, object?>(), 200, 0),
        ],
        [
            new WorkflowEdge("source", "files", "reader", "input"),
            new WorkflowEdge("reader", "records", "sink", "records"),
        ],
        new TriggerDefinition("schedule", "0 2 * * *", null, new Dictionary<string, object?>()),
        [], new Dictionary<string, object?>());

    private static NodeDescriptor Source() => new(
        "industrial.filesystem.local", "Local Files", "Filesystem source", "source.filesystem", "Folder",
        "1.0.0", [], [new NodePort("files", PortType.FileBatch, true)],
        new Dictionary<string, object?>(), IndustrialActivityTypes.All[1], []);

    private static NodeDescriptor Reader() => new(
        "industrial.reader.csv", "CSV Reader", "CSV parser", "reader.csv", "FileText",
        "1.0.0", [new NodePort("input", PortType.FileBatch, true)],
        [new NodePort("records", PortType.RecordSet, true)],
        new Dictionary<string, object?>(), IndustrialActivityTypes.All[2], []);

    private static NodeDescriptor Sink() => new(
        "industrial.sink.sqlite", "SQLite Sink", "SQLite target", "sink.sqlite", "Database",
        "1.0.0", [new NodePort("records", PortType.RecordSet, true)], [],
        new Dictionary<string, object?>(), IndustrialActivityTypes.All[7], []);

    private static NodeDescriptor ManualTrigger() => new(
        "industrial.trigger.manual", "Manual Trigger", "Manual start", "trigger", "Play",
        "1.0.0", [], [new NodePort("control", PortType.Control, false)],
        new Dictionary<string, object?>(), IndustrialActivityTypes.All[0], []);

    private static NodeDescriptor Archive() => new(
        "industrial.sink.archive", "Archive", "Archive files", "sink.archive", "Archive",
        "1.0.0", [new NodePort("files", PortType.FileBatch, false)],
        [new NodePort("result", PortType.DeliveryResult, false)],
        new Dictionary<string, object?>(), IndustrialActivityTypes.All[8], []);

    [Fact]
    public async Task ControlEdgesAreClassifiedByPortTypeNotPortName()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(ManualTrigger());
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Sink());
        // A plug-in producer whose control input is named "start": the edge
        // from the trigger is control-typed, so the producer stays an
        // unwired data root and the multi-root gate must fire. Under the
        // old port-name rule this edge was counted as data and masked the
        // second root.
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "custom.producer", "Custom Producer", "plug-in producer", "custom", "Box",
            "1.0.0", [new NodePort("start", PortType.Control, false)],
            [new NodePort("records", PortType.RecordSet, true)],
            new Dictionary<string, object?>(), IndustrialActivityTypes.All[7], []));

        var definition = new WorkflowDefinition(
            "named-control", "Named control", 1,
            [
                new WorkflowNode("trigger", "industrial.trigger.manual", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("producer", "custom.producer", new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("source", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 50),
                new WorkflowNode("sink", "industrial.sink.sqlite", new Dictionary<string, object?>(), 200, 0),
            ],
            [
                new WorkflowEdge("trigger", "control", "producer", "start"),
                new WorkflowEdge("producer", "records", "sink", "records"),
                new WorkflowEdge("source", "files", "sink", "records"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());

        var errors = await fixture.Validator.ValidateAsync(definition);
        Assert.Contains(errors, error => error.Code == "MULTIPLE_DATA_ROOTS");
        Assert.DoesNotContain(errors, error => error.Code == "NO_DATA_SOURCE_PATH");
    }

    [Fact]
    public async Task MultipleRecordSetOutputsAreRejectedAtPublish()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Reader());
        await fixture.Catalog.RegisterAsync(Sink());
        // Stage entries are keyed by node, not by port: a node declaring two
        // RecordSet outputs cannot have them distinguished downstream, so
        // publish must reject it instead of silently dropping one.
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "custom.split", "Split", "two record outputs", "custom", "Box",
            "1.0.0", [new NodePort("records", PortType.RecordSet, true)],
            [
                new NodePort("left", PortType.RecordSet, true),
                new NodePort("right", PortType.RecordSet, true),
            ],
            new Dictionary<string, object?>(), IndustrialActivityTypes.All[7], []));

        var definition = new WorkflowDefinition(
            "split-outputs", "Split outputs", 1,
            [
                new WorkflowNode("source", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("reader", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("split", "custom.split", new Dictionary<string, object?>(), 150, 0),
                new WorkflowNode("sink", "industrial.sink.sqlite", new Dictionary<string, object?>(), 200, 0),
            ],
            [
                new WorkflowEdge("source", "files", "reader", "input"),
                new WorkflowEdge("reader", "records", "split", "records"),
                new WorkflowEdge("split", "left", "sink", "records"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());

        var errors = await fixture.Validator.ValidateAsync(definition);
        Assert.Contains(errors, error => error.Code == "MULTIPLE_RECORD_OUTPUTS");
    }

    [Fact]
    public async Task MergingTwoDataProducersIntoOneConsumerIsRejected()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Reader());
        await fixture.Catalog.RegisterAsync(Sink());

        var definition = new WorkflowDefinition(
            "merge", "Merge", 1,
            [
                new WorkflowNode("source-a", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("source-b", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 100),
                new WorkflowNode("reader-a", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("reader-b", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 100),
                new WorkflowNode("sink", "industrial.sink.sqlite", new Dictionary<string, object?>(), 200, 0),
            ],
            [
                new WorkflowEdge("source-a", "files", "reader-a", "input"),
                new WorkflowEdge("source-b", "files", "reader-b", "input"),
                new WorkflowEdge("reader-a", "records", "sink", "records"),
                new WorkflowEdge("reader-b", "records", "sink", "records"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());

        var errors = await fixture.Validator.ValidateAsync(definition);
        // The product shape is a rooted tree: fan-out is legal, a merge is not
        // (it would make "the input dataset" ambiguous at run time).
        Assert.Contains(errors, error =>
            error.Path == "nodes.sink" && error.Code == "MULTIPLE_DATA_INPUTS");
    }

    [Fact]
    public async Task DeliveryNodeWithAnOutgoingDataEdgeIsRejected()
    {
        using var fixture = new Fixture();
        await fixture.Catalog.RegisterAsync(Source());
        await fixture.Catalog.RegisterAsync(Reader());
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "custom.delivery", "Delivery", "Delivery with result", "sink.custom", "Database",
            "1.0.0", [new NodePort("records", PortType.RecordSet, true)],
            [new NodePort("result", PortType.DeliveryResult, true)],
            new Dictionary<string, object?>(), IndustrialActivityTypes.All[7], [], "sink"));
        await fixture.Catalog.RegisterAsync(new NodeDescriptor(
            "custom.consumer", "Consumer", "Consumes delivery results", "custom", "Box",
            "1.0.0", [new NodePort("result", PortType.DeliveryResult, true)], [],
            new Dictionary<string, object?>(), IndustrialActivityTypes.All[7], []));

        var definition = new WorkflowDefinition(
            "delivery-edge", "Delivery edge", 1,
            [
                new WorkflowNode("source", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("reader", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("delivery", "custom.delivery", new Dictionary<string, object?>(), 200, 0),
                new WorkflowNode("consumer", "custom.consumer", new Dictionary<string, object?>(), 300, 0),
            ],
            [
                new WorkflowEdge("source", "files", "reader", "input"),
                new WorkflowEdge("reader", "records", "delivery", "records"),
                new WorkflowEdge("delivery", "result", "consumer", "result"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());

        var errors = await fixture.Validator.ValidateAsync(definition);
        Assert.Contains(errors, error =>
            error.Path == "nodes.delivery" && error.Code == "DELIVERY_MUST_BE_TERMINAL");
    }

    private sealed class Fixture : IDisposable
    {
        public Fixture()
        {
            Root = Path.Combine(Path.GetTempPath(), "industrial-workflow-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(Root);
            DbPath = Path.Combine(Root, "ledger.db");
            using (var db = IndustrialStore.Create(DbPath)) { }
            Catalog = new NodeCatalog();
            Resources = new ResourceRegistry(() => IndustrialStore.Create(DbPath));
            Vault = new CredentialVault(() => IndustrialStore.Create(DbPath), allowDevelopmentKey: true);
            Validator = new WorkflowValidator(Catalog, Resources, Vault);
            Workflows = new WorkflowRegistry(() => IndustrialStore.Create(DbPath), Validator);
            Resources.BindWorkflows(Workflows);
        }

        public string Root { get; }
        public string DbPath { get; }
        public NodeCatalog Catalog { get; }
        public ResourceRegistry Resources { get; }
        public ICredentialVault Vault { get; }
        public WorkflowValidator Validator { get; }
        public WorkflowRegistry Workflows { get; }

        public void Dispose()
        {
            if (Directory.Exists(Root))
            {
                TempFiles.DeleteDirectory(Root);
            }
        }
    }
}
