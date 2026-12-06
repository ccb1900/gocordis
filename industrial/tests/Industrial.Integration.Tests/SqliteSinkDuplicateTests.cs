using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Data.Sqlite;
using Industrial.TestSupport;

namespace Industrial.Tests;

public sealed class SqliteSinkDuplicateTests
{
    [Fact]
    public async Task DuplicateRowNumbersInOneBatchAreInsertedOnce()
    {
        using var temp = new TempRoot();
        var identity = new FileIdentity("source-1|data.csv|1|hash", "data.csv", 1,
            DateTimeOffset.UnixEpoch, "hash", "source-1");
        var sink = new SqliteRecordSink(temp.TargetPath);

        var result = await sink.WriteAsync("file-1", Duplicates(identity), "key-1");

        Assert.Equal(1, result.Records);
        await using var db = IndustrialStore.CreateTarget(temp.TargetPath);
        Assert.Equal(1, await db.Records.AsNoTracking().CountAsync());
    }

    [Fact]
    public async Task ReplaceModeReplacesEarlierContentAtTheSameSourcePath()
    {
        using var temp = new TempRoot();
        var sink = new SqliteRecordSink(temp.TargetPath, options: new SinkWriteOptions(
            "replace", Table: "laser", FileTable: "laser_files"));
        var date = new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero);
        var original = Identity("line.csv", 'a');
        var correction = Identity("line.csv", 'b');

        await sink.WriteAsync("original", OneRecord(original, "original"), "original-delivery");
        var originalKey = await ReadFileKeyAsync(temp.TargetPath, original.Key);
        await sink.WriteAsync("correction", OneRecord(correction, "corrected"), "correction-delivery");

        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = temp.TargetPath, Pooling = false }.ToString());
        await connection.OpenAsync();
        Assert.Equal(1, await ScalarAsync(connection, "SELECT COUNT(*) FROM laser;"));
        Assert.Equal("corrected", await TextAsync(connection, "SELECT reading FROM laser;"));
        Assert.Equal(1, await ScalarAsync(connection,
            "SELECT COUNT(*) FROM laser_files WHERE source_id='source-1' AND path='line.csv';"));
        Assert.Equal(originalKey, await ReadFileKeyAsync(connection, correction.Key));
    }

    [Fact]
    public async Task ReplaceModeCleansEarlierPathVersionsWhenCurrentIdentityAlreadyExists()
    {
        using var temp = new TempRoot();
        var append = new SqliteRecordSink(temp.TargetPath, options: new SinkWriteOptions(
            "append", Table: "laser", FileTable: "laser_files"));
        var replace = new SqliteRecordSink(temp.TargetPath, options: new SinkWriteOptions(
            "replace", Table: "laser", FileTable: "laser_files"));
        var original = Identity("line.csv", 'a');
        var correction = Identity("line.csv", 'b');

        await append.WriteAsync("original", OneRecord(original, "original"), "original-delivery");
        await append.WriteAsync("correction", OneRecord(correction, "stale-correction"), "correction-delivery");
        var correctionKey = await ReadFileKeyAsync(temp.TargetPath, correction.Key);
        await replace.WriteAsync("correction", OneRecord(correction, "corrected"), "correction-retry");

        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = temp.TargetPath, Pooling = false }.ToString());
        await connection.OpenAsync();
        Assert.Equal(1, await ScalarAsync(connection, "SELECT COUNT(*) FROM laser;"));
        Assert.Equal("corrected", await TextAsync(connection, "SELECT reading FROM laser;"));
        Assert.Equal(1, await ScalarAsync(connection,
            "SELECT COUNT(*) FROM laser_files WHERE source_id='source-1' AND path='line.csv';"));
        Assert.Equal(correctionKey, await ReadFileKeyAsync(connection, correction.Key));
    }

    private static FileIdentity Identity(string path, char hash) => new(
        $"source-1|/source/{path}|{new string(hash, 64)}", path, 12,
        new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero),
        new string(hash, 64), "source-1");

    private static async IAsyncEnumerable<RecordEnvelope> OneRecord(
        FileIdentity identity, string reading)
    {
        await ValueTask.CompletedTask;
        yield return new RecordEnvelope(new Dictionary<string, object?>
        {
            ["row_number"] = 1,
            ["reading"] = reading,
        }, identity, new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero));
    }

    private static async Task<long> ReadFileKeyAsync(string path, string fileId)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString());
        await connection.OpenAsync();
        return await ReadFileKeyAsync(connection, fileId);
    }

    private static async Task<long> ReadFileKeyAsync(SqliteConnection connection, string fileId)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT file_key FROM laser_files WHERE source_id='source-1' " +
                              "AND collection_date='2026-11-01' AND file_id=$file;";
        command.Parameters.AddWithValue("$file", fileId);
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    private static async Task<long> ScalarAsync(SqliteConnection connection, string sql)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    private static async Task<string?> TextAsync(SqliteConnection connection, string sql)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return (string?)await command.ExecuteScalarAsync();
    }

    private static async IAsyncEnumerable<RecordEnvelope> Duplicates(FileIdentity identity)
    {
        await ValueTask.CompletedTask;
        for (var index = 0; index < 3; index++)
        {
            yield return new RecordEnvelope(
                new Dictionary<string, object?>
                {
                    ["record_id"] = "duplicate", ["reading"] = index, ["row_number"] = 1,
                },
                identity, DateTimeOffset.UnixEpoch);
        }
    }

    private sealed class TempRoot : IDisposable
    {
        public TempRoot()
        {
            Root = Path.Combine(Path.GetTempPath(), "industrial-sink-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(Root);
            TargetPath = Path.Combine(Root, "target.db");
        }

        public string Root { get; }
        public string TargetPath { get; }

        public void Dispose()
        {
            if (Directory.Exists(Root)) TempFiles.DeleteDirectory(Root);
        }
    }
}
