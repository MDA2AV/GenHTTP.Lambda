using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Rest.Infrastructure;
using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Blocking;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Operator;

using GenHTTP.Modules.Reflection;
using GenHTTP.Modules.Webservices;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Rest;

/// <summary>
/// Blocking lambdas and addresses, and lifting those blocks, for the operator.
/// </summary>
[Tag(ApiDocumentation.Administration)]
public sealed class AdminBlockingResource(IOperatorLambdas details, ILambdaLookup lambdas, ILambdaBlocking blocking, IAddressBlocks blocks,
                                          ILambdaAddresses addresses, LambdaOptions options, ILogger<AdminBlockingResource> logger)
{

    [ResourceMethod(Method.Post, "lambdas/:publicKey/block")]
    [Summary("Blocks a lambda")]
    [Remarks("""
             Takes it offline, and the previews of its features, and refuses every change to it from then on - through the
             editor, the API, MCP and git, with `Blocked` (403) and a message that says so. Its code, its data and its history
             are kept and can still be read and exported; nothing about it can be changed, put online or deleted by its owner
             until the block is lifted. The operator may still delete it, and a blocked lambda is never removed for going unused.
             Its published source is not found while the block lasts. The reason is shown to its owner as it is written, in the
             editor and as `blockReason` of the lambda.

             The addresses named are refused as well, for two weeks, before anything else is done for them - usually some of the
             `editorAddresses` the lambda was changed from. Blocking a lambda that is blocked already keeps the time it was
             first blocked and takes the new reason.
             """)]
    [Response(ResponseStatus.BadRequest, "One of the addresses is not one, or is on one of the installation's own networks, which are never blocked. Nothing was blocked.",
              Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.Forbidden, "The lambda is a demo, which the installation keeps: there is nothing to block.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The lambda afterwards")]
    public async ValueTask<AdminLambdaDetail> Block([Summary("The public key of the lambda")] string publicKey, BlockRequest? body, IRequest request)
    {
        var privateKey = await lambdas.RequirePrivateKeyAsync(publicKey);

        var blockedAddresses = body?.Addresses ?? [];

        var blocked = await blocking.BlockAsync(privateKey, body?.Reason, blockedAddresses);

        logger.Blocked(blocked.PublicKey, blockedAddresses.Count);

        return AdminLambdaDetail.Of(await details.ReadAsync(privateKey, request.Client.Address), addresses);
    }

    [ResourceMethod(Method.Delete, "lambdas/:publicKey/block")]
    [Summary("Lifts the block of a lambda")]
    [Remarks("""
             Its owner can change it again. It stays offline until its owner, or the operator, puts it online again, and its free
             tier starts its time again from now. The blocks of the addresses it was changed from are left as they are:
             they are lifted in `DELETE /admin/blocks/{id}`, or by themselves after two weeks.
             """)]
    [Response(ResponseStatus.NotFound, "No lambda has this public key.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The lambda afterwards")]
    public async ValueTask<AdminLambdaDetail> Unblock([Summary("The public key of the lambda")] string publicKey, IRequest request)
    {
        var privateKey = await lambdas.RequirePrivateKeyAsync(publicKey);

        var lambda = await blocking.UnblockAsync(privateKey);

        logger.Unblocked(lambda.PublicKey);

        return AdminLambdaDetail.Of(await details.ReadAsync(privateKey, request.Client.Address), addresses);
    }

    [ResourceMethod("blocks")]
    [Summary("Lists the blocked addresses")]
    [Remarks("""
             Newest first. A blocked address is answered with 403 before anything else is done for it - on the platform and at
             every lambda - apart from the administration panel, so an operator who blocked their own address can lift the
             block. Each is let go of two weeks after it was blocked. What each refused is counted in memory, since the server
             came up.
             """)]
    [return: Summary("The blocks, and the address of whoever asks")]
    public AddressBlockListing GetBlocks(IRequest request)
        => new([.. blocks.List().Select(Describe)], NetworkAddress.CallerRange(request, options));

    [ResourceMethod(Method.Delete, "blocks/:id")]
    [Summary("Lifts the block of an address")]
    [Remarks("From the next request on. A lambda it was blocked for stays blocked.")]
    [Response(ResponseStatus.NoContent, "The block is lifted.")]
    [Response(ResponseStatus.NotFound, "There is no block with this id - it may have been lifted, or let go of by itself.", Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    public async ValueTask RemoveBlock([Summary("The id of the block, from `GET /admin/blocks`")] long id)
    {
        if (!await blocks.RemoveAsync(id))
        {
            throw LambdaException.NotFound($"There is no block #{id}. It may have been lifted already, or let go of by itself.");
        }

        logger.AddressBlockRemoved(id);
    }

    private static AddressBlockResponse Describe(AddressBlock block)
        => new(block.Id, block.Address, block.Reason, block.PublicKey, block.Created, block.Expires, block.Refused, block.LastRefused);

}
