using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;

using Microsoft.EntityFrameworkCore;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Takes turns over what adds a version to a lambda, changes what it has
/// online, or blocks and unblocks it - one lambda at a time.
/// </summary>
/// <remarks>
/// Shared by <see cref="LambdaVersioning"/> and <see cref="LambdaBlocking"/>
/// so saves, deployments, undeployments and blocks of one lambda serialize on
/// the same turn: two saves cannot pick the same version number, a merge finds
/// the newest version still unchanged, and a block landing while a deployment
/// compiles never lets that deployment go live.
///
/// Held across the awaits of the records it reads and writes, but never across
/// compiling: a deployment compiles before taking the turn.
/// </remarks>
public sealed class LambdaTurns
{
    private readonly Turns _turns = new();

    /// <summary>
    /// The lambda of the key, read once it is its turn to change.
    /// </summary>
    /// <param name="cancellation">Stops it before the turn is taken; the turn itself is waited for whoever cancels</param>
    /// <returns>The lambda, and the turn - to be disposed of once the change is written</returns>
    public async ValueTask<(LambdaEntity Lambda, IDisposable Turn)> TakeAsync(LambdaDbContext database, string privateKey, CancellationToken cancellation = default)
    {
        var id = await database.Lambdas.AsNoTracking()
                               .Where(l => l.PrivateKey == privateKey)
                               .Select(l => (long?)l.Id)
                               .FirstOrDefaultAsync(cancellation)
              ?? throw LambdaException.NotFound("This lambda does not exist (or has been deleted).");

        var turn = await _turns.TakeAsync(id);

        try
        {
            // read after waiting, so what it decides on is what the change
            // before it left behind
            return (await LambdaGuard.RequireAsync(database, privateKey, cancellation), turn);
        }
        catch
        {
            turn.Dispose();
            throw;
        }
    }

}
