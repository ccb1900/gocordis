using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;

namespace Industrial.Core;

/// <summary>Go collector snowflake layout: 41-bit millisecond timestamp,
/// 16-bit node, 6-bit sequence. Epoch is 2026-01-01 UTC; the sign bit stays
/// zero so BIGINT/NUMBER(19)/INTEGER all hold the key.</summary>
internal sealed class SnowflakeFileKey
{
    public const long EpochMs = 1767225600000L; // 2026-01-01T00:00:00Z
    private const int NodeBits = 16;
    private const int SequenceBits = 6;
    private const int NodeShift = SequenceBits;
    private const int TimeShift = SequenceBits + NodeBits;
    private const long MaxNode = (1L << NodeBits) - 1;
    private const long MaxSequence = (1L << SequenceBits) - 1;

    private readonly long _node;
    private readonly object _gate = new();
    private long _lastMs;
    private long _sequence;

    public SnowflakeFileKey(int node, long baselineKey)
    {
        _node = node & MaxNode;
        var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - EpochMs;
        // New keys must sort above every key already in the registry.
        _lastMs = Math.Max(now, (baselineKey >> TimeShift) + 1);
    }

    public long Next()
    {
        lock (_gate)
        {
            var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - EpochMs;
            if (now > _lastMs)
            {
                _lastMs = now;
                _sequence = 0;
            }
            else if (_sequence >= MaxSequence)
            {
                // Sequence exhausted (or clock moved backwards): borrow the
                // next millisecond instead of emitting a duplicate key.
                _lastMs++;
                _sequence = 0;
            }
            else
            {
                _sequence++;
            }
            return (_lastMs << TimeShift) | (_node << NodeShift) | _sequence;
        }
    }

    public long Node => _node;

    public static int RandomNode() => RandomNumberGenerator.GetInt32(0, (int)MaxNode + 1);
}

/// <summary>One generator per (connection, file table) inside this process,
/// matching the Go collector's registry-level singleton. A configured node is
/// a registry-level pin; conflicting pins are rejected.</summary>
internal static class FileKeyGenerators
{
    private static readonly ConcurrentDictionary<string, SnowflakeFileKey> Generators = new();
    private static readonly object Gate = new();

    public static SnowflakeFileKey Get(string identity, Func<long> baseline, int configuredNode)
    {
        var key = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(identity)));
        if (Generators.TryGetValue(key, out var existing)) return Check(existing, configuredNode);
        lock (Gate)
        {
            if (Generators.TryGetValue(key, out existing)) return Check(existing, configuredNode);
            var node = configuredNode >= 0 ? configuredNode : SnowflakeFileKey.RandomNode();
            var generator = new SnowflakeFileKey(node, baseline());
            Generators[key] = generator;
            return generator;
        }
    }

    private static SnowflakeFileKey Check(SnowflakeFileKey generator, int configuredNode)
    {
        if (configuredNode >= 0 && (configuredNode & 0xFFFF) != generator.Node)
            throw new InvalidOperationException(
                "fileKeyNode conflicts with the node already used for this file registry");
        return generator;
    }
}
