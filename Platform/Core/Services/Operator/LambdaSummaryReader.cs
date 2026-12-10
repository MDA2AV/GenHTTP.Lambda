using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Operator.Model;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Services.Workspace;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Loads every piece of a lambda's at-a-glance summary once, so the owner's
/// summary endpoint and the operator's detail views share the same read path.
/// </summary>
public sealed class LambdaSummaryReader(ILambdaCatalog catalog, ILambdaLookup lambdas, ILambdaVersioning versions, IWorkspaceService workspace,
                                        ISecretService secrets, IDataService data, ITelemetryService telemetry, ILogService log,
                                        ILimitsService limits, IConnectivityService connectivity) : ILambdaSummaryReader
{

    /// <summary>
    /// How many recent problems are included in a lambda summary.
    /// </summary>
    private const int ProblemsShown = 5;

    public async ValueTask<LambdaSummarySnapshot> ReadAsync(string privateKey, CancellationToken cancellation = default)
    {
        var lambda = await catalog.RequireAsync(privateKey, cancellation);

        var id = await lambdas.RequireIdAsync(privateKey, cancellation);

        var allVersions = await versions.GetVersionsAsync(privateKey, cancellation);

        var activations = await versions.GetActivationsAsync(privateKey, cancellation);

        var now = DateTime.UtcNow;

        var live = allVersions.FirstOrDefault(v => v.Version == lambda.ActiveVersion);

        var latest = allVersions.Count > 0 ? allVersions[0] : null;

        var measured = live?.Version ?? latest?.Version;

        // read off the version once, since it never changes
        var facts = versions.GetFacts(id, measured);

        var traffic = telemetry.DescribeLambda(id);

        var problems = await log.ProblemsAsync(id, ProblemsShown, cancellation);

        var files = await workspace.ListAsync(id, cancellation: cancellation);

        var kept = await secrets.ListAsync(privateKey, cancellation: cancellation);

        var database = await data.GetAsync(privateKey, DataKinds.DatabaseId, cancellation);

        var connects = connectivity.Connects(id, live?.Version, latest?.Version);

        return new LambdaSummarySnapshot(
            lambda,
            id,
            allVersions,
            activations,
            live,
            latest,
            measured,
            facts,
            traffic,
            problems,
            files,
            kept,
            database,
            limits.Get(),
            connects,
            now
        );
    }

}
