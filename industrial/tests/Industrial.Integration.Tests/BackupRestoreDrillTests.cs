using System.Diagnostics;
using System.Text.Json.Nodes;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;
using Microsoft.Data.Sqlite;

namespace Industrial.Tests;

/// <summary>P0-05 drill with an equivalent (non-production) ledger and target:
/// a committed business date must survive an empty-directory restore, and a
/// replay of the same date must not duplicate target rows or deliveries.</summary>
public sealed class BackupRestoreDrillTests
{
    [Fact]
    public async Task EmptyDirectoryRestoreKeepsTheCommittedDateAndReplayIsIdempotent()
    {
        var totalClock = Stopwatch.StartNew();
        using var temp = new BindingTestDir();
        var date = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var targetDatabase = Path.Combine(temp.Root, "drill-target.db");
        var backup = Path.Combine(Path.GetTempPath(),
            "industrial-backup-drill-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(backup);
        try
        {
            await using (var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger))
            {
                await BindingTestSupport.SaveTargetAsync(api, targetDatabase);
                await BindingTestSupport.SaveAndPublishAsync(
                    api, BindingTestSupport.DeliveryTemplate("drill-template"));
                await BindingTestSupport.RegisterStandardIdentityAsync(api);
                Assert.True(await BindingTestSupport.ImportStandardBindingAsync(api, "drill-template"));
                await BindingTestSupport.WriteDatedFileAsync(temp.SourceRoot, date,
                    "record_id,reading\n1,42\n2,43\n");
                Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
                {
                    ["bindingId"] = "b", ["businessDate"] = date.ToString("yyyy-MM-dd"),
                }));

                var run = Assert.Single(await ledger.ListRunsAsync());
                Assert.True(run.Status == CollectionStatus.Succeeded,
                    $"run status={run.Status} error={run.Error}");
                Assert.Equal(2, await CountRowsAsync(targetDatabase));
                Assert.Single(await ledger.ListAllDeliveriesAsync());
            }

            var restoreClock = Stopwatch.StartNew();
            CopyDirectory(temp.Root, backup);
            foreach (var file in Directory.GetFiles(temp.Root)) File.Delete(file);
            foreach (var directory in Directory.GetDirectories(temp.Root))
                Directory.Delete(directory, true);
            CopyDirectory(backup, temp.Root);
            restoreClock.Stop();
            Assert.True(restoreClock.Elapsed < TimeSpan.FromMinutes(1),
                $"equivalent restore took {restoreClock.Elapsed}");

            await using var restored = BindingTestSupport.CreateRuntime(
                temp, out var restoredApi, out var restoredLedger);
            Assert.Single(await restoredLedger.ListRunsAsync());
            var delivery = Assert.Single(await restoredLedger.ListAllDeliveriesAsync());
            Assert.Equal(CollectionStatus.Succeeded, delivery.Status);
            Assert.Equal(2, delivery.Records);
            Assert.Equal(2, await CountRowsAsync(targetDatabase));

            // RPO = 0 for the last committed date: replay must be a no-op.
            Assert.True(await restoredApi.ExecuteAsync("industrial/run-binding", new JsonObject
            {
                ["bindingId"] = "b", ["businessDate"] = date.ToString("yyyy-MM-dd"),
            }));
            Assert.Equal(2, await CountRowsAsync(targetDatabase));
            Assert.Single(await restoredLedger.ListAllDeliveriesAsync());
            var collectedDate = Assert.Single(await restoredLedger.ListDatesAsync(),
                row => row.BusinessDate == date);
            Assert.Equal(CollectionDateStatus.Succeeded, collectedDate.Status);
            Console.WriteLine(
                $"DRILL_RESULT rpo=0 restore_ms={restoreClock.ElapsedMilliseconds} " +
                $"rto_ms={totalClock.ElapsedMilliseconds}");
        }
        finally
        {
            if (Directory.Exists(backup)) Directory.Delete(backup, true);
        }
    }

    [Fact]
    public async Task RestoredMasterKeyDecryptsTheBackedUpCredential()
    {
        using var temp = new BindingTestDir();
        var ledger = Path.Combine(temp.Root, "credential-ledger.db");
        var backup = Path.Combine(temp.Root, "credential-ledger.backup.db");
        var key = System.Text.Encoding.UTF8.GetBytes("01234567890123456789012345678901");
        const string secret = "restored-credential-secret";

        var original = new CredentialVault(() => IndustrialStore.Create(ledger), key);
        await original.PutAsync("drill-cred", "Drill", CredentialKinds.UsernamePassword, secret);
        Assert.Equal(secret, await original.RevealAsync("drill-cred"));

        File.Copy(ledger, backup, true);
        File.Delete(ledger);
        File.Copy(backup, ledger, true);

        var restored = new CredentialVault(() => IndustrialStore.Create(ledger), key);
        Assert.Equal(secret, await restored.RevealAsync("drill-cred"));

        var wrongKey = System.Text.Encoding.UTF8.GetBytes("99999999999999999999999999999999");
        var wrong = new CredentialVault(() => IndustrialStore.Create(ledger), wrongKey);
        await Assert.ThrowsAnyAsync<Exception>(() => wrong.RevealAsync("drill-cred").AsTask());
    }

    private static async Task<int> CountRowsAsync(string database)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = database, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT COUNT(*) FROM records;";
        return Convert.ToInt32(await command.ExecuteScalarAsync());
    }

    private static void CopyDirectory(string from, string to)
    {
        Directory.CreateDirectory(to);
        foreach (var directory in Directory.GetDirectories(from))
            CopyDirectory(directory, Path.Combine(to, Path.GetFileName(directory)));
        foreach (var file in Directory.GetFiles(from))
            File.Copy(file, Path.Combine(to, Path.GetFileName(file)), true);
    }
}
