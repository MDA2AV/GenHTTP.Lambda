using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Rest.Infrastructure;
using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Operator;

using GenHTTP.Modules.Reflection;
using GenHTTP.Modules.Webservices;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Rest;

/// <summary>
/// Every lambda on this installation, for whoever runs it.
/// </summary>
/// <remarks>
/// Everything else in this API is authorized by holding the editor link of the
/// one lambda it touches. The operator's routes are the exception: they read
/// code that belongs to other people and can take their lambdas down, so they
/// ask for a token instead - and answer nothing at all until one is configured,
/// because a panel that is off cannot be left open by accident. The token is
/// checked in front of these resources, see <see cref="AdminAuthentication"/>.
///
/// Lambdas are addressed by their public key here, since that is what an
/// operator is looking at. The editor key is resolved behind it, and each
/// action is then the same one the owner would take - so a deployment started
/// here is the same deployment, recorded as the operator's.
/// </remarks>
[Tag(ApiDocumentation.Administration)]
[Summary("Every lambda on the installation, its settings and its limits - for whoever runs it.")]
[Remarks("""
         Lambdas are addressed by their **public** key here, and every action is the one the owner would take, recorded as the
         operator's. The answers carry editor keys. The settings and the limits apply to the whole installation, from the next
         request on.
         """)]
public sealed class AdminLambdaResource(IOperatorOverview overview, IOperatorLambdas details, ILambdaCatalog catalog, ILambdaLookup lambdas,
                                        ILambdaHosting hosting, ILambdaVersioning versions, ILambdaAddresses addresses,
                                        ILogger<AdminLambdaResource> logger)
{

    /// <summary>
    /// How many lambdas a page of the listing holds.
    /// </summary>
    private const int PageSize = 20;

    #region Listing

    [ResourceMethod("lambdas")]
    [Summary("Lists every lambda")]
    [Remarks("""
             Twenty to a page, the newest first unless `sort` says otherwise, the installation's demos left out unless they are asked
             for, with which of the platform's features each uses and
             what it has been doing since the server came up, which is counted in memory. Every filter narrows what the others
             left: `uses=database,showcase` lists the lambdas that use both. Only what the platform keeps narrows it - the requests
             and errors are not filters, since they are counted in memory.
             """)]
    [Response(ResponseStatus.BadRequest, "There is no such tier, state, feature, view or order.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("A page of lambdas")]
    public async ValueTask<AdminListingResponse> GetLambdas([Summary("Only lambdas whose public key or domain contains this")] string? search,
                                           [Summary("Only lambdas of this tier: `Sandbox`, `Production`, `System` or `Demo`")] string? tier,
                                           [Summary("Only lambdas in this state: `online`, `offline` (and not blocked), `blocked`, or `expiring` - going offline or removed within seven days unless they are used")] string? state,
                                           [Summary("Only lambdas that use every one of these, separated by commas: `database`, `workspace`, `secrets`, `analytics`, `showcase`, `source` (published), `domain`, `drafts` (a feature open), `connects` (may connect to other servers) and `requested` (asks to, and waits)")] string? uses,
                                           [Summary("Only lambdas whose editor opens in this view: `simple` or `full`")] string? view,
                                           [Summary("Only lambdas created in the last this many days")] int? created,
                                           [Summary("The order: `newest` (the default), `oldest`, `changed`, `visited` or `key`")] string? sort,
                                           [Summary("Whether the installation's demos are listed and counted with the rest; they are left out unless this or `tier=Demo` asks for them, as the overview's counts leave them out")] bool demos = false,
                                           [Summary("The page, counting from 1")] int page = 1)
    {
        var wanted = Math.Max(1, page);

        var query = LambdaQueryParser.Parse(search, tier, state, uses, view, created, sort, demos);

        var result = await catalog.ListAsync(query, (wanted - 1) * PageSize, PageSize);

        var pages = Math.Max(1, (result.Matched + PageSize - 1) / PageSize);

        var enriched = overview.EnrichListing(result.Lambdas);

        return new AdminListingResponse([.. enriched.Select(AdminLambda.Of)], result.Total, result.Deployed, result.Matched, Math.Min(wanted, pages), pages);
    }

    #endregion

    #region One lambda

    [ResourceMethod("lambdas/:publicKey")]
    [Summary("Reads everything about one lambda")]
    [Remarks("What it is - its editor key included - what it has been doing, its versions and when it was online.")]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("Everything about the lambda")]
    public async ValueTask<AdminLambdaDetail> GetLambda([Summary("The public key of the lambda")] string publicKey, IRequest request)
    {
        var privateKey = await lambdas.RequirePrivateKeyAsync(publicKey);

        return AdminLambdaDetail.Of(await details.ReadAsync(privateKey, request.Client.Address), addresses);
    }

    [ResourceMethod("lambdas/:publicKey/versions/:version")]
    [Summary("Reads a version of a lambda with its files")]
    [Response(ResponseStatus.NotFound, "No lambda has this public key, or it has no such version.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The version with its files")]
    public async ValueTask<VersionContentResponse> GetVersion([Summary("The public key of the lambda")] string publicKey, [Summary(ApiDocumentation.VersionNumber)] int version)
    {
        var content = await versions.GetVersionAsync(await lambdas.RequirePrivateKeyAsync(publicKey), version);

        return await VersionResource.DescribeAsync(content);
    }

    [ResourceMethod(Method.Put, "lambdas/:publicKey/tier")]
    [Summary("Moves a lambda to another tier")]
    [Remarks("""
             The tier is what the lambda is for, and decides its limits, whether it may answer at a domain of its own, whether it
             is taken offline and deleted when nobody uses it, whether it connects to other servers while nothing was decided
             about it - as `GET /admin/limits` sets each - and whether what it has online is compiled as the server starts
             (production and system) rather than on its first request. Only the policy changes: the lambda keeps running, nothing of its data
             is moved, and it is built again only where the move changes whether it may connect. A tier without domains keeps
             the domain configured but stops serving it; what the lambda has beyond the new tier's limits is kept and can still
             be read and put online, and only what it saves or writes next is held to them. Moved to a tier that takes unused
             lambdas offline, it is given the whole time from the move. A `System` lambda is the installation's own: it cannot be
             blocked, is never in the showcase and is not deleted with its editor key. Nothing is moved into or out of the demo
             tier by hand. `Free` and `Premium`, what the sandbox and production were called before, are still read as them.
             """)]
    [Response(ResponseStatus.BadRequest, "There is no such tier.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.Forbidden, "The demo tier is the installation's own. Nothing is moved into or out of it by hand.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.Conflict, "The lambda is blocked, and the tier asked for cannot be: the block is lifted first.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The lambda afterwards")]
    public async ValueTask<AdminLambdaDetail> ChangeTier([Summary("The public key of the lambda")] string publicKey, TierRequest body, IRequest request)
    {
        var privateKey = await lambdas.RequirePrivateKeyAsync(publicKey);

        var changed = await hosting.ChangeTierAsync(privateKey, TierDescription.Parse(body.Tier));

        logger.TierChanged(changed.PublicKey, changed.Tier);

        return AdminLambdaDetail.Of(await details.ReadAsync(privateKey, request.Client.Address), addresses);
    }

    [ResourceMethod(Method.Put, "lambdas/:publicKey/domain")]
    [Summary("Sets the domain of a lambda")]
    [Remarks("Under the same rules as `PUT /lambdas/{privateKey}/domain`: only a lambda whose tier has domains of its own - production or system - may have one. Nothing, or an empty domain, removes it.")]
    [Response(ResponseStatus.BadRequest, "That is not a domain that can be used.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.Conflict, "Another lambda answers at that domain.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The lambda afterwards")]
    public async ValueTask<AdminLambdaDetail> ChangeDomain([Summary("The public key of the lambda")] string publicKey, DomainChangeRequest body, IRequest request)
    {
        var privateKey = await lambdas.RequirePrivateKeyAsync(publicKey);

        var changed = await hosting.ChangeDomainAsync(privateKey, body.Domain);

        logger.DomainChanged(changed.PublicKey, changed.Domain);

        return AdminLambdaDetail.Of(await details.ReadAsync(privateKey, request.Client.Address), addresses);
    }

    [ResourceMethod(Method.Post, "lambdas/:publicKey/deployment/start")]
    [Summary("Puts a version of a lambda online")]
    [Remarks("The newest, unless another is named - as its owner would, but for demos as well, and recorded as the operator's.")]
    [Response(ResponseStatus.Ok, "The version is online.")]
    [Response(ResponseStatus.UnprocessableEntity, ApiDocumentation.Diagnostics, Type = typeof(DeploymentOutcomeResponse))]
    [Response(ResponseStatus.NotFound, "No lambda has this public key, or it has no such version.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    public async ValueTask<Result<DeploymentOutcomeResponse>> StartDeployment([Summary("The public key of the lambda")] string publicKey, DeploymentRequest? body)
    {
        var result = await versions.DeployAsync(await lambdas.RequirePrivateKeyAsync(publicKey), body?.Version, VersionOrigin.Admin);

        logger.Deployed(result, publicKey, body?.Version);

        var payload = new DeploymentOutcomeResponse(result.Success, result.Lambda == null ? null : LambdaDescription.Of(result.Lambda), result.Diagnostics);

        return new Result<DeploymentOutcomeResponse>(payload).Status(result.Success ? ResponseStatus.Ok : ResponseStatus.UnprocessableEntity);
    }

    [ResourceMethod(Method.Post, "lambdas/:publicKey/deployment/stop")]
    [Summary("Takes a lambda offline without deleting it")]
    [Remarks("Its history says the operator took it down. Its owner may deploy it again.")]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The lambda afterwards")]
    public async ValueTask<LambdaOverviewResponse> StopDeployment([Summary("The public key of the lambda")] string publicKey)
    {
        var lambda = await versions.UndeployAsync(await lambdas.RequirePrivateKeyAsync(publicKey), ActivationEnding.Admin);

        logger.Undeployed(lambda.PublicKey);

        return new LambdaOverviewResponse(lambda.PublicKey, lambda.ActiveVersion, lambda.DeployedUntil);
    }

    [ResourceMethod(Method.Delete, "lambdas/:publicKey")]
    [Summary("Deletes a lambda and everything kept for it")]
    [Remarks("As its owner would, for good - a blocked lambda as well, which its owner cannot delete. Demos cannot be deleted: the installation keeps them.")]
    [Response(ResponseStatus.NoContent, ApiDocumentation.Deleted)]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    public async ValueTask Delete([Summary("The public key of the lambda")] string publicKey)
    {
        await catalog.DeleteAsync(await lambdas.RequirePrivateKeyAsync(publicKey), VersionOrigin.Admin);

        logger.Deleted(publicKey);
    }

    #endregion

}
