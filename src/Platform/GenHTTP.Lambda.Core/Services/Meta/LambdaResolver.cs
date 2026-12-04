using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Settings;

using Microsoft.EntityFrameworkCore;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Resolves deployed lambdas by public key or identity, caching answers
/// against <see cref="DatabaseChanges"/> so serving does not query the
/// database on every request.
/// </summary>
public sealed class LambdaResolver : ILambdaResolution
{
    private readonly IDbContextFactory<LambdaDbContext> _databases;

    private readonly ILimitsService _limits;

    /// <summary>
    /// The lambdas being served, by the key in their path.
    /// </summary>
    private readonly ResolutionCache<string> _byKey;

    /// <summary>
    /// The lambdas being served, by id - how a lambda's own domain finds it.
    /// </summary>
    private readonly ResolutionCache<long> _byId;

    /// <summary>
    /// What the caches load with, made once rather than on every request
    /// that finds what they hold.
    /// </summary>
    private readonly Func<string, ValueTask<ResolvedLambda?>> _loadByKey;

    private readonly Func<long, ValueTask<ResolvedLambda?>> _loadById;

    public LambdaResolver(IDbContextFactory<LambdaDbContext> databases, ILimitsService limits, DatabaseChanges changes)
    {
        _databases = databases;
        _limits = limits;

        _byKey = new ResolutionCache<string>(changes);
        _byId = new ResolutionCache<long>(changes);

        _loadByKey = key => LoadAsync(database => database.Lambdas.AsNoTracking().FirstOrDefaultAsync(l => l.PublicKey == key));
        _loadById = id => LoadAsync(database => database.Lambdas.AsNoTracking().FirstOrDefaultAsync(l => l.Id == id));
    }

    #region Functionality

    /// <remarks>
    /// Asked on every request a lambda serves, so it is answered from memory
    /// (see <see cref="ResolutionCache{TKey}"/>) - a task that has completed,
    /// without a query - and only the first request after a write asks the
    /// database, which over SQLite answers on the thread that asks as well.
    /// No cancellation token: what is loaded is kept for every request after.
    /// </remarks>
    public ValueTask<ResolvedLambda?> ResolveAsync(string publicKey) => _byKey.ResolveAsync(publicKey, _loadByKey);

    public ValueTask<ResolvedLambda?> ResolveAsync(long id) => _byId.ResolveAsync(id, _loadById);

    private async ValueTask<ResolvedLambda?> LoadAsync(Func<LambdaDbContext, Task<LambdaEntity?>> find)
    {
        await using var database = await _databases.CreateDbContextAsync();

        var lambda = await find(database);

        // blocking takes it offline as well; this is for a deployment that
        // was being written down at the very moment the block was
        if (lambda?.ActiveVersion == null || lambda.Blocked != null)
        {
            return null;
        }

        var deployment = await database.Deployments.AsNoTracking()
                                       .FirstOrDefaultAsync(d => d.LambdaId == lambda.Id && d.Version == lambda.ActiveVersion);

        if (deployment == null)
        {
            return null;
        }

        var workspace = await DataSwitches.IsEnabledAsync(database, lambda.Id, DataKinds.Workspace);

        return new ResolvedLambda(lambda.Id, lambda.PublicKey, lambda.Tier, deployment.Version, deployment.Created, workspace,
                                  AnalyticsSince: lambda.AnalyticsSince, Connectivity: ConnectivityRule.Allows(_limits.PolicyOf(lambda.Tier), lambda.Connectivity));
    }

    #endregion

}
