using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Census;
using GenHTTP.Lambda.Services.Operator;

using GenHTTP.Modules.Mcp;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// What the operator reads about the installation at a glance and what takes
/// its room on disk.
/// </summary>
public sealed class OverviewOperatorTools(IOperatorOverview overview, ICensusService census, ILogger<OverviewOperatorTools> logger)
{

    #region Tools

    [Tool("read_overview", Title = "Read the installation at a glance", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("What the panel's dashboard draws: the lambdas counted - in which state and tier, how recent, which features they use, where their versions came from and which the build agent wrote on which model and effort - what waits for the operator (connectivity requests, blocked addresses, a failing usage report), the room left on the data directory's volume, the newest lambdas, and those that failed in the last hour. The demos are counted apart.")]
    public ValueTask<object> ReadOverview(IRequest request)
        => Refusing.Async(() => OverviewAsync(request));

    [Tool("read_storage", Title = "Read what takes the room", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("The volume of the data directory - how large, how much is free - and what takes the room, by part and by lambda, the largest first, with the lambdas whose data is beyond what their tier allows. Measured every hour in the background; measure: true walks over every file again now, which takes a moment on a large installation and changes nothing.")]
    public ValueTask<object> ReadStorage([Summary("Measure again now instead of answering with the last measurement.")] bool measure = false)
        => Refusing.Async(() => StorageAsync(measure));

    #endregion

    #region Implementation

    private async ValueTask<object> OverviewAsync(IRequest request)
    {
        var read = await overview.ReadAsync(request.Client.Address);

        var counted = read.Census;
        var attention = read.Attention;

        logger.LogInformation("Read overview by operator");

        return new
        {
            census = new
            {
                taken = counted.Taken,
                lambdas = counted.Lambdas,
                demos = counted.Demos,
                online = counted.Online,
                offline = counted.Offline,
                blocked = counted.Blocked,
                tiers = counted.Tiers.ToDictionary(t => LambdaTierNames.Name(t.Key), t => t.Value),
                created = new { day = counted.CreatedDay, week = counted.CreatedWeek, month = counted.CreatedMonth },
                activeMonth = counted.ActiveMonth,
                goingOffline = counted.GoingOffline,
                removed = counted.Removed,
                expiring = counted.Expiring,
                uses = counted.Uses,
                views = new { simple = counted.Simple, full = counted.Full },
                versions = counted.Versions,
                saved = counted.Saved,
                agentModels = counted.AgentModels,
                agentEfforts = counted.AgentEfforts
            },
            waiting = new
            {
                connectivity = attention.ConnectivityWaiting,
                connectivitySince = attention.ConnectivityWaitingSince,
                addressBlocks = attention.AddressBlocks,
                callerBlocked = attention.CallerBlocked,
                usageReportFailure = attention.UsageReportFailure
            },
            disk = read.Disk is { } disk ? new { bytes = disk.Size, free = disk.Free } : null,
            newest = read.Newest.Select(OperatorFormat.Describe).ToList(),
            failing = read.Failing
        };
    }

    private async ValueTask<object> StorageAsync(bool measure)
    {
        var measured = measure ? await census.MeasureAsync() : await census.StorageAsync();

        if (measure)
        {
            logger.LogInformation("Measured storage by operator");
        }
        else
        {
            logger.LogInformation("Read storage by operator");
        }

        return new
        {
            directory = measured.Directory,
            disk = measured.DiskBytes is { } size && measured.FreeBytes is { } free ? new { bytes = size, free } : null,
            measured = measured.Measured,
            parts = measured.Parts,
            lambdas = measured.Lambdas,
            largest = measured.Largest.Select(Describe),
            over = measured.Over.Select(Describe)
        };
    }

    private static object Describe(LambdaStorage lambda) => new
    {
        publicKey = lambda.PublicKey,
        tier = LambdaTierNames.Name(lambda.Tier),
        dataBytes = lambda.DataBytes,
        allowedBytes = lambda.AllowedBytes,
        versionBytes = lambda.VersionBytes,
        draftBytes = lambda.DraftBytes,
        otherBytes = lambda.OtherBytes,
        totalBytes = lambda.TotalBytes
    };

    #endregion

}
