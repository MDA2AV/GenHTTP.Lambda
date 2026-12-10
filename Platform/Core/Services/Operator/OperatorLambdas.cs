using System.Net;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Blocking;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Operator.Model;
using GenHTTP.Lambda.Services.Optimization;
using GenHTTP.Lambda.Services.QuietHours;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Showcase;
using GenHTTP.Lambda.Services.Source;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Assembles the full operator detail of a lambda on top of a single
/// <see cref="LambdaSummarySnapshot"/> so none of the summary's records are
/// fetched twice.
/// </summary>
public sealed class OperatorLambdas(ILambdaSummaryReader summaries, ILambdaCatalog catalog, ILambdaBlocking blocking, IAddressBlocks blocks,
                                    ILimitsService limits, IShowcaseService showcases, ISourceService sources, IFeatureService features,
                                    IQuietHoursService quietHours, IOptimizationService optimization, LambdaOptions options) : IOperatorLambdas
{

    public async ValueTask<OperatorLambdaDetail> ReadAsync(string privateKey, IPAddress? caller, CancellationToken cancellation = default)
    {
        var summary = await summaries.ReadAsync(privateKey, cancellation);

        var id = summary.Id;

        var now = summary.Now;

        // the tiers the operator may move a lambda to, which is every one
        // but the demos': those are the seeder's to hand out
        var tiers = limits.TiersWhere(p => p.Assignable).Select(LambdaTierNames.Name).ToList();

        var editors = (await blocking.GetEditorAddressesAsync(privateKey, cancellation)).Select(Describe).ToList();

        var callerRange = NetworkAddress.CallerRange(caller, options.UnblockableNetworks);

        var uses = await catalog.GetUsesAsync(privateKey, cancellation);

        var showcase = await showcases.GetAsync(privateKey, cancellation);

        var source = await sources.GetAsync(privateKey, cancellation);

        var drafts = (await features.ListAsync(privateKey, cancellation)).OrderByDescending(f => f.Modified).ToList();

        var typicalDay = await quietHours.OfLambdaAsync(id, now, cancellation);

        var optimized = await optimization.OfLambdaAsync(id, cancellation);

        return new OperatorLambdaDetail(
            summary,
            tiers,
            editors,
            callerRange,
            uses,
            showcase,
            source,
            drafts,
            typicalDay,
            optimized
        );
    }

    private ObservedEditorAddress Describe(EditorAddress editor)
    {
        // written by the platform, so always an address
        var address = IPAddress.Parse(editor.Address);

        return new ObservedEditorAddress(editor.Address, NetworkAddress.Describe(NetworkAddress.RangeOf(address)),
                                         editor.FirstSeen, editor.LastSeen, blocks.Covers(address));
    }

}
