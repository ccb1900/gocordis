using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using Industrial.Contracts;
using Industrial.Persistence;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace Industrial.Core;

/// <summary>Idempotent SQLite target matching the Go collector schema.
/// With a file table it uses the production file_key backbone: data rows are
/// (file_key, row_number) and every other identity lives in the registry.</summary>
public sealed class SqliteRecordSink : IRecordSink, IRecordSinkInspector
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _fileTable;
    private readonly string _businessGroup;
    private SnowflakeFileKey? _snowflake;
    private readonly SinkWriteOptions _options;

    public SqliteRecordSink(string databasePath, string? targetId = null,
        SinkWriteOptions? options = null)
    {
        var path = Path.GetFullPath(databasePath);
        var directory = Path.GetDirectoryName(path);
        if (!string.IsNullOrEmpty(directory)) Directory.CreateDirectory(directory);
        _connectionString = new SqliteConnectionStringBuilder { DataSource = path, Pooling = false }.ToString();
        _options = options ?? SinkWriteOptions.From(null);
        _table = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? "records" : _options.Table);
        _fileTable = string.IsNullOrWhiteSpace(_options.FileTable)
            ? string.Empty : SqlIdentifier.Validate(_options.FileTable);
        _businessGroup = _options.BusinessGroup;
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
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var fileKeyMode = _fileTable.Length > 0;
        if (_options.WriteMode == "replace" && !fileKeyMode)
            throw new InvalidOperationException(
                "same-path replacement requires a configured file table to locate earlier file versions");
        await EnsureSchemaAsync(connection, null, known, ct);
        if (fileKeyMode) _snowflake ??= FileKeyGenerators.Get(
            $"{_connectionString}|{_fileTable}",
            () =>
            {
                using var command = connection.CreateCommand();
                command.CommandText = $"SELECT COALESCE(MAX(file_key), 0) FROM {Quote(_fileTable)};";
                return Convert.ToInt64(command.ExecuteScalar());
            },
            _options.FileKeyNode);

        await using var enumerator = records.GetAsyncEnumerator(ct);
        if (!await enumerator.MoveNextAsync())
            return new DeliveryResultRef(idempotencyKey, TargetId, 0);
        var firstRecord = enumerator.Current;
        var firstSource = SinkColumns.SourceId(firstRecord);
        var firstDate = SinkColumns.CollectionDate(firstRecord);
        var firstTuple = $"{firstSource}\u001f{firstDate}\u001f{firstRecord.Source.Key}";
        await using var transaction = await connection.BeginTransactionAsync(ct);
        var fileKey = fileKeyMode
            ? await ResolveFileKeyAsync(connection, (SqliteTransaction)transaction, firstRecord, ct)
            : 0L;

        await using var delete = connection.CreateCommand();
        delete.Transaction = (SqliteTransaction)transaction;
        var replacedFile = false;
        var fileTuple = fileKeyMode ? firstTuple : string.Empty;
        var rowFallback = 0L;
        var seenRows = new HashSet<long>();
        var processed = 0;
        var inserted = 0;
        RecordEnvelope? first = firstRecord;
        var pending = new List<PendingRow>();
        var pendingSignature = string.Empty;

        async ValueTask FlushAsync()
        {
            if (pending.Count == 0) return;
            var business = SinkColumns.Business(pending[0].Record.Values);
            await using var command = BuildBatchInsert(connection, transaction,
                business, fileKeyMode, pending, fileKey);
            inserted += await command.ExecuteNonQueryAsync(ct);
            pending.Clear();
        }

        {
            await foreach (var record in RecordStream.WithFirst(firstRecord, enumerator, ct))
            {
                var sourceId = SinkColumns.SourceId(record);
                var date = SinkColumns.CollectionDate(record);
                var fileId = record.Source.Key;
                var tuple = $"{sourceId}\u001f{date}\u001f{fileId}";
                if (!string.Equals(tuple, fileTuple, StringComparison.Ordinal))
                {
                    if (fileKeyMode)
                        throw new InvalidOperationException(
                            "a single delivery must contain exactly one file in file_key mode");
                    await FlushAsync();
                    fileTuple = tuple;
                    replacedFile = false;
                    seenRows.Clear();
                }
                var rowNumber = SinkColumns.RowNumber(record, ++rowFallback);
                if (!seenRows.Add(rowNumber)) continue;
                processed++;
                first ??= record;

                if (_options.WriteMode == "replace" && !replacedFile)
                {
                    await FlushAsync();
                    replacedFile = true;
                    delete.Parameters.Clear();
                    if (fileKeyMode)
                    {
                        delete.CommandText = $"DELETE FROM {Quote(_table)} WHERE file_key=@filekey;";
                        delete.Parameters.Add("@filekey", SqliteType.Integer).Value = fileKey;
                    }
                    else
                    {
                        delete.CommandText = $"DELETE FROM {Quote(_table)} WHERE source_id=@source "
                                             + "AND collection_date=@date AND file_id=@file;";
                        delete.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
                        delete.Parameters.Add("@date", SqliteType.Text).Value = date;
                        delete.Parameters.Add("@file", SqliteType.Text).Value = fileId;
                    }
                    await delete.ExecuteNonQueryAsync(ct);
                }

                var business = SinkColumns.Business(record.Values);
                await EnsureColumnsAsync(connection, transaction, business, known, ct);
                var signature = string.Join('\u001f', business.Select(column => column.Name));
                if (pending.Count > 0 &&
                    (!string.Equals(signature, pendingSignature, StringComparison.Ordinal) ||
                     pending.Count >= 200))
                    await FlushAsync();
                pendingSignature = signature;
                pending.Add(new PendingRow(record, rowNumber, sourceId, date, fileId));
            }
            await FlushAsync();

            if (processed > 0)
            {
                await using var verify = connection.CreateCommand();
                verify.Transaction = (SqliteTransaction)transaction;
                if (fileKeyMode)
                {
                    verify.CommandText = $"SELECT COUNT(*) FROM {Quote(_table)} WHERE file_key=@filekey;";
                    verify.Parameters.Add("@filekey", SqliteType.Integer).Value = fileKey;
                }
                else
                {
                    var parts = fileTuple.Split('\u001f');
                    verify.CommandText = $"SELECT COUNT(*) FROM {Quote(_table)} WHERE source_id=@source "
                                         + "AND collection_date=@date AND file_id=@file;";
                    verify.Parameters.Add("@source", SqliteType.Text).Value = parts[0];
                    verify.Parameters.Add("@date", SqliteType.Text).Value = parts[1];
                    verify.Parameters.Add("@file", SqliteType.Text).Value = parts[2];
                }
                var stored = Convert.ToInt64(await verify.ExecuteScalarAsync(ct));
                if (stored < processed)
                    throw new InvalidOperationException(
                        $"target verification failed: wrote {processed} rows but found {stored}");
                if (fileKeyMode && first is not null)
                    await UpdateFileRegistryAsync(connection, transaction, first, fileKey, processed, ct);
                if (fileKeyMode && known.Contains("biz_date") && known.Contains("biz_time"))
                {
                    await using var index = connection.CreateCommand();
                    index.Transaction = (SqliteTransaction)transaction;
                    var indexName = SinkColumns.Sqlite("IX_" + _table + "_date_ord");
                    index.CommandText = $"CREATE INDEX IF NOT EXISTS {indexName} "
                                        + $"ON {Quote(_table)}(\"biz_date\", \"biz_time\", file_key, row_number);";
                    await index.ExecuteNonQueryAsync(ct);
                }
            }

            await transaction.CommitAsync(ct);
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, inserted);
    }

    public async ValueTask<IReadOnlyDictionary<string, long>> CountFileRowsAsync(
        string sourceId, DateOnly sourceDate, CancellationToken ct = default)
    {
        await using var connection = new SqliteConnection(_connectionString);
        await connection.OpenAsync(ct);
        var counts = new Dictionary<string, long>(StringComparer.Ordinal);
        var date = sourceDate.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        await using var command = connection.CreateCommand();
        command.CommandText = _fileTable.Length > 0
            ? $"SELECT f.file_id, COUNT(d.row_number) FROM {Quote(_fileTable)} f "
              + $"LEFT JOIN {Quote(_table)} d ON d.file_key = f.file_key "
              + "WHERE f.source_id = @source AND f.collection_date = @date GROUP BY f.file_id;"
            : $"SELECT file_id, COUNT(*) FROM {Quote(_table)} "
              + "WHERE source_id = @source AND collection_date = @date GROUP BY file_id;";
        command.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
        command.Parameters.Add("@date", SqliteType.Text).Value = date;
        try
        {
            await using var reader = await command.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct))
                counts[reader.GetString(0)] = reader.GetInt64(1);
        }
        catch (SqliteException exception) when (exception.Message.Contains(
            "no such table", StringComparison.OrdinalIgnoreCase))
        {
            // A run that failed before the first insert has no target table yet.
        }
        return counts;
    }

    private async ValueTask EnsureSchemaAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction? transaction, HashSet<string> known, CancellationToken ct)
    {
        var fileKeyMode = _fileTable.Length > 0;
        await using var create = connection.CreateCommand();
        create.Transaction = (SqliteTransaction?)transaction;
        create.CommandText = fileKeyMode
            ? $"""
                CREATE TABLE IF NOT EXISTS {Quote(_table)} (
                    file_key INTEGER NOT NULL,
                    row_number INTEGER NOT NULL,
                    PRIMARY KEY (file_key, row_number)
                );
                """
            : $"""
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
        info.Transaction = (SqliteTransaction?)transaction;
        info.CommandText = $"PRAGMA table_info({Quote(_table)});";
        await using (var reader = await info.ExecuteReaderAsync(ct))
            while (await reader.ReadAsync(ct)) known.Add(reader.GetString(1));
        if (known.Contains("RecordId"))
            throw new InvalidOperationException(
                $"target table '{_table}' has the legacy .NET schema; use a new table name or migrate it");
        if (fileKeyMode && known.Contains("source_id") && !known.Contains("file_key"))
            throw new InvalidOperationException(
                $"target table '{_table}' uses the legacy four-key skeleton; file_key mode needs a new table");
        if (!fileKeyMode && known.Contains("file_key") && !known.Contains("source_id"))
            throw new InvalidOperationException(
                $"target table '{_table}' uses the file_key skeleton and requires a file table");
        if (fileKeyMode)
        {
            await using var fk = connection.CreateCommand();
            fk.Transaction = (SqliteTransaction?)transaction;
            fk.CommandText = $"CREATE INDEX IF NOT EXISTS {SinkColumns.Sqlite("IX_" + _table + "_fk")} "
                             + $"ON {Quote(_table)}(file_key);";
            await fk.ExecuteNonQueryAsync(ct);
        }
        if (_fileTable.Length > 0)
        {
            await using var files = connection.CreateCommand();
            files.Transaction = (SqliteTransaction?)transaction;
            files.CommandText = $"""
                CREATE TABLE IF NOT EXISTS {Quote(_fileTable)} (
                    source_id TEXT NOT NULL,
                    collection_date TEXT NOT NULL,
                    file_id TEXT NOT NULL,
                    file_key INTEGER NOT NULL,
                    path TEXT,
                    name TEXT,
                    records INTEGER,
                    header TEXT,
                    collected_at TEXT,
                    business_group TEXT,
                    PRIMARY KEY (source_id, collection_date, file_id)
                );
                """;
            await files.ExecuteNonQueryAsync(ct);
            var fileColumns = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            await using (var fileInfo = connection.CreateCommand())
            {
                fileInfo.Transaction = (SqliteTransaction?)transaction;
                fileInfo.CommandText = $"PRAGMA table_info({Quote(_fileTable)});";
                await using var reader = await fileInfo.ExecuteReaderAsync(ct);
                while (await reader.ReadAsync(ct)) fileColumns.Add(reader.GetString(1));
            }
            foreach (var (column, type) in new[]
                     { ("file_key", "INTEGER"), ("business_group", "TEXT") })
            {
                if (fileColumns.Contains(column)) continue;
                await using var alter = connection.CreateCommand();
                alter.Transaction = (SqliteTransaction?)transaction;
                alter.CommandText = $"ALTER TABLE {Quote(_fileTable)} ADD COLUMN "
                                    + $"{SinkColumns.Sqlite(column)} {type};";
                await alter.ExecuteNonQueryAsync(ct);
            }
            await using var indexes = connection.CreateCommand();
            indexes.Transaction = (SqliteTransaction?)transaction;
            indexes.CommandText = $"""
                CREATE UNIQUE INDEX IF NOT EXISTS {SinkColumns.Sqlite(_fileTable + "_file_key_uq")}
                    ON {Quote(_fileTable)}(file_key);
                CREATE INDEX IF NOT EXISTS {SinkColumns.Sqlite("IX_" + _fileTable + "_date")}
                    ON {Quote(_fileTable)}(collection_date);
                CREATE INDEX IF NOT EXISTS {SinkColumns.Sqlite("IX_" + _fileTable + "_source")}
                    ON {Quote(_fileTable)}(source_id, file_key);
                """;
            await indexes.ExecuteNonQueryAsync(ct);
        }
    }

    private async ValueTask<long> ResolveFileKeyAsync(SqliteConnection connection,
        SqliteTransaction? transaction, RecordEnvelope record, CancellationToken ct)
    {
        var sourceId = SinkColumns.SourceId(record);
        var date = SinkColumns.CollectionDate(record);
        var fileId = record.Source.Key;
        async ValueTask<long?> LookupAsync(CancellationToken token)
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = $"SELECT file_key FROM {Quote(_fileTable)} WHERE source_id=@source "
                                  + "AND collection_date=@date AND file_id=@file;";
            command.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
            command.Parameters.Add("@date", SqliteType.Text).Value = date;
            command.Parameters.Add("@file", SqliteType.Text).Value = fileId;
            var value = await command.ExecuteScalarAsync(token);
            return value is null or DBNull ? null : Convert.ToInt64(value);
        }
        var existing = await LookupAsync(ct);

        // A corrected file has a new content identity but the same logical
        // source path. In replace mode the target's file_key is the stable
        // logical file identity: remove every older version's rows, retain
        // the newest key, and move its registry row to the new content id.
        // All of this runs in the same transaction as the replacement rows.
        if (_options.WriteMode == "replace")
        {
            var versions = new List<long>();
            await using (var find = connection.CreateCommand())
            {
                find.Transaction = transaction;
                find.CommandText = $"SELECT file_key FROM {Quote(_fileTable)} " +
                                   "WHERE source_id=@source AND collection_date=@date " +
                                   "AND path=@path AND file_key IS NOT NULL " +
                                   "ORDER BY collected_at DESC, file_key DESC;";
                find.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
                find.Parameters.Add("@date", SqliteType.Text).Value = date;
                find.Parameters.Add("@path", SqliteType.Text).Value = record.Source.RelativePath;
                await using var reader = await find.ExecuteReaderAsync(ct);
                while (await reader.ReadAsync(ct)) versions.Add(reader.GetInt64(0));
            }

            if (versions.Count > 0)
            {
                var retainedKey = existing ?? versions[0];
                await using (var removeRows = connection.CreateCommand())
                {
                    removeRows.Transaction = transaction;
                    removeRows.CommandText = $"DELETE FROM {Quote(_table)} WHERE file_key IN " +
                        $"(SELECT file_key FROM {Quote(_fileTable)} WHERE source_id=@source " +
                        "AND collection_date=@date AND path=@path);";
                    removeRows.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
                    removeRows.Parameters.Add("@date", SqliteType.Text).Value = date;
                    removeRows.Parameters.Add("@path", SqliteType.Text).Value = record.Source.RelativePath;
                    await removeRows.ExecuteNonQueryAsync(ct);
                }
                await using (var removeVersions = connection.CreateCommand())
                {
                    removeVersions.Transaction = transaction;
                    removeVersions.CommandText = $"DELETE FROM {Quote(_fileTable)} " +
                        "WHERE source_id=@source AND collection_date=@date AND path=@path " +
                        "AND file_key<>@key;";
                    removeVersions.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
                    removeVersions.Parameters.Add("@date", SqliteType.Text).Value = date;
                    removeVersions.Parameters.Add("@path", SqliteType.Text).Value = record.Source.RelativePath;
                    removeVersions.Parameters.Add("@key", SqliteType.Integer).Value = retainedKey;
                    await removeVersions.ExecuteNonQueryAsync(ct);
                }
                await using (var update = connection.CreateCommand())
                {
                    update.Transaction = transaction;
                    update.CommandText = $"UPDATE {Quote(_fileTable)} SET file_id=@file, records=0, " +
                        "header=@header, path=@path, name=@name, collected_at=@collected, " +
                        "business_group=@group WHERE file_key=@key;";
                    update.Parameters.Add("@file", SqliteType.Text).Value = record.Source.Key;
                    update.Parameters.Add("@header", SqliteType.Text).Value = SinkColumns.FileHeader(record);
                    update.Parameters.Add("@path", SqliteType.Text).Value = record.Source.RelativePath;
                    update.Parameters.Add("@name", SqliteType.Text).Value = Path.GetFileName(record.Source.RelativePath);
                    update.Parameters.Add("@collected", SqliteType.Text).Value = DateTimeOffset.UtcNow.ToString("O");
                    update.Parameters.Add("@group", SqliteType.Text).Value = _businessGroup;
                    update.Parameters.Add("@key", SqliteType.Integer).Value = retainedKey;
                    await update.ExecuteNonQueryAsync(ct);
                }
                return retainedKey;
            }
        }
        if (existing is { } exact) return exact;

        var next = _snowflake!.Next();
        await using (var insert = connection.CreateCommand())
        {
            insert.Transaction = transaction;
            insert.CommandText = $"""
                INSERT INTO {Quote(_fileTable)}
                    (source_id, collection_date, file_id, file_key, path, name, records,
                     header, collected_at, business_group)
                VALUES (@source, @date, @file, @key, @path, @name, 0, @header, @collected, @group)
                ON CONFLICT(source_id, collection_date, file_id) DO NOTHING;
                """;
            insert.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
            insert.Parameters.Add("@date", SqliteType.Text).Value = date;
            insert.Parameters.Add("@file", SqliteType.Text).Value = fileId;
            insert.Parameters.Add("@key", SqliteType.Integer).Value = next;
            insert.Parameters.Add("@path", SqliteType.Text).Value = record.Source.RelativePath;
            insert.Parameters.Add("@name", SqliteType.Text).Value = Path.GetFileName(record.Source.RelativePath);
            insert.Parameters.Add("@header", SqliteType.Text).Value = SinkColumns.FileHeader(record);
            insert.Parameters.Add("@collected", SqliteType.Text).Value = DateTimeOffset.UtcNow.ToString("O");
            insert.Parameters.Add("@group", SqliteType.Text).Value = _businessGroup;
            await insert.ExecuteNonQueryAsync(ct);
        }
        if (await LookupAsync(ct) is { } inserted) return inserted;
        // Existing registry rows created before file_key mode keep a NULL key.
        await using (var backfill = connection.CreateCommand())
        {
            backfill.Transaction = transaction;
            backfill.CommandText = $"UPDATE {Quote(_fileTable)} SET file_key=@key "
                                   + "WHERE source_id=@source AND collection_date=@date "
                                   + "AND file_id=@file AND file_key IS NULL;";
            backfill.Parameters.Add("@key", SqliteType.Integer).Value = next;
            backfill.Parameters.Add("@source", SqliteType.Text).Value = sourceId;
            backfill.Parameters.Add("@date", SqliteType.Text).Value = date;
            backfill.Parameters.Add("@file", SqliteType.Text).Value = fileId;
            await backfill.ExecuteNonQueryAsync(ct);
        }
        return await LookupAsync(ct) ?? next;
    }

    private async ValueTask UpdateFileRegistryAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction, RecordEnvelope record, long fileKey,
        int processed, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = (SqliteTransaction)transaction;
        command.CommandText = $"UPDATE {Quote(_fileTable)} SET records=@records, header=@header, "
                              + "path=@path, name=@name, collected_at=@collected, business_group=@group "
                              + "WHERE file_key=@key;";
        command.Parameters.Add("@records", SqliteType.Integer).Value = processed;
        command.Parameters.Add("@header", SqliteType.Text).Value = SinkColumns.FileHeader(record);
        command.Parameters.Add("@path", SqliteType.Text).Value = record.Source.RelativePath;
        command.Parameters.Add("@name", SqliteType.Text).Value = Path.GetFileName(record.Source.RelativePath);
        command.Parameters.Add("@collected", SqliteType.Text).Value = DateTimeOffset.UtcNow.ToString("O");
        command.Parameters.Add("@group", SqliteType.Text).Value = _businessGroup;
        command.Parameters.Add("@key", SqliteType.Integer).Value = fileKey;
        await command.ExecuteNonQueryAsync(ct);
    }

    private SqliteCommand BuildBatchInsert(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction,
        IReadOnlyList<(string Name, string? Value)> business, bool fileKeyMode,
        IReadOnlyList<PendingRow> rows, long fileKey)
    {
        var command = connection.CreateCommand();
        command.Transaction = (SqliteTransaction)transaction;
        var columns = fileKeyMode
            ? new List<string> { "file_key", "row_number" }
            : new List<string> { "source_id", "collection_date", "file_id", "row_number" };
        foreach (var column in business) columns.Add(SinkColumns.Sqlite(column.Name));
        var tuples = new List<string>(rows.Count);
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var row = rows[rowIndex];
            var names = new List<string>(columns.Count);
            if (fileKeyMode)
            {
                names.Add($"@filekey{rowIndex}");
                command.Parameters.Add($"@filekey{rowIndex}", SqliteType.Integer).Value = fileKey;
            }
            else
            {
                names.Add($"@source{rowIndex}");
                names.Add($"@date{rowIndex}");
                names.Add($"@file{rowIndex}");
                command.Parameters.Add($"@source{rowIndex}", SqliteType.Text).Value = row.SourceId;
                command.Parameters.Add($"@date{rowIndex}", SqliteType.Text).Value = row.Date;
                command.Parameters.Add($"@file{rowIndex}", SqliteType.Text).Value = row.FileId;
            }
            names.Add($"@row{rowIndex}");
            command.Parameters.Add($"@row{rowIndex}", SqliteType.Integer).Value = row.RowNumber;
            var values = SinkColumns.Business(row.Record.Values);
            for (var index = 0; index < values.Count; index++)
            {
                names.Add($"@c{rowIndex}_{index}");
                command.Parameters.Add($"@c{rowIndex}_{index}", SqliteType.Text).Value =
                    values[index].Value ?? (object)DBNull.Value;
            }
            tuples.Add($"({string.Join(",", names)})");
        }
        var conflict = fileKeyMode
            ? "file_key, row_number" : "source_id, collection_date, file_id, row_number";
        var sql = $"INSERT INTO {Quote(_table)} ({string.Join(",", columns)}) "
                  + $"VALUES {string.Join(",", tuples)}";
        sql += _options.WriteMode switch
        {
            "upsert" => $" ON CONFLICT({conflict}) DO UPDATE SET "
                        + string.Join(",", business.Select(column =>
                            $"{SinkColumns.Sqlite(column.Name)}=excluded.{SinkColumns.Sqlite(column.Name)}")
                            .DefaultIfEmpty("row_number=excluded.row_number")),
            "append" => $" ON CONFLICT({conflict}) DO NOTHING",
            _ => string.Empty,
        };
        command.CommandText = sql;
        return command;
    }

    private sealed record PendingRow(
        RecordEnvelope Record, long RowNumber, string SourceId, string Date, string FileId);

    private async ValueTask EnsureColumnsAsync(SqliteConnection connection,
        System.Data.Common.DbTransaction transaction,
        IReadOnlyList<(string Name, string? Value)> business, HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = (SqliteTransaction)transaction;
            var configured = _options.ColumnTypes is not null &&
                             _options.ColumnTypes.TryGetValue(column.Name, out var type) ? type : null;
            alter.CommandText = $"ALTER TABLE {Quote(_table)} ADD COLUMN "
                                + $"{SinkColumns.Sqlite(column.Name)} {SinkColumns.SqliteType(configured)};";
            try { await alter.ExecuteNonQueryAsync(ct); }
            catch (SqliteException exception) when (
                exception.Message.Contains("duplicate column name", StringComparison.OrdinalIgnoreCase))
            {
            }
        }
    }

    private static string Quote(string name) => SinkColumns.Sqlite(name);
}

/// <summary>SQL Server target with the Go collector schema. With a file
/// table it uses the production file_key backbone; without one it keeps the
/// four-key fallback.</summary>
public sealed class SqlServerRecordSink : IRecordSink, IRecordSinkInspector
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _rawTable;
    private readonly string _schemaTable;
    private readonly string _fileTable;
    private readonly string _fileSchemaTable;
    private readonly string _businessGroup;
    private SnowflakeFileKey? _snowflake;
    private readonly string _writeMode;
    private readonly SinkWriteOptions _options;

    public SqlServerRecordSink(string connectionString, string table = "records",
        string? targetId = null, string writeMode = "append",
        SinkWriteOptions? options = null)
    {
        _connectionString = connectionString;
        _options = options ?? SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["writeMode"] = writeMode,
        });
        _rawTable = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? table : _options.Table);
        _table = $"dbo.[{_rawTable}]";
        _schemaTable = $"dbo.{_rawTable}";
        _fileTable = string.IsNullOrWhiteSpace(_options.FileTable)
            ? string.Empty : SqlIdentifier.Validate(_options.FileTable);
        _fileSchemaTable = _fileTable.Length == 0 ? string.Empty : $"dbo.{_fileTable}";
        _businessGroup = _options.BusinessGroup;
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
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var fileKeyMode = _fileTable.Length > 0;
        await EnsureSchemaAsync(connection, null, known, fileKeyMode, ct);
        if (fileKeyMode) _snowflake ??= FileKeyGenerators.Get(
            $"{_connectionString}|{_fileTable}",
            () =>
            {
                using var command = connection.CreateCommand();
                command.CommandText = $"SELECT ISNULL(MAX(file_key), 0) FROM dbo.[{_fileTable}];";
                return Convert.ToInt64(command.ExecuteScalar());
            },
            _options.FileKeyNode);

        await using var enumerator = records.GetAsyncEnumerator(ct);
        if (!await enumerator.MoveNextAsync())
            return new DeliveryResultRef(idempotencyKey, TargetId, 0);
        var firstRecord = enumerator.Current;
        var firstSource = SinkColumns.SourceId(firstRecord);
        var firstDate = SinkColumns.CollectionDate(firstRecord);
        var firstTuple = $"{firstSource}\u001f{firstDate}\u001f{firstRecord.Source.Key}";
        // Establish the first record's columns before any replace transaction
        // starts. DDL inside that transaction holds schema locks while the
        // transaction already holds row/table locks, which can deadlock with
        // another source adding the same columns.
        await EnsureColumnsAsync(connection, null, SinkColumns.Business(firstRecord.Values), known, ct);
        await using System.Data.Common.DbTransaction? transaction = _writeMode == "replace"
            ? await connection.BeginTransactionAsync(ct)
            : null;
        if (_writeMode == "replace" && !fileKeyMode)
            throw new InvalidOperationException(
                "same-path replacement requires a configured file table to locate earlier file versions");
        var fileKey = fileKeyMode
            ? await ResolveFileKeyAsync(connection, transaction, firstRecord, ct)
            : 0L;

        await using var delete = connection.CreateCommand();
        delete.Transaction = (SqlTransaction?)transaction;
        var replacedFile = false;
        var fileTuple = fileKeyMode ? firstTuple : string.Empty;
        var rowFallback = 0L;
        var seenRows = new HashSet<long>();
        var processed = 0;
        var inserted = 0;
        RecordEnvelope? first = firstRecord;
        var pending = new List<PendingRow>();
        var pendingSignature = string.Empty;

        async ValueTask FlushAsync()
        {
            if (pending.Count == 0) return;
            var business = SinkColumns.Business(pending[0].Record.Values);
            await using var command = BuildBatchInsert(connection, transaction,
                business, fileKeyMode, pending, fileKey);
            inserted += await command.ExecuteNonQueryAsync(ct);
            pending.Clear();
        }

        {
            await foreach (var record in RecordStream.WithFirst(firstRecord, enumerator, ct))
            {
                var sourceId = SinkColumns.SourceId(record);
                var date = SinkColumns.CollectionDate(record);
                var fileId = record.Source.Key;
                var tuple = $"{sourceId}\u001f{date}\u001f{fileId}";
                if (!string.Equals(tuple, fileTuple, StringComparison.Ordinal))
                {
                    if (fileKeyMode)
                        throw new InvalidOperationException(
                            "a single delivery must contain exactly one file in file_key mode");
                    await FlushAsync();
                    fileTuple = tuple;
                    replacedFile = false;
                    seenRows.Clear();
                }
                var rowNumber = SinkColumns.RowNumber(record, ++rowFallback);
                if (!seenRows.Add(rowNumber)) continue;
                processed++;
                first ??= record;
                if (_writeMode == "replace" && !replacedFile)
                {
                    await FlushAsync();
                    replacedFile = true;
                    delete.Parameters.Clear();
                    if (fileKeyMode)
                    {
                        delete.CommandText = $"DELETE FROM {_table} WHERE file_key=@filekey;";
                        delete.Parameters.Add("@filekey", System.Data.SqlDbType.BigInt).Value = fileKey;
                    }
                    else
                    {
                        delete.CommandText = $"DELETE FROM {_table} WHERE source_id=@source "
                                             + "AND collection_date=@date AND file_id=@file;";
                        delete.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
                        delete.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = date;
                        delete.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = fileId;
                    }
                    await delete.ExecuteNonQueryAsync(ct);
                }
                var business = SinkColumns.Business(record.Values);
                await EnsureColumnsAsync(connection, transaction, business, known, ct);
                var signature = string.Join('\u001f', business.Select(column => column.Name));
                if (pending.Count > 0 &&
                    (!string.Equals(signature, pendingSignature, StringComparison.Ordinal) ||
                     pending.Count >= 100))
                    await FlushAsync();
                pendingSignature = signature;
                pending.Add(new PendingRow(record, rowNumber, sourceId, date, fileId));
            }
            await FlushAsync();

            if (processed > 0)
            {
                await using var verify = connection.CreateCommand();
                verify.Transaction = (SqlTransaction?)transaction;
                if (fileKeyMode)
                {
                    verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE file_key=@filekey;";
                    verify.Parameters.Add("@filekey", System.Data.SqlDbType.BigInt).Value = fileKey;
                }
                else
                {
                    var parts = fileTuple.Split('\u001f');
                    verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE source_id=@source "
                                         + "AND collection_date=@date AND file_id=@file;";
                    verify.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = parts[0];
                    verify.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = parts[1];
                    verify.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = parts[2];
                }
                var stored = Convert.ToInt64(await verify.ExecuteScalarAsync(ct));
                if (stored < processed)
                    throw new InvalidOperationException(
                        $"target verification failed: wrote {processed} rows but found {stored}");
                if (fileKeyMode && first is not null)
                    await UpdateFileRegistryAsync(connection, transaction, first, fileKey, processed, ct);
            }
            if (transaction is not null) await transaction.CommitAsync(ct);
            // Create the date index after the data transaction commits: a
            // replace transaction holds IX locks while it runs, and taking
            // schema DDL inside it can deadlock with another source's schema
            // check. The index is an optimization; the rows are already
            // committed, and a retry is idempotent.
            if (fileKeyMode && processed > 0 && first is not null
                && known.Contains("biz_date") && known.Contains("biz_time"))
                await EnsureDateIndexAsync(connection, null, ct);
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, inserted);
    }

    public async ValueTask<IReadOnlyDictionary<string, long>> CountFileRowsAsync(
        string sourceId, DateOnly sourceDate, CancellationToken ct = default)
    {
        await using var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        var counts = new Dictionary<string, long>(StringComparer.Ordinal);
        await using var command = connection.CreateCommand();
        command.CommandText = _fileTable.Length > 0
            ? $"SELECT f.file_id, COUNT(d.row_number) FROM dbo.[{_fileTable}] f "
              + $"LEFT JOIN {_table} d ON d.file_key = f.file_key "
              + "WHERE f.source_id = @source AND f.collection_date = @date GROUP BY f.file_id;"
            : $"SELECT file_id, COUNT(*) FROM {_table} "
              + "WHERE source_id = @source AND collection_date = @date GROUP BY file_id;";
        command.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
        command.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = sourceDate;
        try
        {
            await using var reader = await command.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct))
                counts[reader.GetString(0)] = Convert.ToInt64(reader.GetValue(1), CultureInfo.InvariantCulture);
        }
        catch (SqlException exception) when (exception.Number == 208)
        {
            // Invalid object name: no target table/registry was created.
        }
        return counts;
    }

    private async ValueTask EnsureSchemaAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction, HashSet<string> known,
        bool fileKeyMode, CancellationToken ct)
    {
        // Every delivery checks/evolves the schema. Two first deliveries from
        // different sources can otherwise deadlock while creating the same
        // file-table indexes; one session owns schema work at a time.
        await AcquireSchemaLockAsync(connection, (SqlTransaction?)transaction, ct);
        try
        {
            await EnsureSchemaCoreAsync(connection, transaction, known, fileKeyMode, ct);
        }
        finally
        {
            await ReleaseSchemaLockAsync(connection, (SqlTransaction?)transaction);
        }
    }

    private async ValueTask EnsureSchemaCoreAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction, HashSet<string> known,
        bool fileKeyMode, CancellationToken ct)
    {
        await using (var setup = connection.CreateCommand())
        {
            setup.Transaction = (SqlTransaction?)transaction;
            setup.CommandText = fileKeyMode
                ? $"""
                    IF OBJECT_ID(N'{Literal(_schemaTable)}', N'U') IS NULL
                    CREATE TABLE {_table} (
                        file_key BIGINT NOT NULL,
                        row_number BIGINT NOT NULL,
                        PRIMARY KEY (file_key, row_number)
                    );
                    """
                : $"""
                    IF OBJECT_ID(N'{Literal(_schemaTable)}', N'U') IS NULL
                    CREATE TABLE {_table} (
                        source_id NVARCHAR(100) NOT NULL,
                        collection_date DATE NOT NULL,
                        file_id NVARCHAR(255) NOT NULL,
                        row_number BIGINT NOT NULL,
                        PRIMARY KEY (source_id, collection_date, file_id, row_number)
                    );
                    """;
            try
            {
                await setup.ExecuteNonQueryAsync(ct);
            }
            catch (SqlException ex) when (ex.Number == 2714)
            {
                // Another source created the table between OBJECT_ID and
                // CREATE. The winner committed, so the catalogue read below
                // sees the real shape.
            }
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
        if (fileKeyMode && known.Contains("source_id") && !known.Contains("file_key"))
            throw new InvalidOperationException(
                $"target table '{_schemaTable}' uses the four-key skeleton; file_key mode needs a new table");
        if (fileKeyMode)
        {
            await using var fk = connection.CreateCommand();
            fk.Transaction = (SqlTransaction?)transaction;
            fk.CommandText = $"IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name="
                             + $"N'{Literal("IX_" + _rawTable + "_fk")}' AND object_id=OBJECT_ID("
                             + $"N'{Literal(_schemaTable)}')) CREATE INDEX "
                             + $"[IX_{_rawTable}_fk] ON {_table}(file_key);";
            // The index name above is intentionally simple; the guard keeps
            // this idempotent on repeated deliveries. A concurrent first
            // delivery can still win between the guard and CREATE.
            try
            {
                await fk.ExecuteNonQueryAsync(ct);
            }
            catch (SqlException ex) when (ex.Number is 1913 or 2714)
            {
                // Another session won the CREATE INDEX race.
            }
            await EnsureFileTableAsync(connection, transaction, ct);
        }
    }

    private async ValueTask AcquireSchemaLockAsync(
        SqlConnection connection, SqlTransaction? transaction, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandTimeout = 130; // let @LockTimeout actually wait
        command.CommandText = "DECLARE @result int; "
                              + "EXEC @result = sp_getapplock @Resource=@resource, @LockMode=N'Exclusive', "
                              + "@LockOwner=N'Session', @LockTimeout=120000; SELECT @result;";
        command.Parameters.Add("@resource", System.Data.SqlDbType.NVarChar, 255).Value = SchemaLockResource();
        var result = await command.ExecuteScalarAsync(ct);
        var code = result is null or DBNull ? int.MinValue : Convert.ToInt32(result);
        if (code < 0)
            throw new InvalidOperationException(
                $"could not acquire the SQL Server schema lock for '{_schemaTable}' (code {code})");
    }

    private async ValueTask ReleaseSchemaLockAsync(SqlConnection connection, SqlTransaction? transaction)
    {
        try
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = "EXEC sp_releaseapplock @Resource=@resource, @LockOwner=N'Session';";
            command.Parameters.Add("@resource", System.Data.SqlDbType.NVarChar, 255).Value = SchemaLockResource();
            await command.ExecuteNonQueryAsync(CancellationToken.None);
        }
        catch (SqlException)
        {
            // A broken connection releases its session-owned app lock anyway.
        }
    }

    private string SchemaLockResource()
    {
        var database = new SqlConnectionStringBuilder(_connectionString).InitialCatalog;
        if (string.IsNullOrWhiteSpace(database)) database = "master";
        var identity = $"{database}|{_schemaTable}|{_fileSchemaTable}".ToLowerInvariant();
        return "gocordis-schema-" + Convert.ToHexString(
            SHA256.HashData(Encoding.UTF8.GetBytes(identity)));
    }

    private async ValueTask EnsureFileTableAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction, CancellationToken ct)
    {
        var ft = $"dbo.[{_fileTable}]";
        await using var create = connection.CreateCommand();
        create.Transaction = (SqlTransaction?)transaction;
        create.CommandText = $"""
            IF OBJECT_ID(N'{Literal(_fileSchemaTable)}', N'U') IS NULL
            CREATE TABLE {ft} (
                source_id NVARCHAR(100) NOT NULL,
                collection_date DATE NOT NULL,
                file_id NVARCHAR(255) NOT NULL,
                file_key BIGINT NOT NULL,
                path NVARCHAR(1000) NULL,
                name NVARCHAR(255) NULL,
                records BIGINT NULL,
                header NVARCHAR(4000) NULL,
                collected_at DATETIME2 NULL,
                business_group NVARCHAR(255) NULL,
                PRIMARY KEY (source_id, collection_date, file_id)
            );
            """;
        try
        {
            await create.ExecuteNonQueryAsync(ct);
        }
        catch (SqlException ex) when (ex.Number == 2714)
        {
            // Another source won the CREATE TABLE race.
        }
        await using (var alter = connection.CreateCommand())
        {
            alter.Transaction = (SqlTransaction?)transaction;
            alter.CommandText = $"IF COL_LENGTH(N'{Literal(_fileSchemaTable)}', N'file_key') IS NULL "
                                + $"ALTER TABLE {ft} ADD file_key BIGINT NULL; "
                                + $"IF COL_LENGTH(N'{Literal(_fileSchemaTable)}', N'business_group') IS NULL "
                                + $"ALTER TABLE {ft} ADD business_group NVARCHAR(255) NULL; "
                                // A narrow, deterministic seek key for same-path replacement.
                                // NVARCHAR(1000) cannot be an index key; a persisted hash can.
                                + $"IF COL_LENGTH(N'{Literal(_fileSchemaTable)}', N'path_key') IS NULL "
                                + $"ALTER TABLE {ft} ADD [path_key] AS "
                                + "CONVERT(BINARY(32), HASHBYTES('SHA2_256', [path])) PERSISTED;";
            try
            {
                await alter.ExecuteNonQueryAsync(ct);
            }
            catch (SqlException ex) when (ex.Number == 2705)
            {
                // A concurrent delivery added the same column after the test.
            }
        }
        await using var indexes = connection.CreateCommand();
        indexes.Transaction = (SqlTransaction?)transaction;
        indexes.CommandText = $"""
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name=N'{Literal(_fileTable + "_file_key_uq")}'
                AND object_id=OBJECT_ID(N'{Literal(_fileSchemaTable)}'))
            CREATE UNIQUE INDEX [{_fileTable}_file_key_uq] ON {ft}(file_key);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name=N'{Literal("IX_" + _fileTable + "_date")}'
                AND object_id=OBJECT_ID(N'{Literal(_fileSchemaTable)}'))
            CREATE INDEX [IX_{_fileTable}_date] ON {ft}(collection_date);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name=N'{Literal("IX_" + _fileTable + "_source")}'
                AND object_id=OBJECT_ID(N'{Literal(_fileSchemaTable)}'))
            CREATE INDEX [IX_{_fileTable}_source] ON {ft}(source_id) INCLUDE(file_key);
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name=N'{Literal(_fileTable + "_path")}'
                AND object_id=OBJECT_ID(N'{Literal(_fileSchemaTable)}'))
            CREATE INDEX [{_fileTable}_path] ON {ft}(source_id, collection_date, path_key)
                INCLUDE (file_key, collected_at);
            """;
        try
        {
            await indexes.ExecuteNonQueryAsync(ct);
        }
        catch (SqlException ex) when (ex.Number is 1913 or 2714)
        {
            // Concurrent delivery created the same index.
        }
    }

    private async ValueTask<long> ResolveFileKeyAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction, RecordEnvelope record, CancellationToken ct)
    {
        var sourceId = SinkColumns.SourceId(record);
        var date = SinkColumns.CollectionDate(record);
        var fileId = record.Source.Key;
        var ft = $"dbo.[{_fileTable}]";
        async ValueTask<long?> LookupAsync(CancellationToken token)
        {
            await using var command = connection.CreateCommand();
            command.Transaction = (SqlTransaction?)transaction;
            command.CommandText = $"SELECT file_key FROM {ft} WHERE source_id=@source "
                                  + "AND collection_date=@date AND file_id=@file;";
            command.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
            command.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = date;
            command.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = fileId;
            var value = await command.ExecuteScalarAsync(token);
            return value is null or DBNull ? null : Convert.ToInt64(value);
        }
        if (_writeMode == "replace")
        {
            // A transaction-owned application lock serializes replacements of
            // the SAME source/date/path. The previous WITH (UPDLOCK, HOLDLOCK)
            // range scan also locked gaps belonging to other paths, so eight
            // concurrent writers of different files deadlocked before they
            // could insert. The lock is released on commit or rollback.
            var pathHash = Convert.ToHexString(SHA256.HashData(
                Encoding.UTF8.GetBytes(record.Source.RelativePath)));
            await using (var appLock = connection.CreateCommand())
            {
                appLock.Transaction = (SqlTransaction?)transaction;
                appLock.CommandText = """
                    DECLARE @rc INT;
                    EXEC @rc = sp_getapplock @Resource = @resource, @LockMode = 'Exclusive',
                         @LockOwner = 'Transaction', @LockTimeout = 10000;
                    SELECT @rc;
                    """;
                appLock.Parameters.Add("@resource", System.Data.SqlDbType.NVarChar, 255).Value =
                    $"gocordis-replace|{sourceId}|{date:yyyy-MM-dd}|{pathHash}";
                var acquired = await appLock.ExecuteScalarAsync(ct);
                if (acquired is null || Convert.ToInt32(acquired) < 0)
                    throw new InvalidOperationException(
                        $"timed out acquiring the same-path replace lock for '{record.Source.RelativePath}'");
            }
        }
        var existing = await LookupAsync(ct);

        if (_writeMode == "replace")
        {
            long? retainedKey;
            await using (var find = connection.CreateCommand())
            {
                find.Transaction = (SqlTransaction?)transaction;
                // Seek the exact path through the narrow path_key index. The
                // transaction-scoped app lock above provides the serialization
                // that UPDLOCK/HOLDLOCK was meant to give, without taking
                // serializable gap locks that deadlocked unrelated paths.
                find.CommandText = $"SELECT TOP (1) file_key FROM {ft} " +
                    "WHERE source_id=@source AND collection_date=@date " +
                    "AND path_key=HASHBYTES('SHA2_256', @path) AND path=@path " +
                    "AND file_key IS NOT NULL ORDER BY collected_at DESC, file_key DESC;";
                find.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
                find.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = date;
                find.Parameters.Add("@path", System.Data.SqlDbType.NVarChar, 1000).Value = record.Source.RelativePath;
                var value = await find.ExecuteScalarAsync(ct);
                retainedKey = existing ?? (value is null or DBNull ? null : Convert.ToInt64(value));
            }
            if (retainedKey is { } key)
            {
                await using (var removeRows = connection.CreateCommand())
                {
                    removeRows.Transaction = (SqlTransaction?)transaction;
                    removeRows.CommandText = $"DELETE FROM {_table} WHERE file_key IN " +
                        $"(SELECT file_key FROM {ft} WHERE source_id=@source AND collection_date=@date " +
                        "AND path_key=HASHBYTES('SHA2_256', @path) AND path=@path);";
                    removeRows.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
                    removeRows.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = date;
                    removeRows.Parameters.Add("@path", System.Data.SqlDbType.NVarChar, 1000).Value = record.Source.RelativePath;
                    await removeRows.ExecuteNonQueryAsync(ct);
                }
                await using (var removeVersions = connection.CreateCommand())
                {
                    removeVersions.Transaction = (SqlTransaction?)transaction;
                    removeVersions.CommandText = $"DELETE FROM {ft} WHERE source_id=@source " +
                        "AND collection_date=@date AND path_key=HASHBYTES('SHA2_256', @path) " +
                        "AND path=@path AND file_key<>@key;";
                    removeVersions.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
                    removeVersions.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = date;
                    removeVersions.Parameters.Add("@path", System.Data.SqlDbType.NVarChar, 1000).Value = record.Source.RelativePath;
                    removeVersions.Parameters.Add("@key", System.Data.SqlDbType.BigInt).Value = key;
                    await removeVersions.ExecuteNonQueryAsync(ct);
                }
                await using (var update = connection.CreateCommand())
                {
                    update.Transaction = (SqlTransaction?)transaction;
                    update.CommandText = $"UPDATE {ft} SET file_id=@file, records=0, header=@header, " +
                        "path=@path, name=@name, collected_at=@collected, business_group=@group WHERE file_key=@key;";
                    update.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = fileId;
                    update.Parameters.Add("@header", System.Data.SqlDbType.NVarChar, 4000).Value = SinkColumns.FileHeader(record);
                    update.Parameters.Add("@path", System.Data.SqlDbType.NVarChar, 1000).Value = record.Source.RelativePath;
                    update.Parameters.Add("@name", System.Data.SqlDbType.NVarChar, 255).Value = Path.GetFileName(record.Source.RelativePath);
                    update.Parameters.Add("@collected", System.Data.SqlDbType.DateTime2).Value = DateTime.UtcNow;
                    update.Parameters.Add("@group", System.Data.SqlDbType.NVarChar, 255).Value = _businessGroup;
                    update.Parameters.Add("@key", System.Data.SqlDbType.BigInt).Value = key;
                    await update.ExecuteNonQueryAsync(ct);
                }
                return key;
            }
        }
        if (existing is { } exact) return exact;

        var next = _snowflake!.Next();
        await using (var insert = connection.CreateCommand())
        {
            insert.Transaction = (SqlTransaction?)transaction;
            insert.CommandText = $"""
                INSERT INTO {ft}
                    (source_id, collection_date, file_id, file_key, path, name, records,
                     header, collected_at, business_group)
                SELECT @source, @date, @file, @key, @path, @name, 0, @header, @collected, @group
                WHERE NOT EXISTS (SELECT 1 FROM {ft} WHERE source_id=@source
                    AND collection_date=@date AND file_id=@file);
                """;
            insert.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
            insert.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = date;
            insert.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = fileId;
            insert.Parameters.Add("@key", System.Data.SqlDbType.BigInt).Value = next;
            insert.Parameters.Add("@path", System.Data.SqlDbType.NVarChar, 1000).Value = record.Source.RelativePath;
            insert.Parameters.Add("@name", System.Data.SqlDbType.NVarChar, 255).Value = Path.GetFileName(record.Source.RelativePath);
            insert.Parameters.Add("@header", System.Data.SqlDbType.NVarChar, 4000).Value = SinkColumns.FileHeader(record);
            insert.Parameters.Add("@collected", System.Data.SqlDbType.DateTime2).Value = DateTimeOffset.UtcNow.UtcDateTime;
            insert.Parameters.Add("@group", System.Data.SqlDbType.NVarChar, 255).Value = _businessGroup;
            try
            {
                await insert.ExecuteNonQueryAsync(ct);
            }
            catch (SqlException ex) when (ex.Number is 2601 or 2627)
            {
                // A concurrent delivery registered the same file first; the
                // lookup below adopts its key instead of failing the payload.
            }
        }
        if (await LookupAsync(ct) is { } inserted) return inserted;
        await using (var backfill = connection.CreateCommand())
        {
            backfill.Transaction = (SqlTransaction?)transaction;
            backfill.CommandText = $"UPDATE {ft} SET file_key=@key WHERE source_id=@source "
                                   + "AND collection_date=@date AND file_id=@file AND file_key IS NULL;";
            backfill.Parameters.Add("@key", System.Data.SqlDbType.BigInt).Value = next;
            backfill.Parameters.Add("@source", System.Data.SqlDbType.NVarChar, 100).Value = sourceId;
            backfill.Parameters.Add("@date", System.Data.SqlDbType.Date).Value = date;
            backfill.Parameters.Add("@file", System.Data.SqlDbType.NVarChar, 255).Value = fileId;
            await backfill.ExecuteNonQueryAsync(ct);
        }
        // A duplicate-key failure can be the registry primary key (another
        // session registered the same file; adopted above) or the unique
        // file_key index (two processes chose the same snowflake). Never fall
        // back to `next` here: that would silently attach these rows to a
        // different file's key.
        return await LookupAsync(ct)
               ?? throw new InvalidOperationException(
                   $"file_key allocation for '{sourceId}/{date}/{fileId}' collided with an existing registry row");
    }

    private async ValueTask UpdateFileRegistryAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction, RecordEnvelope record, long fileKey,
        int processed, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = (SqlTransaction?)transaction;
        command.CommandText = $"UPDATE dbo.[{_fileTable}] SET records=@records, header=@header, "
                              + "path=@path, name=@name, collected_at=@collected, business_group=@group "
                              + "WHERE file_key=@key;";
        command.Parameters.Add("@records", System.Data.SqlDbType.BigInt).Value = processed;
        command.Parameters.Add("@header", System.Data.SqlDbType.NVarChar, 4000).Value = SinkColumns.FileHeader(record);
        command.Parameters.Add("@path", System.Data.SqlDbType.NVarChar, 1000).Value = record.Source.RelativePath;
        command.Parameters.Add("@name", System.Data.SqlDbType.NVarChar, 255).Value = Path.GetFileName(record.Source.RelativePath);
        command.Parameters.Add("@collected", System.Data.SqlDbType.DateTime2).Value = DateTimeOffset.UtcNow.UtcDateTime;
        command.Parameters.Add("@group", System.Data.SqlDbType.NVarChar, 255).Value = _businessGroup;
        command.Parameters.Add("@key", System.Data.SqlDbType.BigInt).Value = fileKey;
        await command.ExecuteNonQueryAsync(ct);
    }

    private async ValueTask EnsureDateIndexAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction, CancellationToken ct)
    {
        var name = "IX_" + _rawTable + "_date_ord";
        // CREATE INDEX is schema DDL; serialize it with the schema/column
        // lock so it cannot deadlock against another source's ALTER TABLE.
        await AcquireSchemaLockAsync(connection, (SqlTransaction?)transaction, ct);
        try
        {
            await using var command = connection.CreateCommand();
            command.Transaction = (SqlTransaction?)transaction;
            command.CommandText = $"IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name=N'{Literal(name)}' "
                                  + $"AND object_id=OBJECT_ID(N'{Literal(_schemaTable)}')) "
                                  + $"CREATE INDEX [{name}] ON {_table}(biz_date, biz_time, file_key, row_number);";
            try
            {
                await command.ExecuteNonQueryAsync(ct);
            }
            catch (SqlException ex) when (ex.Number is 1913 or 2714)
            {
                // Concurrent delivery created the same index.
            }
        }
        finally
        {
            await ReleaseSchemaLockAsync(connection, (SqlTransaction?)transaction);
        }
    }

    private SqlCommand BuildBatchInsert(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, bool fileKeyMode,
        IReadOnlyList<PendingRow> rows, long fileKey)
    {
        var columns = fileKeyMode
            ? new List<string> { "file_key", "row_number" }
            : new List<string> { "source_id", "collection_date", "file_id", "row_number" };
        foreach (var column in business) columns.Add(SinkColumns.SqlServer(column.Name));
        var valueRows = new List<string>(rows.Count);
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var row = rows[rowIndex];
            var names = new List<string>(columns.Count);
            if (fileKeyMode)
            {
                names.Add($"@filekey{rowIndex}");
                names.Add($"@row{rowIndex}");
            }
            else
            {
                names.Add($"@source{rowIndex}");
                names.Add($"@date{rowIndex}");
                names.Add($"@file{rowIndex}");
                names.Add($"@row{rowIndex}");
            }
            for (var index = 0; index < business.Count; index++)
                names.Add($"@c{rowIndex}_{index}");
            valueRows.Add($"({string.Join(",", names)})");
        }
        var aliases = string.Join(",", columns.Select(SinkColumns.SqlServer));
        var conflict = fileKeyMode
            ? new[] { "file_key", "row_number" }
            : new[] { "source_id", "collection_date", "file_id", "row_number" };
        var match = string.Join(" AND ", conflict.Select(key =>
            $"target.{SinkColumns.SqlServer(key)}=src.{SinkColumns.SqlServer(key)}"));
        var appendMatch = string.Join(" AND ", conflict.Select(key =>
            $"{SinkColumns.SqlServer(key)}=src.{SinkColumns.SqlServer(key)}"));
        var sql = _writeMode switch
        {
            "upsert" => $"""
                MERGE {_table} AS target
                USING (VALUES {string.Join(",", valueRows)}) AS src ({aliases})
                ON {match}
                WHEN MATCHED THEN UPDATE SET
                    {string.Join(",", business.Select(column =>
                        $"{SinkColumns.SqlServer(column.Name)}=src.{SinkColumns.SqlServer(column.Name)}")
                        .DefaultIfEmpty($"{SinkColumns.SqlServer("row_number")}=src.{SinkColumns.SqlServer("row_number")}"))}
                WHEN NOT MATCHED THEN INSERT ({string.Join(",", columns)})
                    VALUES ({string.Join(",", columns.Select(column => $"src.{SinkColumns.SqlServer(column)}"))});
                """,
            "replace" => $"INSERT INTO {_table}({string.Join(",", columns)}) "
                         + $"VALUES {string.Join(",", valueRows)};",
            _ => $"""
                INSERT INTO {_table}({string.Join(",", columns)})
                SELECT {string.Join(",", columns.Select(column => $"src.{SinkColumns.SqlServer(column)}"))}
                FROM (VALUES {string.Join(",", valueRows)}) AS src ({aliases})
                WHERE NOT EXISTS (SELECT 1 FROM {_table} WHERE {appendMatch});
                """,
        };
        var command = connection.CreateCommand();
        command.Transaction = (SqlTransaction?)transaction;
        command.CommandText = sql;
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var row = rows[rowIndex];
            if (fileKeyMode)
            {
                command.Parameters.Add($"@filekey{rowIndex}", System.Data.SqlDbType.BigInt).Value = fileKey;
            }
            else
            {
                command.Parameters.Add($"@source{rowIndex}", System.Data.SqlDbType.NVarChar, 100).Value = row.SourceId;
                command.Parameters.Add($"@date{rowIndex}", System.Data.SqlDbType.Date).Value = row.Date;
                command.Parameters.Add($"@file{rowIndex}", System.Data.SqlDbType.NVarChar, 255).Value = row.FileId;
            }
            command.Parameters.Add($"@row{rowIndex}", System.Data.SqlDbType.BigInt).Value = row.RowNumber;
            var values = SinkColumns.Business(row.Record.Values);
            for (var index = 0; index < values.Count; index++)
            {
                var type = _options.ColumnTypes is not null &&
                           _options.ColumnTypes.TryGetValue(values[index].Name, out var configured)
                    ? configured : null;
                command.Parameters.Add($"@c{rowIndex}_{index}", System.Data.SqlDbType.NVarChar, 4000).Value =
                    SinkColumns.SqlServerValue(type, values[index].Value) ?? (object)DBNull.Value;
            }
        }
        return command;
    }

    private sealed record PendingRow(
        RecordEnvelope Record, long RowNumber, string SourceId, string Date, string FileId);

    private async ValueTask EnsureColumnsAsync(SqlConnection connection,
        System.Data.Common.DbTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, HashSet<string> known, CancellationToken ct)
    {
        var missing = business.Where(column => !known.Contains(column.Name)).ToList();
        if (missing.Count == 0) return;
        foreach (var column in missing) known.Add(column.Name);
        // Business-column DDL is schema DDL too. Without the same app lock,
        // an ALTER here can deadlock with another source's CREATE INDEX on the
        // data table (both need sys catalog locks in opposite order).
        await AcquireSchemaLockAsync(connection, (SqlTransaction?)transaction, ct);
        try
        {
            foreach (var column in missing)
            {
                // Declared types win; the legacy name heuristic keeps
                // biz_date/biz_time indexable when an old profile has no types.
                var type = _options.ColumnTypes is not null &&
                           _options.ColumnTypes.TryGetValue(column.Name, out var configured)
                    ? SinkColumns.SqlServerType(configured)
                    : column.Name.ToLowerInvariant() switch
                    {
                        "biz_date" => "DATE",
                        "biz_time" => "TIME",
                        _ => "NVARCHAR(4000)",
                    };
                await using var alter = connection.CreateCommand();
                alter.Transaction = (SqlTransaction?)transaction;
                alter.CommandText = $"IF COL_LENGTH(N'{Literal(_schemaTable)}', N'{Literal(column.Name)}') "
                                    + $"IS NULL ALTER TABLE {_table} ADD "
                                    + $"{SinkColumns.SqlServer(column.Name)} {type} NULL;";
                try
                {
                    await alter.ExecuteNonQueryAsync(ct);
                }
                catch (SqlException ex) when (ex.Number == 2705)
                {
                    // Another source added the column after the catalogue read.
                }
            }
        }
        finally
        {
            await ReleaseSchemaLockAsync(connection, (SqlTransaction?)transaction);
        }
    }

    private static string Literal(string value) => value.Replace("'", "''");
}

internal static class RecordStream
{
    public static async IAsyncEnumerable<RecordEnvelope> WithFirst(
        RecordEnvelope first, IAsyncEnumerator<RecordEnvelope> rest,
        [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct)
    {
        yield return first;
        while (await rest.MoveNextAsync()) yield return rest.Current;
    }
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
