using System.Net;

using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Operator.Model;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Assembles the installation overview and enriches lambda listings with live
/// activity for the operator's REST API and MCP endpoint.
/// </summary>
public interface IOperatorOverview
{

    /// <summary>
    /// Reads the installation at a glance: counts, what waits for a decision,
    /// disk space, the newest lambdas and those failing in the last hour.
    /// </summary>
    ValueTask<InstallationOverview> ReadAsync(IPAddress? caller, CancellationToken cancellation = default);

    /// <summary>
    /// Attaches in-memory request counters to a page of lambdas.
    /// </summary>
    IReadOnlyList<ListedLambda> EnrichListing(IReadOnlyList<LambdaOverview> lambdas);

}
