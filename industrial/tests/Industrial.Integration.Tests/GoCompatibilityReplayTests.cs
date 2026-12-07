using Industrial.Contracts;
using Industrial.Core;
using Microsoft.Data.Sqlite;

namespace Industrial.Tests;

/// <summary>Opt-in P0-10 evidence: replay a file already written by the Go
/// baseline into the SAME SQLite target and prove C# resolves the identical
/// identity/file_key instead of inserting a second copy.</summary>
public sealed class GoReplayFactAttribute : FactAttribute
{
    public GoReplayFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_DB")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_FILE")))
            Skip = "Set GOCORDIS_GO_COMPAT_DB and GOCORDIS_GO_COMPAT_FILE from the Go-baseline replay";
    }
}

public sealed class GoWriteFactAttribute : FactAttribute
{
    public GoWriteFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_WRITE_DB")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_FILE")))
            Skip = "Set GOCORDIS_GO_COMPAT_WRITE_DB and GOCORDIS_GO_COMPAT_FILE for the C#-first replay";
    }
}

public sealed class GoCompatibilityReplayTests
{
    [GoWriteFact]
    public async Task CSharpWritesTheSharedSkeletonForTheGoReplay()
    {
        var database = Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_WRITE_DB")!;
        var file = Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_FILE")!;
        var sourceId = Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_SOURCE") ?? "m1-readings";
        var identity = FileIdentityFactory.Create(file, Path.GetDirectoryName(file)!, sourceId);
        var sink = new SqliteRecordSink(database, options: new SinkWriteOptions(
            "append", Table: "readings", FileTable: "source_files"));
        Assert.Equal(2, (await sink.WriteAsync("csharp-first", Records(identity), "csharp-first-key")).Records);
        Assert.Equal(2, await ScalarAsync(database, "SELECT COUNT(*) FROM readings;"));
        Assert.Equal(1, await ScalarAsync(database, "SELECT COUNT(*) FROM source_files;"));
    }

    [GoReplayFact]
    public async Task CSharpReplayHitsTheGoFileKeyWithoutDuplicatingRows()
    {
        var database = Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_DB")!;
        var file = Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_FILE")!;
        var sourceId = Environment.GetEnvironmentVariable("GOCORDIS_GO_COMPAT_SOURCE") ?? "m1-readings";
        var identity = FileIdentityFactory.Create(
            file, Path.GetDirectoryName(file)!, sourceId);

        var before = await ScalarAsync(database, "SELECT COUNT(*) FROM readings;");
        var keyBefore = await ScalarAsync(database,
            $"SELECT file_key FROM source_files WHERE file_id='{Escape(identity.Key)}';");
        Assert.True(keyBefore > 0, "Go registry must already contain this file identity");

        var sink = new SqliteRecordSink(database, options: new SinkWriteOptions(
            "append", Table: "readings", FileTable: "source_files"));
        var replay = await sink.WriteAsync("go-replay", Records(identity), "go-replay-key");
        Assert.Equal(0, replay.Records);

        Assert.Equal(before, await ScalarAsync(database, "SELECT COUNT(*) FROM readings;"));
        Assert.Equal(1, await ScalarAsync(database, "SELECT COUNT(*) FROM source_files;"));
        Assert.Equal(keyBefore, await ScalarAsync(database,
            $"SELECT file_key FROM source_files WHERE file_id='{Escape(identity.Key)}';"));
    }

    private static async IAsyncEnumerable<RecordEnvelope> Records(FileIdentity identity)
    {
        var date = new DateTimeOffset(2026, 9, 7, 0, 0, 0, TimeSpan.Zero);
        var rows = new[] { ("1", "42"), ("2", "43") };
        for (var index = 0; index < rows.Length; index++)
        {
            await ValueTask.CompletedTask;
            yield return new RecordEnvelope(new Dictionary<string, object?>
            {
                ["row_number"] = index + 1,
                ["reading"] = rows[index].Item2,
            }, identity, date, ["row_number", "reading"], date);
        }
    }

    private static async Task<long> ScalarAsync(string database, string sql)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = database, Pooling = false }.ToString());
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    private static string Escape(string value) => value.Replace("'", "''");
}
