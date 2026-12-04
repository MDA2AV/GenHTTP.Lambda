using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Tests.Infrastructure;

namespace GenHTTP.Lambda.Tests.Lambdas;

/// <summary>
/// Creating, editing and retiring a lambda, without going through HTTP.
/// </summary>
[TestClass]
public sealed class MetaServiceTests
{

    [TestMethod]
    public async Task ALambdaIsCreatedSavedPutOnlineAndOfflineMovedAndDeletedByItsService()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await NewLambdasStartWithTheExampleAsync(fixture);
        await KeysAreClaimedExactlyOnceAsync(fixture);
        await SavingCreatesANewVersionAsync(fixture);
        await EmptyCodeIsRejectedAsync(fixture);
        await DeployingAndRetiringSwitchTheLambdaOnAndOffAsync(fixture);
        await CodeThatDoesNotBuildStaysOfflineAsync(fixture);
        await LambdasCanMoveToAnotherKeyAsync(fixture);
        await DeletingRemovesEverythingAsync(fixture);
    }

    private static async Task NewLambdasStartWithTheExampleAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.Catalog.CreateAsync(null);

        Assert.AreEqual("Sandbox", lambda.Tier);
        Assert.AreEqual(1, lambda.LatestVersion);
        Assert.IsNull(lambda.ActiveVersion, "a new lambda is not online yet");

        var seeded = await fixture.Versions.GetVersionAsync(lambda.PrivateKey, 1);

        Assert.Contains(lambda.PublicKey, seeded.Files.Single(f => f.Name == LambdaSource.EntryName).ReadText(), "the example mentions the URL of the lambda");
    }

    private static async Task KeysAreClaimedExactlyOnceAsync(LambdaFixture fixture)
    {
        await fixture.Catalog.CreateAsync("taken");

        var availability = await fixture.Hosting.DescribeKeyAsync("taken");

        Assert.IsFalse(availability.Available);
        Assert.IsNotNull(availability.Reason);

        var conflict = await Assert.ThrowsExactlyAsync<LambdaException>(async () => await fixture.Catalog.CreateAsync("taken"));

        Assert.AreEqual(LambdaError.Conflict, conflict.Error);
    }

    private static async Task SavingCreatesANewVersionAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.Catalog.CreateAsync(null);

        var saved = await fixture.Versions.SaveAsync(lambda.PrivateKey, LambdaFixture.Snippet("return Content.From(Resource.FromString(\"second\"));"));

        Assert.AreEqual(2, saved.Version);

        var versions = await fixture.Versions.GetVersionsAsync(lambda.PrivateKey);

        Assert.HasCount(2, versions);
        Assert.AreEqual(2, versions[0].Version, "the newest version comes first");

        var content = await fixture.Versions.GetVersionAsync(lambda.PrivateKey, 2);

        Assert.Contains("second", content.Files.Single().ReadText());
    }

    private static async Task EmptyCodeIsRejectedAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.Catalog.CreateAsync(null);

        var error = await Assert.ThrowsExactlyAsync<LambdaException>(async () => await fixture.Versions.SaveAsync(lambda.PrivateKey, LambdaFixture.Snippet("   ")));

        Assert.AreEqual(LambdaError.Invalid, error.Error);
    }

    private static async Task DeployingAndRetiringSwitchTheLambdaOnAndOffAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.Catalog.CreateAsync(null);

        var deployment = await fixture.Versions.DeployAsync(lambda.PrivateKey, null);

        Assert.IsTrue(deployment.Success);
        Assert.AreEqual(1, deployment.Lambda?.ActiveVersion);

        Assert.IsNotNull(await fixture.Resolution.ResolveAsync(lambda.PublicKey));

        var retired = await fixture.Versions.UndeployAsync(lambda.PrivateKey);

        Assert.IsNull(retired.ActiveVersion);
        Assert.IsNull(await fixture.Resolution.ResolveAsync(lambda.PublicKey), "an undeployed lambda no longer resolves");

        var status = await fixture.Hosting.DescribeKeyAsync(lambda.PublicKey);

        Assert.IsTrue(status.Exists);
        Assert.IsFalse(status.Deployed);
    }

    private static async Task CodeThatDoesNotBuildStaysOfflineAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.Catalog.CreateAsync(null);

        await fixture.Versions.SaveAsync(lambda.PrivateKey, LambdaFixture.Snippet("return this is not csharp;"));

        var deployment = await fixture.Versions.DeployAsync(lambda.PrivateKey, null);

        Assert.IsFalse(deployment.Success);
        Assert.IsNotEmpty(deployment.Diagnostics);
        Assert.IsNull(deployment.Lambda?.ActiveVersion, "the broken version did not go online");
    }

    private static async Task LambdasCanMoveToAnotherKeyAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.Catalog.CreateAsync("before");

        var moved = await fixture.Hosting.ChangeKeyAsync(lambda.PrivateKey, "after");

        Assert.AreEqual("after", moved.PublicKey);
        Assert.IsFalse((await fixture.Hosting.DescribeKeyAsync("before")).Exists);

        await fixture.Catalog.CreateAsync("occupied");

        var conflict = await Assert.ThrowsExactlyAsync<LambdaException>(async () => await fixture.Hosting.ChangeKeyAsync(lambda.PrivateKey, "occupied"));

        Assert.AreEqual(LambdaError.Conflict, conflict.Error);
    }

    private static async Task DeletingRemovesEverythingAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.Catalog.CreateAsync(null);

        await fixture.Catalog.DeleteAsync(lambda.PrivateKey);

        Assert.IsNull(await fixture.Catalog.GetAsync(lambda.PrivateKey));
        Assert.IsFalse((await fixture.Hosting.DescribeKeyAsync(lambda.PublicKey)).Exists);
    }

    [TestMethod]
    public async Task MaintenanceRetiresDeploymentsBeforeItRemovesLambdas()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.Catalog.CreateAsync(null);

        await fixture.Versions.DeployAsync(lambda.PrivateKey, null);

        var untouched = await fixture.Catalog.RunMaintenanceAsync(DateTime.UtcNow);

        Assert.AreEqual(0, untouched.Undeployed);
        Assert.AreEqual(0, untouched.Deleted);

        var aged = DateTime.UtcNow + fixture.Options.DeploymentLifetime + TimeSpan.FromMinutes(1);

        var retired = await fixture.Catalog.RunMaintenanceAsync(aged);

        Assert.AreEqual(1, retired.Undeployed);
        Assert.IsNull((await fixture.Catalog.GetAsync(lambda.PrivateKey))?.ActiveVersion);

        var abandoned = DateTime.UtcNow + fixture.Options.Retention + TimeSpan.FromDays(1);

        var removed = await fixture.Catalog.RunMaintenanceAsync(abandoned);

        Assert.AreEqual(1, removed.Deleted);
        Assert.IsNull(await fixture.Catalog.GetAsync(lambda.PrivateKey));
    }

}
