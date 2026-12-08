using Industrial.Contracts;
using Industrial.Core;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using Npgsql;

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

public sealed class GoSampleFactAttribute : FactAttribute
{
    public GoSampleFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_SAMPLE_DB")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_SAMPLE_IDENTITY")))
            Skip = "Set GOCORDIS_GO_SAMPLE_DB / GOCORDIS_GO_SAMPLE_IDENTITY after a Go run on real sample logs";
    }
}

public sealed class GoMssqlFactAttribute : FactAttribute
{
    public GoMssqlFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_CONNECTION")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_IDENTITY")))
            Skip = "Set GOCORDIS_GO_MSSQL_CONNECTION / IDENTITY after the Go run against local SQL Server";
    }
}

public sealed class GoMssqlWriteFactAttribute : FactAttribute
{
    public GoMssqlWriteFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_WRITE_CONNECTION")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_IDENTITY")))
            Skip = "Set GOCORDIS_GO_MSSQL_WRITE_CONNECTION / IDENTITY for the C#-first MSSQL replay";
    }
}

public sealed class GoPgFactAttribute : FactAttribute
{
    public GoPgFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_CONNECTION")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_IDENTITY")))
            Skip = "Set GOCORDIS_GO_PG_CONNECTION / IDENTITY after the Go run on PostgreSQL";
    }
}

public sealed class GoMssqlConnFactAttribute : FactAttribute
{
    public GoMssqlConnFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_CONNECTION")))
            Skip = "Set GOCORDIS_GO_MSSQL_CONNECTION for the discovered SQL Server replay";
    }
}

public sealed class GoPgConnFactAttribute : FactAttribute
{
    public GoPgConnFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_CONNECTION")))
            Skip = "Set GOCORDIS_GO_PG_CONNECTION for the discovered PostgreSQL replay";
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
    [GoMssqlConnFact]
    public async Task DiscoveredGoMssqlIdentityReplaysWithoutDuplicateRows()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_CONNECTION")!;
        var table = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_TABLE") ?? "laser_m307";
        var registry = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_FILE_TABLE") ?? "laser_files";
        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync();
        await using var find = connection.CreateCommand();
        find.CommandText = $"SELECT TOP (1) file_id, file_key FROM dbo.[{registry}] " +
                           "WHERE source_id='10#-m307';";
        await using var reader = await find.ExecuteReaderAsync();
        Assert.True(await reader.ReadAsync(), "Go must have registered the real sample file");
        var key = reader.GetString(0);
        var fileKey = reader.GetInt64(1);
        await reader.DisposeAsync();

        await using var count = connection.CreateCommand();
        count.CommandText = $"SELECT COUNT(*) FROM dbo.[{table}] WHERE file_key={fileKey};";
        var before = Convert.ToInt64(await count.ExecuteScalarAsync());
        Assert.True(before > 0);

        var identity = new FileIdentity(key, key.Split('|')[1], 0, DateTimeOffset.UnixEpoch,
            "sample", key.Split('|')[0]);
        var sink = new SqlServerRecordSink(connectionString, "csharp-replay", options:
            new SinkWriteOptions("append", Table: table, FileTable: registry));
        Assert.Equal(0, (await sink.WriteAsync("dialect-replay", SampleRows(identity, (int)before),
            "dialect-key")).Records);
        Assert.Equal(before, await CountSqlServerAsync(connectionString,
            $"SELECT COUNT(*) FROM dbo.[{table}] WHERE file_key={fileKey};"));
    }

    [GoPgConnFact]
    public async Task DiscoveredGoPostgresIdentityReplaysWithoutDuplicateRows()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_CONNECTION")!;
        var table = Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_TABLE") ?? "laser_m307";
        var registry = Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_FILE_TABLE") ?? "laser_files";
        await using var connection = new NpgsqlConnection(connectionString);
        await connection.OpenAsync();
        await using var find = connection.CreateCommand();
        find.CommandText = $"SELECT file_id, file_key FROM \"{registry}\" " +
                           "WHERE source_id='10#-m307' LIMIT 1;";
        await using var reader = await find.ExecuteReaderAsync();
        Assert.True(await reader.ReadAsync(), "Go must have registered the real sample file");
        var key = reader.GetString(0);
        var fileKey = reader.GetInt64(1);
        await reader.DisposeAsync();

        var before = await CountPostgresAsync(connectionString,
            $"SELECT COUNT(*) FROM \"{table}\" WHERE file_key={fileKey};");
        Assert.True(before > 0);

        var identity = new FileIdentity(key, key.Split('|')[1], 0, DateTimeOffset.UnixEpoch,
            "sample", key.Split('|')[0]);
        var sink = new PostgreSqlRecordSink(connectionString, "csharp-replay", options:
            new SinkWriteOptions("append", Table: table, FileTable: registry));
        Assert.Equal(0, (await sink.WriteAsync("dialect-replay", SampleRows(identity, (int)before),
            "dialect-key")).Records);
        Assert.Equal(before, await CountPostgresAsync(connectionString,
            $"SELECT COUNT(*) FROM \"{table}\" WHERE file_key={fileKey};"));
    }

    [GoPgFact]
    public async Task CSharpReplayOfGoPostgresRegistryIsIdempotent()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_CONNECTION")!;
        var key = Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_IDENTITY")!;
        var table = Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_TABLE") ?? "laser_m307";
        var registry = Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_FILE_TABLE") ?? "laser_files";
        var rows = int.Parse(Environment.GetEnvironmentVariable("GOCORDIS_GO_PG_ROWS") ?? "19");

        var before = await CountPostgresAsync(connectionString, $"SELECT COUNT(*) FROM \"{table}\";");
        var fileKey = await CountPostgresAsync(connectionString,
            $"SELECT file_key FROM \"{registry}\" WHERE file_id='{Escape(key)}';");
        Assert.True(fileKey > 0, "Go must have registered this identity in the shared PostgreSQL table");

        var identity = new FileIdentity(key, key.Split('|')[1], 0, DateTimeOffset.UnixEpoch,
            "sample", key.Split('|')[0]);
        var sink = new PostgreSqlRecordSink(connectionString, "csharp-replay", options:
            new SinkWriteOptions("append", Table: table, FileTable: registry));
        var replay = await sink.WriteAsync("pg-replay", SampleRows(identity, rows), "pg-key");
        Assert.Equal(0, replay.Records);
        Assert.Equal(before, await CountPostgresAsync(connectionString,
            $"SELECT COUNT(*) FROM \"{table}\";"));
    }

    [GoMssqlWriteFact]
    public async Task CSharpWritesRealSampleForTheGoMssqlReplay()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_WRITE_CONNECTION")!;
        var key = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_IDENTITY")!;
        var table = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_TABLE") ?? "laser_m307";
        var registry = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_FILE_TABLE") ?? "laser_files";
        var rows = int.Parse(Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_ROWS") ?? "19");
        var identity = new FileIdentity(key, key.Split('|')[1], 0, DateTimeOffset.UnixEpoch,
            "sample", key.Split('|')[0]);

        var sink = new SqlServerRecordSink(connectionString, "csharp-first", options:
            new SinkWriteOptions("append", Table: table, FileTable: registry));
        Assert.Equal(rows,
            (await sink.WriteAsync("csharp-first", SampleRows(identity, rows), "csharp-first-key")).Records);
        Assert.Equal(rows, await CountSqlServerAsync(connectionString,
            $"SELECT COUNT(*) FROM dbo.[{table}];"));
        Assert.Equal(1, await CountSqlServerAsync(connectionString,
            $"SELECT COUNT(*) FROM dbo.[{registry}];"));
    }

    [GoMssqlFact]
    public async Task CSharpReplayOfGoMssqlRegistryIsIdempotent()
    {
        var connectionString = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_CONNECTION")!;
        var key = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_IDENTITY")!;
        var table = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_TABLE") ?? "laser_m307";
        var registry = Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_FILE_TABLE") ?? "laser_files";
        var rows = int.Parse(Environment.GetEnvironmentVariable("GOCORDIS_GO_MSSQL_ROWS") ?? "19");

        var before = await CountSqlServerAsync(connectionString, $"SELECT COUNT(*) FROM dbo.[{table}];");
        var fileKey = await CountSqlServerAsync(connectionString,
            $"SELECT file_key FROM dbo.[{registry}] WHERE file_id=N'{Escape(key)}';");
        Assert.True(fileKey > 0, "Go must have registered this identity in the shared SQL Server table");

        var identity = new FileIdentity(key, key.Split('|')[1], 0, DateTimeOffset.UnixEpoch,
            "sample", key.Split('|')[0]);
        var sink = new SqlServerRecordSink(connectionString, "csharp-replay", options:
            new SinkWriteOptions("append", Table: table, FileTable: registry));
        var replay = await sink.WriteAsync("mssql-replay", SampleRows(identity, rows), "mssql-key");
        Assert.Equal(0, replay.Records);
        Assert.Equal(before, await CountSqlServerAsync(connectionString,
            $"SELECT COUNT(*) FROM dbo.[{table}];"));
    }

    [GoSampleFact]
    public async Task CSharpReplayOfGoRealSampleRegistryIsIdempotent()
    {
        var database = Environment.GetEnvironmentVariable("GOCORDIS_GO_SAMPLE_DB")!;
        var key = Environment.GetEnvironmentVariable("GOCORDIS_GO_SAMPLE_IDENTITY")!;
        var table = Environment.GetEnvironmentVariable("GOCORDIS_GO_SAMPLE_TABLE") ?? "laser_m307";
        var registry = Environment.GetEnvironmentVariable("GOCORDIS_GO_SAMPLE_FILE_TABLE") ?? "laser_files";
        var sourceId = key.Split('|')[0];
        var rows = int.Parse(Environment.GetEnvironmentVariable("GOCORDIS_GO_SAMPLE_ROWS") ?? "19");

        var identity = new FileIdentity(key, key.Split('|')[1], 0, DateTimeOffset.UnixEpoch, "sample", sourceId);
        var before = await ScalarAsync(database, $"SELECT COUNT(*) FROM {table};");
        var fileKey = await ScalarAsync(database,
            $"SELECT file_key FROM {registry} WHERE file_id='{Escape(key)}';");
        Assert.True(fileKey > 0, "Go registry must contain the real sample file identity");

        var sink = new SqliteRecordSink(database, options: new SinkWriteOptions(
            "append", Table: table, FileTable: registry));
        var replay = await sink.WriteAsync("real-sample-replay", SampleRows(identity, rows),
            "real-sample-key");
        Assert.Equal(0, replay.Records);
        Assert.Equal(before, await ScalarAsync(database, $"SELECT COUNT(*) FROM {table};"));
    }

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

    private static async IAsyncEnumerable<RecordEnvelope> SampleRows(FileIdentity identity, int count)
    {
        var date = new DateTimeOffset(2026, 9, 1, 0, 0, 0, TimeSpan.Zero);
        for (var index = 1; index <= count; index++)
        {
            await ValueTask.CompletedTask;
            yield return new RecordEnvelope(new Dictionary<string, object?>
            {
                ["row_number"] = index,
            }, identity, date, ["row_number"], date);
        }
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

    private static async Task<long> CountPostgresAsync(string connectionString, string sql)
    {
        await using var connection = new NpgsqlConnection(connectionString);
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return Convert.ToInt64(await command.ExecuteScalarAsync());
    }

    private static async Task<long> CountSqlServerAsync(string connectionString, string sql)
    {
        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return Convert.ToInt64(await command.ExecuteScalarAsync());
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
