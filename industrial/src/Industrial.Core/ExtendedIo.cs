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
            yield return new RecordEnvelope(values, file.Identity, file.SourceDate);
            row++;
        }
    }
}

/// <summary>PostgreSQL target with record_id primary key. Write mode and
/// business key come from the shared SinkWriteOptions contract.</summary>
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
        _rawTable = SqlIdentifier.Validate(table ?? "industrial_records");
        _table = $"\"{_rawTable}\"";
        TargetId = targetId ?? "postgresql";
        _options = options ?? SinkWriteOptions.From(null);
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
                    record_id text PRIMARY KEY, source_identity text NOT NULL,
                    record_time timestamptz NOT NULL);
                """;
            await setup.ExecuteNonQueryAsync(ct);
        }
        await using (var payload = connection.CreateCommand())
        {
            payload.Transaction = transaction;
            payload.CommandText = "SELECT 1 FROM information_schema.columns "
                                  + "WHERE table_schema = current_schema() AND table_name = @table "
                                  + "AND column_name = 'payload'";
            payload.Parameters.AddWithValue("@table", _rawTable);
            if (await payload.ExecuteScalarAsync(ct) is not null)
            {
                await using var nullable = connection.CreateCommand();
                nullable.Transaction = transaction;
                nullable.CommandText = $"ALTER TABLE {_table} ALTER COLUMN payload DROP NOT NULL;";
                await nullable.ExecuteNonQueryAsync(ct);
            }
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

        var commands = new Dictionary<string, NpgsqlCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = transaction;
        delete.CommandText = $"DELETE FROM {_table} WHERE source_identity = @source;";
        delete.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text);
        var replacedSources = new HashSet<string>(StringComparer.Ordinal);
        var count = 0;
        var pending = 0;
        var pendingIds = new HashSet<string>(StringComparer.Ordinal);
        const int batchSize = 500;
        try
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                var id = _options.ResolveId(record);
                if (!pendingIds.Add(id)) continue;
                if (_options.WriteMode == "replace" && replacedSources.Add(record.Source.Key))
                {
                    delete.Parameters["@source"].Value = record.Source.Key;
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
                command.Parameters["@id"].Value = id;
                command.Parameters["@source"].Value = record.Source.Key;
                command.Parameters["@time"].Value = record.RecordTime;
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

    private NpgsqlCommand BuildInsert(NpgsqlConnection connection,
        NpgsqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business)
    {
        var columns = new List<string> { "record_id", "source_identity", "record_time" };
        var values = new List<string> { "@id", "@source", "@time" };
        for (var index = 0; index < business.Count; index++)
        {
            columns.Add(SinkColumns.PostgreSql(business[index].Name));
            values.Add($"@c{index}");
        }
        var sql = $"INSERT INTO {_table}({string.Join(",", columns)}) "
                  + $"VALUES ({string.Join(",", values)})";
        sql += _options.WriteMode switch
        {
            "upsert" => " ON CONFLICT (record_id) DO UPDATE SET "
                        + string.Join(",", new[]
                        {
                            "source_identity = EXCLUDED.source_identity",
                            "record_time = EXCLUDED.record_time",
                        }.Concat(business.Select(column =>
                            $"{SinkColumns.PostgreSql(column.Name)} = EXCLUDED.{SinkColumns.PostgreSql(column.Name)}"))),
            "replace" => string.Empty,
            _ => " ON CONFLICT (record_id) DO NOTHING",
        };
        var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        command.Parameters.Add("@id", NpgsqlTypes.NpgsqlDbType.Text);
        command.Parameters.Add("@source", NpgsqlTypes.NpgsqlDbType.Text);
        command.Parameters.Add("@time", NpgsqlTypes.NpgsqlDbType.TimestampTz);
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

    private async ValueTask VerifyAsync(NpgsqlConnection connection,
        NpgsqlTransaction? transaction, HashSet<string> ids, CancellationToken ct)
    {
        if (ids.Count == 0) return;
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        var parameters = new List<string>();
        var index = 0;
        foreach (var id in ids)
        {
            parameters.Add($"@v{index}");
            command.Parameters.Add($"@v{index}", NpgsqlTypes.NpgsqlDbType.Text).Value = id;
            index++;
        }
        command.CommandText = $"SELECT COUNT(*) FROM {_table} "
                              + $"WHERE record_id IN ({string.Join(",", parameters)})";
        var stored = Convert.ToInt32(await command.ExecuteScalarAsync(ct));
        if (stored != ids.Count)
            throw new InvalidOperationException(
                $"target verification failed: wrote {ids.Count} rows but found {stored}");
    }
}

/// <summary>MySQL target. Write mode and business key follow the same contract
/// as SQL Server and PostgreSQL.</summary>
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
        _rawTable = SqlIdentifier.Validate(table ?? "industrial_records");
        _table = $"`{_rawTable}`";
        TargetId = targetId ?? "mysql";
        _options = options ?? SinkWriteOptions.From(null);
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
                    record_id VARCHAR(256) PRIMARY KEY, source_identity VARCHAR(512) NOT NULL,
                    record_time DATETIME(6) NOT NULL);
                """;
            await setup.ExecuteNonQueryAsync(ct);
        }
        await using (var payload = connection.CreateCommand())
        {
            payload.Transaction = transaction;
            payload.CommandText = "SELECT 1 FROM information_schema.COLUMNS "
                                  + "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = @table "
                                  + "AND COLUMN_NAME = 'payload'";
            payload.Parameters.AddWithValue("@table", _rawTable);
            if (await payload.ExecuteScalarAsync(ct) is not null)
            {
                await using var nullable = connection.CreateCommand();
                nullable.Transaction = transaction;
                nullable.CommandText = $"ALTER TABLE {_table} MODIFY COLUMN payload JSON NULL;";
                await nullable.ExecuteNonQueryAsync(ct);
            }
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

        var commands = new Dictionary<string, MySqlCommand>(StringComparer.Ordinal);
        await using var delete = connection.CreateCommand();
        delete.Transaction = transaction;
        delete.CommandText = $"DELETE FROM {_table} WHERE source_identity = @source;";
        delete.Parameters.Add("@source", MySqlDbType.VarChar, 512);
        var replacedSources = new HashSet<string>(StringComparer.Ordinal);
        var count = 0;
        var pending = 0;
        var pendingIds = new HashSet<string>(StringComparer.Ordinal);
        const int batchSize = 500;
        try
        {
            await foreach (var record in records.WithCancellation(ct))
            {
                var id = _options.ResolveId(record);
                if (!pendingIds.Add(id)) continue;
                if (_options.WriteMode == "replace" && replacedSources.Add(record.Source.Key))
                {
                    delete.Parameters["@source"].Value = record.Source.Key;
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
                command.Parameters["@id"].Value = id;
                command.Parameters["@source"].Value = record.Source.Key;
                command.Parameters["@time"].Value = record.RecordTime.UtcDateTime;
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

    private MySqlCommand BuildInsert(MySqlConnection connection, MySqlTransaction? transaction,
        IReadOnlyList<(string Name, string? Value)> business)
    {
        var columns = new List<string> { "record_id", "source_identity", "record_time" };
        var values = new List<string> { "@id", "@source", "@time" };
        for (var index = 0; index < business.Count; index++)
        {
            columns.Add(SinkColumns.MySql(business[index].Name));
            values.Add($"@c{index}");
        }
        var sql = _options.WriteMode switch
        {
            "upsert" => $"INSERT INTO {_table}({string.Join(",", columns)}) "
                        + $"VALUES ({string.Join(",", values)}) ON DUPLICATE KEY UPDATE "
                        + string.Join(",", new[]
                        {
                            "source_identity = VALUES(source_identity)",
                            "record_time = VALUES(record_time)",
                        }.Concat(business.Select(column =>
                            $"{SinkColumns.MySql(column.Name)} = VALUES({SinkColumns.MySql(column.Name)})"))) + ";",
            "replace" => $"INSERT INTO {_table}({string.Join(",", columns)}) "
                         + $"VALUES ({string.Join(",", values)});",
            _ => $"INSERT IGNORE INTO {_table}({string.Join(",", columns)}) "
                 + $"VALUES ({string.Join(",", values)});",
        };
        var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        command.Parameters.Add("@id", MySqlDbType.VarChar, 256);
        command.Parameters.Add("@source", MySqlDbType.VarChar, 512);
        command.Parameters.Add("@time", MySqlDbType.DateTime);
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
                // Another writer added this column between our scan and ALTER.
            }
        }
    }

    private async ValueTask VerifyAsync(MySqlConnection connection, MySqlTransaction? transaction,
        HashSet<string> ids, CancellationToken ct)
    {
        if (ids.Count == 0) return;
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        var parameters = new List<string>();
        var index = 0;
        foreach (var id in ids)
        {
            parameters.Add($"@v{index}");
            command.Parameters.Add($"@v{index}", MySqlDbType.VarChar, 256).Value = id;
            index++;
        }
        command.CommandText = $"SELECT COUNT(*) FROM {_table} "
                              + $"WHERE record_id IN ({string.Join(",", parameters)})";
        var stored = Convert.ToInt32(await command.ExecuteScalarAsync(ct));
        if (stored != ids.Count)
            throw new InvalidOperationException(
                $"target verification failed: wrote {ids.Count} rows but found {stored}");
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
