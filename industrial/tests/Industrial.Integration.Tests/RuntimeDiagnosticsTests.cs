using System.Text.Json.Nodes;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;

namespace Industrial.Tests;

/// <summary>P0-04: top-level recovery/scheduler diagnostics must survive a host
/// restart and remain answerable through the normal API queries.</summary>
public sealed class RuntimeDiagnosticsTests
{
    [Fact]
    public async Task DiagnosticsAreDurableAcrossLedgerRestart()
    {
        using var temp = new BindingTestDir();
        var path = Path.Combine(temp.Root, "diagnostics.db");
        var ledger = new CollectionLedger(() => IndustrialStore.Create(path));
        await ledger.RecordDiagnosticAsync("runtime", "recovery", "{\"failures\":[\"old failure\"]}");
        await ledger.RecordDiagnosticAsync("runtime", "schedule:scheduler", "boom");

        var restarted = new CollectionLedger(() => IndustrialStore.Create(path));
        var diagnostics = await restarted.ListDiagnosticsAsync("runtime");
        Assert.Equal(2, diagnostics.Count);
        Assert.Contains(diagnostics, diagnostic =>
            diagnostic.Key == "recovery" && diagnostic.Payload.Contains("old failure"));
        Assert.Contains(diagnostics, diagnostic =>
            diagnostic.Key == "schedule:scheduler" && diagnostic.Payload == "boom");
    }

    [Fact]
    public async Task RecoveryQueryHydratesFromTheLedgerAfterRestart()
    {
        using var temp = new BindingTestDir();
        await using (var first = BindingTestSupport.CreateRuntime(temp, out _, out var ledger))
        {
            await ledger.RecordDiagnosticAsync("runtime", "recovery",
                "{\"expiredLeases\":1,\"recovered\":0,\"failures\":[\"previous host failure\"]}");
        }

        await using var second = BindingTestSupport.CreateRuntime(temp, out var api, out _);
        var recovery = Assert.IsType<JsonObject>(api.Query("industrial/recovery"));
        var failures = Assert.IsType<JsonArray>(recovery["failures"]);
        Assert.Equal("previous host failure", Assert.Single(failures)!.GetValue<string>());
    }
}
