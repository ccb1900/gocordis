using Industrial.Contracts;
using Industrial.Core;
using MySqlConnector;

namespace Industrial.Database.Tests;

public sealed class MySqlFactAttribute : FactAttribute
{
    public MySqlFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_MYSQL_CONNECTION")))
            Skip = "Set GOCORDIS_MYSQL_CONNECTION to a real MySQL instance";
    }
}

/// <summary>Opt-in real MySQL integration; SQLite is never substituted.</summary>
public sealed class MySqlSinkTests
{
    [MySqlFact]
    public async Task MySqlSinkIsIdempotentAgainstARealServer()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_MYSQL_CONNECTION")!;
        var table = $"industrial_mysql_idem_{Guid.NewGuid():N}"[..28];
        var sink = new MySqlRecordSink(connectionString, "mysql",
            SinkWriteOptions.From(new Dictionary<string, object?>
            {
                ["keyScope"] = "global", ["table"] = table,
            }));
        var records = new[] { Record("mysql-1"), Record("mysql-2") };
        try
        {
            var first = await sink.WriteAsync("file-1", Stream(records), "key-1");
            var replay = await sink.WriteAsync("file-1", Stream(records), "key-1");
            Assert.Equal(2, first.Records);
            Assert.Equal(0, replay.Records);

            await using var connection = new MySqlConnection(connectionString);
            await connection.OpenAsync();
            await using var command = new MySqlCommand(
                $"SELECT count(*) FROM `{table}` WHERE source_id='mysql-source'", connection);
            Assert.Equal(2, Convert.ToInt32(await command.ExecuteScalarAsync()));
        }
        finally
        {
            await using var cleanup = new MySqlConnection(connectionString);
            await cleanup.OpenAsync();
            await using var command = new MySqlCommand(
                $"DROP TABLE IF EXISTS `{table}`;", cleanup);
            await command.ExecuteNonQueryAsync();
        }
    }

    [MySqlFact]
    public async Task MySqlSinkWritesTypedFileKeyRegistryOnARealServer()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_MYSQL_CONNECTION")!;
        var table = $"industrial_mysql_fk_{Guid.NewGuid():N}"[..28];
        var fileTable = $"industrial_mysql_files_{Guid.NewGuid():N}"[..30];
        var date = new DateOnly(2026, 12, 1);
        try
        {
            var records = new[]
            {
                Record("mysql-fk-1", "42", date),
                Record("mysql-fk-2", "43", date),
            };
            var sink = new MySqlRecordSink(connectionString, "mysql",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["table"] = table, ["fileTable"] = fileTable,
                    ["columnTypes"] = new Dictionary<string, string> { ["reading"] = "int" },
                    ["businessGroup"] = "mysql-biz", ["keyScope"] = "global",
                }));

            Assert.Equal(2, (await sink.WriteAsync("file-1", Stream(records), "key-1")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key-1")).Records);
            var counts = await sink.CountFileRowsAsync("mysql-source", date);
            Assert.Equal(2, counts[records[0].Source.Key]);

            await using var connection = new MySqlConnection(connectionString);
            await connection.OpenAsync();
            await using (var command = new MySqlCommand(
                $"SELECT reading FROM `{table}` ORDER BY reading;", connection))
            {
                await using var reader = await command.ExecuteReaderAsync();
                var values = new List<int>();
                while (await reader.ReadAsync()) values.Add(reader.GetInt32(0));
                Assert.Equal(new[] { 42, 43 }, values);
            }
            await using (var registry = new MySqlCommand(
                $"SELECT records, header, business_group FROM `{fileTable}`;", connection))
            {
                await using var reader = await registry.ExecuteReaderAsync();
                Assert.True(await reader.ReadAsync());
                Assert.Equal(2, reader.GetInt32(0));
                Assert.Equal("record_id,reading", reader.GetString(1));
                Assert.Equal("mysql-biz", reader.GetString(2));
            }
        }
        finally
        {
            await using var cleanup = new MySqlConnection(connectionString);
            await cleanup.OpenAsync();
            await using var command = new MySqlCommand(
                $"DROP TABLE IF EXISTS `{table}`; DROP TABLE IF EXISTS `{fileTable}`;", cleanup);
            await command.ExecuteNonQueryAsync();
        }
    }

    [MySqlFact]
    public async Task MySqlReplaceCleansEarlierPathVersionsWhenCurrentIdentityAlreadyExists()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_MYSQL_CONNECTION")!;
        var dataTable = $"industrial_corr_{Guid.NewGuid():N}"[..30];
        var fileTable = $"industrial_corr_files_{Guid.NewGuid():N}"[..30];
        var date = new DateOnly(2026, 11, 1);
        var sourceDate = date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
        var original = new FileIdentity("mysql-source|202611/corrected.csv|original",
            "202611/corrected.csv", 1, sourceDate, "original", "mysql-source");
        var correction = new FileIdentity("mysql-source|202611/corrected.csv|corrected",
            "202611/corrected.csv", 1, sourceDate, "corrected", "mysql-source");
        var appendOptions = SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["table"] = dataTable, ["fileTable"] = fileTable,
        });
        var replaceOptions = SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["table"] = dataTable, ["fileTable"] = fileTable, ["writeMode"] = "replace",
        });
        try
        {
            var append = new MySqlRecordSink(connectionString, "mysql", appendOptions);
            await append.WriteAsync("original", Stream([CorrectionRecord(original, date, "old")]),
                "original-delivery");
            await append.WriteAsync("correction", Stream([CorrectionRecord(correction, date, "stale")]),
                "correction-delivery");

            await using var before = new MySqlConnection(connectionString);
            await before.OpenAsync();
            var correctionKey = await ScalarLongAsync(before,
                $"SELECT file_key FROM `{fileTable}` WHERE file_id=@file;", correction.Key);

            var replace = new MySqlRecordSink(connectionString, "mysql", replaceOptions);
            await replace.WriteAsync("correction", Stream([CorrectionRecord(correction, date, "fixed")]),
                "correction-retry");

            await using var connection = new MySqlConnection(connectionString);
            await connection.OpenAsync();
            await using (var data = new MySqlCommand(
                $"SELECT COUNT(*), MAX(reading) FROM `{dataTable}`;", connection))
            {
                await using var reader = await data.ExecuteReaderAsync();
                Assert.True(await reader.ReadAsync());
                Assert.Equal(1L, reader.GetInt64(0));
                Assert.Equal("fixed", reader.GetString(1));
            }
            await using (var registry = new MySqlCommand(
                $"SELECT COUNT(*) FROM `{fileTable}` WHERE path='202611/corrected.csv';", connection))
                Assert.Equal(1L, Convert.ToInt64(await registry.ExecuteScalarAsync()));
            Assert.Equal(correctionKey, await ScalarLongAsync(connection,
                $"SELECT file_key FROM `{fileTable}` WHERE file_id=@file;", correction.Key));
        }
        finally
        {
            await using var cleanup = new MySqlConnection(connectionString);
            await cleanup.OpenAsync();
            await using var command = new MySqlCommand(
                $"DROP TABLE IF EXISTS `{dataTable}`; DROP TABLE IF EXISTS `{fileTable}`;", cleanup);
            await command.ExecuteNonQueryAsync();
        }
    }

    [MySqlFact]
    public async Task MySqlSinkBatchesMoreThanOneStatement()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_MYSQL_CONNECTION")!;
        var table = $"industrial_mysql_batch_{Guid.NewGuid():N}"[..28];
        var date = new DateOnly(2026, 12, 1);
        try
        {
            var records = Enumerable.Range(0, 450)
                .Select(index => Record($"mysql-batch-{index}", (index % 100).ToString(), date))
                .ToArray();
            var sink = new MySqlRecordSink(connectionString, "mysql",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["table"] = table,
                    ["columnTypes"] = new Dictionary<string, string> { ["reading"] = "int" },
                }));
            Assert.Equal(450, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);

            await using var connection = new MySqlConnection(connectionString);
            await connection.OpenAsync();
            await using var command = new MySqlCommand(
                $"SELECT COUNT(*), MIN(reading), MAX(reading) FROM `{table}`;", connection);
            await using var reader = await command.ExecuteReaderAsync();
            Assert.True(await reader.ReadAsync());
            Assert.Equal(450L, reader.GetInt64(0));
            Assert.Equal(0, reader.GetInt32(1));
            Assert.Equal(99, reader.GetInt32(2));
        }
        finally
        {
            await using var cleanup = new MySqlConnection(connectionString);
            await cleanup.OpenAsync();
            await using var command = new MySqlCommand(
                $"DROP TABLE IF EXISTS `{table}`;", cleanup);
            await command.ExecuteNonQueryAsync();
        }
    }

    private static RecordEnvelope Record(string id) => new(
        new Dictionary<string, object?> { ["record_id"] = id, ["reading"] = "42" },
        new FileIdentity("mysql-source|recent.csv|1|HASH", "recent.csv", 1,
            DateTimeOffset.UtcNow, "HASH", "mysql-source"),
        DateTimeOffset.UtcNow);

    private static RecordEnvelope Record(string id, string reading, DateOnly date) => new(
        new Dictionary<string, object?> { ["record_id"] = id, ["reading"] = reading },
        new FileIdentity("mysql-source|recent-mysql.csv|2|HASH", "recent-mysql.csv", 2,
            date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc), "HASH", "mysql-source"),
        date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc).AddHours(1),
        ["record_id", "reading"],
        SourceDate: date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));

    private static RecordEnvelope CorrectionRecord(FileIdentity identity, DateOnly date, string reading) => new(
        new Dictionary<string, object?> { ["record_id"] = "correction-row", ["reading"] = reading },
        identity, date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc).AddHours(1),
        ["record_id", "reading"], SourceDate: date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));

    private static async Task<long> ScalarLongAsync(MySqlConnection connection, string sql, string fileId)
    {
        await using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@file", fileId);
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    private static async IAsyncEnumerable<RecordEnvelope> Stream(IEnumerable<RecordEnvelope> records)
    {
        foreach (var record in records)
        {
            await ValueTask.CompletedTask;
            yield return record;
        }
    }
}
