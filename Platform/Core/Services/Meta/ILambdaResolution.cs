using GenHTTP.Lambda.Services.Meta.Model;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Resolves deployed lambdas on the hot serving path from memory.
/// </summary>
public interface ILambdaResolution
{

    /// <summary>
    /// Looks up the deployed lambda behind a public key, if there is one.
    /// </summary>
    ValueTask<ResolvedLambda?> ResolveAsync(string publicKey);

    /// <summary>
    /// Looks up the deployed lambda with the given identity, if it is deployed.
    /// </summary>
    /// <remarks>
    /// For the routes that know a lambda by something other than its key -
    /// its domain - and so should not care when the key changes.
    /// </remarks>
    ValueTask<ResolvedLambda?> ResolveAsync(long id);

}
