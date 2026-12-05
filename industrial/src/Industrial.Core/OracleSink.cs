using System.Globalization;
using Industrial.Contracts;
using Oracle.ManagedDataAccess.Client;

namespace Industrial.Core;

/// <summary>Oracle target with the Go collector backbone: file_key mode uses
/// the registry table and snowflake keys; without one it keeps the four-key
/// skeleton. Identifiers are quoted uppercase; append/upsert use one batched
/// MERGE per window (idempotent replay safe), replace deletes per file and
/// uses a multi-row INSERT ALL. One file's delete and inserts share one
/// transaction that is committed only after the verification count.</summary>
public sealed class OracleRecordSink : IRecordSink, IRecordSinkInspector
{
    private const int BatchSize = 100;

    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _rawTable;
    private readonly string _fileTable;
    private readonly SinkWriteOptions _options;
    private SnowflakeFileKey? _snowflake;

    public OracleRecordSink(string connectionString, string? targetId = null,
        SinkWriteOptions? options = null, string? table = null)
    {
        _connectionString = connectionString;
        _options = options ?? SinkWriteOptions.From(null);
        _rawTable = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? table ?? "records" : _options.Table);
        _table = SinkColumns.Oracle(_rawTable);
        _fileTable = string.IsNullOrWhiteSpace(_options.FileTable)
            ? string.Empty : SinkColumns.Oracle(SqlIdentifier.Validate(_options.FileTable));
        TargetId = targetId ?? "oracle";
    }

    public string TargetId { get; }

    private string RawFileTable => _fileTable.Trim('\"');

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey, CancellationToken ct = default)
    {
        await using var connection = new OracleConnection(_connectionString);
        await connection.OpenAsync(ct);
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var fileKeyMode = _fileTable.Length > 0;
        // Schema DDL first: in Oracle a CREATE/ALTER commits implicitly, so
        // it must never run inside the file's data transaction.
        await EnsureSchemaAsync(connection, known, fileKeyMode, ct);
        if (fileKeyMode) _snowflake ??= FileKeyGenerators.Get(
            $"{_connectionString}|{_fileTable}",
            () =>
            {
                using var command = connection.CreateCommand();
                command.CommandText =
                    $"SELECT COALESCE(MAX(FILE_KEY), 0) FROM {_fileTable}";
                return Convert.ToInt64(command.ExecuteScalar(), CultureInfo.InvariantCulture);
            },
            _options.FileKeyNode);

        await using var enumerator = records.GetAsyncEnumerator(ct);
        if (!await enumerator.MoveNextAsync())
            return new DeliveryResultRef(idempotencyKey, TargetId, 0);
        var firstRecord = enumerator.Current;
        var firstSource = SinkColumns.SourceId(firstRecord);
        var firstDate = SinkColumns.CollectionDate(firstRecord);
        var firstTuple = $"{firstSource}\u001f{firstDate}\u001f{firstRecord.Source.Key}";
        if (_options.WriteMode == "replace" && !fileKeyMode)
            throw new InvalidOperationException(
                "same-path replacement requires a configured file table to locate earlier file versions");

        // One explicit local transaction per file. It is committed only after
        // the verification count, and rolled back on any failure, so a failed
        // delivery leaves the target exactly as it was. Without it ODP.NET
        // commits whatever is pending when the connection closes, which made
        // a replace that died mid-file persist its DELETE and part of its
        // INSERTs.
        OracleTransaction? transaction = null;
        async ValueTask<OracleTransaction> TransactionAsync()
        {
            if (transaction is null)
                transaction = (OracleTransaction)await connection.BeginTransactionAsync(ct);
            return transaction;
        }
        async ValueTask CommitAsync()
        {
            if (transaction is null) return;
            await transaction.CommitAsync(ct);
            await transaction.DisposeAsync();
            transaction = null;
        }
        // A column that first appears in a later batch needs an ALTER, which
        // commits implicitly. The rows so far are committed first, so a
        // replace never leaves its delete without the inserts that belong to
        // the same window.
        async ValueTask SettleColumnsAsync(
            IReadOnlyList<(string Name, string? Value)> business)
        {
            if (!business.Any(column => !known.Contains(ColumnKey(column.Name)))) return;
            await CommitAsync();
            await EnsureColumnsAsync(connection, business, known, ct);
        }

        var fileKey = 0L;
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
            await SettleColumnsAsync(business);
            await using var command = BuildWindow(connection, business,
                fileKeyMode, pending, fileKey);
            command.Transaction = await TransactionAsync();
            try
            {
                inserted += await command.ExecuteNonQueryAsync(ct);
            }
            catch (OracleException exception)
            {
                // The generated SQL is the operator's only evidence for a
                // batched failure; surface it next to the Oracle error code.
                throw new InvalidOperationException(
                    "oracle batch failed: " + command.CommandText, exception);
            }
            pending.Clear();
        }

        try
        {
            if (fileKeyMode)
            {
                fileKey = await ResolveFileKeyAsync(
                    connection, await TransactionAsync(), firstRecord, ct);
            }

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
                var business = SinkColumns.Business(record.Values);
                if (_options.WriteMode == "replace" && !replacedFile)
                {
                    await FlushAsync();
                    // Settle this window's columns BEFORE the delete: an ALTER
                    // afterwards would commit the delete on its own.
                    await SettleColumnsAsync(business);
                    replacedFile = true;
                    await using var delete = connection.CreateCommand();
                    delete.CommandText = fileKeyMode
                        ? $"DELETE FROM {_table} WHERE FILE_KEY = :k"
                        : $"DELETE FROM {_table} WHERE SOURCE_ID = :s AND COLLECTION_DATE = :d AND FILE_ID = :f";
                    if (fileKeyMode)
                    {
                        delete.Parameters.Add("k", OracleDbType.Int64).Value = fileKey;
                    }
                    else
                    {
                        delete.Parameters.Add("s", OracleDbType.Varchar2).Value = sourceId;
                        delete.Parameters.Add("d", OracleDbType.Date).Value = ParseDate(date);
                        delete.Parameters.Add("f", OracleDbType.Varchar2).Value = fileId;
                    }
                    delete.Transaction = await TransactionAsync();
                    await delete.ExecuteNonQueryAsync(ct);
                }
                var signature = string.Join('\u001f', business.Select(column => column.Name));
                if (pending.Count > 0 &&
                    (!string.Equals(signature, pendingSignature, StringComparison.Ordinal) ||
                     pending.Count >= BatchSize))
                    await FlushAsync();
                pendingSignature = signature;
                pending.Add(new PendingRow(record, rowNumber, sourceId, date, fileId));
            }
            await FlushAsync();

            if (processed > 0)
            {
                await using var verify = connection.CreateCommand();
                verify.CommandText = fileKeyMode
                    ? $"SELECT COUNT(*) FROM {_table} WHERE FILE_KEY = :k"
                    : $"SELECT COUNT(*) FROM {_table} WHERE SOURCE_ID = :s AND COLLECTION_DATE = :d AND FILE_ID = :f";
                if (fileKeyMode)
                {
                    verify.Parameters.Add("k", OracleDbType.Int64).Value = fileKey;
                }
                else
                {
                    var parts = fileTuple.Split('\u001f');
                    verify.Parameters.Add("s", OracleDbType.Varchar2).Value = parts[0];
                    verify.Parameters.Add("d", OracleDbType.Date).Value = ParseDate(parts[1]);
                    verify.Parameters.Add("f", OracleDbType.Varchar2).Value = parts[2];
                }
                verify.Transaction = await TransactionAsync();
                var stored = Convert.ToInt64(await verify.ExecuteScalarAsync(ct), CultureInfo.InvariantCulture);
                if (stored < processed)
                    throw new InvalidOperationException(
                        $"target verification failed: wrote {processed} rows but found {stored}");
                if (fileKeyMode && first is not null)
                    await UpdateFileRegistryAsync(
                        connection, await TransactionAsync(), first, fileKey, processed, ct);
            }
            await CommitAsync();
        }
        catch
        {
            // Nothing of a failed delivery becomes visible. The token may be
            // the one that was cancelled, so the rollback uses none.
            if (transaction is not null)
            {
                await transaction.RollbackAsync(CancellationToken.None);
                await transaction.DisposeAsync();
                transaction = null;
            }
            throw;
        }
        return new DeliveryResultRef(idempotencyKey, TargetId, inserted);
    }

    public async ValueTask<IReadOnlyDictionary<string, long>> CountFileRowsAsync(
        string sourceId, DateOnly sourceDate, CancellationToken ct = default)
    {
        await using var connection = new OracleConnection(_connectionString);
        await connection.OpenAsync(ct);
        var counts = new Dictionary<string, long>(StringComparer.Ordinal);
        await using var command = connection.CreateCommand();
        command.CommandText = _fileTable.Length > 0
            ? $"SELECT f.FILE_ID, COUNT(d.ROW_NUMBER) FROM {_fileTable} f "
              + $"LEFT JOIN {_table} d ON d.FILE_KEY = f.FILE_KEY "
              + "WHERE f.SOURCE_ID = :s AND f.COLLECTION_DATE = :d GROUP BY f.FILE_ID"
            : $"SELECT FILE_ID, COUNT(*) FROM {_table} "
              + "WHERE SOURCE_ID = :s AND COLLECTION_DATE = :d GROUP BY FILE_ID";
        command.Parameters.Add("s", OracleDbType.Varchar2).Value = sourceId;
        command.Parameters.Add("d", OracleDbType.Date).Value = sourceDate.ToDateTime(TimeOnly.MinValue);
        try
        {
            await using var reader = await command.ExecuteReaderAsync(ct);
            while (await reader.ReadAsync(ct))
                counts[reader.GetString(0)] = Convert.ToInt64(
                    reader.GetValue(1), CultureInfo.InvariantCulture);
        }
        catch (OracleException exception) when (exception.Number == 942)
        {
            // Table or view does not exist: the target has no rows yet.
        }
        return counts;
    }

    private async ValueTask EnsureSchemaAsync(
        OracleConnection connection, HashSet<string> known, bool fileKeyMode,
        CancellationToken ct)
    {
        if (await TableExistsAsync(connection, _rawTable, ct))
        {
            await LoadColumnsAsync(connection, _rawTable, known, ct);
        }
        else
        {
            await using var create = connection.CreateCommand();
            create.CommandText = fileKeyMode
                ? $"CREATE TABLE {_table} (" +
                  "FILE_KEY NUMBER(19) NOT NULL, ROW_NUMBER NUMBER(19) NOT NULL, " +
                  $"PRIMARY KEY (FILE_KEY, ROW_NUMBER))"
                : $"CREATE TABLE {_table} (" +
                  "SOURCE_ID VARCHAR2(100 CHAR) NOT NULL, COLLECTION_DATE DATE NOT NULL, " +
                  "FILE_ID VARCHAR2(400 CHAR) NOT NULL, ROW_NUMBER NUMBER(19) NOT NULL, " +
                  "PRIMARY KEY (SOURCE_ID, COLLECTION_DATE, FILE_ID, ROW_NUMBER))";
            await ExecuteCreatingAsync(create, ct);
        }
        if (known.Contains("RECORDID"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' has the legacy .NET schema; use a new table name or migrate it");
        if (fileKeyMode && known.Contains("SOURCE_ID") && !known.Contains("FILE_KEY"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' uses the four-key skeleton; file_key mode needs a new table");
        if (!fileKeyMode && known.Contains("FILE_KEY") && !known.Contains("SOURCE_ID"))
            throw new InvalidOperationException(
                $"target table '{_rawTable}' uses the file_key skeleton and requires a file table");
        if (!fileKeyMode) return;

        var rawFileTable = RawFileTable;
        if (await TableExistsAsync(connection, rawFileTable, ct))
        {
            var fileColumns = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            await LoadColumnsAsync(connection, rawFileTable, fileColumns, ct);
            foreach (var column in new[]
                     { ("PATH", "VARCHAR2(1000 CHAR)"), ("NAME", "VARCHAR2(400 CHAR)"), ("RECORDS", "NUMBER(10)"), ("HEADER", "VARCHAR2(4000 CHAR)"), ("COLLECTED_AT", "TIMESTAMP"), ("BUSINESS_GROUP", "VARCHAR2(100 CHAR)") })
            {
                if (fileColumns.Contains(column.Item1)) continue;
                await using var alter = connection.CreateCommand();
                alter.CommandText = $"ALTER TABLE {_fileTable} ADD (" +
                                    $"{SinkColumns.Oracle(column.Item1)} {column.Item2})";
                try { await alter.ExecuteNonQueryAsync(ct); }
                catch (OracleException exception) when (exception.Number == 1430) { }
            }
        }
        else
        {
            await using var files = connection.CreateCommand();
            files.CommandText = $"CREATE TABLE {_fileTable} (" +
                                "SOURCE_ID VARCHAR2(100 CHAR) NOT NULL, " +
                                "COLLECTION_DATE DATE NOT NULL, " +
                                "FILE_ID VARCHAR2(400 CHAR) NOT NULL, " +
                                "FILE_KEY NUMBER(19) NOT NULL, " +
                                "PATH VARCHAR2(1000 CHAR), NAME VARCHAR2(400 CHAR), " +
                                "RECORDS NUMBER(10), HEADER VARCHAR2(4000 CHAR), " +
                                "COLLECTED_AT TIMESTAMP, BUSINESS_GROUP VARCHAR2(100 CHAR), " +
                                "PRIMARY KEY (SOURCE_ID, COLLECTION_DATE, FILE_ID))";
            await ExecuteCreatingAsync(files, ct);
            await using var unique = connection.CreateCommand();
            unique.CommandText =
                $"CREATE UNIQUE INDEX {SinkColumns.Oracle(IndexName("IXU", _options.FileTable))} " +
                $"ON {_fileTable} (FILE_KEY)";
            try { await unique.ExecuteNonQueryAsync(ct); }
            catch (OracleException exception) when (exception.Number is 955 or 1408) { }
            await using var byDate = connection.CreateCommand();
            byDate.CommandText =
                $"CREATE INDEX {SinkColumns.Oracle(IndexName("IXD", _options.FileTable))} " +
                $"ON {_fileTable} (COLLECTION_DATE)";
            try { await byDate.ExecuteNonQueryAsync(ct); }
            catch (OracleException exception) when (exception.Number is 955 or 1408) { }
            await using var bySource = connection.CreateCommand();
            bySource.CommandText =
                $"CREATE INDEX {SinkColumns.Oracle(IndexName("IXS", _options.FileTable))} " +
                $"ON {_fileTable} (SOURCE_ID, FILE_KEY)";
            try { await bySource.ExecuteNonQueryAsync(ct); }
            catch (OracleException exception) when (exception.Number is 955 or 1408) { }
        }
    }

    private async ValueTask<long> ResolveFileKeyAsync(
        OracleConnection connection, OracleTransaction transaction,
        RecordEnvelope record, CancellationToken ct)
    {
        var sourceId = SinkColumns.SourceId(record);
        var date = ParseDate(SinkColumns.CollectionDate(record));
        var fileId = record.Source.Key;
        async ValueTask<long?> LookupAsync(CancellationToken token)
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText =
                $"SELECT FILE_KEY FROM {_fileTable} WHERE SOURCE_ID = :s " +
                "AND COLLECTION_DATE = :d AND FILE_ID = :f";
            command.Parameters.Add("s", OracleDbType.Varchar2).Value = sourceId;
            command.Parameters.Add("d", OracleDbType.Date).Value = date;
            command.Parameters.Add("f", OracleDbType.Varchar2).Value = fileId;
            var value = await command.ExecuteScalarAsync(token);
            return value is null or DBNull ? null : Convert.ToInt64(value, CultureInfo.InvariantCulture);
        }
        var existing = await LookupAsync(ct);

        if (_options.WriteMode == "replace")
        {
            var versions = new List<long>();
            await using (var find = connection.CreateCommand())
            {
                find.Transaction = transaction;
                find.CommandText = $"SELECT FILE_KEY FROM {_fileTable} WHERE SOURCE_ID=:s " +
                    "AND COLLECTION_DATE=:d AND PATH=:p AND FILE_KEY IS NOT NULL " +
                    "ORDER BY COLLECTED_AT DESC, FILE_KEY DESC FOR UPDATE";
                find.Parameters.Add("s", OracleDbType.Varchar2).Value = sourceId;
                find.Parameters.Add("d", OracleDbType.Date).Value = date;
                find.Parameters.Add("p", OracleDbType.Varchar2).Value = record.Source.RelativePath;
                await using var reader = await find.ExecuteReaderAsync(ct);
                while (await reader.ReadAsync(ct)) versions.Add(reader.GetInt64(0));
            }
            if (versions.Count > 0)
            {
                var retainedKey = existing ?? versions[0];
                await using (var removeRows = connection.CreateCommand())
                {
                    removeRows.Transaction = transaction;
                    removeRows.CommandText = $"DELETE FROM {_table} WHERE FILE_KEY IN " +
                        $"(SELECT FILE_KEY FROM {_fileTable} WHERE SOURCE_ID=:s " +
                        "AND COLLECTION_DATE=:d AND PATH=:p)";
                    removeRows.Parameters.Add("s", OracleDbType.Varchar2).Value = sourceId;
                    removeRows.Parameters.Add("d", OracleDbType.Date).Value = date;
                    removeRows.Parameters.Add("p", OracleDbType.Varchar2).Value = record.Source.RelativePath;
                    await removeRows.ExecuteNonQueryAsync(ct);
                }
                await using (var removeVersions = connection.CreateCommand())
                {
                    removeVersions.Transaction = transaction;
                    removeVersions.CommandText = $"DELETE FROM {_fileTable} WHERE SOURCE_ID=:s " +
                        "AND COLLECTION_DATE=:d AND PATH=:p AND FILE_KEY<>:k";
                    removeVersions.Parameters.Add("s", OracleDbType.Varchar2).Value = sourceId;
                    removeVersions.Parameters.Add("d", OracleDbType.Date).Value = date;
                    removeVersions.Parameters.Add("p", OracleDbType.Varchar2).Value = record.Source.RelativePath;
                    removeVersions.Parameters.Add("k", OracleDbType.Int64).Value = retainedKey;
                    await removeVersions.ExecuteNonQueryAsync(ct);
                }
                await using (var update = connection.CreateCommand())
                {
                    update.Transaction = transaction;
                    update.CommandText = $"UPDATE {_fileTable} SET FILE_ID=:file, RECORDS=0, HEADER=:header, " +
                        "PATH=:path, NAME=:name, COLLECTED_AT=:collected, BUSINESS_GROUP=:bgroup " +
                        "WHERE FILE_KEY=:key";
                    update.Parameters.Add("file", OracleDbType.Varchar2).Value = fileId;
                    update.Parameters.Add("header", OracleDbType.Varchar2).Value = SinkColumns.FileHeader(record);
                    update.Parameters.Add("path", OracleDbType.Varchar2).Value = record.Source.RelativePath;
                    update.Parameters.Add("name", OracleDbType.Varchar2).Value = Path.GetFileName(record.Source.RelativePath);
                    update.Parameters.Add("collected", OracleDbType.TimeStamp).Value = DateTime.UtcNow;
                    update.Parameters.Add("bgroup", OracleDbType.Varchar2).Value = _options.BusinessGroup;
                    update.Parameters.Add("key", OracleDbType.Int64).Value = retainedKey;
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
                MERGE INTO {_fileTable} t
                USING (SELECT :s AS SOURCE_ID, :d AS COLLECTION_DATE, :f AS FILE_ID,
                              :k AS FILE_KEY, :p AS PATH, :n AS NAME, :h AS HEADER,
                              :c AS COLLECTED_AT, :g AS BUSINESS_GROUP
                       FROM dual) s
                ON (t.SOURCE_ID = s.SOURCE_ID AND t.COLLECTION_DATE = s.COLLECTION_DATE
                    AND t.FILE_ID = s.FILE_ID)
                WHEN NOT MATCHED THEN INSERT
                    (SOURCE_ID, COLLECTION_DATE, FILE_ID, FILE_KEY, PATH, NAME,
                     RECORDS, HEADER, COLLECTED_AT, BUSINESS_GROUP)
                    VALUES (s.SOURCE_ID, s.COLLECTION_DATE, s.FILE_ID, s.FILE_KEY,
                            s.PATH, s.NAME, 0, s.HEADER, s.COLLECTED_AT, s.BUSINESS_GROUP)
                """;
            insert.Parameters.Add("s", OracleDbType.Varchar2).Value = sourceId;
            insert.Parameters.Add("d", OracleDbType.Date).Value = date;
            insert.Parameters.Add("f", OracleDbType.Varchar2).Value = fileId;
            insert.Parameters.Add("k", OracleDbType.Int64).Value = next;
            insert.Parameters.Add("p", OracleDbType.Varchar2).Value = record.Source.RelativePath;
            insert.Parameters.Add("n", OracleDbType.Varchar2).Value =
                Path.GetFileName(record.Source.RelativePath);
            insert.Parameters.Add("h", OracleDbType.Varchar2).Value = SinkColumns.FileHeader(record);
            insert.Parameters.Add("c", OracleDbType.TimeStamp).Value = DateTime.UtcNow;
            insert.Parameters.Add("g", OracleDbType.Varchar2).Value = _options.BusinessGroup;
            await insert.ExecuteNonQueryAsync(ct);
        }
        return await LookupAsync(ct) ?? next;
    }

    private async ValueTask UpdateFileRegistryAsync(
        OracleConnection connection, OracleTransaction transaction, RecordEnvelope record,
        long fileKey, int processed, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = $"UPDATE {_fileTable} SET RECORDS = :records, HEADER = :header, " +
                              "PATH = :path, NAME = :name, COLLECTED_AT = :collected, " +
                              "BUSINESS_GROUP = :bgroup WHERE FILE_KEY = :key";
        command.Parameters.Add("records", OracleDbType.Int32).Value = processed;
        command.Parameters.Add("header", OracleDbType.Varchar2).Value = SinkColumns.FileHeader(record);
        command.Parameters.Add("path", OracleDbType.Varchar2).Value = record.Source.RelativePath;
        command.Parameters.Add("name", OracleDbType.Varchar2).Value =
            Path.GetFileName(record.Source.RelativePath);
        command.Parameters.Add("collected", OracleDbType.TimeStamp).Value = DateTime.UtcNow;
        command.Parameters.Add("bgroup", OracleDbType.Varchar2).Value = _options.BusinessGroup;
        command.Parameters.Add("key", OracleDbType.Int64).Value = fileKey;
        await command.ExecuteNonQueryAsync(ct);
    }

    /// <summary>One batched MERGE per window: append and upsert are replay
    /// safe (WHEN NOT MATCHED / WHEN MATCHED update); replace runs after the
    /// per-file delete, so the plain multi-row INSERT ALL cannot conflict.</summary>
    private OracleCommand BuildWindow(
        OracleConnection connection,
        IReadOnlyList<(string Name, string? Value)> business, bool fileKeyMode,
        IReadOnlyList<PendingRow> rows, long fileKey)
    {
        var columns = fileKeyMode
            ? new List<string> { "FILE_KEY", "ROW_NUMBER" }
            : new List<string> { "SOURCE_ID", "COLLECTION_DATE", "FILE_ID", "ROW_NUMBER" };
        foreach (var column in business) columns.Add(SinkColumns.Oracle(column.Name));
        var selectBranches = new List<string>(rows.Count);
        var insertAll = new List<string>(rows.Count);
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var names = new List<string>(columns.Count);
            if (fileKeyMode)
            {
                names.Add($"f{rowIndex}");
                names.Add($"r{rowIndex}");
            }
            else
            {
                names.Add($"s{rowIndex}");
                names.Add($"d{rowIndex}");
                names.Add($"f{rowIndex}");
                names.Add($"rn{rowIndex}");
            }
            for (var index = 0; index < business.Count; index++)
                names.Add($"c{rowIndex}_{index}");
            selectBranches.Add(
                "SELECT " + string.Join(", ", names.Select((name, position) =>
                    $":{name} AS {columns[position]}")) + " FROM dual");
            insertAll.Add($" INTO {_table} ({string.Join(", ", columns)}) " +
                          $"VALUES ({string.Join(", ", names.Select(name => $":{name}"))})");
        }
        var sourceValues = "(" + string.Join(", ",
            columns.Select(column => $"src.{column}")) + ")";
        var conflict = fileKeyMode
            ? new[] { "FILE_KEY", "ROW_NUMBER" }
            : new[] { "SOURCE_ID", "COLLECTION_DATE", "FILE_ID", "ROW_NUMBER" };
        var command = connection.CreateCommand();
        var notMatched = $"WHEN NOT MATCHED THEN INSERT ({string.Join(", ", columns)}) " +
                         $"VALUES {sourceValues}";
        command.CommandText = _options.WriteMode switch
        {
            "replace" => $"INSERT ALL {string.Join(" ", insertAll)} SELECT 1 FROM dual",
            "upsert" => $"""
                MERGE INTO {_table} t
                USING ({string.Join(" UNION ALL ", selectBranches)}) src
                ON ({string.Join(" AND ", conflict.Select(key =>
                    $"t.{SinkColumns.Oracle(key)} = src.{SinkColumns.Oracle(key)}"))})
                WHEN MATCHED THEN UPDATE SET
                    {string.Join(", ", business.Select(column =>
                        $"{SinkColumns.Oracle(column.Name)} = src.{SinkColumns.Oracle(column.Name)}")
                        .DefaultIfEmpty($"t.{SinkColumns.Oracle("ROW_NUMBER")} = src.{SinkColumns.Oracle("ROW_NUMBER")}"))}
                {notMatched}
                """,
            // Append: matched rows are already-delivered evidence and must
            // stay untouched, so the replay affects zero rows — same contract
            // as ON CONFLICT DO NOTHING on the other engines.
            _ => $"""
                MERGE INTO {_table} t
                USING ({string.Join(" UNION ALL ", selectBranches)}) src
                ON ({string.Join(" AND ", conflict.Select(key =>
                    $"t.{SinkColumns.Oracle(key)} = src.{SinkColumns.Oracle(key)}"))})
                {notMatched}
                """,
        };
        for (var rowIndex = 0; rowIndex < rows.Count; rowIndex++)
        {
            var row = rows[rowIndex];
            if (fileKeyMode)
            {
                command.Parameters.Add($"f{rowIndex}", OracleDbType.Int64).Value = fileKey;
                command.Parameters.Add($"r{rowIndex}", OracleDbType.Int64).Value = row.RowNumber;
            }
            else
            {
                command.Parameters.Add($"s{rowIndex}", OracleDbType.Varchar2).Value = row.SourceId;
                command.Parameters.Add($"d{rowIndex}", OracleDbType.Date).Value = ParseDate(row.Date);
                command.Parameters.Add($"f{rowIndex}", OracleDbType.Varchar2).Value = row.FileId;
                command.Parameters.Add($"rn{rowIndex}", OracleDbType.Int64).Value = row.RowNumber;
            }
            var values = SinkColumns.Business(row.Record.Values);
            for (var index = 0; index < values.Count; index++)
            {
                var configured = _options.ColumnTypes is not null &&
                                 _options.ColumnTypes.TryGetValue(values[index].Name, out var type)
                    ? type : null;
                command.Parameters.Add(
                    $"c{rowIndex}_{index}", OracleDbTypeFor(configured)).Value =
                    SinkColumns.OracleValue(configured, values[index].Value) ?? (object)DBNull.Value;
            }
        }
        return command;
    }

    private async ValueTask EnsureColumnsAsync(
        OracleConnection connection,
        IReadOnlyList<(string Name, string? Value)> business,
        HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            // `known` holds bare uppercase names, the same form
            // USER_TAB_COLUMNS returns. Retrying an ALTER for a column that
            // exists is not harmless: Oracle commits the open transaction
            // before it runs, even when the ALTER then fails.
            if (!known.Add(ColumnKey(column.Name))) continue;
            var configured = _options.ColumnTypes is not null &&
                             _options.ColumnTypes.TryGetValue(column.Name, out var type)
                ? type : null;
            await using var alter = connection.CreateCommand();
            alter.CommandText = $"ALTER TABLE {_table} ADD (" +
                                $"{SinkColumns.Oracle(column.Name)} {SinkColumns.OracleType(configured)})";
            try { await alter.ExecuteNonQueryAsync(ct); }
            catch (OracleException exception) when (exception.Number is 1430 or 955) { }
        }
    }

    private static string ColumnKey(string name) => name.Trim().ToUpperInvariant();

    private static async Task<bool> TableExistsAsync(
        OracleConnection connection, string tableName, CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.CommandText =
            "SELECT COUNT(*) FROM USER_TABLES WHERE TABLE_NAME = :name";
        command.Parameters.Add("name", OracleDbType.Varchar2).Value =
            tableName.Trim('\"').ToUpperInvariant();
        return Convert.ToInt32(await command.ExecuteScalarAsync(ct), CultureInfo.InvariantCulture) > 0;
    }

    private static async Task LoadColumnsAsync(
        OracleConnection connection, string tableName, HashSet<string> known,
        CancellationToken ct)
    {
        await using var command = connection.CreateCommand();
        command.CommandText =
            "SELECT COLUMN_NAME FROM USER_TAB_COLUMNS WHERE TABLE_NAME = :name";
        command.Parameters.Add("name", OracleDbType.Varchar2).Value =
            tableName.Trim('\"').ToUpperInvariant();
        await using var reader = await command.ExecuteReaderAsync(ct);
        while (await reader.ReadAsync(ct)) known.Add(reader.GetString(0));
    }

    private static async Task ExecuteCreatingAsync(
        OracleCommand command, CancellationToken ct)
    {
        try { await command.ExecuteNonQueryAsync(ct); }
        catch (OracleException exception) when (exception.Number == 955) { }
    }

    private static DateTime ParseDate(string date) => DateOnly.ParseExact(
        date, "yyyy-MM-dd", CultureInfo.InvariantCulture).ToDateTime(TimeOnly.MinValue);

    /// <summary>Oracle 11g caps identifiers at 30 characters, so composite
    /// index names use a deterministic hash suffix; the full name keeps the
    /// suffix unique across file tables.</summary>
    private static string IndexName(string prefix, string fullName)
    {
        var bytes = System.Security.Cryptography.SHA256.HashData(
            System.Text.Encoding.UTF8.GetBytes(fullName.ToUpperInvariant()));
        return $"{prefix}_{Convert.ToHexString(bytes)[..8]}";
    }

    private static OracleDbType OracleDbTypeFor(string? type) =>
        SinkColumns.TypeName(type) switch
        {
            "int" or "integer" => OracleDbType.Int32,
            "bigint" => OracleDbType.Int64,
            "float" or "double" or "decimal" => OracleDbType.BinaryDouble,
            "bool" or "boolean" => OracleDbType.Int64,
            "timestamp" or "datetime" => OracleDbType.TimeStamp,
            "date" => OracleDbType.Date,
            _ => OracleDbType.Varchar2,
        };

    private sealed record PendingRow(
        RecordEnvelope Record, long RowNumber, string SourceId, string Date, string FileId);
}
