using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Extensions;
using Industrial.Contracts;
using Industrial.Core;
using Xunit;

namespace Industrial.Tests;

/// <summary>The scheduler looks at every binding on every tick (15 s by
/// default). A tick that owes nothing must be read-only and start no run;
/// otherwise an idle plant writes to its ledger all night and pays for an
/// execution engine per binding per tick.</summary>
public sealed class SchedulerTickTests
{
    private const string Header = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                                  "sourceResourceId,targetResourceIds,triggerKind,cron,timezone,parameters\n";

    [Fact]
    public async Task AnIdleBindingAdvancesItsCheckpointOnlyWhenAFireIsOwed()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        await BindingTestSupport.SaveTargetAsync(api, Path.Combine(temp.Root, "tick-target.db"));
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("tick-template"));
        // Once a year: no tick in this test can owe a fire.
        Assert.True(await BindingTestSupport.ImportBindingsAsync(api, Header +
            "b,Tick,machine,tick-template,1,profile,source-1,target,schedule,0 0 1 1 *,UTC,catchUpDays=0\n"));
        var key = BindingSchedule.FireWorkflowId("b");

        Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
        var first = await ledger.GetScheduleCheckpointAsync(key, BindingSchedule.FireVersion);
        Assert.NotNull(first.Checkpoint);

        await Task.Delay(20);
        Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
        // Nothing was owed, so nothing was written: the scan position is
        // exactly where the first tick left it.
        Assert.Equal(first.Checkpoint, (await ledger.GetScheduleCheckpointAsync(key, BindingSchedule.FireVersion)).Checkpoint);
    }

    [Fact]
    public async Task AnOwedFireWithNothingToCollectStartsNoRun()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        await BindingTestSupport.SaveTargetAsync(api, Path.Combine(temp.Root, "owed-target.db"));
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("owed-template"));
        Assert.True(await BindingTestSupport.ImportBindingsAsync(api, Header +
            "b,Owed,machine,owed-template,1,profile,source-1,target,schedule,* * * * *,UTC,catchUpDays=0\n"));
        Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
        var key = BindingSchedule.FireWorkflowId("b");

        // The target date is already collected ...
        var yesterday = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var run = await ledger.StartAsync("b");
        var claim = await ledger.ClaimDateAsync("b", yesterday, run.Id, TimeSpan.FromMinutes(5));
        Assert.NotNull(claim);
        await ledger.CompleteDateAsync(claim.Id, claim.LeaseToken!, CollectionDateStatus.Succeeded, 1, null);
        // ... and an earlier tick left a fire that never ran.
        var owed = DateTimeOffset.UtcNow.AddHours(1);
        await ledger.EnsureScheduleFiresAsync(key, BindingSchedule.FireVersion, [owed]);
        var runsBefore = (await ledger.ListRunsAsync()).Count;

        Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));

        Assert.Equal(runsBefore, (await ledger.ListRunsAsync()).Count);
        // The fire is settled as done: there was nothing left to collect.
        var fire = Assert.Single(await ledger.ListScheduleFiresAsync(), candidate => candidate.DueAtUtc == owed);
        Assert.Equal(ScheduleFireStatus.Succeeded, fire.Status);
    }

    [Fact]
    public async Task RunningABindingWithNothingLeftToCollectSaysSo()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        await BindingTestSupport.SaveTargetAsync(api, Path.Combine(temp.Root, "done-target.db"));
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("done-template"));
        Assert.True(await BindingTestSupport.ImportBindingsAsync(api, Header +
            "b,Done,machine,done-template,1,profile,source-1,target,manual,,UTC,catchUpDays=0\n"));
        var yesterday = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var run = await ledger.StartAsync("b");
        var claim = await ledger.ClaimDateAsync("b", yesterday, run.Id, TimeSpan.FromMinutes(5));
        Assert.NotNull(claim);
        await ledger.CompleteDateAsync(claim.Id, claim.LeaseToken!, CollectionDateStatus.Succeeded, 1, null);
        var runsBefore = (await ledger.ListRunsAsync()).Count;

        // "Run" on a day that is already collected is not a silent success.
        var error = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            api.ExecuteAsync("industrial/run-binding", new JsonObject { ["bindingId"] = "b" }).AsTask());
        Assert.Contains("没有需要采集的日期", error.Message, StringComparison.Ordinal);
        Assert.Contains(yesterday.ToString("yyyy-MM-dd"), error.Message, StringComparison.Ordinal);
        Assert.Equal(runsBefore, (await ledger.ListRunsAsync()).Count);
    }

    [Fact]
    public async Task FinishedFiresArePrunedButOpenOnesStay()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out _, out var ledger);
        var key = BindingSchedule.FireWorkflowId("b");
        var now = DateTimeOffset.UtcNow;
        var old = now.AddDays(-100);
        var recent = now.AddDays(-3);
        var failed = now.AddDays(-40);
        await ledger.EnsureScheduleFiresAsync(key, BindingSchedule.FireVersion, [old, recent, failed]);
        foreach (var (instant, status) in new[] { (old, ScheduleFireStatus.Succeeded), (recent, ScheduleFireStatus.Succeeded), (failed, ScheduleFireStatus.Failed) })
        {
            var claim = await ledger.TryStartScheduleFireAsync(key, BindingSchedule.FireVersion, instant, TimeSpan.FromMinutes(5));
            Assert.True(claim is not null, $"claim failed for {instant:O} ({status}); rows: " +
                string.Join(" | ", (await ledger.ListScheduleFiresAsync()).Select(f => $"{f.DueAtUtc:O} {f.Status} attempts={f.Attempts}")) +
                $" wanted key {key}:v{BindingSchedule.FireVersion}:{instant.ToUniversalTime():O}");
            await ledger.CompleteScheduleFireAsync(claim.Key, claim.Token, status, status == ScheduleFireStatus.Failed ? "boom" : null);
        }
        // Only the finished-and-old row goes. A failed fire is still retryable
        // and a recent success is what the console shows as "last fire".
        Assert.Equal(1, await ledger.PruneScheduleFiresAsync(now.AddDays(-90)));
        var left = await ledger.ListScheduleFiresAsync();
        Assert.DoesNotContain(left, fire => fire.DueAtUtc == old);
        Assert.Contains(left, fire => fire.DueAtUtc == recent);
        Assert.Contains(left, fire => fire.DueAtUtc == failed);
    }
}
