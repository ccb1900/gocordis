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
public sealed class PostgreSqlRecordSink : IRecordSink
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _rawTable;
    private readonly SinkWriteOptions _options;

    public PostgreSqlRecordSink(string connectionString, string? targetId = null,
        SinkWriteOptions? options = null, string? table = null)
    {
        _connectionString = connectionString;
        _options = options ?? SinkWriteOptions.From(null);
        if (!string.IsNullOrWhiteSpace(_options.FileTable))
            throw new NotSupportedException(
                "file_key mode is implemented for SQLite and SQL Server targets");
        _rawTable = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? table ?? "records" : _options.Table);
        _table = $"\"{_rawTable}\"";
        TargetId = targetId ?? "postgresql";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey, CancellationToken ct = default)
    {
        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        await using var transaction = _options.WriteMode == "replace"
            ? await connection.BeginTransactionAsync(ct)
            : null;
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        await using (var setup = connection.CreateCommand())
        {
            setup.Transaction = transaction;
            setup.CommandText = $"""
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

        var commands = new Dictionary<string, NpgsqlCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = transaction;
        delete.CommandText = $"DELETE FROM {_table} WHERE source_id=@source "
                             + "AND collection_date=@date AND file_id=@file;";
        delete.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text);
        delete.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date);
        delete.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text);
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
                if (_options.WriteMode == "replace" && !replacedFile)
                {
                    replacedFile = true;
                    delete.Parameters["@source"].Value = sourceId;
                    delete.Parameters["@date"].Value = DateOnly.ParseExact(date, "yyyy-MM-dd", CultureInfo.InvariantCulture);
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
                command.Parameters["@date"].Value = DateOnly.ParseExact(date, "yyyy-MM-dd", CultureInfo.InvariantCulture);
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
                verify.Transaction = transaction;
                verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE source_id=@source "
                                     + "AND collection_date=@date AND file_id=@file;";
                verify.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text).Value = parts[0];
                verify.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date).Value = DateOnly.ParseExact(parts[1], "yyyy-MM-dd", CultureInfo.InvariantCulture);
                verify.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text).Value = parts[2];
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

    private NpgsqlCommand BuildInsert(NpgsqlConnection connection,
        NpgsqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business)
    {
        var columns = new List<string> { "source_id", "collection_date", "file_id", "row_number" };
        var values = new List<string> { "@source", "@date", "@file", "@row" };
        for (var index = 0; index < business.Count; index++)
        {
            columns.Add(SinkColumns.PostgreSql(business[index].Name));
            values.Add($"@c{index}");
        }
        var sql = $"INSERT INTO {_table}({string.Join(",", columns)}) "
                  + $"VALUES ({string.Join(",", values)})";
        sql += _options.WriteMode switch
        {
            "upsert" => " ON CONFLICT (source_id, collection_date, file_id, row_number) DO UPDATE SET "
                        + string.Join(",", business.Select(column =>
                            $"{SinkColumns.PostgreSql(column.Name)} = EXCLUDED.{SinkColumns.PostgreSql(column.Name)}").DefaultIfEmpty("source_id = EXCLUDED.source_id")),
            "replace" => string.Empty,
            _ => " ON CONFLICT (source_id, collection_date, file_id, row_number) DO NOTHING",
        };
        var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        command.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text);
        command.Parameters.Add("@date", NpgsqlTypes.NpgsqlDbType.Date);
        command.Parameters.Add("@file", NpgsqlTypes.NpgsqlDbType.Text);
        command.Parameters.Add("@row", NpgsqlTypes.NpgsqlDbType.Bigint);
        for (var index = 0; index < business.Count; index++)
            command.Parameters.Add($"@c{index}", NpgsqlTypes.NpgsqlDbType.Text);
        return command;
    }

    private async ValueTask EnsureColumnsAsync(NpgsqlConnection connection,
        NpgsqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business, HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = transaction;
            alter.CommandText = $"ALTER TABLE {_table} ADD COLUMN IF NOT EXISTS "
                                + $"{SinkColumns.PostgreSql(column.Name)} text;";
            await alter.ExecuteNonQueryAsync(ct);
        }
    }
}

/// <summary>MySQL target with the Go collector backbone:
/// source_id / collection_date / file_id / row_number plus mapped columns.</summary>
public sealed class MySqlRecordSink : IRecordSink
{
    private readonly string _connectionString;
    private readonly string _table;
    private readonly string _rawTable;
    private readonly SinkWriteOptions _options;

    public MySqlRecordSink(string connectionString, string? targetId = null,
        SinkWriteOptions? options = null, string? table = null)
    {
        _connectionString = connectionString;
        _options = options ?? SinkWriteOptions.From(null);
        if (!string.IsNullOrWhiteSpace(_options.FileTable))
            throw new NotSupportedException(
                "file_key mode is implemented for SQLite and SQL Server targets");
        _rawTable = SqlIdentifier.Validate(
            string.IsNullOrWhiteSpace(_options.Table) ? table ?? "records" : _options.Table);
        _table = $"`{_rawTable}`";
        TargetId = targetId ?? "mysql";
    }

    public string TargetId { get; }

    public async ValueTask<DeliveryResultRef> WriteAsync(
        string collectionFileId, IAsyncEnumerable<RecordEnvelope> records,
        string idempotencyKey, CancellationToken ct = default)
    {
        await using var connection = new MySqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        await using var transaction = _options.WriteMode == "replace"
            ? await connection.BeginTransactionAsync(ct)
            : null;
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        await using (var setup = connection.CreateCommand())
        {
            setup.Transaction = transaction;
            setup.CommandText = $"""
                CREATE TABLE IF NOT EXISTS {_table} (
                    source_id VARCHAR(100) NOT NULL,
                    collection_date DATE NOT NULL,
                    file_id VARCHAR(400) NOT NULL,
                    row_number BIGINT NOT NULL,
                    PRIMARY KEY (source_id, collection_date, file_id, row_number));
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

        var commands = new Dictionary<string, MySqlCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = transaction;
        delete.CommandText = $"DELETE FROM {_table} WHERE source_id=@source "
                             + "AND collection_date=@date AND file_id=@file;";
        delete.Parameters.Add("@source", MySqlDbType.VarChar, 100);
        delete.Parameters.Add("@date", MySqlDbType.Date);
        delete.Parameters.Add("@file", MySqlDbType.VarChar, 400);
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
                if (_options.WriteMode == "replace" && !replacedFile)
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
                verify.Transaction = transaction;
                verify.CommandText = $"SELECT COUNT(*) FROM {_table} WHERE source_id=@source "
                                     + "AND collection_date=@date AND file_id=@file;";
                verify.Parameters.Add("@source", MySqlDbType.VarChar, 100).Value = parts[0];
                verify.Parameters.Add("@date", MySqlDbType.Date).Value = parts[1];
                verify.Parameters.Add("@file", MySqlDbType.VarChar, 400).Value = parts[2];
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

    private MySqlCommand BuildInsert(MySqlConnection connection, MySqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business)
    {
        var columns = new List<string> { "source_id", "collection_date", "file_id", "row_number" };
        var values = new List<string> { "@source", "@date", "@file", "@row" };
        for (var index = 0; index < business.Count; index++)
        {
            columns.Add(SinkColumns.MySql(business[index].Name));
            values.Add($"@c{index}");
        }
        var sql = _options.WriteMode switch
        {
            "upsert" => $"INSERT INTO {_table}({string.Join(",", columns)}) "
                        + $"VALUES ({string.Join(",", values)}) ON DUPLICATE KEY UPDATE "
                        + string.Join(",", business.Select(column =>
                            $"{SinkColumns.MySql(column.Name)} = VALUES({SinkColumns.MySql(column.Name)})").DefaultIfEmpty("source_id = VALUES(source_id)")) + ";",
            "replace" => $"INSERT INTO {_table}({string.Join(",", columns)}) "
                         + $"VALUES ({string.Join(",", values)});",
            _ => $"INSERT IGNORE INTO {_table}({string.Join(",", columns)}) "
                 + $"VALUES ({string.Join(",", values)});",
        };
        var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        command.Parameters.Add("@source", MySqlDbType.VarChar, 100);
        command.Parameters.Add("@date", MySqlDbType.Date);
        command.Parameters.Add("@file", MySqlDbType.VarChar, 400);
        command.Parameters.Add("@row", MySqlDbType.Int64);
        for (var index = 0; index < business.Count; index++)
            command.Parameters.Add($"@c{index}", MySqlDbType.LongText);
        return command;
    }

    private async ValueTask EnsureColumnsAsync(MySqlConnection connection,
        MySqlTransaction? transaction, IReadOnlyList<(string Name, string? Value)> business,
        HashSet<string> known, CancellationToken ct)
    {
        foreach (var column in business)
        {
            if (!known.Add(column.Name)) continue;
            await using var alter = connection.CreateCommand();
            alter.Transaction = transaction;
            alter.CommandText = $"ALTER TABLE {_table} ADD COLUMN "
                                + $"{SinkColumns.MySql(column.Name)} LONGTEXT NULL;";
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

    public async ValueTask<IReadOnlyList<DiscoveredFile>> DiscoverAsync(
        string resourceId, SourceDateRange range, FileProfileDefinition? profile,
        IReadOnlySet<DateOnly>? businessDates, CancellationToken ct = default)
    {
        var resource = await _resources.GetAsync(resourceId, ct)
                       ?? throw new InvalidOperationException($"resource '{resourceId}' not found");
        var root = resource.Configuration.TryGetValue("root", out var value) ? value?.ToString() : null;
        if (string.Equals(resource.Type, "ftp", StringComparison.OrdinalIgnoreCase))
        {
            if (_ftp is null) throw new InvalidOperationException("FTP source requires a credential vault");
            return await _ftp.DiscoverAsync(resourceId, range, profile, businessDates, ct);
        }
        if (!string.IsNullOrWhiteSpace(root) && root.StartsWith(@"\\", StringComparison.Ordinal))
        {
            if (_unc is null)
            {
                throw new PlatformNotSupportedException("UNC sources require a Windows host");
            }

            return await _unc.DiscoverAsync(resourceId, range, profile, businessDates, ct);
        }

        return await _local.DiscoverAsync(resourceId, range, profile, businessDates, ct);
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
