using System.Diagnostics;
using System.Text;
using System.Text.Json.Nodes;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;
using Microsoft.Data.Sqlite;

namespace Industrial.Tests;

/// <summary>Equivalent-environment performance gates for the D3 envelope:
/// 10 MB file, 10-minute completion and bounded process memory.</summary>
public sealed class PerformanceGateTests
{
    private const int Rows = 100_000;
    private const string Padding =
        "012345678901234567890123456789012345678901234567890123456789" +
        "0123456789012345678901234567890123456789";

    [Fact]
    public async Task TenMegabyteFileCompletesWithinTenMinutes()
    {
        using var temp = new BindingTestDir();
        var targetDatabase = Path.Combine(temp.Root, "perf-target.db");
        var payload = new StringBuilder("record_id,reading,payload\n");
        for (var index = 0; index < Rows; index++)
            payload.Append(index).Append(',').Append(index % 100).Append(',').Append(Padding).Append('\n');
        var bytes = Encoding.UTF8.GetByteCount(payload.ToString());
        Assert.True(bytes >= 10 * 1024 * 1024, $"payload must be at least 10 MB, got {bytes}");

        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        await BindingTestSupport.SaveTargetAsync(api, targetDatabase);
        await BindingTestSupport.SaveAndPublishAsync(
            api, BindingTestSupport.DeliveryTemplate("perf-template"));
        await BindingTestSupport.RegisterStandardIdentityAsync(api);
        Assert.True(await BindingTestSupport.ImportStandardBindingAsync(api, "perf-template"));

        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var file = Path.Combine(temp.SourceRoot, $"{date:yyyyMMdd}.csv");
        await File.WriteAllTextAsync(file, payload.ToString(), Encoding.UTF8);

        var process = Process.GetCurrentProcess();
        var baselineMb = process.WorkingSet64 / (1024.0 * 1024.0);
        var clock = Stopwatch.StartNew();
        Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
        {
            ["bindingId"] = "b", ["businessDate"] = date.ToString("yyyy-MM-dd"),
        }));
        clock.Stop();
        var peakMb = process.WorkingSet64 / (1024.0 * 1024.0);

        var collected = Assert.Single(await ledger.ListDatesAsync());
        Assert.Equal(CollectionDateStatus.Succeeded, collected.Status);
        Assert.Equal(Rows, RowsLanded(targetDatabase));
        Assert.True(clock.Elapsed < TimeSpan.FromMinutes(10),
            $"10 MB file took {clock.Elapsed}");
        Assert.True(peakMb - baselineMb < 1024,
            $"working set grew by {peakMb - baselineMb:F0} MB");
        Console.WriteLine(
            $"PERF_RESULT payload_bytes={bytes} rows={Rows} elapsed_ms={clock.ElapsedMilliseconds} " +
            $"baseline_ws_mb={baselineMb:F0} peak_ws_mb={peakMb:F0}");
    }

    [Fact]
    public async Task HundredThousandRunRowsQueryWithinBudget()
    {
        using var temp = new BindingTestDir();
        var ledgerPath = Path.Combine(temp.Root, "query-ledger.db");
        await using (var init = IndustrialStore.Create(ledgerPath)) { }
        await using (var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = ledgerPath, Pooling = false }.ToString()))
        {
            await connection.OpenAsync();
            await using var insert = connection.CreateCommand();
            insert.CommandText = """
                WITH RECURSIVE seq(n) AS (
                  SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 100000)
                INSERT INTO CollectionRuns (Id, WorkflowId, StartedAt, Status, Version)
                SELECT printf('run-%06d', n), 'perf-workflow', '2026-01-01T00:00:00Z', 'Succeeded', 1
                FROM seq;
                """;
            await insert.ExecuteNonQueryAsync();
        }

        var ledger = new CollectionLedger(() => IndustrialStore.Create(ledgerPath));
        var clock = Stopwatch.StartNew();
        var page = await ledger.ListRunsPageAsync(0, 50);
        clock.Stop();
        Assert.Equal(50, page.Count);
        Assert.True(clock.Elapsed < TimeSpan.FromSeconds(5),
            $"100k-row page took {clock.Elapsed}");
        Console.WriteLine($"QUERY_RESULT rows=100000 page=50 elapsed_ms={clock.ElapsedMilliseconds}");
    }

    private static int RowsLanded(string database)
    {
        using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = database, Pooling = false }.ToString());
        connection.Open();
        using var command = connection.CreateCommand();
        command.CommandText = "SELECT COUNT(*) FROM records;";
        return Convert.ToInt32(command.ExecuteScalar());
    }
}
