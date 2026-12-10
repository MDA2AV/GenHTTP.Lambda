using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Catalog;

/// <summary>
/// The lambdas the installation keeps online to be read, the tier that keeps
/// anybody holding their announced keys from changing them, and what a new
/// lambda starts as: nothing much, or a copy of one of them.
/// </summary>
/// <remarks>
/// Seeding compiles every demo, so it is done once and everything about the
/// demos asked of the same installation.
/// </remarks>
[TestClass]
public sealed class DemoTests
{

    [TestMethod]
    public async Task TheDemosAreSeededOfferedOnlineReadOnlyAndCopiedToStartFrom()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        // a demo dropped from the catalogue should not sit on its key for ever
        var stale = await fixture.CreateLambdaAsync("example-gone-away");

        await fixture.MakeDemoAsync(stale.PublicKey);

        await fixture.SeedDemosAsync();

        Assert.IsFalse((await fixture.Hosting.DescribeKeyAsync("example-gone-away")).Exists, "a demo that is no longer one is retired");
        Assert.IsTrue((await fixture.Hosting.DescribeKeyAsync("demo-crud")).Exists);

        // every demo is offered and online - and where one is not, it is said why it did not compile
        using (var response = await fixture.GetAsync("/api/v1/demos"))
        {
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

            var demos = await response.GetContentAsync<List<DemoResponse>>();

            CollectionAssert.AreEqual(DemoCatalog.All.Select(d => d.Id).ToArray(), demos.Select(d => d.Id).ToArray());

            foreach (var demo in demos)
            {
                if (!demo.Live)
                {
                    var known = DemoCatalog.All.Single(d => d.Id == demo.Id);

                    var outcome = await fixture.Deployments.ValidateAsync(TemplateCatalog.ForKey(known.Id, known.Key));

                    Assert.Fail($"'{demo.Id}' should be answering once seeded:\n" + string.Join("\n", outcome.Diagnostics.Select(d => $"  {d.Severity} {d.File}:{d.Line} {d.Message}")));
                }

                Assert.AreEqual(demo.PublicKey, demo.PrivateKey, "a demo's editor key is its public key, announced");
                Assert.AreEqual(LambdaSource.EntryName, demo.Files[0]);

                using var page = await fixture.GetAsync(demo.Address);

                Assert.AreEqual(HttpStatusCode.OK, page.StatusCode, $"'{demo.Id}' should serve its page");
                Assert.AreEqual("text/html", page.Content.Headers.ContentType?.MediaType);
            }
        }

        // the demos are what agents learn from, so they show what is written
        // beside a program as well as the program
        foreach (var demo in DemoCatalog.All)
        {
            var files = DemoCatalog.FilesFor(demo);

            Assert.IsEmpty(ContextPages.Missing(VersionFile.FromSent(files)), $"{demo.Id} has all three pages");
            Assert.IsTrue(files.Any(f => f.Name == "tests/smoke.mjs"), $"{demo.Id} has a script its tests run");

            using var summary = await fixture.GetAsync($"/api/v1/lambdas/{demo.Key}/summary");

            var about = (await summary.GetContentAsync<LambdaSummaryResponse>()).Documentation.About;

            Assert.IsFalse(string.IsNullOrWhiteSpace(about), $"{demo.Id} says what it is in a paragraph the overview shows");
            Assert.IsLessThan(280, about!.Length, $"{demo.Id} says it in a paragraph, not a page");
        }

        // and every one is offered as something to build, beside starting empty, which copies nothing
        using (var response = await fixture.GetAsync("/api/v1/system"))
        {
            var platform = await response.GetContentAsync<PlatformResponse>();

            CollectionAssert.AreEqual(DemoCatalog.All.Select(d => d.Id).Append(TemplateCatalog.EmptyId).ToArray(), platform.Starters.Select(s => s.Id).ToArray());

            Assert.IsNull(platform.Starters[^1].Demo, "starting empty copies nothing");
        }

        // a demo is read like any other lambda
        using (var lambda = await fixture.GetAsync("/api/v1/lambdas/demo-crud"))
        {
            Assert.AreEqual(HttpStatusCode.OK, lambda.StatusCode);
            Assert.AreEqual(nameof(LambdaTier.Demo), (await lambda.GetContentAsync<LambdaResponse>()).Tier);
        }

        foreach (var (path, what) in new[] { ("versions/1", "its code and history are there to be read"), ("logs", "and so is how it answers"), ("files", "and what it keeps") })
        {
            using var read = await fixture.GetAsync($"/api/v1/lambdas/demo-crud/{path}");

            Assert.AreEqual(HttpStatusCode.OK, read.StatusCode, what);
        }

        // and checking code against it is not changing it - but nobody can change it
        using (var check = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas/demo-crud/code/check", LambdaFixture.Code("return Inline.Create();")))
        {
            Assert.AreEqual(HttpStatusCode.OK, check.StatusCode);
        }

        const string key = "demo-crud";

        (HttpMethod Method, string Path, object? Body)[] attempts =
        [
            (HttpMethod.Post, $"/api/v1/lambdas/{key}/versions", LambdaFixture.Version("return Inline.Create();")),
            (HttpMethod.Post, $"/api/v1/lambdas/{key}/deployment/start", new DeploymentRequest(1)),
            (HttpMethod.Post, $"/api/v1/lambdas/{key}/deployment/stop", null),
            (HttpMethod.Patch, $"/api/v1/lambdas/{key}", new UpdateLambdaRequest("mine-now")),
            (HttpMethod.Delete, $"/api/v1/lambdas/{key}", null),
            (HttpMethod.Put, $"/api/v1/lambdas/{key}/files/tasks.json", new FileRequest(Convert.ToBase64String("[]"u8.ToArray()))),
            (HttpMethod.Delete, $"/api/v1/lambdas/{key}/files/tasks.json", null),
            (HttpMethod.Put, $"/api/v1/lambdas/{key}/folders/mine", null),
            (HttpMethod.Put, $"/api/v1/lambdas/{key}/showcase", new ShowcaseRequest("Mine", "Now mine", null)),
            (HttpMethod.Delete, $"/api/v1/lambdas/{key}/showcase", null)
        ];

        foreach (var (method, path, body) in attempts)
        {
            using var response = await fixture.SendAsync(method, path, body);

            Assert.AreEqual(HttpStatusCode.Forbidden, response.StatusCode, $"{method} {path} should be refused");
        }

        var unchanged = await fixture.Catalog.GetAsync(key);

        Assert.AreEqual(1, unchanged!.LatestVersion, "nothing was saved");
        Assert.IsNotNull(unchanged.ActiveVersion, "and it is still online");

        // the demo tier is not handed out by hand, and not taken away either
        var somebodys = await fixture.CreateLambdaAsync("somebodys");

        await Assert.ThrowsExactlyAsync<LambdaException>(async () => await fixture.ChangeTierAsync(somebodys.PrivateKey, LambdaTier.Demo),
                                                         "the seeder would delete it on the next start");

        await Assert.ThrowsExactlyAsync<LambdaException>(async () => await fixture.ChangeTierAsync("demo-crud", LambdaTier.Sandbox),
                                                         "and it would be anybody's to change");

        // the keys of demos cannot be claimed
        using (var created = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new CreateLambdaRequest("demo-mine", true, null)))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, created.StatusCode);
        }

        using (var moved = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{somebodys.PrivateKey}", new UpdateLambdaRequest("demo-mine")))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, moved.StatusCode);
        }

        using (var described = await fixture.GetAsync("/api/v1/keys/demo-mine"))
        {
            var claimed = await described.GetContentAsync<KeyResponse>();

            Assert.IsFalse(claimed.Valid);
            Assert.IsFalse(claimed.Available);
        }

        // a copy of a demo is one's own
        var copy = await fixture.CreateLambdaAsync(template: "demo-crud");

        Assert.AreEqual(nameof(LambdaTier.Sandbox), copy.Tier);

        await fixture.DeployAsync(copy.PrivateKey);

        using (var tasks = await fixture.GetAsync($"http://{copy.PublicKey}.localhost/tasks/", "application/json"))
        {
            Assert.AreEqual(HttpStatusCode.OK, tasks.StatusCode);
        }

        // nothing chosen means an empty lambda that works
        var blank = await fixture.CreateLambdaAsync("blank");

        using (var response = await fixture.GetAsync($"/api/v1/lambdas/{blank.PrivateKey}/versions/1"))
        {
            var version = await response.GetContentAsync<VersionContentResponse>();

            Assert.HasCount(1, version.Files, "empty means one file");
            Assert.Contains("blank", version.Files[0].Code, "the key belongs in the comments");
        }

        await fixture.DeployAsync(blank.PrivateKey);

        using (var answer = await fixture.GetAsync("http://blank.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, answer.StatusCode);
        }

        // and a starting point there is not is refused
        using (var unknown = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new { publicKey = (string?)null, acceptedTerms = true, template = "rest-service" }))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, unknown.StatusCode);
        }

        // seeding again changes nothing: a demo that is current is left alone
        await fixture.SeedDemosAsync();

        var versions = await fixture.Versions.GetVersionsAsync("demo-crud");

        Assert.HasCount(1, versions, "a demo that is current is left alone");
        Assert.AreEqual("system", versions[0].Origin);

        // and the demos outlive the sweeps - far enough ahead that everything else would be long gone
        await fixture.Catalog.RunMaintenanceAsync(DateTime.UtcNow.AddYears(1));

        var status = await fixture.Hosting.DescribeKeyAsync("demo-crud");

        Assert.IsTrue(status.Exists, "a demo nobody has opened for a year is still wanted");
        Assert.IsTrue(status.Deployed, "and it should still be answering");
    }

    [TestMethod]
    public void ACopyOfADemoDoesNotClaimToBeOne()
    {
        foreach (var demo in DemoCatalog.All)
        {
            var copy = TemplateCatalog.FilesFor(demo.Id, "mine");

            var original = DemoCatalog.FilesFor(demo);

            Assert.AreEqual(LambdaSource.EntryName, copy[0].Name, "the snippet comes first");
            Assert.IsNull(LambdaSource.Validate(copy), $"a copy of {demo.Id} would be refused");
            CollectionAssert.AreEqual(original.Select(f => f.Name).ToArray(), copy.Select(f => f.Name).ToArray(), "the same files");

            foreach (var file in copy)
            {
                Assert.DoesNotContain("read-only demo", file.Code, $"{demo.Id}/{file.Name} is a copy, and its owner may change it");
                Assert.DoesNotContain("[demo]", file.Code, $"{demo.Id}/{file.Name} still carries a marker");
                Assert.DoesNotContain("{{KEY}}", file.Code);
            }

            Assert.IsTrue(original.Any(f => f.Code.Contains("read-only demo", StringComparison.Ordinal)), $"the demo {demo.Id} itself says what it is");
            Assert.IsFalse(original.Any(f => f.Code.Contains("[demo]", StringComparison.Ordinal)), "without its markers");
        }
    }

}
