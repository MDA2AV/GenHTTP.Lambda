using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// What the operator's dashboards are drawn from beyond the counts (see
/// <see cref="AdminTests"/>): what waits for a decision, the room left, and a
/// lambda summed up without opening its editor.
/// </summary>
[TestClass]
public sealed class AdminDashboardTests
{

    [TestMethod]
    public async Task TheOverviewSaysWhatWaitsForTheOperator()
    {
        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel);

        // a sandbox that removes what is unused within two days, and takes it
        // offline within one
        await fixture.Limits.SaveAsync(fixture.Limits.Get() with { OfflineAfter = TimeSpan.FromHours(24), RemovedAfter = TimeSpan.FromHours(48) });

        var asking = await fixture.CreateLambdaAsync("asking");

        var before = await OverviewAsync(fixture);

        Assert.AreEqual(0, before.Attention.ConnectivityWaiting);
        Assert.IsNull(before.Attention.ConnectivityWaitingSince);

        using (var asked = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{asking.PrivateKey}/connectivity", new ConnectivityRequest("The weather from api.example.org")))
        {
            Assert.AreEqual(HttpStatusCode.OK, asked.StatusCode);
        }

        // one that failed in the last hour, kept online by its tier
        var broken = await fixture.CreateLambdaAsync("broken");

        await fixture.DeployAsync(broken.PrivateKey, "return Inline.Create().Get(() => { throw new InvalidOperationException(\"no\"); });");
        await fixture.ChangeTierAsync(broken.PrivateKey, LambdaTier.Production);

        using (var failed = await fixture.GetAsync("http://broken.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.InternalServerError, failed.StatusCode);
        }

        // and two that go within the week
        await fixture.CreateLambdaAsync("offline");
        await fixture.CreateLambdaAsync("going");

        var after = await OverviewAsync(fixture);

        Assert.AreEqual(1, after.Attention.ConnectivityWaiting);
        Assert.IsNotNull(after.Attention.ConnectivityWaitingSince);
        Assert.AreEqual(1, after.Lambdas.Uses.Requested);

        var failing = after.Failing.Single();

        Assert.AreEqual("broken", failing.PublicKey);
        Assert.AreEqual(1, failing.HourFailed);
        Assert.AreEqual(1, failing.DayRequests);

        using var response = await fixture.GetAsOperatorAsync("/api/v1/admin/lambdas?state=expiring&sort=key");

        var listed = (await response.GetContentAsync<AdminListingResponse>()).Lambdas.Select(l => l.PublicKey).ToArray();

        CollectionAssert.AreEqual(new[] { "asking", "going", "offline" }, listed, "a lambda in production is kept");

        Assert.AreEqual(3, after.Lambdas.Removed);
        Assert.AreEqual(0, after.Lambdas.GoingOffline, "none of them is online");
        Assert.AreEqual(3, after.Lambdas.Expiring);
    }

    [TestMethod]
    public async Task TheStorageAndALambdaAreSummedUpWithoutOpeningItsEditor()
    {
        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel);

        // measured where it never was, rather than answered empty
        var first = await StorageAsync(fixture, HttpMethod.Get, "storage");

        Assert.IsNotNull(first.Measured);
        Assert.IsEmpty(first.Largest);

        var lambda = await fixture.CreateLambdaAsync("summed");

        await fixture.DeployAsync(lambda.PrivateKey);

        using (var on = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/data/database"))
        {
            Assert.AreEqual(HttpStatusCode.OK, on.StatusCode);
        }

        Assert.IsEmpty((await StorageAsync(fixture, HttpMethod.Get, "storage")).Largest, "the measurement is kept for the hour");

        var storage = await StorageAsync(fixture, HttpMethod.Post, "storage/measure");

        Assert.IsNotNull(storage.Measured);
        Assert.IsNotNull(storage.Disk, "the volume of a temporary folder describes itself");
        Assert.IsGreaterThan(0, storage.Disk.Free);

        Assert.IsTrue(storage.Parts.Any(p => p.Kind == "versions" && p.Bytes > 0));
        Assert.IsTrue(storage.Parts.Any(p => p.Kind == "platform" && p.Bytes > 0));

        var largest = storage.Largest.Single();

        Assert.AreEqual("summed", largest.PublicKey, "measured again at once");
        Assert.IsGreaterThan(0, largest.VersionBytes);
        Assert.IsGreaterThan(0, largest.DataBytes, "an empty database is a file");
        Assert.AreEqual(largest.DataBytes + largest.VersionBytes + largest.DraftBytes + largest.OtherBytes, largest.TotalBytes);

        Assert.IsEmpty(storage.Over);

        // what the lambda uses, as the operator reads it without its editor
        using (var drafted = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("Dark mode")))
        {
            Assert.AreEqual(HttpStatusCode.Created, drafted.StatusCode);
        }

        using (var published = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/source", new SourceRequest("MIT", null)))
        {
            Assert.AreEqual(HttpStatusCode.OK, published.StatusCode);
        }

        using var response = await fixture.GetAsOperatorAsync("/api/v1/admin/lambdas/summed");

        var detail = await response.GetContentAsync<AdminLambdaDetail>();

        Assert.IsNotNull(detail.Uses);
        Assert.IsTrue(detail.Uses.Database);
        Assert.IsTrue(detail.Uses.Workspace, "as it comes");
        Assert.IsFalse(detail.Uses.Secrets);
        Assert.AreEqual(1, detail.Uses.Drafts);
        Assert.IsTrue(detail.Uses.Source);

        Assert.AreEqual("Dark mode", detail.Features!.Single().Name);
        Assert.IsTrue(detail.Source!.Published);
        Assert.AreEqual("MIT", detail.Source.License.Id);
        Assert.IsNull(detail.Showcase);

        // the owner's overview, as the owner reads it
        Assert.IsNotNull(detail.Summary);
        Assert.IsTrue(detail.Summary.Storage.DatabaseEnabled);
        Assert.AreEqual(detail.Lambda.ActiveVersion, detail.Summary.Live?.Version);
    }

    #region Helpers

    private static async Task<AdminOverviewResponse> OverviewAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsOperatorAsync("/api/v1/admin/overview");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        return await response.GetContentAsync<AdminOverviewResponse>();
    }

    private static async Task<AdminStorageResponse> StorageAsync(LambdaFixture fixture, HttpMethod method, string path)
    {
        using var response = await fixture.OperateAsync(method, path);

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, path);

        return await response.GetContentAsync<AdminStorageResponse>();
    }

    #endregion

}
