using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Meta;

using Microsoft.EntityFrameworkCore;

namespace GenHTTP.Lambda.Services.Features;

/// <summary>
/// Finds the feature of a lambda a caller means: by its key, its branch, or
/// its name.
/// </summary>
/// <remarks>
/// The key is what the platform hands out and what the preview's address
/// holds, but it is not what a caller knows a feature by: a push says
/// "Started the feature 'dark-mode'", a person names it "Dark mode", and an
/// agent that was told either reached for it and was refused. Each is safe to
/// take, since the caller holds the editor key already and the lookup stays
/// within its lambda - the key stays what guards the preview.
///
/// Tried in that order. The key is unique on the installation, the branch
/// within the lambda without regard to case (<see cref="FeatureBranches.Clashes"/>),
/// and stays when the feature is renamed. A name is neither unique nor kept,
/// so it is taken only where one feature has it, and one several share is
/// refused, naming the branches that tell them apart.
/// </remarks>
internal static class FeatureLookup
{

    #region Functionality

    /// <summary>
    /// The feature of the lambda the caller named, or nothing where none is
    /// called that.
    /// </summary>
    /// <exception cref="LambdaException">Several features of the lambda have the name given</exception>
    public static async ValueTask<FeatureEntity?> FindAsync(LambdaDbContext database, long lambdaId, string feature, CancellationToken cancellation)
    {
        var given = feature.Trim();

        if (given.Length == 0)
        {
            return null;
        }

        var key = given.ToLowerInvariant();

        if (await database.Features.AsNoTracking().FirstOrDefaultAsync(f => f.LambdaId == lambdaId && f.Key == key, cancellation) is { } byKey)
        {
            return byKey;
        }

        // a lambda has a handful of features at most (a limit), so they are
        // compared here rather than in the dialect's idea of case
        var candidates = await database.Features.AsNoTracking()
                                       .Where(f => f.LambdaId == lambdaId)
                                       .Select(f => new { f.Id, f.Branch, f.Name })
                                       .ToListAsync(cancellation);

        var id = candidates.FirstOrDefault(f => string.Equals(f.Branch, given, StringComparison.OrdinalIgnoreCase))?.Id;

        if (id == null)
        {
            var named = candidates.Where(f => string.Equals(f.Name.Trim(), given, StringComparison.OrdinalIgnoreCase)).ToList();

            if (named.Count > 1)
            {
                throw LambdaException.Invalid($"Several features of this lambda are called '{given}'. Name one by its branch: {string.Join(", ", named.Select(f => $"'{f.Branch}'"))}.");
            }

            id = named.SingleOrDefault()?.Id;
        }

        return id is { } found ? await database.Features.AsNoTracking().FirstOrDefaultAsync(f => f.Id == found, cancellation) : null;
    }

    #endregion

}
