using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Gocordis.Platform;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.Elsa;
using Industrial.TestSupport;
using Industrial.Persistence;
using Industrial.Plugins;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Tests;

/// <summary>The data-edge contract at run time: edge classification follows
/// the DECLARED PORT TYPE from the node catalog — never the port name — and
/// a plug-in node publishes its record output through the executor-owned
/// stage key so downstream nodes can actually read it.</summary>
public sealed class DataEdgeContractTests
{
    [Fact]
    public async Task CustomNodeWithDataPortNamedControlStillReceivesAndPublishesRecords()
    {
        using var temp = new TempDir();
        await temp.WriteSourceAsync("sample.csv", "record_id,reading\n1,42\n2,43\n");
        await using var runtime = new Gocordis.Core.Runtime();
        var console = new ConsoleHost(runtime);
        await using var registry = new PluginRegistry(runtime);
        console.AttachRegistry(registry);
        registry.ExternalCapabilities.Add(UiContributionRegistry.Key);
        registry.ExternalCapabilities.Add(ApiGateway.Key);
        registry.ExternalCapabilities.Add(TimerKeys.Service);
        await runtime.LoadAsync(new ConsoleCapabilitiesComponent(console));
        await runtime.LoadAsync(new TimerExtensionComponent());

        IndustrialComponents.RegisterFactories(registry, new Dictionary<string, object?>
        {
            ["allowDevelopmentKey"] = "true",
            ["root"] = temp.Root,
            ["seedResource"] = "true",
            ["sourceRoot"] = temp.SourceRoot,
            ["resourceId"] = "source-1",
        });
        registry.RegisterComponentFactory("test.edge-fixtures", _ => new EdgeFixtureComponent(temp.TargetDb));
        var types = IndustrialComponents.Types
            .Where(type => type is not ("industrial.ui" or "industrial.reader.json"))
            .ToList();
        types.Insert(types.IndexOf("industrial.elsa"), "test.edge-fixtures");
        await registry.ApplyAsync(types.Select(type => IndustrialComponents.Declaration(type)).ToArray());

        var nodes = runtime.RequireCapability(IndustrialKeys.NodeCatalog);
        // The adversarial descriptor: its ONLY input port is a RecordSet
        // (data) port literally named "control". Under a port-name rule this
        // edge would be dropped as control and the handler would see no
        // upstream; under the port-type rule it is a data edge.
        await nodes.RegisterAsync(new NodeDescriptor(
            "custom.enrich", "Enrich", "pass-through producer", "custom", "Box",
            "1.0.0", [new NodePort("control", PortType.RecordSet, true)],
            [new NodePort("records", PortType.RecordSet, true)],
            new Dictionary<string, object?>(), IndustrialActivityTypes.All[7], []));

        var targets = runtime.RequireCapability(IndustrialKeys.ResourceRegistry);
        var registered = DateTimeOffset.UtcNow;
        await targets.RegisterAsync(new ResourceDefinition(
            "target-a", "target-a", "target-a", "fixture",
            new Dictionary<string, object?>(), null, 0, true, registered, registered));

        var api = console.Api;
        var definition = new WorkflowDefinition(
            "edge-contract", "Edge contract", 1,
            [
                new WorkflowNode("src", "industrial.filesystem.local",
                    new Dictionary<string, object?> { ["resourceId"] = "source-1" }, 0, 0),
                new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("enrich", "custom.enrich", new Dictionary<string, object?>(), 150, 0),
                new WorkflowNode("store", "industrial.sink.sqlite",
                    new Dictionary<string, object?> { ["targetResourceId"] = "target-a" }, 200, 0),
            ],
            [
                new WorkflowEdge("src", "files", "read", "input"),
                new WorkflowEdge("read", "records", "enrich", "control"),
                new WorkflowEdge("enrich", "records", "store", "records"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            ["source-1"], new Dictionary<string, object?> { ["lookbackDays"] = 1 });

        Assert.True(await api.ExecuteAsync("industrial/save-workflow",
            JsonSerializer.SerializeToNode(definition)));
        Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
            new JsonObject { ["workflowId"] = definition.WorkflowId }));
        Assert.True(await api.ExecuteAsync("industrial/run-workflow", new JsonObject
        {
            ["workflowId"] = definition.WorkflowId, ["resourceId"] = "source-1",
        }));

        await using (var stages = IndustrialStore.CreateStages(temp.Root))
        {
            var stageRows = await stages.StageOutputs.AsNoTracking()
                .Select(row => $"{row.NodeId}:{row.Kind}").ToListAsync();
            EnrichHandler.Log.Enqueue($"stages=[{string.Join(",", stageRows)}]");
        }

        await using var target = IndustrialStore.CreateTarget(temp.TargetDb);
        var rows = await target.Records.AsNoTracking().CountAsync();
        // The enrich handler asserted its wired upstream, transformed each
        // record and published through the executor-owned stage key; the sink
        // could only write these rows if every step of the contract held.
        Assert.True(rows == 2, $"rows={rows}; handlerLog=[{string.Join(" | ", EnrichHandler.Log)}]");
        // The runtime-side port-type classification, pinned as data: the
        // handler saw exactly the declared data upstream (read) even though
        // the port is named "control".
        Assert.Contains(EnrichHandler.Log, line => line.StartsWith("inputs=[read]"));
    }

    [Fact]
    public async Task FanOutRetryDeliversOnlyTheFailedBranchWithoutDuplicatingTheHealthyOne()
    {
        using var temp = new TempDir();
        await temp.WriteSourceAsync("sample.csv", "record_id,reading\n1,42\n2,43\n");
        var flags = new RetryFlags();
        string failedDeliveryId = string.Empty;

        // First run: both branches read the SAME cached reader dataset;
        // target-a delivers, target-b fails mid-stream before writing.
        await ComposeAsync(temp, flags, async (ledger, api) =>
        {
            Assert.True(await PublishAsync(api, FanOutDefinition()));
            Assert.True(await api.ExecuteAsync("industrial/run-workflow", new JsonObject
            {
                ["workflowId"] = "fan-out", ["resourceId"] = "source-1",
            }));
            var retriable = await ledger.GetRetriableDeliveriesAsync();
            failedDeliveryId = Assert.Single(retriable).Id;
            Assert.Equal(2, await CountRowsAsync(temp.TargetDbA));
            Assert.Equal(0, await CountRowsAsync(temp.TargetDbB));
        });

        // Retry: only the failed delivery re-executes. The healthy branch
        // must not gain rows, and the failed branch must converge to the
        // same two records from the reader's stage — never another source.
        flags.FailTargetB = false;
        await ComposeAsync(temp, flags, async (ledger, api) =>
        {
            Assert.True(await api.ExecuteAsync("industrial/retry-failed", new JsonObject
            {
                ["deliveryId"] = failedDeliveryId,
            }));
            Assert.Empty(await ledger.GetRetriableDeliveriesAsync());
            Assert.Equal(2, await CountRowsAsync(temp.TargetDbA));
            Assert.Equal(2, await CountRowsAsync(temp.TargetDbB));
        });

        await using var targetA = IndustrialStore.CreateTarget(temp.TargetDbA);
        await using var targetB = IndustrialStore.CreateTarget(temp.TargetDbB);
        Assert.Equal(2, await targetA.Records.AsNoTracking().CountAsync());
        Assert.Equal(2, await targetA.Records.AsNoTracking()
            .Select(row => new { row.SourceId, row.CollectionDate, row.FileId, row.RowNumber })
            .Distinct().CountAsync());
        Assert.Equal(2, await targetB.Records.AsNoTracking().CountAsync());
    }

    private static WorkflowDefinition FanOutDefinition() => new(
        "fan-out", "Fan out", 1,
        [
            new WorkflowNode("src", "industrial.filesystem.local",
                new Dictionary<string, object?> { ["resourceId"] = "source-1" }, 0, 0),
            new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
            new WorkflowNode("store-a", "industrial.sink.sqlite",
                new Dictionary<string, object?> { ["targetResourceId"] = "target-a" }, 200, -50),
            new WorkflowNode("store-b", "industrial.sink.sqlite",
                new Dictionary<string, object?> { ["targetResourceId"] = "target-b" }, 200, 50),
        ],
        [
            new WorkflowEdge("src", "files", "read", "input"),
            new WorkflowEdge("read", "records", "store-a", "records"),
            new WorkflowEdge("read", "records", "store-b", "records"),
        ],
        new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
        ["source-1"], new Dictionary<string, object?> { ["lookbackDays"] = 1 });

    private static async Task<bool> PublishAsync(ApiGateway api, WorkflowDefinition definition) =>
        await api.ExecuteAsync("industrial/save-workflow",
            JsonSerializer.SerializeToNode(definition)) &&
        await api.ExecuteAsync("industrial/publish-workflow",
            new JsonObject { ["workflowId"] = definition.WorkflowId });

    private static async Task<int> CountRowsAsync(string targetDb)
    {
        await using var db = IndustrialStore.CreateTarget(targetDb);
        return await db.Records.AsNoTracking().CountAsync();
    }

    private async Task ComposeAsync(
        TempDir temp, RetryFlags flags,
        Func<ICollectionLedger, ApiGateway, Task> act)
    {
        await using var runtime = new Gocordis.Core.Runtime();
        var console = new ConsoleHost(runtime);
        await using var registry = new PluginRegistry(runtime);
        console.AttachRegistry(registry);
        registry.ExternalCapabilities.Add(UiContributionRegistry.Key);
        registry.ExternalCapabilities.Add(ApiGateway.Key);
        registry.ExternalCapabilities.Add(TimerKeys.Service);
        await runtime.LoadAsync(new ConsoleCapabilitiesComponent(console));
        await runtime.LoadAsync(new TimerExtensionComponent());

        IndustrialComponents.RegisterFactories(registry, new Dictionary<string, object?>
        {
            ["allowDevelopmentKey"] = "true",
            ["root"] = temp.Root,
            ["seedResource"] = "true",
            ["sourceRoot"] = temp.SourceRoot,
            ["resourceId"] = "source-1",
        });
        registry.RegisterComponentFactory(
            "test.edge-sinks", _ => new RetrySinkFactoriesComponent(temp, flags));
        var types = IndustrialComponents.Types
            .Where(type => type is not ("industrial.ui" or "industrial.reader.json"))
            .ToList();
        types.Insert(types.IndexOf("industrial.elsa"), "test.edge-sinks");
        await registry.ApplyAsync(types.Select(type => IndustrialComponents.Declaration(type)).ToArray());

        var targets = runtime.RequireCapability(IndustrialKeys.ResourceRegistry);
        var registered = DateTimeOffset.UtcNow;
        foreach (var id in new[] { "target-a", "target-b" })
        {
            if (await targets.GetAsync(id) is null)
            {
                await targets.RegisterAsync(new ResourceDefinition(
                    id, id, id, id, new Dictionary<string, object?>(), null,
                    0, true, registered, registered));
            }
        }

        await act(
            runtime.RequireCapability(IndustrialKeys.CollectionLedger),
            console.Api);
    }

    private sealed class RetryFlags
    {
        public bool FailTargetB { get; set; } = true;
    }

    private sealed class RetrySinkFactoriesComponent(TempDir temp, RetryFlags flags) : Component
    {
        public override string Name => "test.edge-sinks";

        public override IReadOnlyList<ICapabilityKey> Inject() => [IndustrialKeys.RecordSinkFactories];

        public override async ValueTask<Cleanup?> ApplyAsync(Context context)
        {
            var broker = context.Require(IndustrialKeys.RecordSinkFactories);
            var handles = new[]
            {
                broker.Register(new TargetFactory("target-a",
                    () => new SqliteRecordSink(temp.TargetDbA, "target-a"))),
                broker.Register(new TargetFactory("target-b",
                    () => flags.FailTargetB
                        ? new FailingSink()
                        : new SqliteRecordSink(temp.TargetDbB, "target-b"))),
            };
            await context.EffectAsync(
                () => ValueTask.CompletedTask,
                () =>
                {
                    foreach (var handle in handles.Reverse()) handle.Dispose();
                    return ValueTask.CompletedTask;
                });
            return null;
        }
    }

    private sealed class TargetFactory(string resourceType, Func<IRecordSink> create) : IRecordSinkFactory
    {
        public string ResourceType => resourceType;

        public ValueTask<IRecordSink> CreateAsync(
            ResourceDefinition resource, ICredentialVault vault,
            IReadOnlyDictionary<string, object?>? nodeConfig = null,
            CancellationToken ct = default) => ValueTask.FromResult(create());
    }

    /// <summary>Fails mid-stream before writing anything, so recovery has no
    /// partial business rows to clean up.</summary>
    private sealed class FailingSink : IRecordSink
    {
        public string TargetId => "target-b";

        public async ValueTask<DeliveryResultRef> WriteAsync(
            string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
            string idempotencyKey, CancellationToken ct = default)
        {
            var count = 0;
            await foreach (var _ in records.WithCancellation(ct))
            {
                count++;
                if (count == 2) throw new IOException("mid-stream disconnect");
            }

            return new DeliveryResultRef("partial", TargetId, count);
        }
    }

    /// <summary>Registers the pass-through enrich handler. The handler fails
    /// the run (throws) unless the executor wired exactly the declared data
    /// upstream — discriminating port-type classification from the old
    /// port-name rule.</summary>
    private sealed class EdgeFixtureComponent(string targetDb) : Component
    {
        public override string Name => "test.edge-fixtures";

        public override IReadOnlyList<ICapabilityKey> Inject() =>
            [IndustrialKeys.NodeExecutionHandlers, IndustrialKeys.RecordSinkFactories];

        public override async ValueTask<Cleanup?> ApplyAsync(Context context)
        {
            var handlerBroker = context.Require(IndustrialKeys.NodeExecutionHandlers);
            var handlerHandle = handlerBroker.Register("custom.enrich", new EnrichHandler());
            var factoryBroker = context.Require(IndustrialKeys.RecordSinkFactories);
            var factoryHandle = factoryBroker.Register(new TargetFactory("target-a",
                () => new SqliteRecordSink(targetDb, "target-a")));
            var handles = new[] { handlerHandle, factoryHandle };
            await context.EffectAsync(
                () => ValueTask.CompletedTask,
                () =>
                {
                    foreach (var handle in handles.Reverse()) handle.Dispose();
                    return ValueTask.CompletedTask;
                });
            return null;
        }
    }

    private sealed class EnrichHandler : IIndustrialNodeHandler
    {
        public static readonly System.Collections.Concurrent.ConcurrentQueue<string> Log = new();

        public string NodeType => "custom.enrich";

        public async ValueTask ExecuteAsync(
            IndustrialNodeExecutionContext context, CancellationToken ct = default)
        {
            Log.Enqueue($"inputs=[{string.Join(",", context.Inputs)}] publish={context.PublishRecords is not null}");
            // Declared data upstream only — the adversarially named "control"
            // input must be recognized as data because of its TYPE.
            var upstream = Assert.Single(context.Inputs);
            Assert.Equal("read", upstream);
            // Records(nodeId) yields the records wired INTO that node, so the
            // handler reads its own node id — the same contract the built-in
            // sinks use.
            var published = await context.PublishRecords!(
                ReadTransformed(context.Records(context.Node.Id, ct)), ct);
            Assert.NotNull(published);
            Log.Enqueue($"published records={published.RecordCount}");
        }

        private static async IAsyncEnumerable<RecordEnvelope> ReadTransformed(
            IAsyncEnumerable<RecordEnvelope> records,
            [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct = default)
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                var values = new Dictionary<string, object?>(record.Values)
                {
                    ["record_id"] = record.Values.GetValueOrDefault("record_id")?.ToString() + "!",
                };
                yield return new RecordEnvelope(values, record.Source, record.RecordTime,
                    record.Header, record.SourceDate);
            }
        }
    }

    private sealed class TempDir : IDisposable
    {
        public TempDir()
        {
            Root = Path.Combine(Path.GetTempPath(), "industrial-edge-" + Guid.NewGuid().ToString("N"));
            SourceRoot = Path.Combine(Root, "source");
            Directory.CreateDirectory(SourceRoot);
            TargetDb = Path.Combine(Root, "industrial-target.db");
            TargetDbA = Path.Combine(Root, "industrial-target-a.db");
            TargetDbB = Path.Combine(Root, "industrial-target-b.db");
        }

        public string Root { get; }
        public string SourceRoot { get; }
        public string TargetDb { get; }
        public string TargetDbA { get; }
        public string TargetDbB { get; }

        public Task WriteSourceAsync(string name, string contents)
        {
            var path = Path.Combine(SourceRoot, name);
            File.WriteAllText(path, contents);
            File.SetLastWriteTimeUtc(path, DateTimeOffset.UtcNow.AddHours(-1).UtcDateTime);
            return Task.CompletedTask;
        }

        public void Dispose()
        {
            if (Directory.Exists(Root)) Directory.Delete(Root, recursive: true);
        }
    }
}
