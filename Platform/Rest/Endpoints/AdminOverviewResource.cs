using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Rest.Infrastructure;
using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Census;
using GenHTTP.Lambda.Services.Operator;

using GenHTTP.Modules.Reflection;
using GenHTTP.Modules.Webservices;

namespace GenHTTP.Lambda.Rest;

/// <summary>
/// The installation at a glance and what takes its room, for the operator's
/// dashboards.
/// </summary>
[Tag(ApiDocumentation.Administration)]
public sealed class AdminOverviewResource(IOperatorOverview overview, ICensusService census)
{

    [ResourceMethod("overview")]
    [Summary("Reads the installation at a glance")]
    [Remarks("""
             What the operator's dashboards draw that is not about the machine: the lambdas counted - in which state and tier, how
             recent, which of the platform's features they use, where their versions came from - what waits for a decision, the
             room left on the volume of the data directory, the newest lambdas and the ones that failed in the last hour. The
             demos are counted apart and in nothing else. A few counts on the platform's database; the free space is read as it
             is asked for.
             """)]
    [return: Summary("The installation at a glance")]
    public async ValueTask<AdminOverviewResponse> GetOverview(IRequest request)
    {
        var read = await overview.ReadAsync(request.Client.Address);

        return new AdminOverviewResponse(
            AdminCensusResponse.Of(read.Census),
            new AdminAttentionResponse(
                read.Attention.ConnectivityWaiting,
                read.Attention.ConnectivityWaitingSince,
                read.Attention.AddressBlocks,
                read.Attention.CallerBlocked,
                read.Attention.UsageReportEnabled,
                read.Attention.UsageReportFailure
            ),
            read.Disk is { } disk ? new AdminDiskResponse(disk.Size, disk.Free) : null,
            [.. read.Newest.Select(AdminLambda.Of)],
            read.Failing
        );
    }

    [ResourceMethod("storage")]
    [Summary("Reads the room the installation has, and what takes it")]
    [Remarks("""
             The volume of the data directory - how large, how much is free, read as this is asked for - and what the directory
             holds, by part and by lambda, as last measured. Measuring walks over every file, so it is done every hour in the
             background, and the first time it is asked for where it never was; `measured` says when.
             """)]
    [return: Summary("The room, and what takes it")]
    public async ValueTask<AdminStorageResponse> GetStorage()
        => AdminStorageResponse.Of(await census.StorageAsync());

    [ResourceMethod(Method.Post, "storage/measure")]
    [Summary("Measures what takes the room again, now")]
    [Remarks("""
             Walks over every file of the data directory, as the hourly measurement does, and answers once it is done - which on
             a large installation takes a moment. Changes nothing; a walk already running is waited for rather than started again.
             """)]
    [return: Summary("The room, and what takes it, as measured now")]
    public async ValueTask<AdminStorageResponse> MeasureStorage()
        => AdminStorageResponse.Of(await census.MeasureAsync());

}
