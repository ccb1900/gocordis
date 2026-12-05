using Industrial.Contracts;
using Industrial.Core;
using Microsoft.Data.SqlClient;

namespace Industrial.Database.Tests;

public sealed class SqlServerFactAttribute : FactAttribute
{
    public SqlServerFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")))
            Skip = "Set GOCORDIS_SQLSERVER_CONNECTION to a real SQL Server instance";
    }
}

/// <summary>Opt-in real SQL Server integration; SQLite is never substituted.</summary>
public sealed class SqlServerSinkTests
{
    [SqlServerFact]
    public async Task SqlServerSinkIsIdempotentAgainstARealServer()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")!;
        var table = $"IndustrialRecords_{Guid.NewGuid():N}";
        var sink = new SqlServerRecordSink(connectionString, table, "sqlserver",
            "append", SinkWriteOptions.From(new Dictionary<string, object?>
            {
                ["keyScope"] = "global",
                ["table"] = table,
            }));
        var records = new[]
        {
            Record("sqlserver-1"), Record("sqlserver-2"),
        };
        try
        {
            var first = await sink.WriteAsync("file-1", Stream(records), "key-1");
            var replay = await sink.WriteAsync("file-1", Stream(records), "key-1");
            Assert.Equal(2, first.Records);
            Assert.Equal(0, replay.Records);

            await using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = $"SELECT count(*) FROM dbo.[{table}] WHERE source_id=N'sqlserver-source'";
            Assert.Equal(2, Convert.ToInt32(await command.ExecuteScalarAsync()));
        }
        finally
        {
            await DropTableAsync(connectionString, table);
        }
    }

    [SqlServerFact]
    public async Task SqlServerFileKeyBackboneMatchesTheGoRegistryShape()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")!;
        var suffix = Guid.NewGuid().ToString("N");
        var dataTable = $"IndustrialData_{suffix}";
        var fileTable = $"IndustrialFiles_{suffix}";
        const int node = 17;
        var source = new FileIdentity(
            "sqlserver-source|202611/aaa_20261101.log|1|HASH",
            "202611/aaa_20261101.log", 1, DateTimeOffset.UtcNow, "HASH", "sqlserver-source");
        var sourceDate = new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero);
        var records = new[]
        {
            RecordFor(source, sourceDate, "r1", "42"),
            RecordFor(source, sourceDate, "r2", "43"),
        };
        var options = SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["table"] = dataTable,
            ["fileTable"] = fileTable,
            ["businessGroup"] = "laser",
            ["fileKeyNode"] = node,
        });
        var sink = new SqlServerRecordSink(connectionString, dataTable, "sqlserver-file-key",
            "append", options);
        try
        {
            var first = await sink.WriteAsync("file-a", Stream(records), "key-a");
            var replay = await sink.WriteAsync("file-a", Stream(records), "key-a");
            Assert.Equal(2, first.Records);
            Assert.Equal(0, replay.Records);

            await using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();

            var fileKeys = new List<long>();
            await using (var data = connection.CreateCommand())
            {
                data.CommandText = $"SELECT file_key, row_number, reading FROM dbo.[{dataTable}] ORDER BY row_number;";
                await using var reader = await data.ExecuteReaderAsync();
                while (await reader.ReadAsync())
                {
                    fileKeys.Add(reader.GetInt64(0));
                    Assert.Equal(fileKeys.Count, reader.GetInt64(1));
                    Assert.Equal(fileKeys.Count == 1 ? "42" : "43", reader.GetString(2));
                }
            }
            Assert.Equal(2, fileKeys.Count);
            Assert.Single(fileKeys.Distinct());
            var fileKey = fileKeys[0];
            var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - 1767225600000L;
            Assert.InRange(fileKey >> 22, nowMs - 60_000, nowMs + 60_000);
            Assert.Equal(node, (int)((fileKey >> 6) & 0xFFFF));

            await using (var registry = connection.CreateCommand())
            {
                registry.CommandText = $"SELECT file_key, records, header, name, path, business_group, collected_at "
                                       + $"FROM dbo.[{fileTable}];";
                await using var reader = await registry.ExecuteReaderAsync();
                Assert.True(await reader.ReadAsync());
                Assert.Equal(fileKey, reader.GetInt64(0));
                Assert.Equal(2, reader.GetInt64(1));
                Assert.Equal("record_id,reading,biz_date,biz_time", reader.GetString(2));
                Assert.Equal("aaa_20261101.log", reader.GetString(3));
                Assert.Equal("202611/aaa_20261101.log", reader.GetString(4));
                Assert.Equal("laser", reader.GetString(5));
                Assert.False(reader.IsDBNull(6));
                Assert.False(await reader.ReadAsync());
            }

            var columnTypes = await ColumnTypesAsync(connection, $"dbo.{dataTable}");
            Assert.Equal("date", columnTypes["biz_date"]);
            Assert.Equal("time", columnTypes["biz_time"]);
            var dataIndexes = await IndexNamesAsync(connection, $"dbo.{dataTable}");
            Assert.Contains($"IX_{dataTable}_fk", dataIndexes);
            Assert.Contains($"IX_{dataTable}_date_ord", dataIndexes);
            var fileIndexes = await IndexNamesAsync(connection, $"dbo.{fileTable}");
            Assert.Contains($"{fileTable}_file_key_uq", fileIndexes);
            Assert.Contains($"IX_{fileTable}_date", fileIndexes);
            Assert.Contains($"IX_{fileTable}_source", fileIndexes);
        }
        finally
        {
            await DropTableAsync(connectionString, dataTable);
            await DropTableAsync(connectionString, fileTable);
        }
    }

    [SqlServerFact]
    public async Task SqlServerFileKeyReplaceRemovesStaleRowsInOneTransaction()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")!;
        var suffix = Guid.NewGuid().ToString("N");
        var dataTable = $"IndustrialReplace_{suffix}";
        var fileTable = $"IndustrialReplaceFiles_{suffix}";
        var source = new FileIdentity(
            "sqlserver-source|202611/replace.log|1|HASH",
            "202611/replace.log", 1, DateTimeOffset.UtcNow, "HASH", "sqlserver-source");
        var sourceDate = new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero);
        var options = SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["table"] = dataTable,
            ["fileTable"] = fileTable,
            ["writeMode"] = "replace",
            ["businessGroup"] = "laser",
        });
        var sink = new SqlServerRecordSink(connectionString, dataTable, "sqlserver-replace",
            "replace", options);
        try
        {
            var first = await sink.WriteAsync("file-a",
                Stream([RecordFor(source, sourceDate, "r1", "42"), RecordFor(source, sourceDate, "r2", "43")]),
                "key-a");
            var replaced = await sink.WriteAsync("file-a",
                Stream([RecordFor(source, sourceDate, "r1", "99"), RecordFor(source, sourceDate, "r2", "100")]),
                "key-a");
            Assert.Equal(2, first.Records);
            Assert.Equal(2, replaced.Records);

            await using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();
            await using (var data = connection.CreateCommand())
            {
                data.CommandText = $"SELECT reading FROM dbo.[{dataTable}] ORDER BY row_number;";
                var readings = new List<string>();
                await using var reader = await data.ExecuteReaderAsync();
                while (await reader.ReadAsync()) readings.Add(reader.GetString(0));
                Assert.Equal(["99", "100"], readings);
            }
            await using var registry = connection.CreateCommand();
            registry.CommandText = $"SELECT records FROM dbo.[{fileTable}];";
            Assert.Equal(2, Convert.ToInt32(await registry.ExecuteScalarAsync()));
        }
        finally
        {
            await DropTableAsync(connectionString, dataTable);
            await DropTableAsync(connectionString, fileTable);
        }
    }

    [SqlServerFact]
    public async Task SqlServerReplaceCleansEarlierPathVersionsWhenCurrentIdentityAlreadyExists()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")!;
        var suffix = Guid.NewGuid().ToString("N");
        var dataTable = $"IndustrialCorrection_{suffix}";
        var fileTable = $"IndustrialCorrectionFiles_{suffix}";
        var sourceDate = new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero);
        var original = new FileIdentity("sqlserver-source|202611/corrected.log|original",
            "202611/corrected.log", 1, sourceDate, "original", "sqlserver-source");
        var correction = new FileIdentity("sqlserver-source|202611/corrected.log|corrected",
            "202611/corrected.log", 1, sourceDate, "corrected", "sqlserver-source");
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
            var append = new SqlServerRecordSink(connectionString, dataTable, "sqlserver-correction-append",
                "append", appendOptions);
            await append.WriteAsync("original", Stream([RecordFor(original, sourceDate, "row", "old")]),
                "original-delivery");
            await append.WriteAsync("correction", Stream([RecordFor(correction, sourceDate, "row", "stale")]),
                "correction-delivery");

            await using var before = new SqlConnection(connectionString);
            await before.OpenAsync();
            var correctionKey = await ScalarLongAsync(before,
                $"SELECT file_key FROM dbo.[{fileTable}] WHERE file_id=@file;", correction.Key);

            var replace = new SqlServerRecordSink(connectionString, dataTable, "sqlserver-correction-replace",
                "replace", replaceOptions);
            await replace.WriteAsync("correction", Stream([RecordFor(correction, sourceDate, "row", "fixed")]),
                "correction-retry");

            await using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();
            await using (var data = connection.CreateCommand())
            {
                data.CommandText = $"SELECT COUNT(*), MAX(reading) FROM dbo.[{dataTable}];";
                await using var reader = await data.ExecuteReaderAsync();
                Assert.True(await reader.ReadAsync());
                Assert.Equal(1, reader.GetInt32(0));
                Assert.Equal("fixed", reader.GetString(1));
            }
            Assert.Equal(1, await ScalarIntAsync(connection,
                $"SELECT COUNT(*) FROM dbo.[{fileTable}] WHERE path=N'202611/corrected.log';"));
            Assert.Equal(correctionKey, await ScalarLongAsync(connection,
                $"SELECT file_key FROM dbo.[{fileTable}] WHERE file_id=@file;", correction.Key));
        }
        finally
        {
            await DropTableAsync(connectionString, dataTable);
            await DropTableAsync(connectionString, fileTable);
        }
    }

    [SqlServerFact]
    public async Task SqlServerConcurrentFileKeyAllocationStaysUnique()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")!;
        var suffix = Guid.NewGuid().ToString("N");
        var dataTable = $"IndustrialConcurrent_{suffix}";
        var fileTable = $"IndustrialConcurrentFiles_{suffix}";
        const int node = 23;
        const int writers = 8;
        var options = SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["table"] = dataTable,
            ["fileTable"] = fileTable,
            ["businessGroup"] = "laser",
            ["fileKeyNode"] = node,
        });
        var sourceDate = new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero);
        try
        {
            var writes = Enumerable.Range(0, writers).Select(async index =>
            {
                var source = new FileIdentity(
                    $"sqlserver-source|202611/file-{index}.log|1|HASH",
                    $"202611/file-{index}.log", 1, DateTimeOffset.UtcNow, "HASH", "sqlserver-source");
                var sink = new SqlServerRecordSink(connectionString, dataTable,
                    $"sqlserver-concurrent-{index}", "append", options);
                return await sink.WriteAsync($"file-{index}",
                    Stream([RecordFor(source, sourceDate, $"r{index}", $"{index}")]),
                    $"key-{index}");
            });
            var results = await Task.WhenAll(writes);
            Assert.All(results, result => Assert.Equal(1, result.Records));

            await using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();
            var keys = new List<long>();
            await using (var data = connection.CreateCommand())
            {
                data.CommandText = $"SELECT file_key FROM dbo.[{dataTable}];";
                await using var reader = await data.ExecuteReaderAsync();
                while (await reader.ReadAsync()) keys.Add(reader.GetInt64(0));
            }
            Assert.Equal(writers, keys.Count);
            Assert.Equal(writers, keys.Distinct().Count());
            Assert.All(keys, key => Assert.Equal(node, (int)((key >> 6) & 0xFFFF)));

            await using var registry = connection.CreateCommand();
            registry.CommandText = $"SELECT COUNT(*), COUNT(DISTINCT file_key) FROM dbo.[{fileTable}];";
            await using var count = await registry.ExecuteReaderAsync();
            Assert.True(await count.ReadAsync());
            Assert.Equal(writers, count.GetInt32(0));
            Assert.Equal(writers, count.GetInt32(1));
        }
        finally
        {
            await DropTableAsync(connectionString, dataTable);
            await DropTableAsync(connectionString, fileTable);
        }
    }

    [SqlServerFact]
    public async Task SqlServerConcurrentReplaceStaysUniqueAndRewritesEachFile()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")!;
        var suffix = Guid.NewGuid().ToString("N");
        var dataTable = $"IndustrialReplaceConcurrent_{suffix}";
        var fileTable = $"IndustrialReplaceConcurrentFiles_{suffix}";
        const int node = 29;
        const int writers = 8;
        var options = SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["table"] = dataTable,
            ["fileTable"] = fileTable,
            ["writeMode"] = "replace",
            ["businessGroup"] = "laser",
            ["fileKeyNode"] = node,
        });
        var sourceDate = new DateTimeOffset(2026, 11, 1, 0, 0, 0, TimeSpan.Zero);
        FileIdentity Source(int index) => new(
            $"sqlserver-source|202611/replace-{index}.log|1|HASH",
            $"202611/replace-{index}.log", 1, DateTimeOffset.UtcNow, "HASH", "sqlserver-source");
        try
        {
            async Task WriteWave(string readingSuffix)
            {
                var writes = Enumerable.Range(0, writers).Select(index =>
                {
                    var sink = new SqlServerRecordSink(connectionString, dataTable,
                        $"sqlserver-replace-{index}", "replace", options);
                    return sink.WriteAsync($"file-{index}",
                        Stream([RecordFor(Source(index), sourceDate, $"r{index}", $"{index}{readingSuffix}")]),
                        $"key-{index}").AsTask();
                });
                await Task.WhenAll(writes);
            }

            await WriteWave("a");
            await WriteWave("b");

            await using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();
            var keys = new List<long>();
            await using (var data = connection.CreateCommand())
            {
                data.CommandText = $"SELECT file_key, reading FROM dbo.[{dataTable}];";
                await using var reader = await data.ExecuteReaderAsync();
                while (await reader.ReadAsync())
                {
                    keys.Add(reader.GetInt64(0));
                    Assert.EndsWith("b", reader.GetString(1));
                }
            }
            Assert.Equal(writers, keys.Count);
            Assert.Equal(writers, keys.Distinct().Count());
            Assert.All(keys, key => Assert.Equal(node, (int)((key >> 6) & 0xFFFF)));

            await using var registry = connection.CreateCommand();
            registry.CommandText = $"SELECT COUNT(*), COUNT(DISTINCT file_key) FROM dbo.[{fileTable}];";
            await using var count = await registry.ExecuteReaderAsync();
            Assert.True(await count.ReadAsync());
            Assert.Equal(writers, count.GetInt32(0));
            Assert.Equal(writers, count.GetInt32(1));
        }
        finally
        {
            await DropTableAsync(connectionString, dataTable);
            await DropTableAsync(connectionString, fileTable);
        }
    }

    [SqlServerFact]
    public async Task SqlServerSinkBatchesMoreThanOneStatement()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_SQLSERVER_CONNECTION")!;
        var table = $"IndustrialBatch_{Guid.NewGuid():N}";
        var sourceDate = new DateTimeOffset(2026, 12, 1, 0, 0, 0, TimeSpan.Zero);
        var source = new FileIdentity("sqlserver-source|batch.csv|1|HASH", "batch.csv", 1,
            DateTimeOffset.UtcNow, "HASH", "sqlserver-source");
        var records = Enumerable.Range(0, 250)
            .Select(index => RecordFor(source, sourceDate, $"batch-{index}", $"{index % 100}"))
            .ToArray();
        var sink = new SqlServerRecordSink(connectionString, table, "sqlserver-batch",
            "append", SinkWriteOptions.From(new Dictionary<string, object?>
            {
                ["table"] = table,
            }));
        try
        {
            Assert.Equal(250, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);

            await using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = $"SELECT COUNT(*), MIN(TRY_CAST(reading AS INT)), "
                                  + $"MAX(TRY_CAST(reading AS INT)) FROM dbo.[{table}];";
            await using var reader = await command.ExecuteReaderAsync();
            Assert.True(await reader.ReadAsync());
            Assert.Equal(250, reader.GetInt32(0));
            Assert.Equal(0, reader.GetInt32(1));
            Assert.Equal(99, reader.GetInt32(2));
        }
        finally
        {
            await DropTableAsync(connectionString, table);
        }
    }

    private static RecordEnvelope RecordFor(FileIdentity source, DateTimeOffset sourceDate,
        string id, string reading) => new(
        new Dictionary<string, object?>
        {
            ["record_id"] = id, ["reading"] = reading,
            ["biz_date"] = sourceDate.ToString("yyyy-MM-dd"),
            ["biz_time"] = "08:00:00",
        },
        source, sourceDate.AddHours(8),
        ["record_id", "reading", "biz_date", "biz_time"], sourceDate);

    private static async Task<Dictionary<string, string>> ColumnTypesAsync(
        SqlConnection connection, string schemaTable)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT c.name, t.name FROM sys.columns c "
                              + "JOIN sys.types t ON c.user_type_id=t.user_type_id "
                              + "WHERE c.object_id=OBJECT_ID(@name);";
        command.Parameters.Add("@name", System.Data.SqlDbType.NVarChar, 300).Value = schemaTable;
        var types = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync()) types[reader.GetString(0)] = reader.GetString(1);
        return types;
    }

    private static async Task<List<string>> IndexNamesAsync(SqlConnection connection, string schemaTable)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT name FROM sys.indexes WHERE object_id=OBJECT_ID(@name) "
                              + "AND name IS NOT NULL ORDER BY name;";
        command.Parameters.Add("@name", System.Data.SqlDbType.NVarChar, 300).Value = schemaTable;
        var names = new List<string>();
        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync()) names.Add(reader.GetString(0));
        return names;
    }

    private static async Task DropTableAsync(string connectionString, string table)
    {
        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = $"DROP TABLE IF EXISTS dbo.[{table}];";
        await command.ExecuteNonQueryAsync();
    }

    private static async Task<int> ScalarIntAsync(SqlConnection connection, string sql)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return Convert.ToInt32(await command.ExecuteScalarAsync());
    }

    private static async Task<long> ScalarLongAsync(SqlConnection connection, string sql, string fileId)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        command.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = fileId;
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    private static RecordEnvelope Record(string id) => new(
        new Dictionary<string, object?> { ["record_id"] = id, ["reading"] = "42" },
        new FileIdentity("sqlserver-source|recent.csv|1|HASH", "recent.csv", 1,
            DateTimeOffset.UtcNow, "HASH", "sqlserver-source"),
        DateTimeOffset.UtcNow);

    private static async IAsyncEnumerable<RecordEnvelope> Stream(IEnumerable<RecordEnvelope> records)
    {
        foreach (var record in records)
        {
            await ValueTask.CompletedTask;
            yield return record;
        }
    }
}
