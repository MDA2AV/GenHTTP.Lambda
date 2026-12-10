using System.Net;

using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Tests.Infrastructure;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Lambdas;

/// <summary>
/// What keeps a lambda online, and what eventually takes it away.
/// </summary>
[TestClass]
public sealed class InactivityTests
{

    /// <summary>
    /// A month of lifetime, a quarter of retention, and a lambda for each
    /// reason one is kept or taken offline - swept together, as they are.
    /// </summary>
    [TestMethod]
    public async Task TheSweepTakesOfflineWhatNobodyVisitedOrEditedAndLeavesTheRest()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with
        {
            DeploymentLifetime = TimeSpan.FromDays(30),
            Retention = TimeSpan.FromDays(90)
        });

        foreach (var key in new[] { "popular", "forgotten", "tended", "an-example", "visited" })
        {
            var lambda = await fixture.CreateLambdaAsync(key);

            await fixture.DeployAsync(lambda.PrivateKey);
        }

        // deployed a fortnight ago, and visited five minutes ago
        await Touch(fixture, "popular", deployed: DateTime.UtcNow.AddDays(-14), modified: DateTime.UtcNow.AddDays(-14), lastSeen: DateTime.UtcNow.AddMinutes(-5));

        // nobody has visited it for a month and a half
        var old = DateTime.UtcNow.AddDays(-45);

        await Touch(fixture, "forgotten", deployed: old, modified: old, lastSeen: old);

        // nobody has ever called it, but its author was here yesterday
        await Touch(fixture, "tended", deployed: DateTime.UtcNow.AddDays(-60), modified: DateTime.UtcNow.AddDays(-1), lastSeen: null);

        // a demo, untouched for more than a year
        var ancient = DateTime.UtcNow.AddDays(-400);

        await Touch(fixture, "an-example", deployed: ancient, modified: ancient, lastSeen: ancient, demo: true);

        // and one visited just now, whose visit is counted in memory until the sweep
        using (var response = await fixture.GetAsync("http://visited.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        }

        var report = await fixture.Catalog.RunMaintenanceAsync(DateTime.UtcNow);

        Assert.AreEqual(1, report.Undeployed, "the one nobody visited for a month");
        Assert.AreEqual(0, report.Deleted, "offline, but still there to be deployed again");

        await using var database = await Databases(fixture).CreateDbContextAsync();

        var online = await database.Lambdas.Where(l => l.ActiveVersion != null).Select(l => l.PublicKey).ToListAsync();

        Assert.Contains("popular", online, "being used is what keeps it up, not being recent");
        Assert.DoesNotContain("forgotten", online);
        Assert.Contains("tended", online, "being edited counts as much as being visited");
        Assert.Contains("an-example", online, "demos are the installation's own and are left alone");

        var visited = await database.Lambdas.SingleAsync(l => l.PublicKey == "visited");

        Assert.IsNotNull(visited.LastSeen, "the counters are in memory; this is where they land");
    }

    private static IDbContextFactory<LambdaDbContext> Databases(LambdaFixture fixture)
        => fixture.Platform.Services.GetRequiredService<IDbContextFactory<LambdaDbContext>>();

    private static async Task Touch(LambdaFixture fixture, string key, DateTime deployed, DateTime modified,
                                    DateTime? lastSeen, bool demo = false)
    {
        await using var database = await Databases(fixture).CreateDbContextAsync();

        var row = await database.Lambdas.SingleAsync(l => l.PublicKey == key);

        row.Deployed = deployed;
        row.Modified = modified;
        row.LastSeen = lastSeen;
        if (demo)
        {
            row.Tier = LambdaTier.Demo;
        }

        await database.SaveChangesAsync();
    }

}
