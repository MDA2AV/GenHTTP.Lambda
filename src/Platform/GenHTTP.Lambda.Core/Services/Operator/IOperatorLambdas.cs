using System.Net;

using GenHTTP.Lambda.Services.Operator.Model;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Reads everything an operator inspects about a single lambda without
/// duplicating the queries shared with the owner's summary.
/// </summary>
public interface IOperatorLambdas
{

    /// <summary>
    /// Reads the full operator detail of the lambda identified by
    /// <paramref name="privateKey"/>.
    /// </summary>
    ValueTask<OperatorLambdaDetail> ReadAsync(string privateKey, IPAddress? caller, CancellationToken cancellation = default);

}
