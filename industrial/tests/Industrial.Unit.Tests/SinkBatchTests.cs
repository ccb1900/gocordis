using Industrial.Contracts;
using Industrial.Core;
using Industrial.TestSupport;

namespace Industrial.Unit.Tests;

/// <summary>The sink batches rows into multi-row INSERT statements. A file
/// larger than one batch must still be complete, idempotent and typed.</summary>
public sealed class SinkBatchTests
{
    [Fact]
    public async Task SqliteSinkWritesMultipleBatchesAndReplaysIdempotently()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-batch-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        var database = Path.Combine(root, "batch.db");
        try
        {
            var identity = new FileIdentity("source-1|large.csv|1|HASH", "large.csv", 1,
                DateTimeOffset.UtcNow, "HASH", "source-1");
            var records = Enumerable.Range(1, 450).Select(index => new RecordEnvelope(
                new Dictionary<string, object?>
                {
                    ["record_id"] = $"r{index}", ["row_number"] = index.ToString(),
                    ["reading"] = (index % 100).ToString(),
                },
                identity, DateTimeOffset.UtcNow, ["record_id", "row_number", "reading"],
                new DateTimeOffset(2026, 12, 1, 0, 0, 0, TimeSpan.Zero))).ToArray();
            var sink = new SqliteRecordSink(database, "sqlite-batch",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["table"] = "batch_records",
                    ["columnTypes"] = new Dictionary<string, string> { ["reading"] = "int" },
                }));

            Assert.Equal(450, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);

            await using var connection = new Microsoft.Data.Sqlite.SqliteConnection(
                $"Data Source={database}");
            await connection.OpenAsync();
            await using var count = connection.CreateCommand();
            count.CommandText = "SELECT COUNT(*), COUNT(DISTINCT row_number), MIN(reading), MAX(reading) "
                                + "FROM batch_records;";
            await using var reader = await count.ExecuteReaderAsync();
            Assert.True(await reader.ReadAsync());
            Assert.Equal(450L, reader.GetInt64(0));
            Assert.Equal(450L, reader.GetInt64(1));
            Assert.Equal(0L, reader.GetInt64(2));
            Assert.Equal(99L, reader.GetInt64(3));
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    private static async IAsyncEnumerable<RecordEnvelope> Stream(
        IEnumerable<RecordEnvelope> records)
    {
        foreach (var record in records)
        {
            await ValueTask.CompletedTask;
            yield return record;
        }
    }
}
