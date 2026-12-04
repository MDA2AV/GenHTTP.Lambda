using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Workspace;

using Microsoft.EntityFrameworkCore;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Resolves lambda identities, keys, tiers and ownership/editability checks.
/// </summary>
public sealed class LambdaLookup(IDbContextFactory<LambdaDbContext> databases, ILimitsService limits, EditorAddresses editors) : ILambdaLookup
{

    public async ValueTask<long> RequireEditableAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await database.Lambdas.AsNoTracking().FirstOrDefaultAsync(l => l.PrivateKey == privateKey, cancellation)
                  ?? throw LambdaException.NotFound("This lambda does not exist (or has been deleted).");

        LambdaGuard.EnsureEditable(lambda, limits.PolicyOf(lambda.Tier));

        await editors.NoteAsync(lambda.Id);

        return lambda.Id;
    }

    public async ValueTask<long> RequireOwnAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await database.Lambdas.AsNoTracking().FirstOrDefaultAsync(l => l.PrivateKey == privateKey, cancellation)
                  ?? throw LambdaException.NotFound("This lambda does not exist (or has been deleted).");

        // a demo's key is announced, so what it holds of its owner's is nobody's to read
        if (limits.PolicyOf(lambda.Tier).ReadOnly)
        {
            throw LambdaException.Forbidden(LambdaGuard.ReadOnly(lambda.PublicKey));
        }

        return lambda.Id;
    }

    public async ValueTask<long?> GetIdAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        return await database.Lambdas.AsNoTracking()
                             .Where(l => l.PrivateKey == privateKey)
                             .Select(l => (long?)l.Id)
                             .FirstOrDefaultAsync(cancellation);
    }

    public async ValueTask<LambdaTier?> GetTierAsync(long lambdaId, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        return await database.Lambdas.AsNoTracking()
                             .Where(l => l.Id == lambdaId)
                             .Select(l => (LambdaTier?)l.Tier)
                             .FirstOrDefaultAsync(cancellation);
    }

    public async ValueTask<WorkspaceLimits?> GetWorkspaceLimitsAsync(long lambdaId, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var tier = await database.Lambdas.AsNoTracking()
                                 .Where(l => l.Id == lambdaId)
                                 .Select(l => (LambdaTier?)l.Tier)
                                 .FirstOrDefaultAsync(cancellation);

        if (tier == null)
        {
            return null;
        }

        return limits.WorkspaceOf(tier.Value, await DataSwitches.IsEnabledAsync(database, lambdaId, DataKinds.Workspace, cancellation));
    }

    public async ValueTask<string?> GetPrivateKeyAsync(string publicKey, CancellationToken cancellation = default)
    {
        if (!LambdaKeys.TryRead(publicKey, out var normalized))
        {
            return null;
        }

        await using var database = await databases.CreateDbContextAsync(cancellation);

        return await database.Lambdas.AsNoTracking()
                             .Where(l => l.PublicKey == normalized)
                             .Select(l => l.PrivateKey)
                             .FirstOrDefaultAsync(cancellation);
    }

    public async ValueTask<string?> GetPublicKeyAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        return await database.Lambdas.AsNoTracking()
                             .Where(l => l.PrivateKey == privateKey)
                             .Select(l => l.PublicKey)
                             .FirstOrDefaultAsync(cancellation);
    }

}
