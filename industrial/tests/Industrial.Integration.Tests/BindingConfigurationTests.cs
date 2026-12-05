using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Extensions;
using Industrial.Contracts;
using Industrial.Core;
using Xunit;

namespace Industrial.Tests;

/// <summary>A binding is stored only in a shape that can run unattended: its
/// trigger is one the scheduler actually starts, and its parameters are values
/// the planner accepts. Each rule is enforced where the value is typed in, so
/// a typo is reported to the operator instead of surfacing at 02:00.</summary>
public sealed class BindingConfigurationTests
{
    [Fact]
    public async Task SavingABindingRejectsParametersThePlannerWouldReject()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out _);
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("config-template"));
        Assert.True(await BindingTestSupport.ImportStandardBindingAsync(api, "config-template"));
        await BindingTestSupport.RegisterStandardIdentityAsync(api);
        await BindingTestSupport.SaveTargetAsync(api, Path.Combine(temp.Root, "config-target.db"));

        async Task<string> Reject(JsonObject parameters)
        {
            var request = new JsonObject
            {
                ["id"] = "b", ["triggerKind"] = "manual", ["parameters"] = parameters,
            };
            var error = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                api.ExecuteAsync("industrial/save-binding", request).AsTask());
            return error.Message;
        }

        Assert.Contains("catchUpDays", await Reject(new JsonObject { ["catchUpDays"] = "soon" }),
            StringComparison.OrdinalIgnoreCase);
        Assert.Contains("catchUpDays", await Reject(new JsonObject { ["catchUpDays"] = 4000 }),
            StringComparison.OrdinalIgnoreCase);
        Assert.Contains("lateProbeDays", await Reject(new JsonObject { ["lateProbeDays"] = 0 }),
            StringComparison.OrdinalIgnoreCase);
        Assert.Contains("timezone", await Reject(new JsonObject { ["timezone"] = "Mars/Olympus" }),
            StringComparison.OrdinalIgnoreCase);
        // A binding parameter can never shadow an identity value owned by the binding.
        Assert.Contains("Machine", await Reject(new JsonObject { ["Machine"] = "other-machine" }),
            StringComparison.Ordinal);

        // Valid values are stored as typed.
        Assert.True(await api.ExecuteAsync("industrial/save-binding", new JsonObject
        {
            ["id"] = "b", ["triggerKind"] = "manual",
            ["parameters"] = new JsonObject { ["catchUpDays"] = 7, ["lateProbeDays"] = 3 },
        }));
    }

    [Fact]
    public async Task ABindingTriggerIsManualOrScheduleOnly()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out _);
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("trigger-template"));
        Assert.True(await BindingTestSupport.ImportStandardBindingAsync(api, "trigger-template"));
        await BindingTestSupport.RegisterStandardIdentityAsync(api);
        await BindingTestSupport.SaveTargetAsync(api, Path.Combine(temp.Root, "config-target.db"));

        // "event" and "file" are workflow-level triggers of UNBOUND workflows:
        // nothing starts a binding with them, so they are not stored.
        foreach (var unsupported in new[] { "event", "file" })
        {
            var error = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                api.ExecuteAsync("industrial/save-binding", new JsonObject
                {
                    ["id"] = "b", ["triggerKind"] = unsupported,
                }).AsTask());
            Assert.Contains(unsupported, error.Message, StringComparison.Ordinal);
            Assert.Contains("manual", error.Message, StringComparison.Ordinal);
        }

        Assert.True(await api.ExecuteAsync("industrial/save-binding", new JsonObject
        {
            ["id"] = "b", ["triggerKind"] = "schedule", ["cron"] = "0 2 * * *",
        }));
        var stored = await runtime.RequireCapability(IndustrialKeys.CollectionBindings).GetAsync("b");
        Assert.NotNull(stored);
        Assert.Equal("schedule", stored.Trigger.Kind);
    }

    [Fact]
    public async Task BindingImportRejectsBadParametersAndKeepsTheEnabledSwitch()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        await BindingTestSupport.SaveAndPublishAsync(api, BindingTestSupport.DeliveryTemplate("import-template"));
        var bindings = runtime.RequireCapability(IndustrialKeys.CollectionBindings);

        const string header = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                              "sourceResourceId,targetResourceIds,triggerKind,cron,timezone,parameters\n";
        var rejected = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            BindingTestSupport.ImportBindingsAsync(api, header +
                "b,Outcome,machine,import-template,1,profile,source-1,target,manual,,UTC,catchUpDays=9999\n")
                .AsTask());
        Assert.Contains("catchUpDays", rejected.Message, StringComparison.OrdinalIgnoreCase);
        Assert.Null(await bindings.GetAsync("b"));

        Assert.True(await BindingTestSupport.ImportBindingsAsync(api, header +
            "b,Outcome,machine,import-template,1,profile,source-1,target,manual,,UTC,catchUpDays=3\n"));
        Assert.True(await api.ExecuteAsync("industrial/set-binding-enabled", new JsonObject
        {
            ["id"] = "b", ["enabled"] = false,
        }));
        Assert.False((await bindings.GetAsync("b"))!.Enabled);

        // Re-importing the same rows updates configuration, not the switch an
        // operator turned off on purpose.
        Assert.True(await BindingTestSupport.ImportBindingsAsync(api, header +
            "b,Outcome renamed,machine,import-template,1,profile,source-1,target,manual,,UTC,catchUpDays=3\n"));
        var again = (await bindings.GetAsync("b"))!;
        Assert.False(again.Enabled);
        Assert.Equal("Outcome renamed", again.Name);
        Assert.Equal("3", again.Parameters!["catchUpDays"]!.ToString());
        _ = ledger;
    }

    [Fact]
    public async Task ReopeningASucceededDaySaysSoInsteadOfPretending()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        var run = await ledger.StartAsync("b");
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-2);
        var claim = await ledger.ClaimDateAsync("b", date, run.Id, TimeSpan.FromMinutes(5));
        Assert.NotNull(claim);
        await ledger.CompleteDateAsync(claim.Id, claim.LeaseToken!,
            CollectionDateStatus.Succeeded, 1, null);

        var error = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            api.ExecuteAsync("industrial/reopen-date", new JsonObject
            {
                ["bindingId"] = "b", ["date"] = date.ToString("yyyy-MM-dd"),
            }).AsTask());
        Assert.Contains("已采集成功", error.Message, StringComparison.Ordinal);
        Assert.Equal(CollectionDateStatus.Succeeded, (await ledger.GetDateStateAsync(claim.Id))!.Status);

        // A day that really is closed (NoData) still reopens.
        var noData = await ledger.ClaimDateAsync("b", date.AddDays(-1), run.Id, TimeSpan.FromMinutes(5));
        Assert.NotNull(noData);
        await ledger.CompleteDateAsync(noData.Id, noData.LeaseToken!, CollectionDateStatus.NoData, 0, null);
        Assert.True(await api.ExecuteAsync("industrial/reopen-date", new JsonObject
        {
            ["bindingId"] = "b", ["date"] = date.AddDays(-1).ToString("yyyy-MM-dd"),
        }));
        Assert.Equal(CollectionDateStatus.Pending, (await ledger.GetDateStateAsync(noData.Id))!.Status);
    }
}
