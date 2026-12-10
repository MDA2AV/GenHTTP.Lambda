using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Workspace;

using GenHTTP.Modules.IO;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Rest.Infrastructure;

/// <summary>
/// Reading, writing, deleting and logging the files of a workspace over HTTP -
/// the lambda's own, or a feature's copy of it, which are answered alike.
/// </summary>
/// <remarks>
/// Keeps the shared workspace operations, agent attribution and operation
/// logging in one place so <see cref="FileResource"/> and
/// <see cref="FeatureWorkspaceResource"/> stay in sync. Encoding a file as
/// base64, and how large one may be for it, is the workspace service's.
/// </remarks>
internal sealed class WorkspaceFiles(IWorkspaceService workspace, ILambdaLookup meta, IFeatureService? features, ILogger logger)
{

    /// <summary>
    /// Which workspace a request acts on: a lambda's own, or a feature's copy,
    /// together with the keys needed to log what was done.
    /// </summary>
    internal readonly record struct Target(long LambdaId, long? FeatureId, string PrivateKey, string? FeatureKey = null);

    #region Reads

    public async ValueTask<WorkspaceListing> ListAsync(Target target)
        => await workspace.ListAsync(target.LambdaId, target.FeatureId);

    public async ValueTask<FileResponse> ReadAsync(Target target, string path)
    {
        var file = await workspace.ReadEncodedAsync(target.LambdaId, path, target.FeatureId)
                ?? throw LambdaException.NotFound($"There is no file called '{path}'.");

        if (file.Content == null)
        {
            var where = target.FeatureKey != null
                ? $"/api/v1/lambdas/{{privateKey}}/features/{target.FeatureKey}/workspace"
                : "/api/v1/lambdas/{privateKey}/files";

            throw LambdaException.Invalid($"'{path}' is {file.Length:N0} bytes, more than is sent as base64. GET {where}/{{path}}/content sends it as it is.");
        }

        // what travels as base64 is far below what an int holds
        return new FileResponse(file.Path, file.Content, (int)file.Length);
    }

    public async ValueTask<IResponse> SendAsync(Target target, string path, IRequest request)
    {
        var found = await workspace.FindAsync(target.LambdaId, path, target.FeatureId)
                 ?? throw LambdaException.NotFound($"There is no file called '{path}'.");

        // a name in the workspace may hold anything but a slash, a quote or a
        // line break included, and must not be able to end the header
        var plain = new string(found.Name.Select(c => c is >= ' ' and < (char)127 and not '"' and not '\\' ? c : '_').ToArray());

        return request.Respond()
                      // bytes to download whatever the name says: the API shares its
                      // origin with the editor, and a page somebody uploaded must not run there
                      .Content(found.Content, ContentType.ApplicationOctetStream)
                      .Header("Content-Disposition", $"attachment; filename=\"{plain}\"; filename*=UTF-8''{Uri.EscapeDataString(found.Name)}")
                      .Header("X-Content-Type-Options", "nosniff")
                      .Build();
    }

    #endregion

    #region Writes

    /// <summary>
    /// Writes a file from the body as it is - to the disk as it arrives, so a
    /// file of any size costs the server a buffer rather than itself.
    /// </summary>
    public async ValueTask<WorkspaceEntry> ReceiveAsync(Target target, string path, IRequest request)
    {
        // read before the body is, which releases the headers
        var expected = long.TryParse(request.Header.Headers.GetEntry("Content-Length"), out var length) ? length : (long?)null;

        var body = request.GetBody(HeaderAccess.Release)?.AsStream() ?? Stream.Null;

        var written = await workspace.WriteAsync(target.LambdaId, path, body, expected, target.FeatureId, AgentCallerConcern.Of(request));

        await LogWrittenAsync(target, written);

        return written;
    }

    public async ValueTask<WorkspaceEntry> WriteAsync(Target target, string path, FileRequest request, IRequest call)
    {
        var written = await workspace.WriteEncodedAsync(target.LambdaId, path, request.Content, target.FeatureId, AgentCallerConcern.Of(call));

        await LogWrittenAsync(target, written);

        return written;
    }

    public async ValueTask DeleteAsync(Target target, string path, IRequest call)
    {
        await workspace.DeleteAsync(target.LambdaId, path, target.FeatureId, AgentCallerConcern.Of(call));

        await LogDeletedAsync(target, path);
    }

    public async ValueTask<WorkspaceListing> CreateFolderAsync(Target target, string path)
    {
        await workspace.CreateFolderAsync(target.LambdaId, path, target.FeatureId);

        var listing = await workspace.ListAsync(target.LambdaId, target.FeatureId);

        await LogFolderCreatedAsync(target, path);

        return listing;
    }

    #endregion

    #region Logging

    private async ValueTask LogWrittenAsync(Target target, WorkspaceEntry written)
    {
        if (target.FeatureKey != null && features != null)
        {
            logger.LogInformation("Wrote workspace file {Path} of feature '{Feature}' of lambda {Lambda} size {Size}",
                                  written.Path, await features.NameOfAsync(target.PrivateKey, target.FeatureKey),
                                  await meta.PublicKeyOfAsync(target.PrivateKey), written.Size);
        }
        else
        {
            logger.LogInformation("Wrote workspace file {Path} of lambda {Lambda} size {Size}",
                                  written.Path, await meta.PublicKeyOfAsync(target.PrivateKey), written.Size);
        }
    }

    private async ValueTask LogDeletedAsync(Target target, string path)
    {
        if (target.FeatureKey != null && features != null)
        {
            logger.LogInformation("Deleted workspace path {Path} of feature '{Feature}' of lambda {Lambda}",
                                  path, await features.NameOfAsync(target.PrivateKey, target.FeatureKey),
                                  await meta.PublicKeyOfAsync(target.PrivateKey));
        }
        else
        {
            logger.LogInformation("Deleted workspace path {Path} of lambda {Lambda}",
                                  path, await meta.PublicKeyOfAsync(target.PrivateKey));
        }
    }

    private async ValueTask LogFolderCreatedAsync(Target target, string path)
    {
        if (target.FeatureKey != null && features != null)
        {
            logger.LogInformation("Created workspace folder {Path} of feature '{Feature}' of lambda {Lambda}",
                                  path, await features.NameOfAsync(target.PrivateKey, target.FeatureKey),
                                  await meta.PublicKeyOfAsync(target.PrivateKey));
        }
        else
        {
            logger.LogInformation("Created workspace folder {Path} of lambda {Lambda}",
                                  path, await meta.PublicKeyOfAsync(target.PrivateKey));
        }
    }

    #endregion

}
