using GenHTTP.Lambda.Services.Meta.Model;

namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// A lambda in an operator listing, enriched with what it has been doing since
/// the server came up.
/// </summary>
public sealed record ListedLambda(LambdaOverview Lambda, long Requests, long Failed, DateTime? LastSeen);
