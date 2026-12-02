using System.Text.Json;
using System.Text.Json.Nodes;
using Industrial.Contracts;
using Industrial.Persistence;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Core;

/// <summary>Idempotent SQLite target matching the Go collector schema:
/// source_id / collection_date / file_id / row_number key plus one real
/// column per mapped field. A configured file registry keeps path, header and
/// row count once per file.</summary>
public sealed class SqliteRecordSink : IRecordSink
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _fileTable;
    private readonly SinkWriteOptions _options;

    public SqliteRecordSink(string databasePath, string? targetId = null,
        SinkWriteOptions? options = null)
    {
        var path = Path.GetFullPath(databasePath);
        var directory = Path.GetDirectoryName(path);
        if (!string.IsNullOrEmpty(directory)) Directory.CreateDirectory(directory);
        _connectionString = new SqliteConnectionStringBuilder { DataSource = path }.ToString();
        _options = options ?? SinkWriteOptions.From(null);
        _table = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? "records" : _options.Table);
        _fileTable = string.IsNullOrWhiteSpace(_options.FileTable)
            ? string.Empty : SqlIdentifier.Validate(_options.FileTable);
        TargetId = targetId ?? "sqlite";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId,
        IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey,
        CancellationToken ct = default)
    {
        await using var connection = new SqliteConnection(_connectionString);
        await connection.OpenAsync(ct);
        await using var transaction = await connection.BeginTransactionAsync(ct);
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        await EnsureSchemaAsync(connection, transaction, known, ct);

        var commands = new Dictionary<string, SqliteCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = (SqliteTransaction)transaction;
        await using var verify = connection.CreateCommand();
        verify.Transaction = (SqliteTransaction)transaction;
        var replacedFile = false;
        var fileKey = string.Empty;
        var rowFallback = 0L;
        var seenRows = new HashSet<long>();
        var processed = 0;
        var inserted = 0;
        RecordEnvelope? first = null;

        try
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                var sourceId = SinkColumns.SourceId(record);
                var date = SinkColumns.CollectionDate(record);
                var fileId = record.Source.Key;
                var currentKey = $"{sourceId}\u001f{date}\u001f{fileId}";
                if (!string.Equals(currentKey, fileKey, StringComparison.Ordinal))
                {
                    fileKey = currentKey;
                    replacedFile = false;
                    seenRows.Clear();
                }
                var rowNumber = SinkColumns.RowNumber(record, ++rowFallback);
                if (!seenRows.Add(rowNumber)) continue;
                processed++;
                first ??= record;

                if (_options.WriteMode == "replace" && !replacedFile)
                {
                    replacedFile = true;
                    delete.CommandText = $"DELETE FROM {Quote(_table)} WHERE source_id=@source "
                                         + "AND collection_date=@date AND file_id=@file;";
                    delete.Parameters.Clear();
                    delete.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
                    delete.Parameters.Add("@date", SqliteType.Text).Value = date;
                    delete.Parameters.Add("@file", SqliteType.Text).Value = fileId;
                    await delete.ExecuteNonQueryAsync(ct);
                }

                var business = SinkColumns.Business(record.Values);
                await EnsureColumnsAsync(connection, transaction, business, known, ct);
                var signature = string.Join('\u001f', business.Select(column => column.Name));
                if (!commands.TryGetValue(signature, out var command))
                {
                    command = BuildInsert(connection, transaction, business);
                    commands[signature] = command;
                }
                command.Parameters["@source"].Value = sourceId;
                command.Parameters["@date"].Value = date;
                command.Parameters["@file"].Value = fileId;
                command.Parameters["@row"].Value = rowNumber;
                for (var index = 0; index < business.Count; index++)
                    command.Parameters[$"@c{index}"].Value = business[index].Value ?? (object)DBNull.Value;
                inserted += await command.ExecuteNonQueryAsync(ct);
            }

            if (processed > 0)
            {
                var parts = fileKey.Split('\u001f');
                verify.CommandText = $"SELECT COUNT(*) FROM {Quote(_table)} WHERE source_id=@source "
                                     + "AND collection_date=@date AND file_id=@file;";
                verify.Parameters.Clear();
                verify.Parameters.Add("@source", SqliteType.Text).Value = parts[0];
                verify.Parameters.Add("@date", SqliteType.Text).Value = parts[1];
                verify.Parameters.Add("@file", SqliteType.Text).Value = parts[2];
                var stored = Convert.ToInt64(await verify.ExecuteScalarAsync(ct));
                if (stored < processed)
                    throw new InvalidOperationException(
                        $"target verification failed: wrote {processed} rows but found {stored}");
                if (_fileTable.Length > 0 && first is not null)
                    await WriteFileRegistryAsync(connection, transaction, first, processed, ct);
            }

            await transaction.CommitAsync(ct);
        }
        finally
        {
            foreach (var command in commands.Values) await command.DisposeAsync();
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, inserted);
    }

    private async ValueTask EnsureSchemaAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction, HashSet<string> known, CancellationToken ct)
    {
        await using var create = connection.CreateCommand();
        create.Transaction = (SqliteTransaction)transaction;
        create.CommandText = $"""
            CREATE TABLE IF NOT EXISTS {Quote(_table)} (
                source_id TEXT NOT NULL,
                collection_date TEXT NOT NULL,
                file_id TEXT NOT NULL,
                row_number INTEGER NOT NULL,
                PRIMARY KEY (source_id, collection_date, file_id, row_number)
            );
            """;
        await create.ExecuteNonQueryAsync(ct);
        await using var info = connection.CreateCommand();
        info.Transaction = (SqliteTransaction)transaction;
        info.CommandText = $"PRAGMA table_info({Quote(_table)});";
        await using var reader = await info.ExecuteReaderAsync(ct);
        while (await reader.ReadAsync(ct)) known.Add(reader.GetString(1));
        if (known.Contains("RecordId"))
            throw new InvalidOperationException(
                $"target table '{_table}' has the legacy .NET schema; use a new table name or migrate it");
        if (_fileTable.Length > 0)
        {
            await using var files = connection.CreateCommand();
            files.Transaction = (SqliteTransaction)transaction;
            files.CommandText = $"""
                CREATE TABLE IF NOT EXISTS {Quote(_fileTable)} (
                    source_id TEXT NOT NULL,
                    collection_date TEXT NOT NULL,
                    file_id TEXT NOT NULL,
                    path TEXT,
                    name TEXT,
                    records INTEGER,
                    header TEXT,
                    collected_at TEXT,
                    PRIMARY KEY (source_id, collection_date, file_id)
                );
                """;
            await files.ExecuteNonQueryAsync(ct);
        }
    }

    private SqliteCommand BuildInsert(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction,
        IReadOnlyList<(string Name, string? Value)> business)
    {
        var command = connection.CreateCommand();
        command.Transaction = (SqliteTransaction)transaction;
        var columns = new List<string> { "source_id", "collection_date", "file_id", "row_number" };
        var values = new List<string> { "@source", "@date", "@file", "@row" };
        for (var index = 0; index < business.Count; index++)
        {
            columns.Add(SinkColumns.Sqlite(business[index].Name));
            values.Add($"@c{index}");
        }
        var sql = $"INSERT INTO {Quote(_table)} ({string.Join(",", columns)}) "
                  + $"VALUES ({string.Join(",", values)})";
        sql += _options.WriteMode switch
        {
            "upsert" => " ON CONFLICT(source_id, collection_date, file_id, row_number) DO UPDATE SET "
                        + string.Join(",", business.Select(column =>
                            $"{SinkColumns.Sqlite(column.Name)}=excluded.{SinkColumns.Sqlite(column.Name)}")),
            "append" => " ON CONFLICT(source_id, collection_date, file_id, row_number) DO NOTHING",
            _ => string.Empty,
        };
        command.CommandText = sql;
        command.Parameters.Add("@source", SqliteType.Text);
        command.Parameters.Add("@date", SqliteType.Text);
        command.Parameters.Add("@file", SqliteType.Text);
        command.Parameters.Add("@row", SqliteType.Integer);
        for (var index = 0; index < business.Count; index++)
            command.Parameters.Add($"@c{index}", SqliteType.Text);
        return command;
    }

    private async ValueTask EnsureColumnsAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction,
        IReadOnlyList<(string Name, string? Value)> business, HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = (SqliteTransaction)transaction;
            alter.CommandText = $"ALTER TABLE {Quote(_table)} ADD COLUMN "
                                + $"{SinkColumns.Sqlite(column.Name)} TEXT;";
            try { await alter.ExecuteNonQueryAsync(ct); }
            catch (SqliteException exception) when (
                exception.Message.Contains("duplicate column name", StringComparison.OrdinalIgnoreCase))
            {
                // Another writer added this column between our scan and ALTER.
            }
        }
    }

    private async ValueTask WriteFileRegistryAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction, RecordEnvelope record,
        int processed, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = (SqliteTransaction)transaction;
        command.CommandText = $"""
            INSERT INTO {Quote(_fileTable)}
                (source_id, collection_date, file_id, path, name, records, header, collected_at)
            VALUES (@source, @date, @file, @path, @name, @records, @header, @collected)
            ON CONFLICT(source_id, collection_date, file_id) DO UPDATE SET
                path=excluded.path, name=excluded.name, records=excluded.records,
                header=excluded.header, collected_at=excluded.collected_at;
            """;
        command.Parameters.Add("@source", SqliteType.Text).Value = SinkColumns.SourceId(record);
        command.Parameters.Add("@date", SqliteType.Text).Value = SinkColumns.CollectionDate(record);
        command.Parameters.Add("@file", SqliteType.Text).Value = record.Source.Key;
        command.Parameters.Add("@path", SqliteType.Text).Value = record.Source.RelativePath;
        command.Parameters.Add("@name", SqliteType.Text).Value = Path.GetFileName(record.Source.RelativePath);
        command.Parameters.Add("@records", SqliteType.Integer).Value = processed;
        command.Parameters.Add("@header", SqliteType.Text).Value = SinkColumns.FileHeader(record);
        command.Parameters.Add("@collected", SqliteType.Text).Value = DateTimeOffset.UtcNow.ToString("O");
        await command.ExecuteNonQueryAsync(ct);
    }

    private static string Quote(string name) => SinkColumns.Sqlite(name);
}

/// <summary>SQL Server target with the Go collector backbone:
/// source_id / collection_date / file_id / row_number plus mapped columns.
/// Mature Microsoft.Data.SqlClient driver; no home-grown connection pool.</summary>
public sealed class SqlServerRecordSink : IRecordSink
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _schemaTable;
    private readonly string _writeMode;
    private readonly SinkWriteOptions _options;

    public SqlServerRecordSink(string connectionString, string table = "records",
        string? targetId = null, string writeMode = "append", string? businessKey = null,
        SinkWriteOptions? options = null)
    {
        _connectionString = connectionString;
        _options = options ?? SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["writeMode"] = writeMode, ["businessKey"] = businessKey,
        });
        var raw = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? table : _options.Table);
        _table = $"dbo.[{raw}]";
        _schemaTable = $"dbo.{raw}";
        _writeMode = _options.WriteMode;
        TargetId = targetId ?? "sqlserver";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey, CancellationToken ct = default)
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
                    source_id NVARCHAR(100) NOT NULL,
                    collection_date DATE NOT NULL,
                    file_id NVARCHAR(255) NOT NULL,
                    row_number BIGINT NOT NULL,
                    PRIMARY KEY (source_id, collection_date, file_id, row_number)
                );
                """;
            await setup.ExecuteNonQueryAsync(ct);
        }
        await using (var columns = connection.CreateCommand())
        {
            columns.Transaction = (SqlTransaction?)transaction;
            columns.CommandText = "SELECT name FROM sys.columns "
                                  + $"WHERE object_id = OBJECT_ID(N'{Literal(_schemaTable)}')";
            await using var reader = await columns.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct)) known.Add(reader.GetString(0));
        }
        if (known.Contains("RecordId"))
            throw new InvalidOperationException(
                $"target table '{_schemaTable}' has the legacy .NET schema; use a new table name or migrate it");

        var commands = new Dictionary<string, SqlCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = (SqlTransaction?)transaction;
        delete.CommandText = $"DELETE FROM {_table} WHERE source_id=@source "
                             + "AND collection_date=@date AND file_id=@file;";
        delete.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100);
        delete.Parameters.Add("@date", System.Data.SqlDbType.Date);
        delete.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255);
        var replacedFile = false;
        var fileKey = string.Empty;
        var rowFallback = 0L;
        var seenRows = new HashSet<long>();
        var processed = 0;
        var inserted = 0;
        try
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                var sourceId = SinkColumns.SourceId(record);
                var date = SinkColumns.CollectionDate(record);
                var fileId = record.Source.Key;
                var currentKey = $"{sourceId}\u001f{date}\u001f{fileId}";
                if (!string.Equals(currentKey, fileKey, StringComparison.Ordinal))
                {
                    fileKey = currentKey;
                    replacedFile = false;
                    seenRows.Clear();
                }
                var rowNumber = SinkColumns.RowNumber(record, ++rowFallback);
                if (!seenRows.Add(rowNumber)) continue;
                processed++;
                if (_writeMode == "replace" && !replacedFile)
                {
                    replacedFile = true;
                    delete.Parameters["@source"].Value = sourceId;
                    delete.Parameters["@date"].Value = date;
                    delete.Parameters["@file"].Value = fileId;
                    await delete.ExecuteNonQueryAsync(ct);
                }
                var business = SinkColumns.Business(record.Values);
                await EnsureColumnsAsync(connection, transaction, business, known, ct);
                var signature = string.Join('\u001f', business.Select(column => column.Name));
                if (!commands.TryGetValue(signature, out var command))
                {
                    command = BuildInsert(connection, transaction, business);
                    commands[signature] = command;
                }
                command.Parameters["@source"].Value = sourceId;
                command.Parameters["@date"].Value = date;
                command.Parameters["@file"].Value = fileId;
                command.Parameters["@row"].Value = rowNumber;
                for (var index = 0; index < business.Count; index++)
                    command.Parameters[$"@c{index}"].Value = business[index].Value ?? (object)DBNull.Value;
                inserted += await command.ExecuteNonQueryAsync(ct);
            }
            if (processed > 0)
            {
                var parts = fileKey.Split('\u001f');
                await using var verify = connection.CreateCommand();
                verify.Transaction = (SqlTransaction?)transaction;
                verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE source_id=@source "
                                     + "AND collection_date=@date AND file_id=@file;";
                verify.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = parts[0];
                verify.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = parts[1];
                verify.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = parts[2];
                var stored = Convert.ToInt64(await verify.ExecuteScalarAsync(ct));
                if (stored < processed)
                    throw new InvalidOperationException(
                        $"target verification failed: wrote {processed} rows but found {stored}");
            }
            if (transaction is not null) await transaction.CommitAsync(ct);
        }
        finally
        {
            foreach (var command in commands.Values) await command.DisposeAsync();
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, inserted);
    }

    private SqlCommand BuildInsert(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business)
    {
        var columns = new List<string> { "source_id", "collection_date", "file_id", "row_number" };
        var values = new List<string> { "@source", "@date", "@file", "@row" };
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
                USING (SELECT @source AS source_id, @date AS collection_date,
                              @file AS file_id, @row AS row_number) AS source
                ON target.source_id=source.source_id AND target.collection_date=source.collection_date
                   AND target.file_id=source.file_id AND target.row_number=source.row_number
                WHEN MATCHED THEN UPDATE SET
                    {string.Join(",", business.Select((column, index) =>
                        $"{SinkColumns.SqlServer(column.Name)}=@c{index}").DefaultIfEmpty("source_id=source.source_id"))}
                WHEN NOT MATCHED THEN INSERT({columnList}) VALUES ({valueList});
                """,
            "replace" => $"INSERT INTO {_table}({columnList}) VALUES ({valueList});",
            _ => $"""
                INSERT INTO {_table}({columnList})
                SELECT {valueList}
                WHERE NOT EXISTS (SELECT 1 FROM {_table}
                    WHERE source_id=@source AND collection_date=@date
                      AND file_id=@file AND row_number=@row);
                """,
        };
        var command = connection.CreateCommand();
        command.Transaction = (SqlTransaction?)transaction;
        command.CommandText = sql;
        command.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100);
        command.Parameters.Add("@date", System.Data.SqlDbType.Date);
        command.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255);
        command.Parameters.Add("@row", System.Data.SqlDbType.BigInt);
        for (var index = 0; index < business.Count; index++)
            command.Parameters.Add($"@c{index}", System.Data.SqlDbType.NVarChar, 4000);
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
                                + $"{SinkColumns.SqlServer(column.Name)} NVARCHAR(4000) NULL;";
            await alter.ExecuteNonQueryAsync(ct);
        }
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
