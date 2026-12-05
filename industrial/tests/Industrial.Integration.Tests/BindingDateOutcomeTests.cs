using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Industrial.Contracts;
using Industrial.Core;
using Xunit;

namespace Industrial.Tests;

/// <summary>A business date's outcome is decided by the files of THAT date,
/// and a day without production is a normal day. These rules are what an
/// operator reads back from the ledger, so they are asserted through the real
/// binding-run path (commands, Elsa execution, ledger) rather than on paper.</summary>
public sealed class BindingDateOutcomeTests
{
    private static DateOnly UtcYesterday => DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);

    [Fact]
    public async Task HeaderOnlyFileIsASuccessfulZeroRowDay()
    {
        using var temp = new BindingTestDir();
        var targetDatabase = Path.Combine(temp.Root, "zero-row-target.db");
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        await BindingTestSupport.SaveTargetAsync(api, targetDatabase);
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("zero-row-template"));
        Assert.True(await BindingTestSupport.ImportStandardBindingAsync(api, "zero-row-template"));

        // A day with no production still exports the CSV header.
        await BindingTestSupport.WriteDatedFileAsync(temp.SourceRoot, UtcYesterday, "record_id,reading\n");
        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "b", ["businessDate"] = UtcYesterday.ToString("yyyy-MM-dd"),
        }));

        var run = Assert.Single(await ledger.ListRunsAsync());
        Assert.Equal(CollectionStatus.Succeeded, run.Status);
        Assert.Equal("b", run.BindingId);
        Assert.Equal("machine", run.MachineId);
        Assert.Equal(UtcYesterday.ToString("yyyy-MM-dd"), run.BusinessDates);
        var date = Assert.Single(await ledger.ListDatesAsync(), row => row.BusinessDate == UtcYesterday);
        Assert.Equal(CollectionDateStatus.Succeeded, date.Status);
        Assert.Equal(1, date.Files);
        var delivery = Assert.Single(await ledger.ListAllDeliveriesAsync());
        Assert.Equal(CollectionStatus.Succeeded, delivery.Status);
        Assert.Equal(0, delivery.Records);
        Assert.Equal(0, await BindingTestSupport.CountRowsAsync(targetDatabase));

        var page = Assert.IsType<JsonObject>(api.Query("industrial/business-dates-query",
            new Dictionary<string, string>
            {
                ["bindingId"] = "b",
                ["status"] = CollectionDateStatus.Succeeded,
                ["from"] = UtcYesterday.ToString("yyyy-MM-dd"),
                ["to"] = UtcYesterday.ToString("yyyy-MM-dd"),
            }));
        Assert.Equal(1, page["total"]!.GetValue<int>());
        var item = Assert.Single(page["items"]!.AsArray())!.AsObject();
        Assert.Equal("b", item["bindingId"]!.GetValue<string>());
        Assert.Equal("machine", item["machineId"]!.GetValue<string>());
        Assert.Equal(UtcYesterday.ToString("yyyy-MM-dd"), item["businessDate"]!.GetValue<string>());
        Assert.Equal(run.Id, item["lastRunId"]!.GetValue<string>());
    }

    [Fact]
    public async Task OnlyDatesWithFailedFilesAreMarkedFailed()
    {
        using var temp = new BindingTestDir();
        var targetDatabase = Path.Combine(temp.Root, "per-date-target.db");
        IRecordSinkFactory[] factories =
        [
            new BindingTestSupport.TargetFactory("flaky", () => new BindingTestSupport.FailOnMarkerSink(
                new SqliteRecordSink(targetDatabase, "flaky"), "BOOM")),
        ];
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger, factories);
        var now = DateTimeOffset.UtcNow;
        await runtime.RequireCapability(IndustrialKeys.ResourceRegistry).RegisterAsync(
            new ResourceDefinition("flaky", "Flaky", "flaky", "test",
                new Dictionary<string, object?>(), null, 0, true, now, now));
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("per-date-template", "flaky"));
        Assert.True(await BindingTestSupport.ImportStandardBindingAsync(api, "per-date-template"));

        var good = UtcYesterday.AddDays(-3);
        var bad = UtcYesterday;
        await BindingTestSupport.WriteDatedFileAsync(temp.SourceRoot, good, "record_id,reading\n1,42\n");
        await BindingTestSupport.WriteDatedFileAsync(temp.SourceRoot, bad, "record_id,reading\n2,43\nBOOM,1\n");
        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "b",
            ["historyFrom"] = good.ToString("yyyy-MM-dd"),
            ["historyTo"] = bad.ToString("yyyy-MM-dd"),
        }));

        var dates = await ledger.ListDatesAsync();
        // The run itself failed, but only on one file of one date.
        Assert.Contains(await ledger.ListRunsAsync(),
            run => run.Status is CollectionStatus.Failed or CollectionStatus.PartialFailure);
        var goodRow = Assert.Single(dates, row => row.BusinessDate == good);
        Assert.Equal(CollectionDateStatus.Succeeded, goodRow.Status);
        Assert.Equal(1, goodRow.Files);
        var badRow = Assert.Single(dates, row => row.BusinessDate == bad);
        Assert.Equal(CollectionDateStatus.Failed, badRow.Status);
        Assert.Contains("connection refused", badRow.Error, StringComparison.OrdinalIgnoreCase);
        // Dates that simply had no file are NoData, not collateral failures.
        Assert.All(dates.Where(row => row.BusinessDate != good && row.BusinessDate != bad),
            row => Assert.Equal(CollectionDateStatus.NoData, row.Status));
    }

    [Fact]
    public void AFailedDateBacksOffOnAutomaticRunsButNotOnManualRuns()
    {
        var now = new DateTimeOffset(2026, 12, 5, 2, 0, 0, TimeSpan.Zero);
        var failed = State("b", UtcYesterday, CollectionDateStatus.Failed, attempts: 1, now);
        var interrupted = State("b", UtcYesterday.AddDays(-1), CollectionDateStatus.Interrupted, attempts: 1, now);

        // Automatic runs wait for the retry delay instead of re-running on every tick.
        Assert.DoesNotContain(UtcYesterday, Plan([failed], UtcYesterday, now, deferFailedRetries: true));
        // An interruption is infrastructure, not a failing file: it is retried at once.
        Assert.Contains(UtcYesterday.AddDays(-1),
            Plan([interrupted, failed], UtcYesterday, now, deferFailedRetries: true));
        // The delay grows with the attempt count and is capped at one day.
        Assert.Contains(UtcYesterday, Plan([failed], UtcYesterday, now.AddMinutes(5), deferFailedRetries: true));
        var third = failed with { Attempts = 3 };
        Assert.DoesNotContain(UtcYesterday, Plan([third], UtcYesterday, now.AddMinutes(19), deferFailedRetries: true));
        Assert.Contains(UtcYesterday, Plan([third], UtcYesterday, now.AddMinutes(20), deferFailedRetries: true));
        var many = failed with { Attempts = 40 };
        Assert.DoesNotContain(UtcYesterday, Plan([many], UtcYesterday, now.AddHours(23), deferFailedRetries: true));
        Assert.Contains(UtcYesterday, Plan([many], UtcYesterday, now.AddHours(24), deferFailedRetries: true));
        // An operator who presses "run" means "run now".
        Assert.Contains(UtcYesterday, Plan([failed], UtcYesterday, now, deferFailedRetries: false));
    }

    [Fact]
    public void CatchUpDaysZeroPlansOnlyTheTargetDate()
    {
        var anchor = UtcYesterday.AddDays(-10);
        var anchored = State("b", anchor, CollectionDateStatus.Succeeded, attempts: 1, DateTimeOffset.UtcNow);

        // No anchor: the target date itself is still collected on the first run.
        Assert.Equal([UtcYesterday], Plan([], UtcYesterday, catchUpDays: 0));
        // With an anchor: "no catch-up" never widens into the whole gap.
        Assert.Equal([UtcYesterday], Plan([anchored], UtcYesterday, catchUpDays: 0));
        // A window is still a window.
        Assert.Equal(3, Plan([anchored], UtcYesterday, catchUpDays: 3).Count);
    }

    [Fact]
    public void BusinessZoneFallsBackToTheDeploymentDefaultThenTheHost()
    {
        var shanghai = TimeZoneInfo.FindSystemTimeZoneById("Asia/Shanghai");

        // No binding zone and no deployment default: the host's own zone, so
        // "yesterday" and a cron hour mean local time on the plant's PC.
        Assert.Equal(TimeZoneInfo.Local.Id, BusinessDatePlanner.ResolveBusinessZone(null).Id);
        Assert.Equal(shanghai.Id, BusinessDatePlanner.ResolveBusinessZone(null, defaultZone: shanghai).Id);
        // A binding's own zone always wins.
        Assert.Equal("America/Los_Angeles", BusinessDatePlanner.ResolveBusinessZone(
            new Dictionary<string, object?> { ["timezone"] = "America/Los_Angeles" },
            defaultZone: shanghai).Id);
        // A misspelled zone is a configuration error, never a silent fallback.
        Assert.Throws<InvalidOperationException>(() =>
            BusinessDatePlanner.DeploymentDefaultZone("Mars/Olympus"));
        Assert.Equal(shanghai.Id, BusinessDatePlanner.DeploymentDefaultZone("Asia/Shanghai").Id);
        Assert.Equal(TimeZoneInfo.Local.Id, BusinessDatePlanner.DeploymentDefaultZone(null).Id);
        Assert.Equal(TimeZoneInfo.Local.Id, BusinessDatePlanner.DeploymentDefaultZone("  ").Id);
    }

    [Fact]
    public void ADatelessFileBelongsToTheDayOfItsLastWriteInTheBusinessZone()
    {
        var written = new DateTimeOffset(2026, 12, 5, 17, 30, 0, TimeSpan.Zero);
        Assert.Equal(new DateOnly(2026, 12, 6),
            FileProfileDiscovery.BusinessDateOf(written, TimeZoneInfo.FindSystemTimeZoneById("Asia/Shanghai")));
        Assert.Equal(new DateOnly(2026, 12, 5),
            FileProfileDiscovery.BusinessDateOf(written, TimeZoneInfo.Utc));
        Assert.Equal(new DateOnly(2026, 12, 5),
            FileProfileDiscovery.BusinessDateOf(written, TimeZoneInfo.FindSystemTimeZoneById("America/Los_Angeles")));
    }

    [Fact]
    public async Task DatelessFileIsCollectedForItsBusinessDateNotItsUtcDay()
    {
        using var temp = new BindingTestDir();
        var targetDatabase = Path.Combine(temp.Root, "zone-target.db");
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        await BindingTestSupport.SaveTargetAsync(api, targetDatabase);
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("zone-template"));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron,timezone,parameters\n" +
                      "b,Zone,machine,zone-template,1,profile,source-1,target,manual,,Asia/Shanghai,catchUpDays=0\n",
        }));

        // The machine writes yesterday's report after local midnight: 01:30 in
        // Shanghai is still the afternoon of the day before in UTC.
        var zone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Shanghai");
        var target = BusinessDatePlanner.LastCompletedBusinessDate(zone);
        var written = new DateTimeOffset(TimeZoneInfo.ConvertTimeToUtc(
            target.ToDateTime(TimeOnly.MinValue).AddHours(1.5), zone));
        var path = Path.Combine(temp.SourceRoot, "report.csv");
        await File.WriteAllTextAsync(path, "record_id,reading\n7,70\n");
        File.SetLastWriteTimeUtc(path, written.UtcDateTime);
        // Precondition of the scenario: the UTC day and the Shanghai day differ.
        Assert.Equal(target.AddDays(-1), DateOnly.FromDateTime(written.UtcDateTime));

        Assert.True(await api.ExecuteAsync("industrial/run-binding",
            new JsonObject { ["bindingId"] = "b" }));

        var date = Assert.Single(await ledger.ListDatesForBindingAsync("b"));
        Assert.Equal(target, date.BusinessDate);
        Assert.Equal(CollectionDateStatus.Succeeded, date.Status);
        Assert.Equal(1, date.Files);
        Assert.Equal(1, await BindingTestSupport.CountRowsAsync(targetDatabase));
        // The stored row is filed under the business date, not the UTC day.
        Assert.Equal([target.ToString("yyyy-MM-dd")], await BindingTestSupport.CollectionDatesAsync(targetDatabase));
    }

    private static IReadOnlyList<DateOnly> Plan(
        IReadOnlyList<CollectionDateState> dates, DateOnly target, DateTimeOffset? now = null,
        bool deferFailedRetries = false, int catchUpDays = 0) =>
        BusinessDatePlanner.Plan(dates, "b", target, catchUpDays, now ?? DateTimeOffset.UtcNow,
            deferFailedRetries: deferFailedRetries);

    private static CollectionDateState State(
        string bindingId, DateOnly date, string status, int attempts, DateTimeOffset updatedAt) =>
        new($"{bindingId}|{date:yyyy-MM-dd}", bindingId, date, status, attempts, null, null, null, 0, "boom",
            updatedAt);
}
