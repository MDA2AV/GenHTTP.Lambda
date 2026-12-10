using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Rest.Infrastructure;
using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Operator;

using GenHTTP.Modules.Reflection;
using GenHTTP.Modules.Webservices;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Rest;

/// <summary>
/// Listing and deciding requests for lambdas to connect to other servers, for
/// the operator.
/// </summary>
[Tag(ApiDocumentation.Administration)]
public sealed class AdminConnectivityResource(IOperatorLambdas details, ILambdaLookup lambdas, IConnectivityService connectivity,
                                              ILambdaAddresses addresses, ILogger<AdminConnectivityResource> logger)
{

    [ResourceMethod("connectivity")]
    [Summary("Lists the requests to connect to other servers")]
    [Remarks("""
             The lambdas whose owner asked for their code to connect to other servers and waits for a decision, the longest
             waiting first, with what they said it is for - and the lambdas allowed so far, the most recently allowed first, to
             be looked at again. A lambda whose tier connects by default - production, as the limits set it - may connect without
             asking, and is not listed unless it asked as well.
             """)]
    [return: Summary("What waits, and what was allowed")]
    public async ValueTask<AdminConnectivityListing> GetConnectivity()
    {
        var listed = await connectivity.ListAsync();

        return new AdminConnectivityListing([.. listed.Where(l => l.Connectivity.Status == ConnectivityStatus.Requested).Select(Describe)],
                                            [.. listed.Where(l => l.Connectivity.Status == ConnectivityStatus.Allowed).Select(Describe)]);
    }

    [ResourceMethod(Method.Put, "lambdas/:publicKey/connectivity")]
    [Summary("Decides whether a lambda may connect to other servers")]
    [Remarks("""
             Allows it - asked for or not - or declines it, which takes back what was allowed, and what its tier allows by default
             as well: a decision about the lambda comes before its tier's default. The note is
             shown to the owner as it is written, in the editor and as `connectivity.note` of the lambda; the owner may ask again
             after a decline.

             It takes effect from the next request, without a deploy: the lambda and the previews of its features are built
             again under the decision. Taken back, code that connects stops compiling, and the version online answers with an
             error until it is changed. Moving a lambda to a tier that connects by default forgets a request that waits.
             """)]
    [Response(ResponseStatus.Forbidden, "The lambda is a demo, which does not connect to other servers, or it is blocked, of which nothing changes but its block.",
              Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.Conflict, "Declining, where nothing was asked for and nothing is allowed.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The lambda afterwards")]
    public async ValueTask<AdminLambdaDetail> DecideConnectivity([Summary("The public key of the lambda")] string publicKey, ConnectivityDecision body, IRequest request)
    {
        var privateKey = await lambdas.RequirePrivateKeyAsync(publicKey);

        await connectivity.DecideAsync(privateKey, body.Allow, body.Note);

        logger.ConnectivityDecided(publicKey, body.Allow);

        return AdminLambdaDetail.Of(await details.ReadAsync(privateKey, request.Client.Address), addresses);
    }

    private static AdminConnectivityEntry Describe(ConnectivityListing listing)
        => new(listing.PublicKey, listing.Tier, listing.ActiveVersion, listing.Blocked, ConnectivityResponse.Of(listing.Connectivity), listing.Connects);

}
