using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Runtime.CompilerServices;
using System.Runtime.ExceptionServices;
using System.Threading.Channels;
using System.Security.Cryptography;
using System.Text;
using Elsa.Extensions;
using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Cronos;
using Elsa.Workflows;
using Elsa.Workflows.Activities;
using Elsa.Workflows.Activities.Flowchart.Activities;
using Elsa.Workflows.Activities.Flowchart.Attributes;
using Elsa.Workflows.Activities.Flowchart.Models;
using Elsa.Workflows.Management;
using Elsa.Workflows.Models;
using Elsa.Persistence.EFCore.Extensions;
using Elsa.Persistence.EFCore.Modules.Management;
using Elsa.Persistence.EFCore.Modules.Runtime;
using Industrial.Contracts;
using Industrial.Core;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileSystemGlobbing;

namespace Industrial.Elsa;

/// <summary>Partitions one input stream into per-source stage datasets with
/// bounded backpressure. Extracted so failure/cancellation behaviour is
/// independently testable without a full Elsa run.</summary>

public static class SinkRecordPartitioner
{
    public const int Capacity = 128;

    public static async ValueTask<Dictionary<string, DatasetRef>> PartitionAsync(
        IAsyncEnumerable<RecordEnvelope> records,
        Func<string, IAsyncEnumerable<RecordEnvelope>, CancellationToken, ValueTask<DatasetRef>> spool,
        CancellationToken ct = default)
    {
        using var linked = CancellationTokenSource.CreateLinkedTokenSource(ct);
        var partitions = new Dictionary<string, (Channel<RecordEnvelope> Channel, Task<DatasetRef> Spool)>
            (StringComparer.Ordinal);
        var datasets = new Dictionary<string, DatasetRef>(StringComparer.Ordinal);
        Exception? primary = null;
        var consumerFailed = false;
        try
        {
            await foreach (var record in records.WithCancellation(linked.Token))
            {
                // A dead consumer must be observed BEFORE writing: otherwise a
                // full bounded channel would block the producer forever.
                var faults = partitions.Where(pair => pair.Value.Spool.IsFaulted)
                    .Select(pair => pair.Value.Spool.Exception ?? new Exception("spool failed"))
                    .ToArray();
                if (faults.Length > 0)
                {
                    consumerFailed = true;
                    primary = new AggregateException("sink partition spooling failed", faults);
                    linked.Cancel();
                    break;
                }
                if (!partitions.TryGetValue(record.Source.Key, out var partition))
                {
                    var channel = Channel.CreateBounded<RecordEnvelope>(new BoundedChannelOptions(Capacity)
                    {
                        FullMode = BoundedChannelFullMode.Wait,
                        SingleReader = true,
                        SingleWriter = true,
                    });
                    Task<DatasetRef> spoolTask;
                    try
                    {
                        spoolTask = spool(record.Source.Key, Drain(channel.Reader, linked.Token),
                            linked.Token).AsTask();
                    }
                    catch (Exception ex)
                    {
                        spoolTask = Task.FromException<DatasetRef>(ex);
                    }
                    partition = (channel, spoolTask);
                    partitions.Add(record.Source.Key, partition);
                }
                // Race-free failure propagation: wait for EITHER the bounded
                // write to complete OR the consumer to finish/fail. A consumer
                // that dies while the producer is blocked on a full channel is
                // therefore observed immediately.
                var write = partition.Channel.Writer.WriteAsync(record, linked.Token).AsTask();
                var winner = await Task.WhenAny(write, partition.Spool);
                if (!ReferenceEquals(winner, write))
                {
                    consumerFailed = true;
                    primary = new AggregateException("sink partition spooling failed",
                        partition.Spool.Exception
                        ?? new Exception("spool completed before its input was fully written"));
                    linked.Cancel();
                    break;
                }
                await write;
            }
        }
        catch (Exception ex)
        {
            primary ??= ex;
        }

        foreach (var partition in partitions.Values) partition.Channel.Writer.TryComplete();
        List<Exception>? failures = null;
        foreach (var pair in partitions)
        {
            try { datasets[pair.Key] = await pair.Value.Spool; }
            catch (Exception ex)
            {
                if (ex is OperationCanceledException && linked.IsCancellationRequested) continue;
                failures ??= [];
                failures.Add(ex);
            }
        }
        if (primary is AggregateException) throw primary;
        if (failures is not null)
            throw new AggregateException("sink partition spooling failed", failures);
        if (primary is not null)
        {
            if (consumerFailed && primary is OperationCanceledException)
                throw new AggregateException("sink partition spooling failed", primary);
            throw primary;
        }
        return datasets;
    }

    private static async IAsyncEnumerable<RecordEnvelope> Drain(
        ChannelReader<RecordEnvelope> reader,
        [EnumeratorCancellation] CancellationToken token)
    {
        await foreach (var record in reader.ReadAllAsync(token).WithCancellation(token))
            yield return record;
    }
}
