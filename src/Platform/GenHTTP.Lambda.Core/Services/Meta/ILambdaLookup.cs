using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Workspace;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Lightweight identity, key, tier and access lookups for lambdas.
/// </summary>
/// <remarks>
/// Taken by services and doors that only need to resolve a lambda's id, key,
/// tier or editability without pulling in lifecycle, versioning or hosting.
/// </remarks>
public interface ILambdaLookup
{

    /// <summary>
    /// The identity a lambda is filed under, for the services that store things
    /// beside the database. Null when the key belongs to nothing.
    /// </summary>
    ValueTask<long?> GetIdAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// What the lambda filed under the given identity may keep in its
    /// workspace, which its tier decides and its owner can switch off. Null
    /// when there is no such lambda.
    /// </summary>
    ValueTask<WorkspaceLimits?> GetWorkspaceLimitsAsync(long lambdaId, CancellationToken cancellation = default);

    /// <summary>
    /// The tier of the lambda filed under the given identity, or nothing when
    /// there is no such lambda.
    /// </summary>
    ValueTask<LambdaTier?> GetTierAsync(long lambdaId, CancellationToken cancellation = default);

    /// <summary>
    /// The identity of a lambda its owner may change, for the services that
    /// store things beside the database - its workspace, say.
    /// </summary>
    /// <remarks>
    /// Refuses a demo, whose editor key is announced: reading one is the
    /// point, and anybody could otherwise replace what it serves - and a
    /// lambda the operator blocked. Notes where the change comes from.
    /// </remarks>
    ValueTask<long> RequireEditableAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// The id of a lambda whose owner reads what is theirs - its messages to the
    /// agent, say - which stays readable while it is blocked.
    /// </summary>
    /// <remarks>Refuses a demo, whose editor key is announced.</remarks>
    ValueTask<long> RequireOwnAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// The editor key behind a public one, for the operations that act on a
    /// lambda without having been given its link.
    /// </summary>
    ValueTask<string?> GetPrivateKeyAsync(string publicKey, CancellationToken cancellation = default);

    /// <summary>
    /// The public key behind an editor key, for naming a lambda where the
    /// editor key must not appear - in a log line.
    /// </summary>
    ValueTask<string?> GetPublicKeyAsync(string privateKey, CancellationToken cancellation = default);

}
