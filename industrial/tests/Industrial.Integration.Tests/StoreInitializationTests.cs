using System.Diagnostics;
using System.Text.Json.Nodes;
using Industrial.Elsa;
using Industrial.Persistence;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Xunit;
using Industrial.TestSupport;

namespace Industrial.Tests;

/// <summary>The schema pass is dozens of DDL statements behind a lock. It
/// must run once per database per process: every ledger query used to pay for
/// it, and any reader waited behind a writer for the busy timeout.</summary>
public sealed class StoreInitializationTests
{
    [Fact]
    public async Task OpeningAKnownLedgerDoesNotTouchTheSchemaAgain()
    {
        using var temp = new StoreDir();
        var ledger = Path.Combine(temp.Root, "industrial-ledger.db");
        using (var first = IndustrialStore.Create(ledger))
            _ = await first.Resources.CountAsync();

        // The schema pass needs the database's write lock. Holding that lock
        // from another connection makes any DDL wait; opening an initialized
        // ledger must come straight back.
        await using (var blocker = await HoldWriteLockAsync(ledger))
        {
            var elapsed = Stopwatch.StartNew();
            using var second = IndustrialStore.Create(ledger);
            elapsed.Stop();
            Assert.True(elapsed.Elapsed < TimeSpan.FromSeconds(5),
                $"opening a known ledger took {elapsed.Elapsed}");
            await using var stages = IndustrialStore.CreateStages(temp.Root);
            Assert.NotNull(stages);
            using var target = IndustrialStore.CreateTarget(Path.Combine(temp.Root, "target.db"));
            Assert.NotNull(target);
            await ReleaseAsync(blocker);
        }
    }

    [Fact]
    public async Task AnExistingRollbackJournalDatabaseIsSwitchedToWalAndTargetsAreNot()
    {
        using var temp = new StoreDir();
        var ledger = Path.Combine(temp.Root, "industrial-ledger.db");
        var stages = Path.Combine(temp.Root, "industrial-stages.db");
        var target = Path.Combine(temp.Root, "configured-target.db");
        var elsa = Path.Combine(temp.Root, "industrial-elsa.db");
        // Files written by an earlier version of the product: rollback journal.
        foreach (var path in new[] { ledger, stages, target, elsa }) CreateLegacyFile(path);
        Assert.Equal("delete", await JournalModeAsync(ledger));

        using (var context = IndustrialStore.Create(ledger)) _ = await context.Resources.CountAsync();
        using (var context = IndustrialStore.CreateStages(temp.Root)) _ = context.Model.ToString();
        using (var context = IndustrialStore.CreateTarget(target)) _ = await context.Records.CountAsync();
        _ = await ElsaPersistedExecution.ListInstancesAsync(elsa);

        // A reader must not wait behind a writer: WAL is what allows it.
        Assert.Equal("wal", await JournalModeAsync(ledger));
        Assert.Equal("wal", await JournalModeAsync(stages));
        Assert.Equal("wal", await JournalModeAsync(elsa));
        // A configured target may live on a share or be read by other tools:
        // the product never changes its journal mode.
        Assert.Equal("delete", await JournalModeAsync(target));
    }

    private static void CreateLegacyFile(string path)
    {
        using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        connection.Open();
        using var command = connection.CreateCommand();
        command.CommandText = "CREATE TABLE zz_previous_version (id INTEGER)";
        command.ExecuteNonQuery();
    }

    /// <summary>Ask SQLite for the journal mode. Reading the database header
    /// through File.ReadAllBytes bypasses SQLite's locking protocol and can fail
    /// on Windows while another connection still owns a compatible file handle.</summary>
    private static async Task<string> JournalModeAsync(string path)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = "PRAGMA journal_mode;";
        return Convert.ToString(await command.ExecuteScalarAsync()) ?? string.Empty;
    }

    /// <summary>Holds the database's RESERVED lock from a second connection.</summary>
    private static async Task<SqliteConnection> HoldWriteLockAsync(string path)
    {
        var connection = new SqliteConnection(new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var begin = connection.CreateCommand();
        begin.CommandText = "BEGIN IMMEDIATE";
        await begin.ExecuteNonQueryAsync();
        await using var write = connection.CreateCommand();
        write.CommandText = "CREATE TABLE zz_lock_probe (id INTEGER)";
        await write.ExecuteNonQueryAsync();
        return connection;
    }

    private static async Task ReleaseAsync(SqliteConnection connection)
    {
        await using var rollback = connection.CreateCommand();
        rollback.CommandText = "ROLLBACK";
        await rollback.ExecuteNonQueryAsync();
        await connection.DisposeAsync();
    }

    private sealed class StoreDir : IDisposable
    {
        public StoreDir()
        {
            Root = Path.Combine(Path.GetTempPath(), "industrial-store-init-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(Root);
        }

        public string Root { get; }

        public void Dispose()
        {
            if (Directory.Exists(Root)) TempFiles.DeleteDirectory(Root);
        }
    }
}
