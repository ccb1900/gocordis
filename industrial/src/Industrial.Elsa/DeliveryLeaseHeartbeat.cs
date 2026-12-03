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

/// <summary>One time-based lease heartbeat for a single delivery claim. The
/// renew delegate is the ledger's own fenced RenewDeliveryLeaseAsync, so no
/// second ledger or recovery mechanism is introduced. A failed renewal cancels
/// the operation's token and is surfaced as the delivery failure; caller
/// cancellation still propagates as cancellation.</summary>
public static class DeliveryLeaseHeartbeat
{
    public static async ValueTask<T> RunAsync<T>(
        string deliveryId,
        Func<CancellationToken, ValueTask<T>> operation,
        Func<CancellationToken, ValueTask<bool>> renew,
        TimeSpan interval,
        CancellationToken ct = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(deliveryId);
        ArgumentNullException.ThrowIfNull(operation);
        ArgumentNullException.ThrowIfNull(renew);
        if (interval <= TimeSpan.Zero)
            throw new ArgumentOutOfRangeException(nameof(interval));

        using var linked = CancellationTokenSource.CreateLinkedTokenSource(ct);
        var heartbeatError = new TaskCompletionSource<Exception?>(
            TaskCreationOptions.RunContinuationsAsynchronously);

        async Task HeartbeatAsync()
        {
            try
            {
                while (true)
                {
                    await Task.Delay(interval, linked.Token);
                    if (!await renew(linked.Token))
                        throw new InvalidOperationException(
                            $"delivery '{deliveryId}' lost its lease during delivery; operation aborted");
                }
            }
            catch (OperationCanceledException) when (linked.IsCancellationRequested)
            {
                // Normal shutdown: the operation finished or the caller cancelled.
            }
            catch (Exception ex)
            {
                heartbeatError.TrySetResult(ex);
                await linked.CancelAsync();
            }
        }

        var loop = HeartbeatAsync();
        Exception? operationError = null;
        T result = default!;
        try
        {
            result = await operation(linked.Token);
        }
        catch (Exception ex)
        {
            operationError = ex;
        }

        if (!linked.IsCancellationRequested) await linked.CancelAsync();
        await loop;
        heartbeatError.TrySetResult(null);
        var failure = await heartbeatError.Task;
        if (failure is not null) ExceptionDispatchInfo.Capture(failure).Throw();
        if (operationError is not null) ExceptionDispatchInfo.Capture(operationError).Throw();
        return result;
    }
}
