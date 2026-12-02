using System.Text.Json;
using System.Text.Json.Nodes;
using Industrial.Contracts;
using Industrial.Persistence;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Core;

/// <summary>Idempotent SQLite target used for the real end-to-end slice and
/// failure-recovery tests. Business fields are written as real columns; the
/// record_id unique key makes retries safe.</summary>
public sealed class SqliteRecordSink : IRecordSink
{
    private const string Table = "Records";
    private readonly Func<IndustrialTargetDbContext> _db;
    private readonly SinkWriteOptions _options;

    public SqliteRecordSink(Func<IndustrialTargetDbContext> db, string? targetId = null,
        SinkWriteOptions? options = null)
    {
        _db = db;
        _options = options ?? SinkWriteOptions.From(null);
        TargetId = targetId ?? "sqlite";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId,
        IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey,
        CancellationToken ct = default)
    {
        await using var context = _db();
        var connectionString = context.Database.GetConnectionString()
            ?? throw new InvalidOperationException("sqlite target has no connection string");
        await using var connection = new SqliteConnection(connectionString);
        await connection.OpenAsync(ct);
        await using var transaction = await connection.BeginTransactionAsync(ct);
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        await EnsureTableAsync(connection, transaction, known, ct);
        // A database created before column storage still has this physical
        // column with a NOT NULL constraint. Keep it empty; never put the
        // record back into JSON.
        var legacyPayload = known.Contains("PayloadJson");

        var commands = new Dictionary<string, SqliteCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = (SqliteTransaction)transaction;
        delete.CommandText = $"DELETE FROM \"{Table}\" WHERE \"SourceIdentityKey\"=@source";
        delete.Parameters.Add("@source", SqliteType.Text);
        var replacedSources = new HashSet<string>(StringComparer.Ordinal);
        const int batchSize = 500;
        var count = 0;
        var pending = 0;
        var pendingIds = new HashSet<string>(StringComparer.Ordinal);

        try
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                var recordId = _options.ResolveId(record);
                if (!pendingIds.Add(recordId)) continue;

                if (_options.WriteMode == "replace" &&
                    replacedSources.Add(record.Source.Key))
                {
                    delete.Parameters["@source"].Value = record.Source.Key;
                    await delete.ExecuteNonQueryAsync(ct);
                }

                var business = SinkColumns.Business(record.Values);
                await EnsureColumnsAsync(connection, transaction, business, known, ct);
                var signature = string.Join('\u001f', business.Select(column => column.Name));
                if (!commands.TryGetValue(signature, out var command))
                {
                    command = BuildInsert(connection, transaction, business, legacyPayload);
                    commands[signature] = command;
                }
                command.Parameters["@id"].Value = recordId;
                command.Parameters["@source"].Value = record.Source.Key;
                command.Parameters["@time"].Value = record.RecordTime.ToString("O");
                for (var index = 0; index < business.Count; index++)
                    command.Parameters[$"@c{index}"].Value = business[index].Value ?? (object)DBNull.Value;
                count += await command.ExecuteNonQueryAsync(ct);

                if (++pending >= batchSize)
                {
                    await VerifyAsync(connection, transaction, pendingIds, ct);
                    pendingIds.Clear();
                    pending = 0;
                }
            }
            if (pending > 0) await VerifyAsync(connection, transaction, pendingIds, ct);
            await transaction.CommitAsync(ct);
        }
        finally
        {
            foreach (var command in commands.Values) await command.DisposeAsync();
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, count);
    }

    private SqliteCommand BuildInsert(SqliteConnection connection, System.Data.Common.DbTransaction transaction,
        IReadOnlyList<(string Name, string? Value)> business, bool legacyPayload)
    {
        var command = connection.CreateCommand();
        command.Transaction = (SqliteTransaction)transaction;
        var columns = new List<string> { "\"RecordId\"", "\"SourceIdentityKey\"", "\"RecordTime\"" };
        var values = new List<string> { "@id", "@source", "@time" };
        if (legacyPayload)
        {
            columns.Add("\"PayloadJson\"");
            values.Add("''");
        }
        for (var index = 0; index < business.Count; index++)
        {
            columns.Add(SinkColumns.Sqlite(business[index].Name));
            values.Add($"@c{index}");
        }
        var sql = $"INSERT INTO \"{Table}\" ({string.Join(",", columns)}) "
                  + $"VALUES ({string.Join(",", values)})";
        sql += _options.WriteMode switch
        {
            "upsert" => " ON CONFLICT(\"RecordId\") DO UPDATE SET "
                        + string.Join(",", new[]
                        {
                            "\"SourceIdentityKey\"=excluded.\"SourceIdentityKey\"",
                            "\"RecordTime\"=excluded.\"RecordTime\"",
                        }.Concat(business.Select(column =>
                            $"{SinkColumns.Sqlite(column.Name)}=excluded.{SinkColumns.Sqlite(column.Name)}"))),
            "append" => " ON CONFLICT(\"RecordId\") DO NOTHING",
            _ => string.Empty,
        };
        command.CommandText = sql;
        command.Parameters.Add("@id", SqliteType.Text);
        command.Parameters.Add("@source", SqliteType.Text);
        command.Parameters.Add("@time", SqliteType.Text);
        for (var index = 0; index < business.Count; index++)
            command.Parameters.Add($"@c{index}", SqliteType.Text);
        return command;
    }

    private static async ValueTask EnsureTableAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction, HashSet<string> known, CancellationToken ct)
    {
        await using var create = connection.CreateCommand();
        create.Transaction = (SqliteTransaction)transaction;
        create.CommandText = $"""
            CREATE TABLE IF NOT EXISTS "{Table}" (
                "RecordId" TEXT NOT NULL PRIMARY KEY,
                "SourceIdentityKey" TEXT NOT NULL,
                "RecordTime" TEXT NOT NULL
            );
            """;
        await create.ExecuteNonQueryAsync(ct);
        await using var info = connection.CreateCommand();
        info.Transaction = (SqliteTransaction)transaction;
        info.CommandText = $"PRAGMA table_info(\"{Table}\");";
        await using var reader = await info.ExecuteReaderAsync(ct);
        while (await reader.ReadAsync(ct)) known.Add(reader.GetString(1));
    }

    private static async ValueTask EnsureColumnsAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction,
        IReadOnlyList<(string Name, string? Value)> business, HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = (SqliteTransaction)transaction;
            alter.CommandText = $"ALTER TABLE \"{Table}\" ADD COLUMN {SinkColumns.Sqlite(column.Name)} TEXT;";
            try { await alter.ExecuteNonQueryAsync(ct); }
            catch (SqliteException exception) when (
                exception.Message.Contains("duplicate column name", StringComparison.OrdinalIgnoreCase))
            {
                // Another writer added this column between our scan and ALTER.
            }
        }
    }

    /// <summary>Bounded post-write proof: verify one batch against the target
    /// before releasing it. A delivery is not complete until the target holds
    /// every row this write claimed to have inserted.</summary>
    private static async ValueTask VerifyAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction, HashSet<string> ids, CancellationToken ct)
    {
        if (ids.Count == 0) return;
        await using var command = connection.CreateCommand();
        command.Transaction = (SqliteTransaction)transaction;
        var parameters = new List<string>();
        var index = 0;
        foreach (var id in ids)
        {
            parameters.Add($"@v{index}");
            command.Parameters.Add($"@v{index}", SqliteType.Text).Value = id;
            index++;
        }
        command.CommandText = $"SELECT COUNT(*) FROM \"{Table}\" "
                              + $"WHERE \"RecordId\" IN ({string.Join(",", parameters)})";
        var stored = Convert.ToInt32(await command.ExecuteScalarAsync(ct));
        if (stored != ids.Count)
            throw new InvalidOperationException(
                $"target verification failed: wrote {ids.Count} rows but found {stored}");
    }
}

/// <summary>SQL Server target with a stable record_id unique key. Mature
/// Microsoft.Data.SqlClient driver; no home-grown connection pool.</summary>
public sealed class SqlServerRecordSink : IRecordSink
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _schemaTable;
    private readonly string _writeMode;
    private readonly SinkWriteOptions _options;

    public SqlServerRecordSink(string connectionString, string table = "IndustrialRecords",
        string? targetId = null, string writeMode = "append", string? businessKey = null,
        SinkWriteOptions? options = null)
    {
        _connectionString = connectionString;
        var raw = SqlIdentifier.Validate(table);
        _table = $"dbo.[{raw}]";
        _schemaTable = $"dbo.{raw}";
        _options = options ?? SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["writeMode"] = writeMode, ["businessKey"] = businessKey,
        });
        _writeMode = _options.WriteMode;
        TargetId = targetId ?? "sqlserver";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId,
        IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey,
        CancellationToken ct = default)
    {
        await using var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        await using System.Data.Common.DbTransaction? transaction = _writeMode == "replace"
            ? await connection.BeginTransactionAsync(ct)
            : null;
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        await using (var setup = connection.CreateCommand())
        {
            setup.Transaction = (SqlTransaction?)transaction;
            setup.CommandText = $"""
                IF OBJECT_ID(N'{Literal(_schemaTable)}', N'U') IS NULL
                CREATE TABLE {_table} (
                    record_id NVARCHAR(256) NOT NULL PRIMARY KEY,
                    source_identity NVARCHAR(512) NOT NULL,
                    record_time DATETIMEOFFSET NOT NULL
                );
                """;
            await setup.ExecuteNonQueryAsync(ct);
        }
        var legacyPayload = false;
        await using (var payload = connection.CreateCommand())
        {
            payload.Transaction = (SqlTransaction?)transaction;
            payload.CommandText = $"SELECT CASE WHEN COL_LENGTH(N'{Literal(_schemaTable)}', "
                                  + "N'payload') IS NULL THEN 0 ELSE 1 END";
            legacyPayload = Convert.ToInt32(await payload.ExecuteScalarAsync(ct)) == 1;
        }
        await using (var columns = connection.CreateCommand())
        {
            columns.Transaction = (SqlTransaction?)transaction;
            columns.CommandText = "SELECT name FROM sys.columns "
                                  + $"WHERE object_id = OBJECT_ID(N'{Literal(_schemaTable)}')";
            await using var reader = await columns.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct)) known.Add(reader.GetString(0));
        }

        var commands = new Dictionary<string, SqlCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = (SqlTransaction?)transaction;
        delete.CommandText = $"DELETE FROM {_table} WHERE source_identity = @source;";
        delete.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 512);
        var replacedSources = new HashSet<string>(StringComparer.Ordinal);
        var count = 0;
        var pending = 0;
        var pendingIds = new HashSet<string>(StringComparer.Ordinal);
        const int batchSize = 500;
        try
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                var recordId = _options.ResolveId(record);
                if (!pendingIds.Add(recordId)) continue;
                if (_writeMode == "replace" && replacedSources.Add(record.Source.Key))
                {
                    delete.Parameters["@source"].Value = record.Source.Key;
                    await delete.ExecuteNonQueryAsync(ct);
                }

                var business = SinkColumns.Business(record.Values);
                await EnsureColumnsAsync(connection, transaction, business, known, ct);
                var signature = string.Join('\u001f', business.Select(column => column.Name));
                if (!commands.TryGetValue(signature, out var command))
                {
                    command = BuildInsert(connection, transaction, business, legacyPayload);
                    commands[signature] = command;
                }
                command.Parameters["@id"].Value = recordId;
                command.Parameters["@source"].Value = record.Source.Key;
                command.Parameters["@time"].Value = record.RecordTime;
                if (legacyPayload) command.Parameters["@payload"].Value = string.Empty;
                for (var index = 0; index < business.Count; index++)
                    command.Parameters[$"@c{index}"].Value = business[index].Value ?? (object)DBNull.Value;
                count += await command.ExecuteNonQueryAsync(ct);

                if (++pending >= batchSize)
                {
                    await VerifyAsync(connection, transaction, pendingIds, ct);
                    pendingIds.Clear();
                    pending = 0;
                }
            }
            if (pending > 0) await VerifyAsync(connection, transaction, pendingIds, ct);
            if (transaction is not null) await transaction.CommitAsync(ct);
        }
        finally
        {
            foreach (var command in commands.Values) await command.DisposeAsync();
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, count);
    }

    private SqlCommand BuildInsert(SqlConnection connection, System.Data.Common.DbTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, bool legacyPayload)
    {
        var columns = new List<string> { "record_id", "source_identity", "record_time" };
        var values = new List<string> { "@id", "@source", "@time" };
        if (legacyPayload)
        {
            columns.Add("payload");
            values.Add("@payload");
        }
        for (var index = 0; index < business.Count; index++)
        {
            columns.Add(SinkColumns.SqlServer(business[index].Name));
            values.Add($"@c{index}");
        }
        var columnList = string.Join(",", columns);
        var valueList = string.Join(",", values);
        var sql = _writeMode switch
        {
            "upsert" => $"""
                MERGE {_table} AS target
                USING (SELECT @id AS record_id) AS source
                ON target.record_id = source.record_id
                WHEN MATCHED THEN UPDATE SET source_identity = @source,
                    record_time = @time{(legacyPayload ? ", payload = @payload" : string.Empty)}
                    {string.Concat(business.Select((column, index) =>
                        $", {SinkColumns.SqlServer(column.Name)} = @c{index}"))}
                WHEN NOT MATCHED THEN INSERT({columnList}) VALUES ({valueList});
                """,
            "replace" => $"INSERT INTO {_table}({columnList}) VALUES ({valueList});",
            // A single INSERT ... WHERE NOT EXISTS reports 0/1 affected rows.
            _ => $"""
                INSERT INTO {_table}({columnList})
                SELECT {valueList}
                WHERE NOT EXISTS (SELECT 1 FROM {_table} WHERE record_id = @id);
                """,
        };
        var command = connection.CreateCommand();
        command.Transaction = (SqlTransaction?)transaction;
        command.CommandText = sql;
        command.Parameters.Add("@id", System.Data.SqlDbType.NVarChar, 256);
        command.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 512);
        command.Parameters.Add("@time", System.Data.SqlDbType.DateTimeOffset);
        if (legacyPayload)
            command.Parameters.Add("@payload", System.Data.SqlDbType.NVarChar, -1);
        for (var index = 0; index < business.Count; index++)
            command.Parameters.Add($"@c{index}", System.Data.SqlDbType.NVarChar, -1);
        return command;
    }

    private async ValueTask EnsureColumnsAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = (SqlTransaction?)transaction;
            alter.CommandText = $"IF COL_LENGTH(N'{Literal(_schemaTable)}', N'{Literal(column.Name)}') "
                                + $"IS NULL ALTER TABLE {_table} ADD "
                                + $"{SinkColumns.SqlServer(column.Name)} NVARCHAR(MAX) NULL;";
            await alter.ExecuteNonQueryAsync(ct);
        }
    }

    private async ValueTask VerifyAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction, HashSet<string> ids, CancellationToken ct)
    {
        if (ids.Count == 0) return;
        await using var command = connection.CreateCommand();
        command.Transaction = (SqlTransaction?)transaction;
        var parameters = new List<string>();
        var index = 0;
        foreach (var id in ids)
        {
            parameters.Add($"@v{index}");
            command.Parameters.Add($"@v{index}", System.Data.SqlDbType.NVarChar, 256).Value = id;
            index++;
        }
        command.CommandText = $"SELECT COUNT(*) FROM {_table} "
                              + $"WHERE record_id IN ({string.Join(",", parameters)})";
        var stored = Convert.ToInt32(await command.ExecuteScalarAsync(ct));
        if (stored != ids.Count)
            throw new InvalidOperationException(
                $"target verification failed: wrote {ids.Count} rows but found {stored}");
    }

    private static string Literal(string value) => value.Replace("'", "''");
}

/// <summary>Archive via temp file + checksum + atomic rename. Retries of the
/// same idempotency key cannot duplicate or truncate an archived source.</summary>
public sealed class FileArchiveSink : IArchiveSink
{
    private readonly string _archiveRoot;

    public FileArchiveSink(string archiveRoot, string? targetId = null)
    {
        _archiveRoot = archiveRoot;
        TargetId = targetId ?? "archive";
    }

    public string TargetId { get; }

    public async ValueTask ArchiveAsync(
        DiscoveredFile file, string idempotencyKey, CancellationToken ct = default)
    {
        var dateFolder = file.SourceDate.ToString("yyyyMMdd");
        var directory = Path.Combine(_archiveRoot, dateFolder);
        Directory.CreateDirectory(directory);
        var safeKey = Convert.ToHexString(
            System.Security.Cryptography.SHA256.HashData(System.Text.Encoding.UTF8.GetBytes(idempotencyKey)))[..16];
        var target = Path.Combine(directory, $"{safeKey}{Path.GetExtension(file.FullPath)}");
        if (File.Exists(target))
        {
            return;
        }

        var temporary = target + ".partial";
        await using (var source = File.OpenRead(file.FullPath))
        await using (var destination = File.Create(temporary))
        {
            await source.CopyToAsync(destination, ct);
        }

        var actual = Convert.ToHexString(
            System.Security.Cryptography.SHA256.HashData(await File.ReadAllBytesAsync(temporary, ct)));
        if (!string.Equals(actual, file.Identity.ContentHash, StringComparison.OrdinalIgnoreCase))
        {
            File.Delete(temporary);
            throw new InvalidOperationException($"archive checksum mismatch for '{file.Identity.RelativePath}'");
        }

        File.Move(temporary, target, overwrite: false);
    }
}
