using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Gocordis.Platform;
using Industrial.Contracts;
using Industrial.Elsa;
using Industrial.TestSupport;
using Industrial.Plugins;

namespace Industrial.Tests;

/// <summary>Scale gate for the single binding scheduler: one hundred
/// independently scheduled bindings, a hard concurrency ceiling, and one bad
/// binding that must fail without stopping the other 99. The 800-row registry
/// scale stays covered cheaply by
/// CollectionBindingTests.BulkBindingsCreateEightHundredRowsWithoutCopyingWorkflows
/// and the browser scale spec; this gate proves dispatch semantics, not row
/// volume.</summary>
public sealed class BindingSchedulerTests
{
    [Fact]
    public async Task HundredBindingsScheduleWithBoundedConcurrencyAndIsolatedFailure()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-binding-scheduler-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var completedDate = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var sourceFile = Path.Combine(sourceRoot, $"{completedDate:yyyyMMdd}.csv");
        await File.WriteAllTextAsync(sourceFile, "record_id,reading\n1,42\n");
        File.SetLastWriteTimeUtc(sourceFile, DateTime.UtcNow.AddHours(-1));
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, concurrency: 16,
                out var api, out var nodes, out var ledger, out var bindings);
            // Keep each run long enough for the semaphore's real concurrency
            // to be observable; otherwise a hundred trivial runs can serialize.
            await runtime.LoadAsync(new SlowSinkHandlerComponent());
            await nodes.RegisterAsync(new NodeDescriptor(
                "sched.source", "Source", "Source", "source", "Folder", "1.0.0", [],
                [new NodePort("files", Industrial.Contracts.PortType.FileBatch, true)],
                new Dictionary<string, object?>(), IndustrialActivityTypes.All[1], [], "source"));
            await nodes.RegisterAsync(new NodeDescriptor(
                "sched.sink", "Slow sink", "Sink", "sink", "Database", "1.0.0",
                [new NodePort("files", Industrial.Contracts.PortType.FileBatch, true)], [],
                new Dictionary<string, object?>(), IndustrialActivityTypes.All[7], [], "sink"));

            var definition = new WorkflowDefinition(
                "sched-template", "Scheduler template", 1,
                [
                    new WorkflowNode("src", "sched.source",
                        new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0),
                    new WorkflowNode("store", "sched.sink",
                        new Dictionary<string, object?> { ["targetResourceId"] = "{{TargetResource}}" }, 100, 0),
                ],
                [new WorkflowEdge("src", "files", "store", "files")],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                ["{{SourceResource}}"], new Dictionary<string, object?>());
            Assert.True(await api.ExecuteAsync("industrial/save-workflow",
                JsonSerializer.SerializeToNode(definition)));
            Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
                new JsonObject { ["workflowId"] = "sched-template" }));

            Assert.True(await api.ExecuteAsync("industrial/import-file-profiles", new JsonObject
            {
                ["csv"] = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required\n" +
                          "p-sched,Profile,*.csv,csv,,true,utf-8,value=reading,value\n",
            }));
            const string failingBinding = "b-sched-17";
            var csv = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron,parameters\n" +
                      string.Join("\n", Enumerable.Range(0, 100).Select(index =>
                          $"b-sched-{index},Binding {index},machine-{index},sched-template,1," +
                          $"p-sched,{(index == 17 ? "missing-source" : "source-1")}," +
                          $"target-sched-{index},schedule,0 0 1 1 *,catchUpDays=1")) + "\n";
            Assert.True(await api.ExecuteAsync("industrial/import-bindings",
                new JsonObject { ["csv"] = csv }));
            Assert.Equal(100, (await bindings.ListAsync()).Count);

            // First tick only installs scan positions; it must not replay history.
            Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
            var initial = Assert.IsType<JsonObject>(api.Query("industrial/binding-scheduler-status"));
            Assert.Equal(100, initial["scanned"]!.GetValue<int>());
            Assert.Equal(0, initial["fired"]!.GetValue<int>());

            // Move every scan position just before the latest minute boundary:
            // exactly one occurrence becomes due for every binding.
            // Yearly cron gives exactly one occurrence in the window no matter
            // where the tick lands relative to a minute boundary.
            var now = DateTimeOffset.UtcNow;
            var lastOccurrence = new DateTimeOffset(now.Year, 1, 1, 0, 0, 0, TimeSpan.Zero);
            foreach (var binding in await bindings.ListAsync())
            {
                await ledger.SetScheduleCheckpointAsync(
                    BindingSchedule.FireWorkflowId(binding.Id), BindingSchedule.FireVersion,
                    lastOccurrence.AddSeconds(-1), 0);
            }

            Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
            var tick = Assert.IsType<JsonObject>(api.Query("industrial/binding-scheduler-status"));
            Assert.Equal(100, tick["scanned"]!.GetValue<int>());
            Assert.Equal(100, tick["fired"]!.GetValue<int>());
            Assert.Equal(99, tick["succeeded"]!.GetValue<int>());
            Assert.Equal(1, tick["failed"]!.GetValue<int>());
            var peak = tick["peakInFlight"]!.GetValue<int>();
            Assert.InRange(peak, 2, 16);

            var fires = (await ledger.ListScheduleFiresAsync())
                .Where(fire => BindingSchedule.BindingIdFromFireWorkflowId(fire.WorkflowId) is not null)
                .ToArray();
            Assert.Equal(100, fires.Length);
            Assert.Equal(99, fires.Count(fire => fire.Status == ScheduleFireStatus.Succeeded));
            var failed = Assert.Single(fires, fire => fire.Status == ScheduleFireStatus.Failed);
            Assert.Equal(failingBinding,
                BindingSchedule.BindingIdFromFireWorkflowId(failed.WorkflowId));
            Assert.NotNull(failed.Error);
            Assert.Contains("missing-source", failed.Error!);

            var status = Assert.IsType<JsonObject>(api.Query("industrial/binding-status"));
            var reported = status["scheduledFires"]!.AsArray()
                .Single(node => node!["bindingId"]!.GetValue<string>() == failingBinding)!;
            Assert.Equal(ScheduleFireStatus.Failed, reported["status"]!.GetValue<string>());
            Assert.Contains("missing-source", reported["error"]!.GetValue<string>());

            // Pausing a binding removes only that binding from the next tick.
            Assert.True(await api.ExecuteAsync("industrial/set-binding-enabled",
                new JsonObject { ["id"] = "b-sched-0", ["enabled"] = false }));
            Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
            tick = Assert.IsType<JsonObject>(api.Query("industrial/binding-scheduler-status"));
            Assert.Equal(99, tick["scanned"]!.GetValue<int>());

            Assert.True(await api.ExecuteAsync("industrial/set-binding-enabled",
                new JsonObject { ["id"] = "b-sched-0", ["enabled"] = true }));
            Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
            tick = Assert.IsType<JsonObject>(api.Query("industrial/binding-scheduler-status"));
            Assert.Equal(100, tick["scanned"]!.GetValue<int>());

            // Explicit backfill of a day outside the catch-up window still
            // works for a healthy binding, and the bad binding stays
            // independently diagnosable.
            var runsBefore = (await ledger.ListRunsAsync()).Count;
            Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
            {
                ["bindingId"] = "b-sched-1",
                ["businessDate"] = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-4).ToString("yyyy-MM-dd"),
            }));
            Assert.True((await ledger.ListRunsAsync()).Count > runsBefore);
            Assert.Contains("missing-source",
                (await ledger.ListScheduleFiresAsync()).Single(fire => fire.Key == failed.Key).Error);

        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    private sealed class SlowSinkHandler : IIndustrialNodeHandler
    {
        public string NodeType => "sched.sink";
        public IndustrialNodeCompletion Completion => IndustrialNodeCompletion.Delivery;

        public async ValueTask ExecuteAsync(
            IndustrialNodeExecutionContext context, CancellationToken ct = default)
        {
            var file = (await context.Ledger.ListAllFilesAsync(ct)).LastOrDefault()
                       ?? throw new InvalidOperationException("no source file");
            var targetId = context.Node.Config.TryGetValue("targetResourceId", out var configured)
                ? configured?.ToString() ?? "slow-sink"
                : "slow-sink";
            var delivery = await context.Ledger.StartDeliveryAsync(
                file.Id, targetId, $"{file.Id}->{targetId}", "record", context.RunId, ct);
            // Deterministic overlap window for the concurrency gate, even for
            // a replay of an already-succeeded shared file delivery.
            await Task.Delay(50, ct);
            if (delivery.Status == CollectionStatus.Succeeded)
            {
                context.Complete(1, []);
                return;
            }
            var claim = await context.Ledger.TryClaimDeliveryAsync(
                context.RunId!, delivery.Id, TimeSpan.FromMinutes(5), ct);
            // Concurrent replays of the same shared file are already covered
            // by the first claim; they still count as a successful fire.
            if (claim is not null)
                await context.Ledger.CompleteDeliveryAsync(delivery.Id, claim.ClaimToken, 1, ct);
            context.Complete(1, []);
        }
    }

    private sealed class SlowSinkHandlerComponent : Component
    {
        public override string Name => "test.scheduler-slow-sink";

        public override IReadOnlyList<ICapabilityKey> Inject() => [IndustrialKeys.NodeExecutionHandlers];

        public override async ValueTask<Cleanup?> ApplyAsync(Context context)
        {
            var broker = context.Require(IndustrialKeys.NodeExecutionHandlers);
            IDisposable? handle = null;
            await context.EffectAsync(
                () =>
                {
                    handle = broker.Register("sched.sink", new SlowSinkHandler());
                    return ValueTask.CompletedTask;
                },
                () =>
                {
                    handle?.Dispose();
                    return ValueTask.CompletedTask;
                });
            return null;
        }
    }

    [Fact]
    public async Task BindingScheduleDiagnosticsSurviveRuntimeRestart()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-binding-diagnostics-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var bindingId = "persisted-schedule";
        var workflowId = BindingSchedule.FireWorkflowId(bindingId);
        var successDue = DateTimeOffset.UtcNow.AddDays(-3);
        var firstFailureDue = DateTimeOffset.UtcNow.AddDays(-2);
        var retryDue = DateTimeOffset.UtcNow.AddDays(-1);
        try
        {
            await using (var runtime = CreateRuntime(root, sourceRoot, concurrency: 2,
                             out var api, out _, out var ledger, out _))
            {
                var success = await ledger.TryStartScheduleFireAsync(
                    workflowId, BindingSchedule.FireVersion, successDue, TimeSpan.FromMinutes(5));
                Assert.NotNull(success);
                await ledger.CompleteScheduleFireAsync(
                    success!.Key, success.Token, ScheduleFireStatus.Succeeded, null);

                var firstFailure = await ledger.TryStartScheduleFireAsync(
                    workflowId, BindingSchedule.FireVersion, firstFailureDue, TimeSpan.FromMinutes(5));
                Assert.NotNull(firstFailure);
                await ledger.CompleteScheduleFireAsync(
                    firstFailure!.Key, firstFailure.Token, ScheduleFireStatus.Failed, "source unavailable");

                var retry = await ledger.TryStartScheduleFireAsync(
                    workflowId, BindingSchedule.FireVersion, retryDue, TimeSpan.FromMinutes(5));
                Assert.NotNull(retry);
                await ledger.CompleteScheduleFireAsync(
                    retry!.Key, retry.Token, ScheduleFireStatus.Failed, "target unavailable");
                var activeRetry = await ledger.TryStartScheduleFireAsync(
                    workflowId, BindingSchedule.FireVersion, retryDue, TimeSpan.FromMinutes(5));
                Assert.NotNull(activeRetry);

                var status = Assert.IsType<JsonObject>(api.Query("industrial/binding-status"));
                var summary = status["scheduleSummary"]!.AsArray()
                    .Single(node => node!["bindingId"]!.GetValue<string>() == bindingId)!;
                Assert.Equal(2, summary["consecutiveFailures"]!.GetValue<int>());
                Assert.Equal(successDue.ToString("O"), summary["lastSucceededDueAtUtc"]!.GetValue<string>());
                Assert.Equal(firstFailureDue.ToString("O"), summary["failureSinceDueAtUtc"]!.GetValue<string>());
                Assert.True(summary["retryInProgress"]!.GetValue<bool>());
                Assert.Equal(2, summary["attempts"]!.GetValue<int>());
            }

            // The next process converts the orphaned claim to a durable failure;
            // the UI query must still explain the failure streak without a tick.
            await using (var restarted = CreateRuntime(root, sourceRoot, concurrency: 2,
                             out var api, out _, out _, out _))
            {
                var status = Assert.IsType<JsonObject>(api.Query("industrial/binding-status"));
                var summary = status["scheduleSummary"]!.AsArray()
                    .Single(node => node!["bindingId"]!.GetValue<string>() == bindingId)!;
                Assert.Equal(2, summary["consecutiveFailures"]!.GetValue<int>());
                Assert.NotNull(summary["lastSucceededAtUtc"]);
                Assert.False(summary["retryInProgress"]!.GetValue<bool>());
                Assert.Equal(ScheduleFireStatus.Failed, summary["lastStatus"]!.GetValue<string>());
                Assert.Contains("process restarted", summary["lastError"]!.GetValue<string>());
            }
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    [Fact]
    public async Task ScheduleFailureDiagnosticsRedactCredentialsBeforeApiProjection()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-binding-redaction-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, concurrency: 1,
                out var api, out _, out var ledger, out _);
            var due = DateTimeOffset.UtcNow.AddMinutes(-1);
            var claim = await ledger.TryStartScheduleFireAsync(
                BindingSchedule.FireWorkflowId("redacted-binding"), BindingSchedule.FireVersion,
                due, TimeSpan.FromMinutes(5));
            Assert.NotNull(claim);
            await ledger.CompleteScheduleFireAsync(claim!.Key, claim.Token, ScheduleFireStatus.Failed,
                "login failed; User ID=collector; Password=industrial-test-secret; Token=industrial-api-token");

            var status = Assert.IsType<JsonObject>(api.Query("industrial/binding-status"));
            var summary = status["scheduleSummary"]!.AsArray().Single()!;
            var error = summary["lastError"]!.GetValue<string>();
            Assert.Contains("User ID=***", error, StringComparison.Ordinal);
            Assert.Contains("Password=***", error, StringComparison.Ordinal);
            Assert.Contains("Token=***", error, StringComparison.Ordinal);
            Assert.DoesNotContain("industrial-test-secret", error, StringComparison.Ordinal);
            Assert.DoesNotContain("industrial-api-token", error, StringComparison.Ordinal);
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    [Fact]
    public async Task WorkflowScheduleYieldsToBindingScheduleAuthority()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-authority-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var completedDate = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        await File.WriteAllTextAsync(Path.Combine(sourceRoot, $"{completedDate:yyyyMMdd}.csv"),
            "record_id,reading\n1,42\n");
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, concurrency: 2,
                out var api, out _, out var ledger, out var bindings);
            var definition = new WorkflowDefinition(
                "authority-template", "Authority template", 1,
                [
                    new WorkflowNode("src", "industrial.filesystem.local",
                        new Dictionary<string, object?> { ["resourceId"] = "source-1" }, 0, 0),
                    new WorkflowNode("read", "industrial.reader.csv",
                        new Dictionary<string, object?>(), 100, 0),
                    new WorkflowNode("store", "industrial.sink.sqlite",
                        new Dictionary<string, object?> { ["targetResourceId"] = "authority-target" }, 200, 0),
                ],
                [
                    new WorkflowEdge("src", "files", "read", "input"),
                    new WorkflowEdge("read", "records", "store", "records"),
                ],
                new TriggerDefinition("schedule", "*/1 * * * *", null,
                    new Dictionary<string, object?> { ["resourceId"] = "source-1" }),
                ["source-1"], new Dictionary<string, object?>());
            Assert.True(await api.ExecuteAsync("industrial/save-workflow",
                JsonSerializer.SerializeToNode(definition)));
            Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
                new JsonObject { ["workflowId"] = definition.WorkflowId }));
            Assert.True(await api.ExecuteAsync("industrial/import-file-profiles", new JsonObject
            {
                ["csv"] = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required\n" +
                          "p-authority,Profile,*.csv,csv,,true,utf-8,value=reading,value\n",
            }));
            Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                          "sourceResourceId,targetResourceIds,triggerKind,cron\n" +
                          "authority-binding,Authority binding,m-authority,authority-template,1," +
                          "p-authority,source-1,authority-target,manual,\n",
            }));
            Assert.Single(await bindings.ListAsync());

            // The workflow has a due schedule, but it is deployed through a
            // binding: the workflow timer must not create a direct run.
            Assert.True(await api.ExecuteAsync("industrial/scheduler-tick", null));
            Assert.Empty(await ledger.ListRunsAsync());

            // The binding scheduler remains the one owner of automatic runs for
            // this workflow; a manual binding is still scanned but not fired.
            Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
            Assert.Empty(await ledger.ListRunsAsync());
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    private static Runtime CreateRuntime(
        string root, string sourceRoot, int concurrency,
        out ApiGateway api, out INodeCatalog nodes, out ICollectionLedger ledger,
        out ICollectionBindingRegistry bindings)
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
            ["sourceRoot"] = sourceRoot, ["resourceId"] = "source-1",
            ["bindingConcurrency"] = concurrency.ToString(),
            ["schedulerIntervalSeconds"] = "3600",
        });
        registry.ApplyAsync(IndustrialComponents.Types
            .Select(type => IndustrialComponents.Declaration(type)).ToArray())
            .GetAwaiter().GetResult();
        api = console.Api;
        nodes = runtime.RequireCapability(IndustrialKeys.NodeCatalog);
        ledger = runtime.RequireCapability(IndustrialKeys.CollectionLedger);
        bindings = runtime.RequireCapability(IndustrialKeys.CollectionBindings);
        return runtime;
    }
}
