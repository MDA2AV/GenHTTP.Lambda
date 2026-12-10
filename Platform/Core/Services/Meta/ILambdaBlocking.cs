using GenHTTP.Lambda.Services.Meta.Model;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Operator blocking and recent editor addresses for lambdas.
/// </summary>
public interface ILambdaBlocking
{

    /// <summary>
    /// Blocks the lambda: takes it and the previews of its features offline,
    /// and refuses every change to it from here on, until the block is lifted.
    /// Only ever done by the operator.
    /// </summary>
    /// <remarks>
    /// Its code, its data and its history are kept and can still be read; it
    /// may still be deleted by the operator. Blocked again, it keeps the time
    /// it was first blocked and takes the new reason.
    /// </remarks>
    /// <param name="reason">Why, in the operator's words - shown to the owner as they wrote it</param>
    ValueTask<LambdaInfo> BlockAsync(string privateKey, string? reason);

    /// <summary>
    /// Blocks a lambda, and the addresses given with it for two weeks - every
    /// address read before anything is done, so one that cannot be blocked
    /// (malformed, or one of the installation's own networks) leaves the lambda
    /// as it was too.
    /// </summary>
    ValueTask<LambdaInfo> BlockAsync(string privateKey, string? reason, IReadOnlyList<string> addresses);

    /// <summary>
    /// Lifts the block of a lambda. It stays offline until its owner, or the
    /// operator, puts it online again.
    /// </summary>
    ValueTask<LambdaInfo> UnblockAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// The addresses the lambda was changed from lately, most recent first -
    /// for the operator who blocks it, to block them as well.
    /// </summary>
    ValueTask<IReadOnlyList<EditorAddress>> GetEditorAddressesAsync(string privateKey, CancellationToken cancellation = default);

}
