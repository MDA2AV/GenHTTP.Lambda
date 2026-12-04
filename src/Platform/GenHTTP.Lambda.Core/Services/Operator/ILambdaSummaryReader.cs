using GenHTTP.Lambda.Services.Operator.Model;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Reads everything needed to present a lambda at a glance, once, for both
/// its owner's summary and the operator's detail page.
/// </summary>
public interface ILambdaSummaryReader
{

    /// <summary>
    /// Reads the lambda, its versions, activations, traffic, recent problems,
    /// storage and allowances in one pass.
    /// </summary>
    ValueTask<LambdaSummarySnapshot> ReadAsync(string privateKey, CancellationToken cancellation = default);

}
