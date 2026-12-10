using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Lambdas;

/// <summary>
/// The two timers a free lambda runs on, and the dates the editor shows for them.
/// </summary>
[TestClass]
public sealed class LifetimeTests
{

    /// <summary>
    /// A day of lifetime, and lambdas that say when they go - one never put
    /// online, one taken offline by its owner, and one left to its day.
    /// </summary>
    [TestMethod]
    public async Task ALambdaSaysWhenItGoesOfflineAndIsRemovedAndGoesWhenItsDayIsUp()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { DeploymentLifetime = TimeSpan.FromDays(1) });

        var meta = fixture.Platform.Services.GetRequiredService<ILambdaCatalog>();

        // a lambda knows when it would be removed - with nothing online yet
        var kept = await fixture.CreateLambdaAsync();

        var described = await DescribeAsync(fixture, kept.PrivateKey);

        Assert.IsNull(described.DeployedUntil, "nothing is online yet");
        Assert.AreEqual(described.Modified + fixture.Options.Retention, described.KeptUntil);

        // undeploying forgets the date
        var stopped = await fixture.CreateLambdaAsync();

        await fixture.DeployAsync(stopped.PrivateKey);

        using (var undeployed = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{stopped.PrivateKey}/deployment/stop"))
        {
            var offline = await undeployed.GetContentAsync<LambdaResponse>();

            Assert.IsNull(offline.DeployedAt);
            Assert.IsNull(offline.DeployedUntil);
        }

        // a deployment knows when it would go offline - measured from when it
        // was last wanted rather than from when it was put online, which for
        // a lambda just deployed is the same moment
        var lambda = await fixture.CreateLambdaAsync();

        await fixture.DeployAsync(lambda.PrivateKey);

        var online = await DescribeAsync(fixture, lambda.PrivateKey);

        Assert.IsNotNull(online.DeployedAt);
        Assert.AreEqual(online.Modified + fixture.Options.DeploymentLifetime, online.DeployedUntil);

        // and deploying again starts the day over, as the editor promises
        await Task.Delay(1100);

        await fixture.DeployAsync(lambda.PrivateKey);

        var again = await DescribeAsync(fixture, lambda.PrivateKey);

        Assert.IsNotNull(online.DeployedUntil);
        Assert.IsNotNull(again.DeployedUntil);
        Assert.IsGreaterThan(online.DeployedUntil.Value, again.DeployedUntil.Value, "the editor promises that deploying again extends it");

        // the lifetime runs from the deployment and not from the code: the
        // code is older than two hours, so a lifetime measured from the code
        // would take this offline
        var early = await meta.RunMaintenanceAsync(DateTime.UtcNow.AddHours(2));

        Assert.AreEqual(0, early.Undeployed, "a deployment two hours old is not stale");
        Assert.IsNotNull((await meta.GetAsync(lambda.PrivateKey))?.ActiveVersion);

        // and once its day is up, it is taken offline
        var late = await meta.RunMaintenanceAsync(DateTime.UtcNow.AddDays(2));

        Assert.AreEqual(1, late.Undeployed);

        var after = await meta.GetAsync(lambda.PrivateKey);

        Assert.IsNull(after?.ActiveVersion);
        Assert.IsNull(after?.DeployedUntil, "and it no longer claims to be online until anything");
    }

    private static async Task<LambdaResponse> DescribeAsync(LambdaFixture fixture, string privateKey)
    {
        using var response = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}");

        return await response.GetContentAsync<LambdaResponse>();
    }

}
