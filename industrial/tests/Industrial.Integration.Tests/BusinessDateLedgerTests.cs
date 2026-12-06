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
using Industrial.Plugins;
using Microsoft.Data.Sqlite;

namespace Industrial.Tests;

/// <summary>Business dates are independent of WorkflowRun: the runtime plans
/// source+date work, confirms NoData explicitly, and never re-collects a
/// terminal date unless a known incomplete row or an explicit catch-up asks
/// for it. The boundary is the last COMPLETED local business date, not UTC
/// "today", whose production window is still open.
/// </summary>
public sealed class BusinessDateLedgerTests
{
    [Fact]
    public void PlannerUsesHolesKnownFailuresAndBoundedCatchUp()
    {
        var target = new DateOnly(2026, 11, 18);
        var dates = new[]
        {
            State("b", new DateOnly(2026, 11, 15), CollectionDateStatus.Succeeded),
            State("b", new DateOnly(2026, 11, 16), CollectionDateStatus.Failed),
            State("b", new DateOnly(2026, 11, 17), CollectionDateStatus.Succeeded),
            State("other", new DateOnly(2026, 11, 10), CollectionDateStatus.Failed),
        };
        var planned = BusinessDatePlanner.Plan(dates, "b", target, 7);
        Assert.Equal(new[]
        {
            new DateOnly(2026, 11, 16), new DateOnly(2026, 11, 18),
        }, planned);

        // NoData inside the late-file window stays re-probeable. catchUpDays 0
        // means "the target date and nothing synthesized before it", so the
        // target is planned next to the re-probed day.
        var noData = new[] { State("b", target.AddDays(-1), CollectionDateStatus.NoData) };
        Assert.Equal(new[] { target.AddDays(-1), target },
            BusinessDatePlanner.Plan(noData, "b", target, 0));
        var reopened = new[] { State("b", target.AddDays(-1), CollectionDateStatus.Pending) };
        Assert.Equal(new[] { target.AddDays(-1), target },
            BusinessDatePlanner.Plan(reopened, "b", target, 0));

        var bounded = BusinessDatePlanner.Plan([], "b", target, 3);
        Assert.Equal(3, bounded.Count);
        Assert.Equal(target.AddDays(-2), bounded[0]);
        Assert.Equal(30, BusinessDatePlanner.DefaultCatchUpDays);
        Assert.Equal(30, BusinessDatePlanner.MaxAutomaticCatchUpDays);
        Assert.Equal(366, BusinessDatePlanner.MaxExplicitHistoryDays);
    }

    [Fact]
    public async Task CompletedNoDataRemainsAuditableAndIsReprobed()
    {
        using var temp = new TempDir();
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot,
            out _, out var ledger);
        var run = await ledger.StartAsync("no-data-binding");
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var claim = await ledger.ClaimDateAsync("no-data-binding", date, run.Id,
            TimeSpan.FromMinutes(5));
        Assert.NotNull(claim);

        await ledger.CompleteDateAsync(claim.Id, claim.LeaseToken!, CollectionDateStatus.NoData,
            0, "no source file was discovered");

        var state = Assert.Single(await ledger.ListDatesAsync());
        Assert.Equal(CollectionDateStatus.NoData, state.Status);
        Assert.Contains("no source file", state.Error ?? string.Empty);
        Assert.Contains(date, BusinessDatePlanner.Plan([state], "no-data-binding", date, 0));
    }

    [Fact]
    public async Task NoDataDateCanBeReclaimedAndCompletedWhenTheLateFileArrives()
    {
        using var temp = new TempDir();
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot,
            out _, out var ledger);
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var firstRun = await ledger.StartAsync("late-file-binding");
        var firstClaim = await ledger.ClaimDateAsync("late-file-binding", date, firstRun.Id,
            TimeSpan.FromMinutes(5));
        Assert.NotNull(firstClaim);
        await ledger.CompleteDateAsync(firstClaim.Id, firstClaim.LeaseToken!,
            CollectionDateStatus.NoData, 0, "no source file was discovered");

        var secondRun = await ledger.StartAsync("late-file-binding");
        var reprobe = await ledger.ClaimDateAsync("late-file-binding", date, secondRun.Id,
            TimeSpan.FromMinutes(5));
        Assert.NotNull(reprobe);
        await ledger.CompleteDateAsync(reprobe.Id, reprobe.LeaseToken!,
            CollectionDateStatus.Succeeded, 1, null);

        var state = Assert.Single(await ledger.ListDatesAsync());
        Assert.Equal(CollectionDateStatus.Succeeded, state.Status);
        Assert.Equal(1, state.Files);
        Assert.DoesNotContain(date, BusinessDatePlanner.Plan([state], "late-file-binding", date, 0));
    }

    [Fact]
    public async Task ReopenDateDoesNotOverwriteASucceededDate()
    {
        using var temp = new TempDir();
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot,
            out _, out var ledger);
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-2);
        var run = await ledger.StartAsync("succeeded-binding");
        var claim = await ledger.ClaimDateAsync("succeeded-binding", date, run.Id,
            TimeSpan.FromMinutes(5));
        Assert.NotNull(claim);
        await ledger.CompleteDateAsync(claim.Id, claim.LeaseToken!,
            CollectionDateStatus.Succeeded, 1, null);

        var reopened = await ledger.ReopenDateAsync("succeeded-binding", date);
        Assert.NotNull(reopened);
        Assert.Equal(CollectionDateStatus.Succeeded, reopened.Status);
        Assert.DoesNotContain(date,
            BusinessDatePlanner.Plan([reopened], "succeeded-binding",
                DateOnly.FromDateTime(DateTime.UtcNow), 0));
    }

    [Fact]
    public async Task CorrectedSucceededDateReopensWithDurableAuditAndRunOutcome()
    {
        using var temp = new TempDir();
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot,
            out _, out var ledger);
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-2);
        var originalRun = await ledger.StartAsync("corrected-binding");
        var initialClaim = await ledger.ClaimDateAsync("corrected-binding", date, originalRun.Id,
            TimeSpan.FromMinutes(5));
        Assert.NotNull(initialClaim);
        await ledger.CompleteDateAsync(initialClaim.Id, initialClaim.LeaseToken!,
            CollectionDateStatus.Succeeded, 1, null, runId: originalRun.Id);

        var detectedAt = DateTimeOffset.UtcNow;
        Assert.True(await ledger.ReopenCorrectedDateAsync(
            "corrected-binding", date, "source-1", "line.csv",
            "source-1|/source/line.csv|old-hash", "source-1|/source/line.csv|new-hash",
            detectedAt));
        var pending = Assert.Single(await ledger.ListDatesForBindingAsync("corrected-binding"));
        Assert.Equal(CollectionDateStatus.Pending, pending.Status);
        Assert.Equal(detectedAt.ToUniversalTime(), pending.LastSourceProbeAtUtc);

        var eventRow = Assert.Single(await ledger.ListDateCorrectionsAsync("corrected-binding"));
        Assert.Equal("Detected", eventRow.Status);
        Assert.Equal("line.csv", eventRow.RelativePath);
        Assert.Contains("old-hash", eventRow.PreviousIdentityKey);
        Assert.Contains("new-hash", eventRow.CurrentIdentityKey);

        var correctedRun = "correction-run-1";
        var correctedClaim = await ledger.ClaimDateAsync("corrected-binding", date, correctedRun,
            TimeSpan.FromMinutes(5));
        Assert.NotNull(correctedClaim);
        Assert.Equal("Reprocessing",
            Assert.Single(await ledger.ListDateCorrectionsAsync("corrected-binding")).Status);
        await ledger.CompleteDateAsync(correctedClaim.Id, correctedClaim.LeaseToken!,
            CollectionDateStatus.Succeeded, 1, null, runId: correctedRun);
        eventRow = Assert.Single(await ledger.ListDateCorrectionsAsync("corrected-binding"));
        Assert.Equal("Reprocessed", eventRow.Status);
        Assert.Equal(correctedRun, eventRow.RunId);
    }

    [Fact]
    public void PlannerReprobesNoDataButNotMaintenance()
    {
        var target = new DateOnly(2026, 11, 20);
        var dates = new[]
        {
            State("b", target.AddDays(-3), CollectionDateStatus.Succeeded),
            State("b", target.AddDays(-2), CollectionDateStatus.NoData),
            State("b", target.AddDays(-1), CollectionDateStatus.Maintenance),
        };

        var planned = BusinessDatePlanner.Plan(dates, "b", target, 7);
        Assert.Contains(target.AddDays(-2), planned);
        Assert.DoesNotContain(target.AddDays(-1), planned);
        Assert.Contains(target, planned);
    }

    [Fact]
    public void NoDataOutsideLateWindowIsTerminal()
    {
        var target = new DateOnly(2026, 11, 20);
        var stale = new[] { State("b", target.AddDays(-31), CollectionDateStatus.NoData) };

        // The stale day stays terminal; only the target itself is planned.
        Assert.Equal(new[] { target },
            BusinessDatePlanner.Plan(stale, "b", target, 0, lateProbeDays: 30));
    }

    [Fact]
    public async Task MaintenanceDateIsAuditableAndCanBeReopened()
    {
        using var temp = new TempDir();
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot,
            out var api, out var ledger);
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-3);
        var day = date.ToString("yyyy-MM-dd");

        Assert.True(await api.ExecuteAsync("industrial/mark-date-maintenance", new JsonObject
        {
            ["bindingId"] = "maintenance-binding", ["date"] = day,
            ["reason"] = "planned shutdown",
        }));
        var state = Assert.Single(await ledger.ListDatesAsync(),
            row => row.BindingId == "maintenance-binding");
        Assert.Equal(CollectionDateStatus.Maintenance, state.Status);
        Assert.Equal("planned shutdown", state.Error);
        Assert.Empty(BusinessDatePlanner.Plan([state], "maintenance-binding", date, 0));

        Assert.True(await api.ExecuteAsync("industrial/reopen-date", new JsonObject
        {
            ["bindingId"] = "maintenance-binding", ["date"] = day,
        }));
        state = Assert.Single(await ledger.ListDatesAsync(),
            row => row.BindingId == "maintenance-binding");
        Assert.Equal(CollectionDateStatus.Pending, state.Status);
        Assert.Contains(date, BusinessDatePlanner.Plan([state], "maintenance-binding", date, 0));
    }

    [Fact]
    public void BusinessTimezoneBoundaryUsesLocalYesterdayAndValidatesOverrides()
    {
        var now = new DateTimeOffset(2026, 11, 28, 23, 30, 0, TimeSpan.Zero);
        Assert.Equal(new DateOnly(2026, 11, 27),
            BusinessDatePlanner.LastCompletedBusinessDate(TimeZoneInfo.Utc, now));
        var ahead = TimeZoneInfo.CreateCustomTimeZone(
            "business-ahead", TimeSpan.FromHours(13), "Ahead", "Ahead");
        Assert.Equal(new DateOnly(2026, 11, 28),
            BusinessDatePlanner.LastCompletedBusinessDate(ahead, now));

        // Without a binding zone the caller's deployment default applies.
        Assert.Equal(TimeZoneInfo.Utc.Id,
            BusinessDatePlanner.ResolveBusinessZone(null, defaultZone: TimeZoneInfo.Utc).Id);
        Assert.Equal(TimeZoneInfo.Utc.Id,
            BusinessDatePlanner.ResolveBusinessZone(new Dictionary<string, object?>
            {
                ["timezone"] = " ",
            }, defaultZone: TimeZoneInfo.Utc).Id);
        Assert.Throws<InvalidOperationException>(() =>
            BusinessDatePlanner.ResolveBusinessZone(new Dictionary<string, object?>
            {
                ["timezone"] = "Mars/Olympus",
            }));
        Assert.True(BusinessDatePlanner.TryParseOverride("2026-11-01", out var parsed));
        Assert.Equal(new DateOnly(2026, 11, 1), parsed);
        Assert.False(BusinessDatePlanner.TryParseOverride(null, out _));
        Assert.Throws<InvalidOperationException>(() =>
            BusinessDatePlanner.TryParseOverride("today", out _));
    }

    [Fact]
    public async Task AutomaticBindingRunNeverCollectsTheOpenBusinessDate()
    {
        using var temp = new TempDir();
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var yesterday = today.AddDays(-1);
        await WriteDatedFileAsync(temp.SourceRoot, today);
        await WriteDatedFileAsync(temp.SourceRoot, yesterday);
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot, out var api, out var ledger);
        // A template that really delivers: "yesterday succeeded" is then a
        // collection that reached the target, not a side effect of a
        // source-only run being re-fired.
        var targetDatabase = Path.Combine(temp.Root, "automatic-target.db");
        await BindingTestSupport.SaveTargetAsync(api, targetDatabase);
        await SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("date-template"));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron,timezone\n" +
                      "date-binding,Date binding,date-machine,date-template,1,profile,source-1," +
                      "target,schedule,* * * * *,UTC\n",
        }));
        // Exactly one due occurrence: the cron fires on the minute and the
        // checkpoint sits on that boundary. A tick that owed two fires would
        // run the binding twice, and the second run legitimately plans
        // neither the day the first one completed nor its parameters.
        var minute = DateTimeOffset.FromUnixTimeSeconds(DateTimeOffset.UtcNow.ToUnixTimeSeconds() / 60 * 60);
        await ledger.SetScheduleCheckpointAsync(
            BindingSchedule.FireWorkflowId("date-binding"), BindingSchedule.FireVersion,
            minute, 0);
        Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));

        var dates = await ledger.ListDatesAsync();
        Assert.DoesNotContain(dates, date => date.BusinessDate == today);
        Assert.Contains(dates, date => date.BusinessDate == yesterday &&
            date.Status == CollectionDateStatus.Succeeded && date.Files == 1);
        Assert.Equal(1, await BindingTestSupport.CountRowsAsync(targetDatabase));
        Assert.All(await ledger.ListAllFilesAsync(), file =>
            Assert.NotEqual(today, DateOnly.FromDateTime(file.SourceDate.UtcDateTime)));
        var values = Assert.IsType<JsonObject>(api.Query("industrial/binding-run-parameters"));
        Assert.Equal(yesterday.ToString("yyyy-MM-dd"), values["BusinessDate"]!.GetValue<string>());
        Assert.Equal(TimeZoneInfo.Utc.Id, values["BusinessTimeZone"]!.GetValue<string>());
        Assert.Contains(yesterday.ToString("yyyy-MM-dd"),
            values["BusinessDates"]!.GetValue<string>().Split(','));
    }

    [Fact]
    public async Task ScheduledCorrectionReopensDateAuditsAndReplacesTargetRows()
    {
        using var temp = new TempDir();
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        await BindingTestSupport.WriteDatedFileAsync(
            temp.SourceRoot, date, "record_id,reading\n1,42\n");
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot,
            out var api, out var ledger);
        var targetDatabase = Path.Combine(temp.Root, "correction-target.db");
        await BindingTestSupport.SaveTargetAsync(api, targetDatabase);
        Assert.True(await api.ExecuteAsync("industrial/save-machine", new JsonObject
        {
            ["id"] = "machine", ["name"] = "Machine", ["endpoint"] = "10.0.0.1", ["enabled"] = true,
        }));
        Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
        {
            ["id"] = "profile", ["name"] = "Profile", ["fileNamePattern"] = "*.csv",
            ["format"] = "csv", ["delimiter"] = ",", ["hasHeader"] = true,
            ["encoding"] = "utf-8", ["mapping"] = new JsonObject(), ["required"] = new JsonArray(),
            ["table"] = BindingTestSupport.TargetTable,
            ["fileTable"] = "IndustrialFiles", ["enabled"] = true,
        }));
        await BindingTestSupport.SaveAndPublishAsync(api,
            BindingTestSupport.DeliveryTemplate("correction-template"));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron,timezone,parameters\n" +
                      "correction-binding,Correction,machine,correction-template,1,profile,source-1," +
                      "target,schedule,* * * * *,UTC,catchUpDays=0\n",
        }));

        var fireWorkflowId = BindingSchedule.FireWorkflowId("correction-binding");
        var fireMinute = DateTimeOffset.FromUnixTimeSeconds(DateTimeOffset.UtcNow.ToUnixTimeSeconds() / 60 * 60);
        await ledger.SetScheduleCheckpointAsync(fireWorkflowId, BindingSchedule.FireVersion, fireMinute, 0);
        Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));
        Assert.Contains(await ledger.ListDatesForBindingAsync("correction-binding"), row =>
            row.BusinessDate == date && row.Status == CollectionDateStatus.Succeeded);
        Assert.Equal("42", await ReadTargetReadingAsync(targetDatabase));

        await BindingTestSupport.WriteDatedFileAsync(
            temp.SourceRoot, date, "record_id,reading\n1,84\n");
        await ledger.SetScheduleCheckpointAsync(fireWorkflowId, BindingSchedule.FireVersion,
            fireMinute.AddMinutes(-5), 0);
        Assert.True(await api.ExecuteAsync("industrial/binding-scheduler-tick", null));

        var state = Assert.Single(await ledger.ListDatesForBindingAsync("correction-binding"));
        Assert.Equal(CollectionDateStatus.Succeeded, state.Status);
        Assert.Equal("84", await ReadTargetReadingAsync(targetDatabase));
        Assert.Equal(1, await ReadTargetRowCountAsync(targetDatabase));
        Assert.Equal(1, await ReadTargetFileRegistryCountAsync(targetDatabase));
        var audit = Assert.Single(await ledger.ListDateCorrectionsAsync("correction-binding"));
        Assert.Equal("Reprocessed", audit.Status);
        Assert.Equal(date, audit.BusinessDate);
        Assert.EndsWith(".csv", audit.RelativePath, StringComparison.OrdinalIgnoreCase);
        Assert.NotNull(audit.RunId);
        var apiAudit = Assert.IsType<JsonArray>(api.Query("industrial/date-corrections-query",
            new Dictionary<string, string> { ["bindingId"] = "correction-binding" }));
        Assert.Single(apiAudit);
    }

    private static async Task<string?> ReadTargetReadingAsync(string path)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT reading FROM IndustrialRecords;";
        return (string?)await command.ExecuteScalarAsync();
    }

    private static async Task<long> ReadTargetRowCountAsync(string path)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT COUNT(*) FROM IndustrialRecords;";
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    private static async Task<long> ReadTargetFileRegistryCountAsync(string path)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT COUNT(*) FROM IndustrialFiles;";
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    [Fact]
    public async Task BindingTriggerTimezoneDecidesTheCompletedDate()
    {
        using var temp = new TempDir();
        var zone = TimeZoneInfo.FindSystemTimeZoneById("America/Los_Angeles");
        var expected = BusinessDatePlanner.LastCompletedBusinessDate(zone);
        await WriteDatedFileAsync(temp.SourceRoot, expected);
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot, out var api, out var ledger);
        await SaveAndPublishAsync(api, SourceOnlyTemplate("zone-template"));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron,timezone\n" +
                      "zone-binding,Zone,date-machine,zone-template,1,profile,source-1," +
                      "target,manual,,America/Los_Angeles\n",
        }));
        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "zone-binding",
        }));
        var values = Assert.IsType<JsonObject>(api.Query("industrial/binding-run-parameters"));
        Assert.Equal(expected.ToString("yyyy-MM-dd"), values["BusinessDate"]!.GetValue<string>());
        Assert.Equal(zone.Id, values["BusinessTimeZone"]!.GetValue<string>());
        // This template has no delivery node, so the run is correctly Failed;
        // the assertion here is that the ledger planned the zone's completed
        // date rather than UTC/today.
        Assert.Contains(await ledger.ListDatesAsync(),
            date => date.BusinessDate == expected);
    }

    [Fact]
    public async Task ExplicitBusinessDateBackfillsOnePastDateOnly()
    {
        using var temp = new TempDir();
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var yesterday = today.AddDays(-1);
        var past = today.AddDays(-5);
        await WriteDatedFileAsync(temp.SourceRoot, today);
        await WriteDatedFileAsync(temp.SourceRoot, yesterday);
        await WriteDatedFileAsync(temp.SourceRoot, past);
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot, out var api, out var ledger);
        await SaveAndPublishAsync(api, SourceOnlyTemplate("history-template"));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron\n" +
                      "history-binding,History,date-machine,history-template,1,profile,source-1," +
                      "target,manual,\n",
        }));

        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "history-binding", ["businessDate"] = past.ToString("yyyy-MM-dd"),
        }));
        var dates = await ledger.ListDatesAsync();
        Assert.Equal(new[] { past }, dates.Select(date => date.BusinessDate).ToArray());
        var file = Assert.Single(await ledger.ListAllFilesAsync());
        Assert.Equal(past, DateOnly.FromDateTime(file.SourceDate.UtcDateTime));
        var values = Assert.IsType<JsonObject>(api.Query("industrial/binding-run-parameters"));
        Assert.Equal(past.ToString("yyyy-MM-dd"), values["BusinessDate"]!.GetValue<string>());
        Assert.Single(values["BusinessDates"]!.GetValue<string>().Split(','));

        // An explicit date must never reopen a date whose window is still open.
        var future = await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await api.ExecuteAsync("industrial/run-binding", new JsonObject
            {
                ["bindingId"] = "history-binding", ["date"] = today.ToString("yyyy-MM-dd"),
            }));
        Assert.Contains("completed business date", future.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task BindingLateProbeDaysBoundsNoDataReprobe()
    {
        using var temp = new TempDir();
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot,
            out var api, out var ledger);
        await SaveAndPublishAsync(api, SourceOnlyTemplate("late-window-template"));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron,parameters\n" +
                      "b-late,Late,machine,late-window-template,1,p,source-1,target,manual,," +
                      "catchUpDays=0;lateProbeDays=3\n",
        }));

        var stale = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-6);
        var run = await ledger.StartAsync("b-late");
        var claim = await ledger.ClaimDateAsync("b-late", stale, run.Id, TimeSpan.FromMinutes(5));
        Assert.NotNull(claim);
        await ledger.CompleteDateAsync(claim.Id, claim.LeaseToken!,
            CollectionDateStatus.NoData, 0, "upstream file not present");
        var attempts = (await ledger.ListDatesAsync()).Single().Attempts;

        Assert.True(await api.ExecuteAsync("industrial/run-binding",
            new JsonObject { ["bindingId"] = "b-late" }));
        var dates = await ledger.ListDatesAsync();
        // The stale NoData day is outside its 3-day late window: it was NOT
        // re-probed, so its attempts and original reason are untouched.
        var state = Assert.Single(dates, row => row.BusinessDate == stale);
        Assert.Equal(CollectionDateStatus.NoData, state.Status);
        Assert.Equal(attempts, state.Attempts);
        Assert.Contains("upstream file not present", state.Error ?? string.Empty);
        // catchUpDays=0 still plans the target date itself.
        Assert.Contains(dates, row => row.BusinessDate == stale.AddDays(5));
    }

    [Fact]
    public async Task AutomaticWindowIsThirtyDaysAndExplicitHistoryAllowsThreeSixtySix()
    {
        using var temp = new TempDir();
        await WriteDatedFileAsync(temp.SourceRoot, DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1));
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot, out var api, out _);
        await SaveAndPublishAsync(api, SourceOnlyTemplate("window-template"));
        const string header = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                              "sourceResourceId,targetResourceIds,triggerKind,cron,parameters\n";
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = header +
                     "b-normal,Normal,machine,window-template,1,p,source-1,target,manual,\n" +
                     "b-wide,Wide,machine,window-template,1,p,source-1,target,manual,,catchUpDays=60\n" +
                     "b-history,History,machine,window-template,1,p,source-1,target,manual,,catchUpDays=366\n",
        }));

        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "b-normal",
        }));
        var normal = Assert.IsType<JsonObject>(api.Query("industrial/binding-run-parameters"));
        Assert.Equal(30, normal["BusinessDates"]!.GetValue<string>().Split(',').Length);

        var automatic = await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await api.ExecuteAsync("industrial/run-binding", new JsonObject
            {
                ["bindingId"] = "b-wide",
            }));
        Assert.Contains("30", automatic.Message, StringComparison.Ordinal);
        Assert.Contains("automatic", automatic.Message, StringComparison.Ordinal);

        var past = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-40).ToString("yyyy-MM-dd");
        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "b-history", ["businessDate"] = past,
        }));
        var history = Assert.IsType<JsonObject>(api.Query("industrial/binding-run-parameters"));
        Assert.Equal(366, history["BusinessDates"]!.GetValue<string>().Split(',').Length);

        // Beyond the hard ceiling the value is refused at import time.
        var over = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            api.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = header +
                         "b-over,Over,machine,window-template,1,p,source-1,target,manual,,catchUpDays=367\n",
            }).AsTask());
        Assert.Contains("366", over.Message, StringComparison.Ordinal);
        Assert.Contains("catchUpDays", over.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task ManualRunLookbackDaysControlsPlannedBusinessDates()
    {
        using var temp = new TempDir();
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        for (var back = 0; back < 7; back++)
            await WriteDatedFileAsync(temp.SourceRoot, today.AddDays(-back - 1));
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot, out var api, out _);
        await SaveAndPublishAsync(api, SourceOnlyTemplate("lookback-template"));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron\n" +
                      "b-one,One,m1,lookback-template,1,p,source-1,target,manual,\n" +
                      "b-seven,Seven,m2,lookback-template,1,p,source-1,target,manual,\n",
        }));

        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "b-one", ["lookbackDays"] = 1,
        }));
        var one = Assert.IsType<JsonObject>(api.Query("industrial/binding-run-parameters"));
        Assert.Single(one["BusinessDates"]!.GetValue<string>().Split(','));

        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "b-seven", ["lookbackDays"] = 7,
        }));
        var seven = Assert.IsType<JsonObject>(api.Query("industrial/binding-run-parameters"));
        Assert.Equal(7, seven["BusinessDates"]!.GetValue<string>().Split(',').Length);
    }

    [Fact]
    public async Task ManualHistoryRangeRunsInResumableChunksAcrossLongOutages()
    {
        using var temp = new TempDir();
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var from = today.AddDays(-4);
        var to = today.AddDays(-1);
        foreach (var date in new[] { from, from.AddDays(1), from.AddDays(2), to })
            await WriteDatedFileAsync(temp.SourceRoot, date);
        await using var runtime = CreateRuntime(temp.Root, temp.SourceRoot, out var api, out var ledger);
        Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
        {
            ["id"] = "target", ["name"] = "History target", ["type"] = "sqlite",
            ["provider"] = "local",
            ["config"] = new JsonObject
            {
                ["database"] = Path.Combine(temp.Root, "history-target.db"),
                ["table"] = "IndustrialRecords",
            },
            ["enabled"] = true,
        }));
        await SaveAndPublishAsync(api, new WorkflowDefinition(
            "history-range-template", "History range template", 1,
            [
                new WorkflowNode("src", "industrial.filesystem.local",
                    new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0),
                new WorkflowNode("read", "industrial.reader.csv",
                    new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("store", "industrial.sink.sqlite",
                    new Dictionary<string, object?> { ["targetResourceId"] = "{{TargetResource}}" }, 200, 0),
            ],
            [
                new WorkflowEdge("src", "files", "read", "input"),
                new WorkflowEdge("read", "records", "store", "records"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            ["{{SourceResource}}"], new Dictionary<string, object?>()));
        Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
        {
            ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                      "sourceResourceId,targetResourceIds,triggerKind,cron,timezone\n" +
                      "history-binding,History,date-machine,history-range-template,1,profile," +
                      "source-1,target,manual,,UTC\n",
        }));

        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "history-binding",
            ["historyFrom"] = from.ToString("yyyy-MM-dd"),
            ["historyTo"] = to.ToString("yyyy-MM-dd"),
            ["historyBatchDays"] = 2,
        }));

        var dates = await ledger.ListDatesAsync();
        // Two two-day chunks cover the four-day outage. Every probed date is
        // auditable; only dates with files are Succeeded.
        Assert.Contains(dates, date => date.BusinessDate == from &&
                                       date.Status == CollectionDateStatus.Succeeded);
        Assert.Contains(dates, date => date.BusinessDate == to &&
                                       date.Status == CollectionDateStatus.Succeeded);
        Assert.Equal(4, dates.Count);
        Assert.All(dates, date => Assert.Equal(CollectionDateStatus.Succeeded, date.Status));
    }

    [Fact]
    public async Task LongHistoryRangeResumesAcrossRestartWithoutDuplicateDeliveries()
    {
        using var temp = new TempDir();
        var from = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-400);
        var firstChunkEnd = from.AddDays(199);
        var to = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        foreach (var date in new[] { from, firstChunkEnd, to })
            await WriteDatedFileAsync(temp.SourceRoot, date);
        var targetDatabase = Path.Combine(temp.Root, "long-history-target.db");

        await using (var first = CreateRuntime(temp.Root, temp.SourceRoot,
            out var firstApi, out var firstLedger))
        {
            Assert.True(await firstApi.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "target", ["name"] = "Long history target", ["type"] = "sqlite",
                ["provider"] = "local",
                ["config"] = new JsonObject
                {
                    ["database"] = targetDatabase,
                    ["table"] = "IndustrialRecords",
                },
                ["enabled"] = true,
            }));
            await SaveAndPublishAsync(firstApi, LongHistoryTemplate());
            Assert.True(await firstApi.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                          "sourceResourceId,targetResourceIds,triggerKind,cron,timezone\n" +
                          "long-history,long history,date-machine,long-history-template,1,profile," +
                          "source-1,target,manual,,UTC\n",
            }));
            Assert.True(await firstApi.ExecuteAsync("industrial/run-binding", new JsonObject
            {
                ["bindingId"] = "long-history",
                ["historyFrom"] = from.ToString("yyyy-MM-dd"),
                ["historyTo"] = to.ToString("yyyy-MM-dd"),
                ["historyBatchDays"] = 200,
            }));
            Assert.Contains(await firstLedger.ListDatesAsync(),
                date => date.BusinessDate == firstChunkEnd && date.Files == 1);
        }

        // A new process submits the same range. The date ledger skips all
        // succeeded chunks, so deliveries remain at exactly one attempt.
        await using (var second = CreateRuntime(temp.Root, temp.SourceRoot,
            out var secondApi, out var secondLedger))
        {
            Assert.True(await secondApi.ExecuteAsync("industrial/run-binding", new JsonObject
            {
                ["bindingId"] = "long-history",
                ["historyFrom"] = from.ToString("yyyy-MM-dd"),
                ["historyTo"] = to.ToString("yyyy-MM-dd"),
                ["historyBatchDays"] = 200,
            }));

            var dates = await secondLedger.ListDatesAsync();
            Assert.Contains(dates, date => date.BusinessDate == from && date.Files == 1);
            Assert.Contains(dates, date => date.BusinessDate == to && date.Files == 1);
            Assert.All(await secondLedger.ListAllDeliveriesAsync(),
                delivery => Assert.Equal(1, delivery.Attempts));
        }
    }

    private static WorkflowDefinition LongHistoryTemplate() => new(
        "long-history-template", "Long history template", 1,
        [
            new WorkflowNode("src", "industrial.filesystem.local",
                new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0),
            new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
            new WorkflowNode("store", "industrial.sink.sqlite",
                new Dictionary<string, object?> { ["targetResourceId"] = "{{TargetResource}}" }, 200, 0),
        ],
        [
            new WorkflowEdge("src", "files", "read", "input"),
            new WorkflowEdge("read", "records", "store", "records"),
        ],
        new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
        ["{{SourceResource}}"], new Dictionary<string, object?>());

    private static async Task WriteDatedFileAsync(string root, DateOnly date)
    {
        Directory.CreateDirectory(root);
        await File.WriteAllTextAsync(Path.Combine(root, $"{date:yyyyMMdd}.csv"),
            "record_id,reading\n1,42\n");
    }

    private static CollectionDateState State(string bindingId, DateOnly date, string status) =>
        new($"{bindingId}|{date:yyyy-MM-dd}", bindingId, date, status, 1, null, null, null, 0, null);

    private static async Task SaveAndPublishAsync(ApiGateway api, WorkflowDefinition definition)
    {
        Assert.True(await api.ExecuteAsync("industrial/save-workflow",
            JsonSerializer.SerializeToNode(definition)));
        Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
            new JsonObject { ["workflowId"] = definition.WorkflowId }));
    }

    private static WorkflowDefinition SourceOnlyTemplate(string id) => new(
        id, "Source template", 1,
        [new WorkflowNode("src", "industrial.filesystem.local",
            new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0)],
        [], new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
        ["{{SourceResource}}"], new Dictionary<string, object?>());

    private static Runtime CreateRuntime(string root, string sourceRoot,
        out ApiGateway api, out ICollectionLedger ledger)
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
            ["schedulerIntervalSeconds"] = "3600",
        });
        registry.ApplyAsync(IndustrialComponents.Types
            .Select(type => IndustrialComponents.Declaration(type)).ToArray())
            .GetAwaiter().GetResult();
        api = console.Api;
        ledger = runtime.RequireCapability(IndustrialKeys.CollectionLedger);
        return runtime;
    }

    private sealed class TempDir : IDisposable
    {
        public TempDir()
        {
            Root = Path.Combine(Path.GetTempPath(), "industrial-business-dates-" + Guid.NewGuid().ToString("N"));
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
}
