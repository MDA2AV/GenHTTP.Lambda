using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Databases;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Settings;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Manages lambda lifecycle, catalog reads, operator listing/counts/events and
/// periodic lifetime maintenance.
/// </summary>
public sealed class LambdaCatalog(IDbContextFactory<LambdaDbContext> databases, ILimitsService limits, IDatabaseVault databaseVault,
                                  LambdaHistory history, LambdaLifetime lifetime, LambdaRemoval removal, LambdaDescriber describer,
                                  LambdaListing listing, EventReader events, EditorAddresses editors, IAgentJournal journal,
                                  ILogger<LambdaCatalog> logger)
    : ILambdaCatalog
{
    private const int KeyAttempts = 8;

    #region Lifecycle

    public async ValueTask<LambdaInfo> CreateAsync(string? publicKey, string? template = null, EditorView view = EditorView.Full, VersionAuthor? author = null,
                                                   CancellationToken cancellation = default)
    {
        var requested = !string.IsNullOrWhiteSpace(publicKey);

        if (template != null && !TemplateCatalog.Exists(template))
        {
            throw LambdaException.Invalid($"There is nothing called '{template}' to start from. Leave it out for an empty lambda, or name a demo: {string.Join(", ", DemoCatalog.All.Select(d => d.Id))}.");
        }

        if (requested)
        {
            if (!LambdaKeys.TryNormalize(publicKey, out var wanted, out var reason))
            {
                throw LambdaException.Invalid(reason!);
            }

            if (LambdaKeys.IsDemo(wanted))
            {
                throw LambdaException.Invalid(LambdaKeys.DemoReason);
            }
        }

        await using var database = await databases.CreateDbContextAsync(cancellation);

        var now = DateTime.UtcNow;

        for (var attempt = 0; attempt < KeyAttempts; attempt++)
        {
            LambdaKeys.TryNormalize(requested ? publicKey : LambdaKeys.CreatePublicKey(), out var key, out _);

            var entity = new LambdaEntity
            {
                PublicKey = key,
                PrivateKey = LambdaKeys.CreatePrivateKey(),
                Tier = limits.Get().DefaultTier,
                View = view,
                Created = now,
                Modified = now
            };

            database.Lambdas.Add(entity);

            try
            {
                await database.SaveChangesAsync(cancellation);
            }
            catch (DbUpdateException) when (!requested)
            {
                // generated key collided with an existing one, try the next
                database.Entry(entity).State = EntityState.Detached;
                continue;
            }
            catch (DbUpdateException)
            {
                throw LambdaException.Conflict("This key is already in use.");
            }

            // the lambda is there from here on, so what it starts with is
            // written whoever cancels
            await SeedAsync(database, entity, template, now);

            // after the insert rather than before: the id the event refers to
            // is the one the database just handed out
            await history.RecordAsync(database, entity, LambdaEvent.Created);

            await database.SaveChangesAsync(CancellationToken.None);

            // a copy of a demo that keeps its records in a database starts
            // with one, or the first thing it does is fail for want of it
            if (DemoCatalog.Find(template)?.Database == true)
            {
                // the lambda is there from here on, so its database is made whoever cancels
                await databaseVault.CreateAsync(entity.Id, CancellationToken.None);
            }

            logger.LogInformation("Created lambda {Lambda} #{LambdaId}", entity.PublicKey, entity.Id);

            await journal.RecordAsync(author, new AgentEffect(AgentEffectKind.Created, entity.Id), CancellationToken.None);

            return await describer.DescribeAsync(database, entity, CancellationToken.None);
        }

        throw LambdaException.Conflict("Unable to find a free key, please try again.");
    }

    private async ValueTask SeedAsync(LambdaDbContext database, LambdaEntity lambda, string? template, DateTime now)
    {
        var demo = DemoCatalog.Find(template);

        var note = new VersionNote(Change: demo != null ? $"Started as a copy of the demo '{demo.Id}'" : "Started empty",
                                   Origin: VersionOrigin.Template);

        await history.AppendAsync(database, lambda, TemplateCatalog.ForKey(template, lambda.PublicKey), now, note);

        if (demo?.Database == true)
        {
            database.DataStores.Add(new DataStoreEntity { LambdaId = lambda.Id, Kind = DataKinds.DatabaseId, Enabled = true, Changed = now });
        }
    }

    public async ValueTask<LambdaInfo> ChangeViewAsync(string privateKey, EditorView view, VersionAuthor? author = null, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

        LambdaGuard.EnsureEditable(lambda, limits.PolicyOf(lambda.Tier));

        if (lambda.View != view)
        {
            var previous = lambda.View;

            lambda.View = view;
            lambda.Modified = DateTime.UtcNow;

            await database.SaveChangesAsync(cancellation);

            logger.LogInformation("Changed view of lambda {Lambda} #{LambdaId} from {Previous} to {View}",
                                  lambda.PublicKey, lambda.Id, previous, view);

            await journal.RecordAsync(author, new AgentEffect(AgentEffectKind.Viewed, lambda.Id, Name: EditorViewNames.Name(view)), CancellationToken.None);
        }

        return await describer.DescribeAsync(database, lambda, CancellationToken.None);
    }

    public async ValueTask DeleteAsync(string privateKey, VersionOrigin? origin = null)
    {
        await using var database = await databases.CreateDbContextAsync();

        var lambda = await LambdaGuard.RequireAsync(database, privateKey);

        var policy = limits.PolicyOf(lambda.Tier);

        // the operator may delete what they blocked, which is one of the two
        // ways out of a block, and a system lambda, which nobody else may;
        // a demo stays the installation's either way
        if (origin == VersionOrigin.Admin && !policy.ReadOnly)
        {
            await removal.RemoveAsync(database, lambda);

            logger.LogInformation("Deleted lambda {Lambda} #{LambdaId}", lambda.PublicKey, lambda.Id);

            return;
        }

        LambdaGuard.EnsureEditable(lambda, policy);

        if (!policy.DeletedByOwner)
        {
            throw LambdaException.Forbidden($"'{lambda.PublicKey}' is one of the installation's own lambdas ({policy.Name}), which the platform depends on: "
                                          + "it is not deleted with its editor key. Only the operator of the installation can delete it.");
        }

        await removal.RemoveAsync(database, lambda);

        logger.LogInformation("Deleted lambda {Lambda} #{LambdaId}", lambda.PublicKey, lambda.Id);
    }

    #endregion

    #region Reading and listing

    public async ValueTask<LambdaInfo?> GetAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await database.Lambdas.FirstOrDefaultAsync(l => l.PrivateKey == privateKey, cancellation);

        return lambda == null ? null : await describer.DescribeAsync(database, lambda, cancellation);
    }

    public ValueTask<LambdaPage> ListAsync(LambdaQuery query, int skip = 0, int take = int.MaxValue, CancellationToken cancellation = default)
        => listing.ListAsync(query, skip, take, cancellation);

    public async ValueTask<LambdaUses> GetUsesAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await database.Lambdas.AsNoTracking().FirstOrDefaultAsync(l => l.PrivateKey == privateKey, cancellation)
                     ?? throw LambdaException.NotFound("This lambda does not exist (or has been deleted).");

        return (await listing.UsesOfAsync(database, [lambda], cancellation))[lambda.Id];
    }

    public async ValueTask<LambdaCounts> CountAsync(CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        // one after another: a context answers one query at a time
        var lambdas = await database.Lambdas.CountAsync(cancellation);
        var deployed = await database.Lambdas.CountAsync(l => l.ActiveVersion != null, cancellation);
        var versions = await database.Deployments.CountAsync(cancellation);

        return new LambdaCounts(lambdas, deployed, versions);
    }

    public ValueTask<EventHistory> GetEventsAsync(int days, CancellationToken cancellation = default)
        => events.HistoryAsync(days, cancellation);

    #endregion

    #region Maintenance

    public async ValueTask<MaintenanceReport> RunMaintenanceAsync(DateTime now, CancellationToken cancellation = default)
    {
        var report = await lifetime.SweepAsync(now, cancellation);

        await using var database = await databases.CreateDbContextAsync(cancellation);

        await editors.PruneAsync(database, now, cancellation);

        return report;
    }

    #endregion

}
