using System.Globalization;
using System.Text;
using System.Text.Json;
using ExcelDataReader;
using Gocordis.Extensions;
using Industrial.Contracts;
using MySqlConnector;
using Npgsql;

namespace Industrial.Core;

/// <summary>Excel (.xlsx) reader using ExcelDataReader. Same RecordEnvelope
/// contract as CSV; no workflow or registry core changes needed to add it.</summary>
public sealed class ExcelRecordReader : IRecordReader
{
    private readonly IReadOnlyDictionary<string, object?> _config;

    public ExcelRecordReader(IReadOnlyDictionary<string, object?>? config = null) =>
        _config = config ?? new Dictionary<string, object?>();

    public async IAsyncEnumerable<RecordEnvelope> ReadAsync(
        DiscoveredFile file, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct = default)
    {
        var config = new NodeConfigReader(_config);
        var headerRow = Math.Max(1, config.GetInt("headerRow", 1));
        await using var stream = File.OpenRead(file.FullPath);
        using var reader = ExcelReaderFactory.CreateOpenXmlReader(stream);
        for (var skipped = 1; skipped < headerRow; skipped++)
        {
            if (!reader.Read()) yield break;
        }
        if (!reader.Read()) yield break;
        var headers = new List<string>();
        for (var index = 0; index < reader.FieldCount; index++)
        {
            headers.Add(reader.IsDBNull(index) ? $"Column{index + 1}" : reader.GetString(index));
        }

        var row = 0;
        while (await Task.Run(() => reader.Read(), ct))
        {
            ct.ThrowIfCancellationRequested();
            var values = new Dictionary<string, object?>(StringComparer.OrdinalIgnoreCase);
            for (var index = 0; index < headers.Count && index < reader.FieldCount; index++)
            {
                values[headers[index]] = reader.IsDBNull(index) ? null : reader.GetValue(index).ToString();
            }

            values["record_id"] = values.GetValueOrDefault("record_id")?.ToString() ?? $"{file.Identity.Key}#{row}";
            values["record_time"] = values.GetValueOrDefault("record_time")?.ToString()
                                    ?? file.SourceDate.ToString("O", System.Globalization.CultureInfo.InvariantCulture);
            values["row_number"] = row + 1;
            yield return new RecordEnvelope(values, file.Identity, file.SourceDate, headers, file.SourceDate);
            row++;
        }
    }
}

/// <summary>PostgreSQL target with the Go collector backbone:
/// source_id / collection_date / file_id / row_number plus mapped columns.</summary>
public sealed class PostgreSqlRecordSink : IRecordSink, IRecordSinkInspector
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _rawTable;
    private readonly string _fileTable;
    private readonly SinkWriteOptions _options;
    private SnowflakeFileKey? _snowflake;

    public PostgreSqlRecordSink(string connectionString, string? targetId = null,
        SinkWriteOptions? options = null, string? table = null)
    {
        _connectionString = connectionString;
        _options = options ?? SinkWriteOptions.From(null);
        _rawTable = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? table ?? "records" : _options.Table);
        _table = $"\"{_rawTable}\"";
        _fileTable = string.IsNullOrWhiteSpace(_options.FileTable)
            ? string.Empty : SqlIdentifier.Validate(_options.FileTable);
        TargetId = targetId ?? "postgresql";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey, CancellationToken ct = default)
    {
        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var fileKeyMode = _fileTable.Length > 0;
        await EnsureSchemaAsync(connection, null, known, fileKeyMode, ct);
        if (fileKeyMode) _snowflake ??= FileKeyGenerators.Get(
            $"{_connectionString}|{_fileTable}",
            () =>
            {
                using var command = connection.CreateCommand();
                command.CommandText = $"SELECT COALESCE(MAX(file_key), 0) FROM \"{_fileTable}\";";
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
        await using var transaction = _options.WriteMode == "replace"
            ? await connection.BeginTransactionAsync(ct)
            : null;
        if (_options.WriteMode == "replace" && !fileKeyMode)
            throw new InvalidOperationException(
                "same-path replacement requires a configured file table to locate earlier file versions");
        var fileKey = fileKeyMode
            ? await ResolveFileKeyAsync(connection, (NpgsqlTransaction?)transaction, firstRecord, ct)
            : 0L;

        await using var delete = connection.CreateCommand();
        delete.Transaction = transaction;
        delete.CommandText = fileKeyMode
            ? $"DELETE FROM {_table} WHERE file_key=@filekey;"
            : $"DELETE FROM {_table} WHERE source_id=@source "
              + "AND collection_date=@date AND file_id=@file;";
        if (fileKeyMode) delete.Parameters.Add("@filekey", NpgsqlTypes.NpgsqlDbType.Bigint);
        else
        {
            delete.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text);
            delete.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date);
            delete.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text);
        }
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
                var currentKey = $"{sourceId}\u001f{date}\u001f{fileId}";
                if (!string.Equals(currentKey, fileTuple, StringComparison.Ordinal))
                {
                    if (fileKeyMode)
                        throw new InvalidOperationException(
                            "a single delivery must contain exactly one file in file_key mode");
                    await FlushAsync();
                    fileTuple = currentKey;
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
                    if (fileKeyMode) delete.Parameters["@filekey"].Value = fileKey;
                    else
                    {
                        delete.Parameters["@source"].Value = sourceId;
                        delete.Parameters["@date"].Value = DateOnly.ParseExact(
                            date, "yyyy-MM-dd", CultureInfo.InvariantCulture);
                        delete.Parameters["@file"].Value = fileId;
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
                verify.Transaction = transaction;
                if (fileKeyMode)
                {
                    verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE file_key=@filekey;";
                    verify.Parameters.Add("@filekey", NpgsqlTypes.NpgsqlDbType.Bigint).Value = fileKey;
                }
                else
                {
                    var parts = fileTuple.Split('\u001f');
                    verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE source_id=@source "
                                         + "AND collection_date=@date AND file_id=@file;";
                    verify.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = parts[0];
                    verify.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value =
                        DateOnly.ParseExact(parts[1], "yyyy-MM-dd", CultureInfo.InvariantCulture);
                    verify.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text).Value = parts[2];
                }
                var stored = Convert.ToInt64(await verify.ExecuteScalarAsync(ct));
                if (stored < processed)
                    throw new InvalidOperationException(
                        $"target verification failed: wrote {processed} rows but found {stored}");
                if (fileKeyMode && first is not null)
                    await UpdateFileRegistryAsync(connection, transaction, first, fileKey, processed, ct);
            }
            if (transaction is not null) await transaction.CommitAsync(ct);
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, inserted);
    }

    public async ValueTask<IReadOnlyDictionary<string, long>> CountFileRowsAsync(
        string sourceId, DateOnly sourceDate, CancellationToken ct = default)
    {
        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        var counts = new Dictionary<string, long>(StringComparer.Ordinal);
        await using var command = connection.CreateCommand();
        command.CommandText = _fileTable.Length > 0
            ? $"SELECT f.file_id, COUNT(d.row_number) FROM \"{_fileTable}\" f "
              + $"LEFT JOIN {_table} d ON d.file_key = f.file_key "
              + "WHERE f.source_id = @source AND f.collection_date = @date GROUP BY f.file_id;"
            : $"SELECT file_id, COUNT(*) FROM {_table} "
              + "WHERE source_id = @source AND collection_date = @date GROUP BY file_id;";
        command.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = sourceId;
        command.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = sourceDate;
        try
        {
            await using var reader = await command.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct))
                counts[reader.GetString(0)] = Convert.ToInt64(reader.GetValue(1), CultureInfo.InvariantCulture);
        }
        catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UndefinedTable)
        {
        }
        return counts;
    }

    private async ValueTask EnsureSchemaAsync(NpgsqlConnection connection,
        NpgsqlTransaction? transaction, HashSet<string> known, bool fileKeyMode,
        CancellationToken ct)
    {
        await using (var setup = connection.CreateCommand())
        {
            setup.Transaction = transaction;
            setup.CommandText = fileKeyMode
                ? $"""
                    CREATE TABLE IF NOT EXISTS {_table} (
                        file_key bigint NOT NULL,
                        row_number bigint NOT NULL,
                        PRIMARY KEY (file_key, row_number));
                    """
                : $"""
                    CREATE TABLE IF NOT EXISTS {_table} (
                        source_id text NOT NULL,
                        collection_date date NOT NULL,
                        file_id text NOT NULL,
                        row_number bigint NOT NULL,
                        PRIMARY KEY (source_id, collection_date, file_id, row_number));
                    """;
            await setup.ExecuteNonQueryAsync(ct);
        }
        await using (var columns = connection.CreateCommand())
        {
            columns.Transaction = transaction;
            columns.CommandText = "SELECT column_name FROM information_schema.columns "
                                  + "WHERE table_schema = current_schema() AND table_name = @table";
            columns.Parameters.AddWithValue("@table", _rawTable);
            await using var reader = await columns.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct)) known.Add(reader.GetString(0));
        }
        if (known.Contains("recordid"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' has the legacy .NET schema; use a new table name or migrate it");
        if (fileKeyMode && known.Contains("source_id") && !known.Contains("file_key"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' uses the four-key skeleton; file_key mode needs a new table");
        if (!fileKeyMode && known.Contains("file_key") && !known.Contains("source_id"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' uses the file_key skeleton and requires a file table");
        if (!fileKeyMode) return;
        await using var files = connection.CreateCommand();
        files.Transaction = transaction;
        files.CommandText = $"""
            CREATE TABLE IF NOT EXISTS "{_fileTable}" (
                source_id text NOT NULL,
                collection_date date NOT NULL,
                file_id text NOT NULL,
                file_key bigint NOT NULL,
                path text,
                name text,
                records integer,
                header text,
                collected_at timestamptz,
                business_group text,
                PRIMARY KEY (source_id, collection_date, file_id));
            CREATE UNIQUE INDEX IF NOT EXISTS "{_fileTable}_file_key_uq"
                ON "{_fileTable}"(file_key);
            CREATE INDEX IF NOT EXISTS "IX_{_fileTable}_date"
                ON "{_fileTable}"(collection_date);
            CREATE INDEX IF NOT EXISTS "IX_{_fileTable}_source"
                ON "{_fileTable}"(source_id, file_key);
            """;
        await files.ExecuteNonQueryAsync(ct);
    }

    private async ValueTask<long> ResolveFileKeyAsync(NpgsqlConnection connection,
        NpgsqlTransaction? transaction, RecordEnvelope record, CancellationToken ct)
    {
        var sourceId = SinkColumns.SourceId(record);
        var date = DateOnly.ParseExact(SinkColumns.CollectionDate(record),
            "yyyy-MM-dd", CultureInfo.InvariantCulture);
        var fileId = record.Source.Key;
        async ValueTask<long?> LookupAsync(CancellationToken token)
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = $"SELECT file_key FROM \"{_fileTable}\" WHERE source_id=@source "
                                  + "AND collection_date=@date AND file_id=@file;";
            command.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = sourceId;
            command.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = date;
            command.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text).Value = fileId;
            var value = await command.ExecuteScalarAsync(token);
            return value is null or DBNull ? null : Convert.ToInt64(value, CultureInfo.InvariantCulture);
        }
        var existing = await LookupAsync(ct);

        if (_options.WriteMode == "replace")
        {
            long? retainedKey;
            await using (var find = connection.CreateCommand())
            {
                find.Transaction = transaction;
                find.CommandText = $"SELECT file_key FROM \"{_fileTable}\" WHERE source_id=@source " +
                    "AND collection_date=@date AND path=@path AND file_key IS NOT NULL " +
                    "ORDER BY collected_at DESC, file_key DESC LIMIT 1 FOR UPDATE;";
                find.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = sourceId;
                find.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = date;
                find.Parameters.Add("@path", NpgsqlTypes.NpgsqlDbType.Text).Value = record.Source.RelativePath;
                var value = await find.ExecuteScalarAsync(ct);
                retainedKey = existing ?? (value is null or DBNull
                    ? null : Convert.ToInt64(value, CultureInfo.InvariantCulture));
            }
            if (retainedKey is { } key)
            {
                await using (var removeRows = connection.CreateCommand())
                {
                    removeRows.Transaction = transaction;
                    removeRows.CommandText = $"DELETE FROM {_table} WHERE file_key IN " +
                        $"(SELECT file_key FROM \"{_fileTable}\" WHERE source_id=@source " +
                        "AND collection_date=@date AND path=@path);";
                    removeRows.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = sourceId;
                    removeRows.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = date;
                    removeRows.Parameters.Add("@path", NpgsqlTypes.NpgsqlDbType.Text).Value = record.Source.RelativePath;
                    await removeRows.ExecuteNonQueryAsync(ct);
                }
                await using (var removeVersions = connection.CreateCommand())
                {
                    removeVersions.Transaction = transaction;
                    removeVersions.CommandText = $"DELETE FROM \"{_fileTable}\" WHERE source_id=@source " +
                        "AND collection_date=@date AND path=@path AND file_key<>@key;";
                    removeVersions.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = sourceId;
                    removeVersions.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = date;
                    removeVersions.Parameters.Add("@path", NpgsqlTypes.NpgsqlDbType.Text).Value = record.Source.RelativePath;
                    removeVersions.Parameters.Add("@key", NpgsqlTypes.NpgsqlDbType.Bigint).Value = key;
                    await removeVersions.ExecuteNonQueryAsync(ct);
                }
                await using (var update = connection.CreateCommand())
                {
                    update.Transaction = transaction;
                    update.CommandText = $"UPDATE \"{_fileTable}\" SET file_id=@file, records=0, header=@header, " +
                        "path=@path, name=@name, collected_at=@collected, business_group=@group WHERE file_key=@key;";
                    update.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text).Value = fileId;
                    update.Parameters.Add("@header", NpgsqlTypes.NpgsqlDbType.Text).Value = SinkColumns.FileHeader(record);
                    update.Parameters.Add("@path", NpgsqlTypes.NpgsqlDbType.Text).Value = record.Source.RelativePath;
                    update.Parameters.Add("@name", NpgsqlTypes.NpgsqlDbType.Text).Value = Path.GetFileName(record.Source.RelativePath);
                    update.Parameters.Add("@collected", NpgsqlTypes.NpgsqlDbType.TimestampTz).Value = DateTimeOffset.UtcNow;
                    update.Parameters.Add("@group", NpgsqlTypes.NpgsqlDbType.Text).Value = _options.BusinessGroup;
                    update.Parameters.Add("@key", NpgsqlTypes.NpgsqlDbType.Bigint).Value = key;
                    await update.ExecuteNonQueryAsync(ct);
                }
                return key;
            }
        }
        if (existing is { } exact) return exact;

        var next = _snowflake!.Next();
        await using (var insert = connection.CreateCommand())
        {
            insert.Transaction = transaction;
            insert.CommandText = $"""
                INSERT INTO "{_fileTable}"
                    (source_id, collection_date, file_id, file_key, path, name, records,
                     header, collected_at, business_group)
                VALUES (@source, @date, @file, @key, @path, @name, 0, @header, @collected, @group)
                ON CONFLICT (source_id, collection_date, file_id) DO NOTHING;
                """;
            insert.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = sourceId;
            insert.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = date;
            insert.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text).Value = fileId;
            insert.Parameters.Add("@key", NpgsqlTypes.NpgsqlDbType.Bigint).Value = next;
            insert.Parameters.Add("@path", NpgsqlTypes.NpgsqlDbType.Text).Value = record.Source.RelativePath;
            insert.Parameters.Add("@name", NpgsqlTypes.NpgsqlDbType.Text).Value =
                Path.GetFileName(record.Source.RelativePath);
            insert.Parameters.Add("@header", NpgsqlTypes.NpgsqlDbType.Text).Value =
                SinkColumns.FileHeader(record);
            insert.Parameters.Add("@collected", NpgsqlTypes.NpgsqlDbType.TimestampTz).Value = DateTimeOffset.UtcNow;
            insert.Parameters.Add("@group", NpgsqlTypes.NpgsqlDbType.Text).Value = _options.BusinessGroup;
            await insert.ExecuteNonQueryAsync(ct);
        }
        if (await LookupAsync(ct) is { } inserted) return inserted;
        await using (var backfill = connection.CreateCommand())
        {
            backfill.Transaction = transaction;
            backfill.CommandText = $"UPDATE \"{_fileTable}\" SET file_key=@key "
                                   + "WHERE source_id=@source AND collection_date=@date "
                                   + "AND file_id=@file AND file_key IS NULL;";
            backfill.Parameters.Add("@key", NpgsqlTypes.NpgsqlDbType.Bigint).Value = next;
            backfill.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = sourceId;
            backfill.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = date;
            backfill.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text).Value = fileId;
            await backfill.ExecuteNonQueryAsync(ct);
        }
        return await LookupAsync(ct) ?? next;
    }

    private async ValueTask UpdateFileRegistryAsync(NpgsqlConnection connection,
        NpgsqlTransaction? transaction, RecordEnvelope record, long fileKey,
        int processed, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = $"UPDATE \"{_fileTable}\" SET records=@records, header=@header, "
                              + "path=@path, name=@name, collected_at=@collected, business_group=@group "
                              + "WHERE file_key=@key;";
        command.Parameters.Add("@records", NpgsqlTypes.NpgsqlDbType.Integer).Value = processed;
        command.Parameters.Add("@header", NpgsqlTypes.NpgsqlDbType.Text).Value =
            SinkColumns.FileHeader(record);
        command.Parameters.Add("@path", NpgsqlTypes.NpgsqlDbType.Text).Value = record.Source.RelativePath;
        command.Parameters.Add("@name", NpgsqlTypes.NpgsqlDbType.Text).Value =
            Path.GetFileName(record.Source.RelativePath);
        command.Parameters.Add("@collected", NpgsqlTypes.NpgsqlDbType.TimestampTz).Value = DateTimeOffset.UtcNow;
        command.Parameters.Add("@group", NpgsqlTypes.NpgsqlDbType.Text).Value = _options.BusinessGroup;
        command.Parameters.Add("@key", NpgsqlTypes.NpgsqlDbType.Bigint).Value = fileKey;
        await command.ExecuteNonQueryAsync(ct);
    }

    private NpgsqlCommand BuildBatchInsert(NpgsqlConnection connection,
        NpgsqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, bool fileKeyMode,
        IReadOnlyList<PendingRow> rows, long fileKey)
    {
        var columns = fileKeyMode
            ? new List<string> { "file_key", "row_number" }
            : new List<string> { "source_id", "collection_date", "file_id", "row_number" };
        foreach (var column in business) columns.Add(SinkColumns.PostgreSql(column.Name));
        var tuples = new List<string>(rows.Count);
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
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
            tuples.Add($"({string.Join(",", names)})");
        }
        var conflict = fileKeyMode
            ? "file_key, row_number"
            : "source_id, collection_date, file_id, row_number";
        var sql = $"INSERT INTO {_table}({string.Join(",", columns)}) "
                  + $"VALUES {string.Join(",", tuples)}";
        sql += _options.WriteMode switch
        {
            "upsert" => $" ON CONFLICT ({conflict}) DO UPDATE SET "
                        + string.Join(",", business.Select(column =>
                            $"{SinkColumns.PostgreSql(column.Name)} = EXCLUDED.{SinkColumns.PostgreSql(column.Name)}")
                            .DefaultIfEmpty("row_number = EXCLUDED.row_number")),
            "replace" => string.Empty,
            _ => $" ON CONFLICT ({conflict}) DO NOTHING",
        };
        var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var row = rows[rowIndex];
            if (fileKeyMode)
            {
                command.Parameters.Add($"@filekey{rowIndex}", NpgsqlTypes.NpgsqlDbType.Bigint).Value = fileKey;
            }
            else
            {
                command.Parameters.Add($"@source{rowIndex}", NpgsqlTypes.NpgsqlDbType.Text).Value = row.SourceId;
                command.Parameters.Add($"@date{rowIndex}", NpgsqlTypes.NpgsqlDbType.Date).Value =
                    DateOnly.ParseExact(row.Date, "yyyy-MM-dd", CultureInfo.InvariantCulture);
                command.Parameters.Add($"@file{rowIndex}", NpgsqlTypes.NpgsqlDbType.Text).Value = row.FileId;
            }
            command.Parameters.Add($"@row{rowIndex}", NpgsqlTypes.NpgsqlDbType.Bigint).Value = row.RowNumber;
            var values = SinkColumns.Business(row.Record.Values);
            for (var index = 0; index < values.Count; index++)
            {
                var configured = _options.ColumnTypes is not null &&
                                 _options.ColumnTypes.TryGetValue(values[index].Name, out var type)
                    ? type : null;
                command.Parameters.Add($"@c{rowIndex}_{index}", PostgreSqlDbType(configured)).Value =
                    SinkColumns.PostgreSqlValue(configured, values[index].Value) ?? (object)DBNull.Value;
            }
        }
        return command;
    }

    private sealed record PendingRow(
        RecordEnvelope Record, long RowNumber, string SourceId, string Date, string FileId);

    private static NpgsqlTypes.NpgsqlDbType PostgreSqlDbType(string? type) =>
        SinkColumns.TypeName(type) switch
        {
            "int" or "integer" => NpgsqlTypes.NpgsqlDbType.Integer,
            "bigint" => NpgsqlTypes.NpgsqlDbType.Bigint,
            "float" or "double" or "decimal" => NpgsqlTypes.NpgsqlDbType.Double,
            "bool" or "boolean" => NpgsqlTypes.NpgsqlDbType.Boolean,
            "timestamp" or "datetime" => NpgsqlTypes.NpgsqlDbType.TimestampTz,
            "date" => NpgsqlTypes.NpgsqlDbType.Date,
            _ => NpgsqlTypes.NpgsqlDbType.Text,
        };

    private async ValueTask EnsureColumnsAsync(NpgsqlConnection connection,
        NpgsqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = transaction;
            var configured = _options.ColumnTypes is not null &&
                             _options.ColumnTypes.TryGetValue(column.Name, out var type) ? type : null;
            alter.CommandText = $"ALTER TABLE {_table} ADD COLUMN IF NOT EXISTS "
                                + $"{SinkColumns.PostgreSql(column.Name)} {SinkColumns.PostgreSqlType(configured)};";
            await alter.ExecuteNonQueryAsync(ct);
        }
    }
}

/// <summary>MySQL target with the Go collector backbone:
/// source_id / collection_date / file_id / row_number plus mapped columns.</summary>
public sealed class MySqlRecordSink : IRecordSink, IRecordSinkInspector
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _rawTable;
    private readonly string _fileTable;
    private readonly SinkWriteOptions _options;
    private SnowflakeFileKey? _snowflake;

    public MySqlRecordSink(string connectionString, string? targetId = null,
        SinkWriteOptions? options = null, string? table = null)
    {
        _connectionString = connectionString;
        _options = options ?? SinkWriteOptions.From(null);
        _rawTable = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? table ?? "records" : _options.Table);
        _table = $"`{_rawTable}`";
        _fileTable = string.IsNullOrWhiteSpace(_options.FileTable)
            ? string.Empty : SqlIdentifier.Validate(_options.FileTable);
        TargetId = targetId ?? "mysql";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey, CancellationToken ct = default)
    {
        await using var connection = new MySqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var fileKeyMode = _fileTable.Length > 0;
        await EnsureSchemaAsync(connection, null, known, fileKeyMode, ct);
        if (fileKeyMode) _snowflake ??= FileKeyGenerators.Get(
            $"{_connectionString}|{_fileTable}",
            () =>
            {
                using var command = connection.CreateCommand();
                command.CommandText = $"SELECT COALESCE(MAX(file_key), 0) FROM `{_fileTable}`;";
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
        await using var transaction = _options.WriteMode == "replace"
            ? await connection.BeginTransactionAsync(ct)
            : null;
        if (_options.WriteMode == "replace" && !fileKeyMode)
            throw new InvalidOperationException(
                "same-path replacement requires a configured file table to locate earlier file versions");
        var fileKey = fileKeyMode
            ? await ResolveFileKeyAsync(connection, (MySqlTransaction?)transaction, firstRecord, ct)
            : 0L;

        await using var delete = connection.CreateCommand();
        delete.Transaction = transaction;
        delete.CommandText = fileKeyMode
            ? $"DELETE FROM {_table} WHERE file_key=@filekey;"
            : $"DELETE FROM {_table} WHERE source_id=@source "
              + "AND collection_date=@date AND file_id=@file;";
        if (fileKeyMode) delete.Parameters.Add("@filekey", MySqlDbType.Int64);
        else
        {
            delete.Parameters.Add("@source", MySqlDbType.VarChar, 100);
            delete.Parameters.Add("@date", MySqlDbType.Date);
            delete.Parameters.Add("@file", MySqlDbType.VarChar, 400);
        }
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
                var currentKey = $"{sourceId}\u001f{date}\u001f{fileId}";
                if (!string.Equals(currentKey, fileTuple, StringComparison.Ordinal))
                {
                    if (fileKeyMode)
                        throw new InvalidOperationException(
                            "a single delivery must contain exactly one file in file_key mode");
                    await FlushAsync();
                    fileTuple = currentKey;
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
                    if (fileKeyMode) delete.Parameters["@filekey"].Value = fileKey;
                    else
                    {
                        delete.Parameters["@source"].Value = sourceId;
                        delete.Parameters["@date"].Value = date;
                        delete.Parameters["@file"].Value = fileId;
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
                verify.Transaction = transaction;
                if (fileKeyMode)
                {
                    verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE file_key=@filekey;";
                    verify.Parameters.Add("@filekey", MySqlDbType.Int64).Value = fileKey;
                }
                else
                {
                    var parts = fileTuple.Split('\u001f');
                    verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE source_id=@source "
                                         + "AND collection_date=@date AND file_id=@file;";
                    verify.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = parts[0];
                    verify.Parameters.Add("@date", MySqlDbType.Date).Value = parts[1];
                    verify.Parameters.Add("@file", MySqlDbType.VarChar, 400).Value = parts[2];
                }
                var stored = Convert.ToInt64(await verify.ExecuteScalarAsync(ct));
                if (stored < processed)
                    throw new InvalidOperationException(
                        $"target verification failed: wrote {processed} rows but found {stored}");
                if (fileKeyMode && first is not null)
                    await UpdateFileRegistryAsync(connection, transaction, first, fileKey, processed, ct);
            }
            if (transaction is not null) await transaction.CommitAsync(ct);
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, inserted);
    }

    public async ValueTask<IReadOnlyDictionary<string, long>> CountFileRowsAsync(
        string sourceId, DateOnly sourceDate, CancellationToken ct = default)
    {
        await using var connection = new MySqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        var counts = new Dictionary<string, long>(StringComparer.Ordinal);
        await using var command = connection.CreateCommand();
        command.CommandText = _fileTable.Length > 0
            ? $"SELECT f.file_id, COUNT(d.row_number) FROM `{_fileTable}` f "
              + $"LEFT JOIN {_table} d ON d.file_key = f.file_key "
              + "WHERE f.source_id = @source AND f.collection_date = @date GROUP BY f.file_id;"
            : $"SELECT file_id, COUNT(*) FROM {_table} "
              + "WHERE source_id = @source AND collection_date = @date GROUP BY file_id;";
        command.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = sourceId;
        command.Parameters.Add("@date", MySqlDbType.Date).Value = sourceDate.ToDateTime(TimeOnly.MinValue);
        try
        {
            await using var reader = await command.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct))
                counts[reader.GetString(0)] = Convert.ToInt64(reader.GetValue(1), CultureInfo.InvariantCulture);
        }
        catch (MySqlException exception) when (exception.Number == 1146)
        {
        }
        return counts;
    }

    private async ValueTask EnsureSchemaAsync(MySqlConnection connection,
        MySqlTransaction? transaction, HashSet<string> known, bool fileKeyMode,
        CancellationToken ct)
    {
        await using (var setup = connection.CreateCommand())
        {
            setup.Transaction = transaction;
            setup.CommandText = fileKeyMode
                ? $"""
                    CREATE TABLE IF NOT EXISTS {_table} (
                        file_key BIGINT NOT NULL,
                        `row_number` BIGINT NOT NULL,
                        PRIMARY KEY (file_key, `row_number`));
                    """
                : $"""
                    CREATE TABLE IF NOT EXISTS {_table} (
                        source_id VARCHAR(100) NOT NULL,
                        collection_date DATE NOT NULL,
                        file_id VARCHAR(400) NOT NULL,
                        `row_number` BIGINT NOT NULL,
                        PRIMARY KEY (source_id, collection_date, file_id, `row_number`));
                    """;
            await setup.ExecuteNonQueryAsync(ct);
        }
        await using (var columns = connection.CreateCommand())
        {
            columns.Transaction = transaction;
            columns.CommandText = "SELECT COLUMN_NAME FROM information_schema.COLUMNS "
                                  + "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = @table";
            columns.Parameters.AddWithValue("@table", _rawTable);
            await using var reader = await columns.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct)) known.Add(reader.GetString(0));
        }
        if (known.Contains("RecordId"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' has the legacy .NET schema; use a new table name or migrate it");
        if (fileKeyMode && known.Contains("source_id") && !known.Contains("file_key"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' uses the four-key skeleton; file_key mode needs a new table");
        if (!fileKeyMode && known.Contains("file_key") && !known.Contains("source_id"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' uses the file_key skeleton and requires a file table");
        if (!fileKeyMode) return;
        await using var files = connection.CreateCommand();
        files.Transaction = transaction;
        files.CommandText = $"""
            CREATE TABLE IF NOT EXISTS `{_fileTable}` (
                source_id VARCHAR(100) NOT NULL,
                collection_date DATE NOT NULL,
                file_id VARCHAR(400) NOT NULL,
                file_key BIGINT NOT NULL,
                path TEXT,
                name VARCHAR(400),
                records INT,
                header TEXT,
                collected_at DATETIME,
                business_group VARCHAR(100),
                PRIMARY KEY (source_id, collection_date, file_id),
                UNIQUE KEY `{_fileTable}_file_key_uq` (file_key),
                KEY `IX_{_fileTable}_date` (collection_date),
                KEY `IX_{_fileTable}_source` (source_id, file_key));
            """;
        await files.ExecuteNonQueryAsync(ct);
    }

    private async ValueTask<long> ResolveFileKeyAsync(MySqlConnection connection,
        MySqlTransaction? transaction, RecordEnvelope record, CancellationToken ct)
    {
        var sourceId = SinkColumns.SourceId(record);
        var date = DateOnly.ParseExact(SinkColumns.CollectionDate(record),
            "yyyy-MM-dd", CultureInfo.InvariantCulture);
        var fileId = record.Source.Key;
        async ValueTask<long?> LookupAsync(CancellationToken token)
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = $"SELECT file_key FROM `{_fileTable}` WHERE source_id=@source "
                                  + "AND collection_date=@date AND file_id=@file;";
            command.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = sourceId;
            command.Parameters.Add("@date", MySqlDbType.Date).Value = date.ToDateTime(TimeOnly.MinValue);
            command.Parameters.Add("@file", MySqlDbType.VarChar, 400).Value = fileId;
            var value = await command.ExecuteScalarAsync(token);
            return value is null or DBNull ? null : Convert.ToInt64(value, CultureInfo.InvariantCulture);
        }
        var existing = await LookupAsync(ct);

        if (_options.WriteMode == "replace")
        {
            long? retainedKey;
            await using (var find = connection.CreateCommand())
            {
                find.Transaction = transaction;
                find.CommandText = $"SELECT file_key FROM `{_fileTable}` WHERE source_id=@source " +
                    "AND collection_date=@date AND path=@path AND file_key IS NOT NULL " +
                    "ORDER BY collected_at DESC, file_key DESC LIMIT 1 FOR UPDATE;";
                find.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = sourceId;
                find.Parameters.Add("@date", MySqlDbType.Date).Value = date.ToDateTime(TimeOnly.MinValue);
                find.Parameters.Add("@path", MySqlDbType.Text).Value = record.Source.RelativePath;
                var value = await find.ExecuteScalarAsync(ct);
                retainedKey = existing ?? (value is null or DBNull
                    ? null : Convert.ToInt64(value, CultureInfo.InvariantCulture));
            }
            if (retainedKey is { } key)
            {
                await using (var removeRows = connection.CreateCommand())
                {
                    removeRows.Transaction = transaction;
                    removeRows.CommandText = $"DELETE FROM {_table} WHERE file_key IN " +
                        $"(SELECT file_key FROM `{_fileTable}` WHERE source_id=@source " +
                        "AND collection_date=@date AND path=@path);";
                    removeRows.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = sourceId;
                    removeRows.Parameters.Add("@date", MySqlDbType.Date).Value = date.ToDateTime(TimeOnly.MinValue);
                    removeRows.Parameters.Add("@path", MySqlDbType.Text).Value = record.Source.RelativePath;
                    await removeRows.ExecuteNonQueryAsync(ct);
                }
                await using (var removeVersions = connection.CreateCommand())
                {
                    removeVersions.Transaction = transaction;
                    removeVersions.CommandText = $"DELETE FROM `{_fileTable}` WHERE source_id=@source " +
                        "AND collection_date=@date AND path=@path AND file_key<>@key;";
                    removeVersions.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = sourceId;
                    removeVersions.Parameters.Add("@date", MySqlDbType.Date).Value = date.ToDateTime(TimeOnly.MinValue);
                    removeVersions.Parameters.Add("@path", MySqlDbType.Text).Value = record.Source.RelativePath;
                    removeVersions.Parameters.Add("@key", MySqlDbType.Int64).Value = key;
                    await removeVersions.ExecuteNonQueryAsync(ct);
                }
                await using (var update = connection.CreateCommand())
                {
                    update.Transaction = transaction;
                    update.CommandText = $"UPDATE `{_fileTable}` SET file_id=@file, records=0, header=@header, " +
                        "path=@path, name=@name, collected_at=@collected, business_group=@group WHERE file_key=@key;";
                    update.Parameters.Add("@file", MySqlDbType.VarChar, 400).Value = fileId;
                    update.Parameters.Add("@header", MySqlDbType.Text).Value = SinkColumns.FileHeader(record);
                    update.Parameters.Add("@path", MySqlDbType.Text).Value = record.Source.RelativePath;
                    update.Parameters.Add("@name", MySqlDbType.VarChar, 400).Value = Path.GetFileName(record.Source.RelativePath);
                    update.Parameters.Add("@collected", MySqlDbType.DateTime).Value = DateTime.UtcNow;
                    update.Parameters.Add("@group", MySqlDbType.VarChar, 100).Value = _options.BusinessGroup;
                    update.Parameters.Add("@key", MySqlDbType.Int64).Value = key;
                    await update.ExecuteNonQueryAsync(ct);
                }
                return key;
            }
        }
        if (existing is { } exact) return exact;

        var next = _snowflake!.Next();
        await using (var insert = connection.CreateCommand())
        {
            insert.Transaction = transaction;
            insert.CommandText = $"""
                INSERT IGNORE INTO `{_fileTable}`
                    (source_id, collection_date, file_id, file_key, path, name, records,
                     header, collected_at, business_group)
                VALUES (@source, @date, @file, @key, @path, @name, 0, @header, @collected, @group);
                """;
            insert.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = sourceId;
            insert.Parameters.Add("@date", MySqlDbType.Date).Value = date.ToDateTime(TimeOnly.MinValue);
            insert.Parameters.Add("@file", MySqlDbType.VarChar, 400).Value = fileId;
            insert.Parameters.Add("@key", MySqlDbType.Int64).Value = next;
            insert.Parameters.Add("@path", MySqlDbType.Text).Value = record.Source.RelativePath;
            insert.Parameters.Add("@name", MySqlDbType.VarChar, 400).Value =
                Path.GetFileName(record.Source.RelativePath);
            insert.Parameters.Add("@header", MySqlDbType.Text).Value = SinkColumns.FileHeader(record);
            insert.Parameters.Add("@collected", MySqlDbType.DateTime).Value = DateTime.UtcNow;
            insert.Parameters.Add("@group", MySqlDbType.VarChar, 100).Value = _options.BusinessGroup;
            await insert.ExecuteNonQueryAsync(ct);
        }
        return await LookupAsync(ct) ?? next;
    }

    private async ValueTask UpdateFileRegistryAsync(MySqlConnection connection,
        MySqlTransaction? transaction, RecordEnvelope record, long fileKey,
        int processed, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = $"UPDATE `{_fileTable}` SET records=@records, header=@header, "
                              + "path=@path, name=@name, collected_at=@collected, business_group=@group "
                              + "WHERE file_key=@key;";
        command.Parameters.Add("@records", MySqlDbType.Int32).Value = processed;
        command.Parameters.Add("@header", MySqlDbType.Text).Value = SinkColumns.FileHeader(record);
        command.Parameters.Add("@path", MySqlDbType.Text).Value = record.Source.RelativePath;
        command.Parameters.Add("@name", MySqlDbType.VarChar, 400).Value =
            Path.GetFileName(record.Source.RelativePath);
        command.Parameters.Add("@collected", MySqlDbType.DateTime).Value = DateTime.UtcNow;
        command.Parameters.Add("@group", MySqlDbType.VarChar, 100).Value = _options.BusinessGroup;
        command.Parameters.Add("@key", MySqlDbType.Int64).Value = fileKey;
        await command.ExecuteNonQueryAsync(ct);
    }

    private MySqlCommand BuildBatchInsert(MySqlConnection connection, MySqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, bool fileKeyMode,
        IReadOnlyList<PendingRow> rows, long fileKey)
    {
        var columns = fileKeyMode
            ? new List<string> { "file_key", "`row_number`" }
            : new List<string> { "source_id", "collection_date", "file_id", "`row_number`" };
        foreach (var column in business) columns.Add(SinkColumns.MySql(column.Name));
        var tuples = new List<string>(rows.Count);
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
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
            tuples.Add($"({string.Join(",", names)})");
        }
        var sql = _options.WriteMode switch
        {
            "upsert" => $"INSERT INTO {_table}({string.Join(",", columns)}) "
                        + $"VALUES {string.Join(",", tuples)} ON DUPLICATE KEY UPDATE "
                        + string.Join(",", business.Select(column =>
                            $"{SinkColumns.MySql(column.Name)} = VALUES({SinkColumns.MySql(column.Name)})")
                            .DefaultIfEmpty("`row_number` = VALUES(`row_number`)")) + ";",
            "replace" => $"INSERT INTO {_table}({string.Join(",", columns)}) "
                         + $"VALUES {string.Join(",", tuples)};",
            _ => $"INSERT IGNORE INTO {_table}({string.Join(",", columns)}) "
                 + $"VALUES {string.Join(",", tuples)};",
        };
        var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var row = rows[rowIndex];
            if (fileKeyMode)
            {
                command.Parameters.Add($"@filekey{rowIndex}", MySqlDbType.Int64).Value = fileKey;
            }
            else
            {
                command.Parameters.Add($"@source{rowIndex}", MySqlDbType.VarChar, 100).Value = row.SourceId;
                command.Parameters.Add($"@date{rowIndex}", MySqlDbType.Date).Value =
                    DateOnly.ParseExact(row.Date, "yyyy-MM-dd", CultureInfo.InvariantCulture);
                command.Parameters.Add($"@file{rowIndex}", MySqlDbType.VarChar, 400).Value = row.FileId;
            }
            command.Parameters.Add($"@row{rowIndex}", MySqlDbType.Int64).Value = row.RowNumber;
            var values = SinkColumns.Business(row.Record.Values);
            for (var index = 0; index < values.Count; index++)
            {
                var configured = _options.ColumnTypes is not null &&
                                 _options.ColumnTypes.TryGetValue(values[index].Name, out var type)
                    ? type : null;
                command.Parameters.Add($"@c{rowIndex}_{index}", MySqlDbTypeFor(configured)).Value =
                    SinkColumns.MySqlValue(configured, values[index].Value) ?? (object)DBNull.Value;
            }
        }
        return command;
    }

    private sealed record PendingRow(
        RecordEnvelope Record, long RowNumber, string SourceId, string Date, string FileId);

    private static MySqlDbType MySqlDbTypeFor(string? type) =>
        SinkColumns.TypeName(type) switch
        {
            "int" or "integer" => MySqlDbType.Int32,
            "bigint" => MySqlDbType.Int64,
            "float" or "double" or "decimal" => MySqlDbType.Double,
            "bool" or "boolean" => MySqlDbType.Byte,
            "timestamp" or "datetime" => MySqlDbType.DateTime,
            "date" => MySqlDbType.Date,
            _ => MySqlDbType.LongText,
        };

    private async ValueTask EnsureColumnsAsync(MySqlConnection connection,
        MySqlTransaction? transaction, IReadOnlyList<(string Name, string? Value)> business,
        HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = transaction;
            var configured = _options.ColumnTypes is not null &&
                             _options.ColumnTypes.TryGetValue(column.Name, out var type) ? type : null;
            alter.CommandText = $"ALTER TABLE {_table} ADD COLUMN "
                                + $"{SinkColumns.MySql(column.Name)} {SinkColumns.MySqlType(configured)} NULL;";
            try { await alter.ExecuteNonQueryAsync(ct); }
            catch (MySqlException exception) when (exception.Number == 1060)
            {
            }
        }
    }
}

/// <summary>Selects CSV or Excel readers by file extension without changing any
/// workflow, registry or loader code. New readers plug into this one contract.</summary>
public sealed class RoutingRecordReader : IRecordReader
{
    public IAsyncEnumerable<RecordEnvelope> ReadAsync(
        DiscoveredFile file, CancellationToken ct = default)
    {
        var reader = Path.GetExtension(file.FullPath).Equals(".xlsx", StringComparison.OrdinalIgnoreCase)
            ? (IRecordReader)new ExcelRecordReader()
            : new CsvRecordReader();
        return reader.ReadAsync(file, ct);
    }
}

/// <summary>Routes local directories and UNC shares through their respective
/// implementations. SMB sessions are coordinated by UncSessionCache.</summary>
public sealed class RoutingFileSource : IFileSource, IAsyncDisposable
{
    private readonly IResourceRegistry _resources;
    private readonly ICredentialVault? _vault;
    private readonly LocalFileSource _local;
    private readonly UncFileSource? _unc;
    private readonly FtpFileSource? _ftp;

    public RoutingFileSource(
        IResourceRegistry resources,
        ICredentialVault? vault = null,
        Broker<IRecordReaderProvider>? readers = null)
    {
        _resources = resources;
        _vault = vault;
        Func<IReadOnlyList<string>> extensions = () =>
            readers?.Providers.Select(provider => provider.FileExtension).ToArray()
            ?? [".csv", ".xlsx"];
        _local = new LocalFileSource(resources, extensions);
        if (OperatingSystem.IsWindows())
        {
            _unc = new UncFileSource(resources, vault, extensions);
        }
        if (vault is not null) _ftp = new FtpFileSource(resources, vault, extensions);
    }

    public ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, CancellationToken ct = default) =>
        DiscoverAsync(resourceId, range, null, null, ct);

    public ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, CancellationToken ct = default) =>
        DiscoverAsync(resourceId, range, profile, businessDates, null, ct);

    public async ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, TimeZoneInfo? businessZone, CancellationToken ct = default)
    {
        var resource = await _resources.GetAsync(resourceId, ct)
                       ?? throw new InvalidOperationException($"resource '{resourceId}' not found");
        var root = resource.Configuration.TryGetValue("root", out var value) ? value?.ToString() : null;
        if (string.Equals(resource.Type, "ftp", StringComparison.OrdinalIgnoreCase))
        {
            if (_ftp is null) throw new InvalidOperationException("FTP source requires a credential vault");
            return await _ftp.DiscoverAsync(resourceId, range, profile, businessDates, businessZone, ct);
        }
        if (!string.IsNullOrWhiteSpace(root) && root.StartsWith(@"\\", StringComparison.Ordinal))
        {
            if (_unc is null)
            {
                throw new PlatformNotSupportedException("UNC sources require a Windows host");
            }

            return await _unc.DiscoverAsync(resourceId, range, profile, businessDates, businessZone, ct);
        }

        return await _local.DiscoverAsync(resourceId, range, profile, businessDates, businessZone, ct);
    }

    /// <summary>One session scope for the whole workflow execution, regardless
    /// of whether the injected source is local or UNC.</summary>
    public async ValueTask<IAsyncDisposable?> LeaseScopeAsync(
        string resourceId, CancellationToken ct = default)
    {
        var resource = await _resources.GetAsync(resourceId, ct)
                       ?? throw new InvalidOperationException($"resource '{resourceId}' not found");
        var root = resource.Configuration.TryGetValue("root", out var value) ? value?.ToString() : null;
        if (string.IsNullOrWhiteSpace(root) || !root.StartsWith(@"\\", StringComparison.Ordinal))
            return null;
        if (_unc is null)
            throw new PlatformNotSupportedException("UNC sources require a Windows host");
        return await _unc.LeaseScopeAsync(resourceId, ct);
    }

    public async ValueTask<bool> IsStableAsync(
        DiscoveredFile file, TimeSpan quietPeriod, CancellationToken ct = default)
    {
        if (_unc is not null && file.FullPath.StartsWith(@"\\", StringComparison.Ordinal))
            return await _unc.IsStableAsync(file, quietPeriod, ct);
        return await _local.IsStableAsync(file, quietPeriod, ct);
    }

    public ValueTask DisposeAsync()
    {
        UncFileSource.ReleaseAll();
        return ValueTask.CompletedTask;
    }
}
