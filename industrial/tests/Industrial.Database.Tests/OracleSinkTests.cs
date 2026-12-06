using Industrial.Contracts;
using Industrial.Core;

namespace Industrial.Database.Tests;

public sealed class OracleFactAttribute : FactAttribute
{
    public OracleFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_ORACLE_CONNECTION")))
            Skip = "Set GOCORDIS_ORACLE_CONNECTION to a real Oracle instance";
    }
}

/// <summary>Opt-in real Oracle integration; SQLite is never substituted.</summary>
public sealed class OracleSinkTests
{
    private static string ConnectionString =>
        Environment.GetEnvironmentVariable("GOCORDIS_ORACLE_CONNECTION")!;

    [OracleFact]
    public async Task OracleSinkIsIdempotentAgainstARealServer()
    {
        var table = "ORA_IDEM_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var sink = new OracleRecordSink(ConnectionString, "oracle",
            SinkWriteOptions.From(new Dictionary<string, object?>
            {
                ["keyScope"] = "global",
                ["table"] = table,
            }));
        var records = new[]
        {
            Record("oracle-1", "42"),
            Record("oracle-2", "43"),
        };
        try
        {
            Assert.Equal(2, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);

            var counts = await sink.CountFileRowsAsync("oracle-source", new DateOnly(2026, 12, 1));
            Assert.Equal(2, counts[records[0].Source.Key]);
        }
        finally
        {
            await DropTableAsync(ConnectionString, table);
        }
    }

    [OracleFact]
    public async Task OracleSinkWritesTypedFileKeyRegistryOnARealServer()
    {
        var table = "ORA_FK_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var fileTable = "ORA_FFILES_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var date = new DateOnly(2026, 12, 1);
        try
        {
            var records = new[]
            {
                TypedRecord("ora-fk-1", "42", date),
                TypedRecord("ora-fk-2", "43", date),
            };
            var sink = new OracleRecordSink(ConnectionString, "oracle",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["table"] = table, ["fileTable"] = fileTable,
                    ["columnTypes"] = new Dictionary<string, string> { ["reading"] = "int" },
                    ["businessGroup"] = "ora-biz", ["keyScope"] = "global",
                }));

            Assert.Equal(2, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            var counts = await sink.CountFileRowsAsync("oracle-source", date);
            Assert.Equal(2, counts[records[0].Source.Key]);

            await using var connection = new Oracle.ManagedDataAccess.Client.OracleConnection(ConnectionString);
            await connection.OpenAsync();
            await using (var command = connection.CreateCommand())
            {
                command.CommandText = $"SELECT READING FROM {SinkColumns.Oracle(table)} ORDER BY READING";
                await using var reader = await command.ExecuteReaderAsync();
                var values = new List<int>();
                while (await reader.ReadAsync()) values.Add(reader.GetInt32(0));
                Assert.Equal(new[] { 42, 43 }, values);
            }
            await using (var registry = connection.CreateCommand())
            {
                registry.CommandText =
                    $"SELECT RECORDS, HEADER, BUSINESS_GROUP FROM {SinkColumns.Oracle(fileTable)}";
                await using var reader = await registry.ExecuteReaderAsync();
                Assert.True(await reader.ReadAsync());
                Assert.Equal(2, reader.GetInt32(0));
                Assert.Equal("record_id,reading", reader.GetString(1));
                Assert.Equal("ora-biz", reader.GetString(2));
            }
        }
        finally
        {
            await DropTableAsync(ConnectionString, table);
            await DropTableAsync(ConnectionString, fileTable);
        }
    }

    [OracleFact]
    public async Task OracleSinkBatchesMoreThanOneWindow()
    {
        var connectionString = ConnectionString;
        var table = "ORA_BATCH_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var fileTable = "ORA_BFILES_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var date = new DateOnly(2026, 12, 1);
        try
        {
            var records = Enumerable.Range(0, 250)
                .Select(index => TypedRecord($"ora-batch-{index}", (index % 100).ToString(), date))
                .ToArray();
            var sink = new OracleRecordSink(connectionString, "oracle",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["table"] = table, ["fileTable"] = fileTable,
                    ["columnTypes"] = new Dictionary<string, string> { ["reading"] = "int" },
                    ["businessGroup"] = "batch",
                }));
            Assert.Equal(250, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            var counts = await sink.CountFileRowsAsync("oracle-source", date);
            Assert.Equal(250, counts[records[0].Source.Key]);
        }
        finally
        {
            await DropTableAsync(connectionString, table);
            await DropTableAsync(connectionString, fileTable);
        }
    }

    /// <summary>Replace mode deletes the file's rows before inserting. A
    /// delivery that dies after that delete must not leave the target with
    /// fewer rows than before: the delete and the inserts are one transaction,
    /// rolled back on failure.</summary>
    [OracleFact]
    public async Task AFailedReplaceDeliveryLeavesTheTargetExactlyAsItWas()
    {
        var table = "ORA_TX_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var fileTable = "ORA_TXFILES_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var date = new DateOnly(2026, 12, 1);
        var sink = new OracleRecordSink(ConnectionString, "oracle",
            SinkWriteOptions.From(new Dictionary<string, object?>
            {
                ["table"] = table, ["fileTable"] = fileTable,
                ["writeMode"] = "replace", ["keyScope"] = "global",
            }));
        RecordEnvelope Row(string id, string? late = null)
        {
            // "reading" is the business column the skeleton stores; record_id
            // is reserved metadata in four-key mode.
            var values = new Dictionary<string, object?> { ["record_id"] = id, ["reading"] = id };
            if (late is not null) values["late"] = late;
            return new RecordEnvelope(values, TypedRecord("x", "1", date).Source,
                date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc).AddHours(1),
                ["record_id", "reading"], date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));
        }

        async IAsyncEnumerable<RecordEnvelope> DyingStream(int healthy)
        {
            for (var index = 0; index < healthy; index++)
            {
                await Task.Yield();
                yield return Row($"tx-{index}");
            }
            throw new InvalidOperationException("spool read failed");
        }

        try
        {
            Assert.Equal(2, (await sink.WriteAsync("file-1", Stream([Row("a"), Row("b")]), "k")).Records);
            Assert.Equal(2, await CountRowsAsync(ConnectionString, table));

            // More than one batch is already written when the stream dies.
            await Assert.ThrowsAsync<InvalidOperationException>(() =>
                sink.WriteAsync("file-1", DyingStream(150), "k").AsTask());
            // The last good delivery is still complete: neither the delete
            // nor the partial insert became visible.
            Assert.Equal(2, await CountRowsAsync(ConnectionString, table));
            Assert.Equal("a,b", await ReadIdsAsync(ConnectionString, table));

            // A good replay replaces the rows as usual.
            Assert.Equal(2, (await sink.WriteAsync("file-1", Stream([Row("c"), Row("d")]), "k")).Records);
            Assert.Equal("c,d", await ReadIdsAsync(ConnectionString, table));
        }
        finally
        {
            await DropTableAsync(ConnectionString, table);
            await DropTableAsync(ConnectionString, fileTable);
        }
    }

    /// <summary>Oracle commits a DDL statement implicitly. A column that first
    /// appears in a later batch therefore commits the rows before it; the
    /// file must still arrive complete.</summary>
    [OracleFact]
    public async Task ReplaceWithAColumnAppearingMidFileStillDeliversEveryRow()
    {
        var table = "ORA_DDL_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var fileTable = "ORA_DDLFILES_" + Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        var date = new DateOnly(2026, 12, 1);
        var sink = new OracleRecordSink(ConnectionString, "oracle",
            SinkWriteOptions.From(new Dictionary<string, object?>
            {
                ["table"] = table, ["fileTable"] = fileTable,
                ["writeMode"] = "replace", ["keyScope"] = "global",
            }));
        var identity = TypedRecord("x", "1", date).Source;
        RecordEnvelope Row(int index, bool late)
        {
            var values = new Dictionary<string, object?> { ["record_id"] = $"ddl-{index}", ["reading"] = "7" };
            if (late) values["late"] = "yes";
            return new RecordEnvelope(values, identity,
                date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc).AddHours(1),
                ["record_id", "reading"], date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));
        }

        try
        {
            var records = Enumerable.Range(0, 130)
                .Select(index => Row(index, late: index >= 110))
                .Concat(Enumerable.Range(130, 40).Select(index => Row(index, late: true)))
                .ToArray();
            Assert.Equal(170, (await sink.WriteAsync("file-1", Stream(records), "k")).Records);
            Assert.Equal(170, await CountRowsAsync(ConnectionString, table));
            Assert.Equal(60, await ScalarAsync(ConnectionString,
                $"SELECT COUNT(*) FROM {SinkColumns.Oracle(table)} WHERE LATE = 'yes'"));
        }
        finally
        {
            await DropTableAsync(ConnectionString, table);
            await DropTableAsync(ConnectionString, fileTable);
        }
    }

    private static async Task<long> CountRowsAsync(string connectionString, string table) =>
        await ScalarAsync(connectionString, $"SELECT COUNT(*) FROM {SinkColumns.Oracle(table)}");

    private static async Task<string> ReadIdsAsync(string connectionString, string table)
    {
        await using var connection = new Oracle.ManagedDataAccess.Client.OracleConnection(connectionString);
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = $"SELECT READING FROM {SinkColumns.Oracle(table)} ORDER BY READING";
        await using var reader = await command.ExecuteReaderAsync();
        var ids = new List<string>();
        while (await reader.ReadAsync()) ids.Add(reader.GetString(0));
        return string.Join(',', ids);
    }

    private static async Task<long> ScalarAsync(string connectionString, string sql)
    {
        await using var connection = new Oracle.ManagedDataAccess.Client.OracleConnection(connectionString);
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return Convert.ToInt64(await command.ExecuteScalarAsync(), System.Globalization.CultureInfo.InvariantCulture);
    }

    private static RecordEnvelope Record(string id, string reading) => new(
        new Dictionary<string, object?> { ["record_id"] = id, ["reading"] = reading },
        new FileIdentity("oracle-source|recent-ora.csv|2|HASH", "recent-ora.csv", 2,
            new DateTimeOffset(2026, 12, 1, 0, 0, 0, TimeSpan.Zero), "HASH", "oracle-source"),
        new DateTimeOffset(2026, 12, 1, 1, 0, 0, TimeSpan.Zero),
        ["record_id", "reading"],
        new DateTimeOffset(2026, 12, 1, 0, 0, 0, TimeSpan.Zero));

    private static RecordEnvelope TypedRecord(string id, string reading, DateOnly date) => new(
        new Dictionary<string, object?> { ["record_id"] = id, ["reading"] = reading },
        new FileIdentity("oracle-source|recent-ora.csv|2|HASH", "recent-ora.csv", 2,
            date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc), "HASH", "oracle-source"),
        date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc).AddHours(1),
        ["record_id", "reading"],
        date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));

    private static async Task DropTableAsync(string connectionString, string table)
    {
        await using var connection = new Oracle.ManagedDataAccess.Client.OracleConnection(connectionString);
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = $"DROP TABLE {SinkColumns.Oracle(table)}";
        try { await command.ExecuteNonQueryAsync(); }
        catch (Oracle.ManagedDataAccess.Client.OracleException exception)
            when (exception.Number == 942) { }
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
