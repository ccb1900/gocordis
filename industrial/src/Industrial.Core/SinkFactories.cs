using System.Text.Json;
using Industrial.Contracts;
using Industrial.Persistence;

namespace Industrial.Core;

/// <summary>Reads resource configuration and the vault once, at sink creation.
/// Node configuration only carries a resource id; the secret is never copied
/// into workflow JSON, UI payloads or the ledger.</summary>
internal static class ResourceConnection
{
    public static string? Value(ResourceDefinition resource, params string[] keys)
    {
        foreach (var key in keys)
        {
            foreach (var pair in resource.Configuration)
            {
                if (string.Equals(pair.Key, key, StringComparison.OrdinalIgnoreCase) &&
                    !string.IsNullOrWhiteSpace(pair.Value?.ToString()))
                {
                    return pair.Value!.ToString();
                }
            }
        }
        return null;
    }

    public static async ValueTask<(string User, string Password)> CredentialsAsync(
        ResourceDefinition resource, ICredentialVault vault, CancellationToken ct)
    {
        if (resource.CredentialId is null)
        {
            return (string.Empty, string.Empty);
        }
        var secret = await vault.RevealAsync(resource.CredentialId, ct);
        if (string.IsNullOrWhiteSpace(secret)) return (string.Empty, string.Empty);
        if (secret.TrimStart().StartsWith('{'))
        {
            using var document = JsonDocument.Parse(secret);
            var root = document.RootElement;
            string Pick(params string[] keys) => keys
                .Select(key => root.TryGetProperty(key, out var value) ? value.GetString() : null)
                .FirstOrDefault(value => !string.IsNullOrWhiteSpace(value)) ?? string.Empty;
            return (Pick("username", "user", "uid"), Pick("password", "pwd"));
        }
        var split = secret.IndexOf(':');
        return split < 0
            ? (string.Empty, secret)
            : (secret[..split], secret[(split + 1)..]);
    }

    public static string Require(ResourceDefinition resource, params string[] keys) =>
        Value(resource, keys) ?? throw new InvalidOperationException(
            $"resource '{resource.Id}' is missing required configuration '{string.Join("/", keys)}'");

    /// <summary>Node configuration can override the per-format table chosen by
    /// the file profile; the resource remains the fallback for direct runs.</summary>
    public static SinkWriteOptions SinkOptions(ResourceDefinition resource,
        IReadOnlyDictionary<string, object?>? nodeConfig)
    {
        var options = SinkWriteOptions.From(nodeConfig);
        var table = Option(nodeConfig, "table") ?? Value(resource, "table") ?? options.Table;
        var fileTable = Option(nodeConfig, "fileTable") ?? Value(resource, "fileTable") ?? options.FileTable;
        var fileKeyNode = options.FileKeyNode;
        if (int.TryParse(Option(nodeConfig, "fileKeyNode") ?? Value(resource, "fileKeyNode"),
                out var parsedNode))
            fileKeyNode = parsedNode;
        return options with
        {
            Table = table, FileTable = fileTable, FileKeyNode = fileKeyNode,
        };
    }

    private static string? Option(IReadOnlyDictionary<string, object?>? config, string key)
    {
        if (config is null) return null;
        foreach (var pair in config)
            if (string.Equals(pair.Key, key, StringComparison.OrdinalIgnoreCase) &&
                !string.IsNullOrWhiteSpace(pair.Value?.ToString()))
                return pair.Value!.ToString();
        return null;
    }
}

public sealed class SqlServerSinkFactory : IRecordSinkFactory
{
    public string ResourceType => "sqlserver";

    /// <summary>Pure resolution of a SQL Server Resource and its credential.
    /// Exposed so a test can prove the secret comes from the vault, not from
    /// workflow JSON, without needing a live SQL Server.</summary>
    public static async ValueTask<string> BuildConnectionStringAsync(
        ResourceDefinition resource, ICredentialVault vault, CancellationToken ct = default)
    {
        var (user, password) = await ResourceConnection.CredentialsAsync(resource, vault, ct);
        var server = ResourceConnection.Require(resource, "server", "host", "dataSource", "data_source");
        var database = ResourceConnection.Require(resource, "database", "initialCatalog", "initial_catalog");
        return new Microsoft.Data.SqlClient.SqlConnectionStringBuilder
        {
            DataSource = server,
            InitialCatalog = database,
            UserID = user,
            Password = password,
            TrustServerCertificate = true,
        }.ConnectionString;
    }

    public async ValueTask<IRecordSink> CreateAsync(
        ResourceDefinition resource, ICredentialVault vault,
        IReadOnlyDictionary<string, object?>? nodeConfig = null, CancellationToken ct = default)
    {
        var options = ResourceConnection.SinkOptions(resource, nodeConfig);
        var table = string.IsNullOrWhiteSpace(options.Table) ? "records" : options.Table;
        var connectionString = await BuildConnectionStringAsync(resource, vault, ct);
        return new SqlServerRecordSink(connectionString, table, resource.Id,
            options.WriteMode, options);
    }
}

public sealed class PostgreSqlSinkFactory : IRecordSinkFactory
{
    public string ResourceType => "postgresql";

    public static async ValueTask<string> BuildConnectionStringAsync(
        ResourceDefinition resource, ICredentialVault vault, CancellationToken ct = default)
    {
        var (user, password) = await ResourceConnection.CredentialsAsync(resource, vault, ct);
        var host = ResourceConnection.Require(resource, "host", "server");
        var database = ResourceConnection.Require(resource, "database");
        var builder = new Npgsql.NpgsqlConnectionStringBuilder
        {
            Host = host, Database = database, Username = user, Password = password,
        };
        if (ResourceConnection.Value(resource, "port") is { } configuredPort)
            builder.Port = int.Parse(configuredPort);
        return builder.ConnectionString;
    }

    public async ValueTask<IRecordSink> CreateAsync(
        ResourceDefinition resource, ICredentialVault vault,
        IReadOnlyDictionary<string, object?>? nodeConfig = null, CancellationToken ct = default)
    {
        var options = ResourceConnection.SinkOptions(resource, nodeConfig);
        return new PostgreSqlRecordSink(
            await BuildConnectionStringAsync(resource, vault, ct), resource.Id,
            options, string.IsNullOrWhiteSpace(options.Table) ? "records" : options.Table);
    }
}

public sealed class MySqlSinkFactory : IRecordSinkFactory
{
    public string ResourceType => "mysql";

    public static async ValueTask<string> BuildConnectionStringAsync(
        ResourceDefinition resource, ICredentialVault vault, CancellationToken ct = default)
    {
        var (user, password) = await ResourceConnection.CredentialsAsync(resource, vault, ct);
        var host = ResourceConnection.Require(resource, "host", "server");
        var database = ResourceConnection.Require(resource, "database");
        var builder = new MySqlConnector.MySqlConnectionStringBuilder
        {
            Server = host, Database = database, UserID = user, Password = password,
        };
        if (ResourceConnection.Value(resource, "port") is { } configuredPort)
            builder.Port = uint.Parse(configuredPort);
        return builder.ConnectionString;
    }

    public async ValueTask<IRecordSink> CreateAsync(
        ResourceDefinition resource, ICredentialVault vault,
        IReadOnlyDictionary<string, object?>? nodeConfig = null, CancellationToken ct = default)
    {
        var options = ResourceConnection.SinkOptions(resource, nodeConfig);
        return new MySqlRecordSink(
            await BuildConnectionStringAsync(resource, vault, ct), resource.Id,
            options, string.IsNullOrWhiteSpace(options.Table) ? "records" : options.Table);
    }
}

public sealed class OracleSinkFactory : IRecordSinkFactory
{
    public string ResourceType => "oracle";

    public static async ValueTask<string> BuildConnectionStringAsync(
        ResourceDefinition resource, ICredentialVault vault, CancellationToken ct = default)
    {
        var (user, password) = await ResourceConnection.CredentialsAsync(resource, vault, ct);
        var host = ResourceConnection.Require(resource, "host", "server");
        var service = ResourceConnection.Require(resource, "service", "database");
        var builder = new Oracle.ManagedDataAccess.Client.OracleConnectionStringBuilder
        {
            DataSource = host.Contains('/', StringComparison.Ordinal)
                ? host
                : $"{host}:{ResourceConnection.Value(resource, "port") ?? "1521"}/{service}",
            UserID = user,
            Password = password,
        };
        return builder.ConnectionString;
    }

    public async ValueTask<IRecordSink> CreateAsync(
        ResourceDefinition resource, ICredentialVault vault,
        IReadOnlyDictionary<string, object?>? nodeConfig = null, CancellationToken ct = default)
    {
        var options = ResourceConnection.SinkOptions(resource, nodeConfig);
        return new OracleRecordSink(
            await BuildConnectionStringAsync(resource, vault, ct), resource.Id,
            options, string.IsNullOrWhiteSpace(options.Table) ? "records" : options.Table);
    }
}

public sealed class SqliteSinkFactory(Func<string> fallback) : IRecordSinkFactory
{
    public string ResourceType => "sqlite";

    public ValueTask<IRecordSink> CreateAsync(
        ResourceDefinition resource, ICredentialVault vault,
        IReadOnlyDictionary<string, object?>? nodeConfig = null, CancellationToken ct = default)
    {
        var database = ResourceConnection.Value(resource, "database", "path");
        var path = string.IsNullOrWhiteSpace(database) ? fallback() : database;
        return ValueTask.FromResult<IRecordSink>(new SqliteRecordSink(
            path, resource.Id, ResourceConnection.SinkOptions(resource, nodeConfig)));
    }
}

/// <summary>Archive is a separate capability (IArchiveSink): the coordinator
/// archives the DiscoveredFile itself, so no record-to-file adapter is needed.</summary>
