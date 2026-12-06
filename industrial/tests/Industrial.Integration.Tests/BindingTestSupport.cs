using System.Runtime.CompilerServices;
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
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Tests;

/// <summary>One real runtime, a real SQLite target and a template that
/// delivers to it. Binding tests that must observe a business date actually
/// succeeding share this instead of each growing a private copy.</summary>
internal static class BindingTestSupport
{
    public const string TargetTable = "IndustrialRecords";

    public static async Task WriteDatedFileAsync(string root, DateOnly date, string content)
    {
        Directory.CreateDirectory(root);
        await File.WriteAllTextAsync(Path.Combine(root, $"{date:yyyyMMdd}.csv"), content);
    }

    public static async Task SaveTargetAsync(ApiGateway api, string database) =>
        Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
        {
            ["id"] = "target", ["name"] = "Target", ["type"] = "sqlite", ["provider"] = "local",
            ["config"] = new JsonObject { ["database"] = database, ["table"] = "IndustrialRecords" },
            ["enabled"] = true,
        }));

    /// <summary>One binding "b" for the template, manual trigger, UTC,
    /// catchUpDays=0 so a run plans exactly its target date.</summary>
    public static ValueTask<bool> ImportStandardBindingAsync(ApiGateway api, string workflowId) =>
        ImportBindingsAsync(api,
            "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
            "sourceResourceId,targetResourceIds,triggerKind,cron,timezone,parameters\n" +
            $"b,Outcome,machine,{workflowId},1,profile,source-1,target,manual,,UTC,catchUpDays=0\n");

    /// <summary>Registers the machine "machine" and file profile "profile" the
    /// standard binding refers to as real entities: save-binding checks that
    /// every reference exists, the CSV import does not.</summary>
    public static async Task RegisterStandardIdentityAsync(ApiGateway api)
    {
        Assert.True(await api.ExecuteAsync("industrial/save-machine", new JsonObject
        {
            ["id"] = "machine", ["name"] = "Machine", ["endpoint"] = "10.0.0.1", ["enabled"] = true,
        }));
        Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
        {
            ["id"] = "profile", ["name"] = "Profile", ["fileNamePattern"] = "*.csv",
            ["format"] = "csv", ["delimiter"] = ",", ["hasHeader"] = true,
            ["encoding"] = "utf-8", ["mapping"] = new JsonObject(), ["required"] = new JsonArray(),
            ["enabled"] = true,
        }));
    }

    public static ValueTask<bool> ImportBindingsAsync(ApiGateway api, string csv) =>
        api.ExecuteAsync("industrial/import-bindings", new JsonObject { ["csv"] = csv });

    public static WorkflowDefinition DeliveryTemplate(string id, string targetId = "target") => new(
        id, "Delivery template", 1,
        [
            new WorkflowNode("src", "industrial.filesystem.local",
                new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0),
            new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
            new WorkflowNode("store", "industrial.sink.sqlite",
                new Dictionary<string, object?> { ["targetResourceId"] = targetId }, 200, 0),
        ],
        [
            new WorkflowEdge("src", "files", "read", "input"),
            new WorkflowEdge("read", "records", "store", "records"),
        ],
        new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
        ["{{SourceResource}}"], new Dictionary<string, object?>());

    public static async Task SaveAndPublishAsync(ApiGateway api, WorkflowDefinition definition)
    {
        Assert.True(await api.ExecuteAsync("industrial/save-workflow",
            JsonSerializer.SerializeToNode(definition)));
        Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
            new JsonObject { ["workflowId"] = definition.WorkflowId }));
    }

    /// <summary>Counts the rows the sink wrote into the TARGET TABLE the
    /// resource names (not EF's own <c>records</c> table), so a zero is a real
    /// observation and not a query against the wrong table. The sink creates
    /// the table with its first row, so a day that delivered nothing has no
    /// table at all.</summary>
    public static async Task<int> CountRowsAsync(string path)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var exists = connection.CreateCommand();
        exists.CommandText = "SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name = $t;";
        exists.Parameters.AddWithValue("$t", TargetTable);
        if (Convert.ToInt32(await exists.ExecuteScalarAsync()) == 0) return 0;
        await using var count = connection.CreateCommand();
        count.CommandText = "SELECT COUNT(*) FROM " + TargetTable;
        return Convert.ToInt32(await count.ExecuteScalarAsync());
    }

    public static async Task<string[]> CollectionDatesAsync(string path)
    {
        await using var db = IndustrialStore.CreateTarget(path);
        return (await db.Database
            .SqlQueryRaw<string>("SELECT DISTINCT collection_date AS Value FROM " + TargetTable)
            .ToListAsync()).ToArray();
    }

    public static Runtime CreateRuntime(
        BindingTestDir temp, out ApiGateway api, out ICollectionLedger ledger,
        IReadOnlyList<IRecordSinkFactory>? factories = null)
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
            ["root"] = temp.Root, ["allowDevelopmentKey"] = "true", ["seedResource"] = "true",
            ["sourceRoot"] = temp.SourceRoot, ["resourceId"] = "source-1",
            ["schedulerIntervalSeconds"] = "3600", ["timezone"] = "UTC",
        });
        registry.ApplyAsync(IndustrialComponents.Types
            .Select(type => IndustrialComponents.Declaration(type)).ToArray())
            .GetAwaiter().GetResult();
        if (factories is not null)
            runtime.LoadAsync(new SinkFactoriesComponent(factories)).GetAwaiter().GetResult();
        api = console.Api;
        ledger = runtime.RequireCapability(IndustrialKeys.CollectionLedger);
        return runtime;
    }

    /// <summary>Writes normally, but the connection "drops" as soon as a
    /// record carrying the marker is seen, like a target that rejects one file.</summary>
    public sealed class FailOnMarkerSink(IRecordSink inner, string marker) : IRecordSink
    {
        public string TargetId => inner.TargetId;

        public ValueTask<DeliveryResultRef> WriteAsync(
            string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
            string idempotencyKey, CancellationToken ct = default) =>
            inner.WriteAsync(collectionFileId, FailOn(records, marker, ct), idempotencyKey, ct);

        public static async IAsyncEnumerable<RecordEnvelope> FailOn(
            IAsyncEnumerable<RecordEnvelope> records, string marker,
            [EnumeratorCancellation] CancellationToken ct)
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                if (string.Equals(record.Values.GetValueOrDefault("record_id")?.ToString(), marker,
                        StringComparison.Ordinal))
                    throw new IOException("connection refused");
                yield return record;
            }
        }
    }

    public sealed class TargetFactory(string resourceType, Func<IRecordSink> create) : IRecordSinkFactory
    {
        public string ResourceType => resourceType;

        public ValueTask<IRecordSink> CreateAsync(
            ResourceDefinition resource, ICredentialVault vault,
            IReadOnlyDictionary<string, object?>? nodeConfig = null,
            CancellationToken ct = default) => ValueTask.FromResult(create());
    }

    public sealed class SinkFactoriesComponent(IReadOnlyList<IRecordSinkFactory> factories) : Component
    {
        public override string Name => "test.sink-factories";

        public override IReadOnlyList<ICapabilityKey> Inject() => [IndustrialKeys.RecordSinkFactories];

        public override async ValueTask<Cleanup?> ApplyAsync(Context context)
        {
            var broker = context.Require(IndustrialKeys.RecordSinkFactories);
            var handles = factories.Select(factory => broker.Register(factory)).ToArray();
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
}

public sealed class BindingTestDir : IDisposable
{
    public BindingTestDir()
    {
        Root = Path.Combine(Path.GetTempPath(), "industrial-binding-tests-" + Guid.NewGuid().ToString("N"));
        SourceRoot = Path.Combine(Root, "source");
        Directory.CreateDirectory(SourceRoot);
    }

    public string Root { get; }
    public string SourceRoot { get; }

    public void Dispose()
    {
        if (Directory.Exists(Root)) TempFiles.DeleteDirectory(Root);
    }
}
