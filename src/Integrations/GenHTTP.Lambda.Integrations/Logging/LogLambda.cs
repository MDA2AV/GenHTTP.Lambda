namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// The lambda an event belongs to.
/// </summary>
/// <remarks>
/// By its id as well as its public key: the key is what people read, the id
/// what an owner's log is read by. A key can be given up and claimed by
/// somebody else, and what was said under it before belongs to the lambda
/// that said it.
/// </remarks>
/// <param name="Id">The id the platform gave it</param>
/// <param name="PublicKey">The public key it had at the time, which names its address</param>
/// <param name="FeatureId">The feature whose preview it was, or nothing for the lambda itself: somebody trying a change, read apart from what the lambda's visitors caused</param>
public sealed record LogLambda(long Id, string PublicKey, long? FeatureId = null);
