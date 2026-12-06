using Industrial.Contracts;
using Industrial.Core;
using Npgsql;
using Industrial.TestSupport;

namespace Industrial.Database.Tests;

/// <summary>Skips itself outside a real PostgreSQL environment, matching the
/// other real-server sink suites; industrial/e2e-database.sh supplies
/// GOCORDIS_PG_CONNECTION.</summary>
public sealed class PostgreSqlFactAttribute : FactAttribute
{
    public PostgreSqlFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_PG_CONNECTION")))
            Skip = "Set GOCORDIS_PG_CONNECTION to a real PostgreSQL instance";
    }
}

/// <summary>Opt-in real PostgreSQL integration test. The connection string is
/// supplied by industrial/e2e-database.sh; no SQLite substitution is accepted.</summary>
public sealed class PostgreSqlSinkTests
{
    [PostgreSqlFact]
    public async Task PostgreSqlSinkIsIdempotentAgainstARealServer()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_PG_CONNECTION")
                               ?? throw new InvalidOperationException(
                                   "GOCORDIS_PG_CONNECTION is required for real database integration");
        var table = $"industrial_pg_idem_{Guid.NewGuid():N}"[..28];
        var root = Path.Combine(Path.GetTempPath(), "industrial-pg-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        try
        {
            var path = Path.Combine(root, "recent.csv");
            await File.WriteAllTextAsync(path, "record_id,reading\npg-1,42\npg-2,43\n");
            var identity = FileIdentityFactory.Create(path, root, "pg-source");
            var file = new DiscoveredFile(identity, path, DateTimeOffset.UtcNow, "pg-source");
            var reader = new CsvRecordReader();
            var records = new List<RecordEnvelope>();
            await foreach (var record in reader.ReadAsync(file)) records.Add(record);
            Assert.Equal(2, records.Count);
            Assert.True(records[0].Values.ContainsKey("record_id"),
                "CSV header must carry record_id: " + string.Join(",", records[0].Values.Keys));
            var sink = new PostgreSqlRecordSink(connectionString, "postgresql",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["keyScope"] = "global", ["table"] = table,
                }));

            var first = await sink.WriteAsync("file-1", Stream(records), "key-1");
            var second = await sink.WriteAsync("file-1", Stream(records), "key-1");
            Assert.Equal(2, first.Records);
            Assert.True(second.Records == 0, "ON CONFLICT DO NOTHING keeps the replay idempotent");

            await using var connection = new NpgsqlConnection(connectionString);
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = $"SELECT count(*) FROM \"{table}\" WHERE source_id='pg-source'";
            var count = Convert.ToInt32(await command.ExecuteScalarAsync());
            Assert.Equal(2, count);
        }
        finally
        {
            await using var cleanup = new NpgsqlConnection(connectionString);
            await cleanup.OpenAsync();
            await using var command = cleanup.CreateCommand();
            command.CommandText = $"DROP TABLE IF EXISTS \"{table}\";";
            await command.ExecuteNonQueryAsync();
            TempFiles.DeleteDirectory(root);
        }
    }

    [PostgreSqlFact]
    public async Task PostgreSqlSinkHonorsConfiguredTable()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_PG_CONNECTION")
                               ?? throw new InvalidOperationException(
                                   "GOCORDIS_PG_CONNECTION is required for real database integration");
        var table = $"industrial_records_{Guid.NewGuid():N}";
        var root = Path.Combine(Path.GetTempPath(), "industrial-pg-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        try
        {
            var path = Path.Combine(root, "recent.csv");
            await File.WriteAllTextAsync(path, "record_id,reading\npg-table-1,42\npg-table-2,43\n");
            var identity = FileIdentityFactory.Create(path, root, "pg-source");
            var file = new DiscoveredFile(identity, path, DateTimeOffset.UtcNow, "pg-source");
            var reader = new CsvRecordReader();
            var records = new List<RecordEnvelope>();
            await foreach (var record in reader.ReadAsync(file)) records.Add(record);

            var sink = new PostgreSqlRecordSink(connectionString, "postgresql",
                SinkWriteOptions.From(new Dictionary<string, object?> { ["keyScope"] = "global" }),
                table);
            Assert.Equal(2, (await sink.WriteAsync("file-1", Stream(records), "key-1")).Records);

            await using var connection = new NpgsqlConnection(connectionString);
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = $"SELECT count(*) FROM \"{table}\"";
            Assert.Equal(2, Convert.ToInt32(await command.ExecuteScalarAsync()));
        }
        finally
        {
            TempFiles.DeleteDirectory(root);
        }
    }

    [PostgreSqlFact]
    public async Task PostgreSqlSinkWritesTypedFileKeyRegistryOnARealServer()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_PG_CONNECTION")
                               ?? throw new InvalidOperationException(
                                   "GOCORDIS_PG_CONNECTION is required for real database integration");
        var table = $"industrial_pg_fk_{Guid.NewGuid():N}"[..28];
        var fileTable = $"industrial_pg_files_{Guid.NewGuid():N}"[..30];
        var date = new DateOnly(2026, 12, 1);
        try
        {
            var records = new[]
            {
                Record("pg-fk-1", "42", date),
                Record("pg-fk-2", "43", date),
            };
            var sink = new PostgreSqlRecordSink(connectionString, "postgresql",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["table"] = table, ["fileTable"] = fileTable,
                    ["columnTypes"] = new Dictionary<string, string> { ["reading"] = "int" },
                    ["businessGroup"] = "pg-biz", ["keyScope"] = "global",
                }));

            Assert.Equal(2, (await sink.WriteAsync("file-1", Stream(records), "key-1")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key-1")).Records);
            var counts = await sink.CountFileRowsAsync("pg-source", date);
            Assert.Equal(2, counts[records[0].Source.Key]);

            await using var connection = new NpgsqlConnection(connectionString);
            await connection.OpenAsync();
            await using (var command = connection.CreateCommand())
            {
                command.CommandText = $"SELECT reading FROM \"{table}\" ORDER BY reading;";
                await using var reader = await command.ExecuteReaderAsync();
                var values = new List<int>();
                while (await reader.ReadAsync()) values.Add(reader.GetInt32(0));
                Assert.Equal(new[] { 42, 43 }, values);
            }
            await using (var registry = connection.CreateCommand())
            {
                registry.CommandText = $"SELECT records, header, business_group FROM \"{fileTable}\";";
                await using var reader = await registry.ExecuteReaderAsync();
                Assert.True(await reader.ReadAsync());
                Assert.Equal(2, reader.GetInt32(0));
                Assert.Equal("record_id,reading", reader.GetString(1));
                Assert.Equal("pg-biz", reader.GetString(2));
            }
        }
        finally
        {
            await using var cleanup = new NpgsqlConnection(connectionString);
            await cleanup.OpenAsync();
            await using var command = cleanup.CreateCommand();
            command.CommandText = $"DROP TABLE IF EXISTS \"{table}\"; DROP TABLE IF EXISTS \"{fileTable}\";";
            await command.ExecuteNonQueryAsync();
        }
    }

    [PostgreSqlFact]
    public async Task PostgreSqlSinkBatchesMoreThanOneStatement()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_PG_CONNECTION")
                               ?? throw new InvalidOperationException(
                                   "GOCORDIS_PG_CONNECTION is required for real database integration");
        var table = $"industrial_pg_batch_{Guid.NewGuid():N}"[..28];
        var date = new DateOnly(2026, 12, 1);
        try
        {
            var records = Enumerable.Range(0, 450)
                .Select(index => Record($"pg-batch-{index}", (index % 100).ToString(), date))
                .ToArray();
            var sink = new PostgreSqlRecordSink(connectionString, "postgresql",
                SinkWriteOptions.From(new Dictionary<string, object?>
                {
                    ["table"] = table,
                    ["columnTypes"] = new Dictionary<string, string> { ["reading"] = "int" },
                }));
            Assert.Equal(450, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);
            Assert.Equal(0, (await sink.WriteAsync("file-1", Stream(records), "key")).Records);

            await using var connection = new NpgsqlConnection(connectionString);
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = $"SELECT COUNT(*), MIN(reading), MAX(reading) FROM \"{table}\";";
            await using var reader = await command.ExecuteReaderAsync();
            Assert.True(await reader.ReadAsync());
            Assert.Equal(450L, reader.GetInt64(0));
            Assert.Equal(0, reader.GetInt32(1));
            Assert.Equal(99, reader.GetInt32(2));
        }
        finally
        {
            await using var cleanup = new NpgsqlConnection(connectionString);
            await cleanup.OpenAsync();
            await using var command = cleanup.CreateCommand();
            command.CommandText = $"DROP TABLE IF EXISTS \"{table}\";";
            await command.ExecuteNonQueryAsync();
        }
    }

    private static RecordEnvelope Record(string id, string reading, DateOnly date) => new(
        new Dictionary<string, object?> { ["record_id"] = id, ["reading"] = reading },
        new FileIdentity("pg-source|recent-pg.csv|2|HASH", "recent-pg.csv", 2,
            date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc), "HASH", "pg-source"),
        date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc).AddHours(1),
        ["record_id", "reading"],
        SourceDate: date.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc));

    private static async IAsyncEnumerable<RecordEnvelope> Stream(IEnumerable<RecordEnvelope> records)
    {
        foreach (var record in records)
        {
            await ValueTask.CompletedTask;
            yield return record;
        }
    }
}
