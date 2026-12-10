using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// The panel that sees every lambda, and what it takes to reach it.
/// </summary>
[TestClass]
public sealed class AdminTests
{
    private const string Token = LambdaFixture.OperatorToken;

    [TestMethod]
    public async Task TheOperatorsDoorsAnswerToTheTokenAlone()
    {
        // nothing configured: the routes answer as though they do not exist
        await using (var without = await LambdaFixture.CreateAsync())
        {
            // as a copy of another installation's data would bring them along
            await using (var database = await without.Platform.Services.GetRequiredService<IDbContextFactory<LambdaDbContext>>().CreateDbContextAsync())
            {
                database.Settings.Add(new SettingEntity { Key = "guide.title", Value = "Rules of Acme" });
                database.Settings.Add(new SettingEntity { Key = "guide.text", Value = "- Every app is in German." });

                await database.SaveChangesAsync();
            }

            Assert.DoesNotContain("Rules of Acme", await Guide.ReadAsync(without), "nobody here could see or take them away");

            foreach (var path in new[] { "lambdas", "guide", "shared" })
            {
                using var anonymous = await without.OperateAsync(HttpMethod.Get, path, token: null);

                Assert.AreEqual(HttpStatusCode.NotFound, anonymous.StatusCode, path);

                using var guessed = await without.OperateAsync(HttpMethod.Get, path);

                Assert.AreEqual(HttpStatusCode.NotFound, guessed.StatusCode, $"{path}: an installation without an operator has nobody to answer");
            }

            // nor the server's own figures and log, which are served to nobody without a token
            foreach (var path in new[] { "/api/v1/logs", "/api/v1/telemetry", "/api/v1/telemetry/lambdas" })
            {
                using var nobody = await without.GetAsync(path);

                Assert.AreEqual(HttpStatusCode.NotFound, nobody.StatusCode, path);
            }
        }

        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel);

        var lambda = await fixture.CreateLambdaAsync("private");

        var limits = await fixture.OperateAsync<LimitsModel>(HttpMethod.Get, "limits");

        // the listing hands out the editor link, which is the whole of the
        // credential - the token is the only thing keeping it from being a giveaway
        using (var wrong = await fixture.OperateAsync(HttpMethod.Get, "lambdas", token: "not-the-token"))
        {
            Assert.AreEqual(HttpStatusCode.Forbidden, wrong.StatusCode);
            Assert.DoesNotContain(lambda.PrivateKey, await wrong.Content.ReadAsStringAsync());
        }

        foreach (var (method, path, body) in new (HttpMethod, string, object?)[]
                 {
                     (HttpMethod.Get, "lambdas", null), (HttpMethod.Get, "lambdas/private", null), (HttpMethod.Get, "overview", null),
                     (HttpMethod.Get, "storage", null), (HttpMethod.Post, "storage/measure", null), (HttpMethod.Put, "limits", null),
                     (HttpMethod.Put, "guide", new GuideRequest("Rules of Acme", "- Every app is in German.")),
                     (HttpMethod.Put, "shared/a.txt", "x"), (HttpMethod.Put, "settings", new SettingsModel(OptimizeDatabases: false)),
                     (HttpMethod.Put, "agent", new AgentSettingsRequest(Builds: false))
                 })
        {
            var content = body switch { null => null, string text => new StringContent(text), _ => Json(body) };

            using var anonymous = await fixture.OperateAsync(method, path, content, token: null);

            Assert.AreEqual(HttpStatusCode.Unauthorized, anonymous.StatusCode, $"{method} {path} without a token");

            content = body switch { null => null, string text => new StringContent(text), _ => Json(body) };

            using var guessed = await fixture.OperateAsync(method, path, content, token: "not-the-token");

            Assert.AreEqual(HttpStatusCode.Forbidden, guessed.StatusCode, $"{method} {path} with another");
        }

        // the server's own figures and log are the operator's as well
        foreach (var path in new[] { "/api/v1/logs", "/api/v1/telemetry", "/api/v1/telemetry/lambdas" })
        {
            using (var anonymous = await fixture.GetAsync(path))
            {
                Assert.AreEqual(HttpStatusCode.Unauthorized, anonymous.StatusCode, $"{path} without a token");
            }

            using var request = fixture.Host.GetRequest(path, HttpMethod.Get);

            request.Headers.Add("X-Admin-Token", "not-the-token");

            using var guessed = await fixture.Host.GetResponseAsync(request);

            Assert.AreEqual(HttpStatusCode.Forbidden, guessed.StatusCode, $"{path} with another");
        }

        // and nothing was changed by any of them
        Assert.IsTrue((await fixture.OperateAsync<SettingsModel>(HttpMethod.Get, "settings")).OptimizeDatabases);
        Assert.DoesNotContain("Rules of Acme", await Guide.ReadAsync(fixture));
        Assert.IsEmpty((await fixture.OperateAsync<SharedFilesResponse>(HttpMethod.Get, "shared")).Files);
        Assert.AreEqual(limits, await fixture.OperateAsync<LimitsModel>(HttpMethod.Get, "limits"));
        Assert.IsTrue((await fixture.OperateAsync<AgentSettingsResponse>(HttpMethod.Get, "agent")).Builds);
    }

    [TestMethod]
    public async Task TheOperatorFindsEveryLambdaByWhatItIsAndWhatItUses()
    {
        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel);

        await fixture.SeedDemosAsync();

        var online = await fixture.CreateLambdaAsync("online");
        var keeping = await fixture.CreateLambdaAsync("keeping");
        var plain = await fixture.CreateLambdaAsync("plain");

        await fixture.DeployAsync(online.PrivateKey, "return Inline.Create().Get(() => \"the source\");");

        using (await fixture.GetAsync("http://online.localhost/")) { }

        using (var on = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{keeping.PrivateKey}/data/database"))
        {
            Assert.AreEqual(HttpStatusCode.OK, on.StatusCode);
        }

        using (await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{keeping.PrivateKey}/data/secrets")) { }
        using (await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{plain.PrivateKey}/data/workspace")) { }

        // the overview counts them, the demos apart
        var overview = await OverviewAsync(fixture);
        var counted = overview.Lambdas;

        Assert.AreEqual(3, counted.Total, "the demos are counted apart");
        Assert.IsGreaterThan(0, counted.Demos);
        Assert.AreEqual(1, counted.Online);
        Assert.AreEqual(2, counted.Offline);
        Assert.AreEqual(3, counted.CreatedDay);
        Assert.AreEqual(3, counted.Tiers["Sandbox"]);
        Assert.AreEqual(counted.Demos, counted.Tiers["Demo"]);
        Assert.AreEqual(1, counted.Uses.Database, "a demo's database is not counted");
        Assert.AreEqual(2, counted.Uses.Workspace, "the workspace comes switched on, until it is switched off");
        Assert.AreEqual(3, counted.Full);
        Assert.IsTrue(overview.Newest.Any(l => l.PublicKey == "plain"), "the newest first, without the demos' being any different");

        // and every count leads to the lambdas it counts
        var links = new (string Query, int Count)[]
        {
            ("", counted.Total), ("state=online", counted.Online), ("state=offline", counted.Offline), ("state=blocked", counted.Blocked),
            ("tier=Sandbox", counted.Tiers["Sandbox"]), ("tier=Demo", counted.Demos), ("uses=database", counted.Uses.Database),
            ("uses=workspace", counted.Uses.Workspace), ("uses=secrets", counted.Uses.Secrets), ("uses=connects", counted.Uses.Connects),
            ("view=full", counted.Full), ("view=simple", counted.Simple), ("created=1", counted.CreatedDay), ("state=expiring", counted.Expiring),
        };

        foreach (var (query, expected) in links)
        {
            Assert.AreEqual(expected, (await ListAsync(fixture, query)).Matched, query);
        }

        // listed newest first, with what the panel needs to read and act on each
        var listing = await ListAsync(fixture, "");

        Assert.AreEqual(3, listing.Total, "the demos are left out unless they are asked for");
        Assert.AreEqual(1, listing.Deployed);
        CollectionAssert.AreEqual(new[] { "plain", "keeping", "online" }, listing.Lambdas.Select(l => l.PublicKey).ToArray());
        Assert.IsNotNull(listing.Lambdas[2].ActiveVersion);
        Assert.IsNull(listing.Lambdas[0].ActiveVersion);

        // deciding whether something is abusive means reading it, and the
        // editor is also where it can be emptied or corrected rather than only
        // deleted - so the panel hands out the editor link
        using (var raw = await fixture.GetAsOperatorAsync("/api/v1/admin/lambdas"))
        {
            Assert.Contains(online.PrivateKey, await raw.Content.ReadAsStringAsync());
        }

        var uses = listing.Lambdas.Single(l => l.PublicKey == "keeping").Uses!;

        Assert.IsTrue(uses.Secrets);
        Assert.IsTrue(uses.Database);
        Assert.IsTrue(uses.Workspace, "the workspace comes switched on");
        Assert.IsNull(uses.AnalyticsSince);
        Assert.AreEqual("Full", uses.View);
        Assert.IsFalse(listing.Lambdas.Single(l => l.PublicKey == "plain").Uses!.Workspace, "until it is switched off");
        Assert.IsFalse(listing.Lambdas.Single(l => l.PublicKey == "plain").Uses!.Database);

        var demos = await ListAsync(fixture, "tier=Demo");

        Assert.IsTrue(demos.Lambdas.All(l => l.Tier == "Demo"));
        Assert.AreEqual(demos.Matched + 3, (await ListAsync(fixture, "demos=true")).Total);

        // narrowed by state and use, each filter within what the others left
        async Task<string[]> Listed(string query) => [.. (await ListAsync(fixture, query)).Lambdas.Select(l => l.PublicKey)];

        CollectionAssert.AreEqual(new[] { "online" }, await Listed("state=online"));
        CollectionAssert.AreEquivalent(new[] { "keeping", "plain" }, await Listed("state=offline"));
        CollectionAssert.AreEqual(new[] { "keeping" }, await Listed("uses=database"));
        CollectionAssert.AreEqual(new[] { "keeping" }, await Listed("uses=Database,secrets"), "every feature named, in any case");
        CollectionAssert.AreEquivalent(new[] { "keeping", "online" }, await Listed("uses=workspace"));
        Assert.IsEmpty(await Listed("uses=database&state=online"), "each filter narrows what the others left");
        Assert.IsEmpty(await Listed("state=expiring"), "nothing new expires within the week");
        Assert.HasCount(3, await Listed("created=1&view=full"));
        CollectionAssert.AreEqual(new[] { "keeping", "online", "plain" }, await Listed("sort=key"));
        CollectionAssert.AreEqual(new[] { "online", "keeping", "plain" }, await Listed("sort=oldest"));

        foreach (var query in new[] { "state=sleeping", "uses=database,magic", "sort=price", "view=2" })
        {
            using var refused = await fixture.GetAsOperatorAsync($"/api/v1/admin/lambdas?{query}");

            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, $"a filter that does not exist: {query}");
        }

        // narrowed to a tier and searched by a domain
        using (await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/lambdas/keeping/tier", new TierRequest("Premium"))) { }
        using (await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/lambdas/keeping/domain", new DomainChangeRequest("fancy.example.org"))) { }

        var byTier = await ListAsync(fixture, "tier=Premium");

        Assert.AreEqual(1, byTier.Matched);
        Assert.AreEqual("fancy.example.org", byTier.Lambdas[0].Domain);
        Assert.IsTrue(byTier.Lambdas[0].DomainServed);

        CollectionAssert.AreEqual(new[] { "keeping" }, await Listed("search=example.org"));

        // and one is looked at in full, its code among it
        using (var response = await fixture.GetAsOperatorAsync("/api/v1/admin/lambdas/online"))
        {
            var detail = await response.GetContentAsync<AdminLambdaDetail>();

            Assert.AreEqual(online.PrivateKey, detail.Lambda.PrivateKey);
            Assert.AreEqual(2, detail.Versions.Count);
            Assert.AreEqual(1, detail.Activations.Count);
            Assert.AreEqual(1, detail.Traffic.Totals?.Requests);
        }

        // the template is version one, so what was deployed is the second
        using var code = await fixture.GetAsOperatorAsync("/api/v1/admin/lambdas/online/versions/2");

        Assert.Contains("the source", (await code.GetContentAsync<VersionContentResponse>()).Files[0].Code);
    }

    [TestMethod]
    public async Task TheOperatorPutsALambdaOnlineAndOfflineMovesItAndRemovesIt()
    {
        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel);

        var revived = await fixture.CreateLambdaAsync("revived");

        using (var started = await fixture.SendAsOperatorAsync(HttpMethod.Post, "/api/v1/admin/lambdas/revived/deployment/start", new DeploymentRequest(null)))
        {
            Assert.AreEqual(HttpStatusCode.OK, started.StatusCode);
        }

        using (var served = await fixture.GetAsync("http://revived.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, served.StatusCode);
        }

        using (var detail = await fixture.GetAsOperatorAsync("/api/v1/admin/lambdas/revived"))
        {
            Assert.AreEqual("admin", (await detail.GetContentAsync<AdminLambdaDetail>()).Activations[0].Origin);
        }

        using (await fixture.SendAsOperatorAsync(HttpMethod.Post, "/api/v1/admin/lambdas/revived/deployment/stop")) { }

        using (var after = await fixture.GetAsync("http://revived.localhost/"))
        {
            Assert.AreNotEqual(HttpStatusCode.OK, after.StatusCode);
        }

        Assert.AreEqual(1, (await ListAsync(fixture, "")).Total, "taken offline, not taken away");

        using (var moved = await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/lambdas/revived/tier", new TierRequest("premium")))
        {
            Assert.AreEqual(HttpStatusCode.OK, moved.StatusCode);

            var detail = await moved.GetContentAsync<AdminLambdaDetail>();

            Assert.AreEqual("Production", detail.Lambda.Tier, "premium, what production was called before, is read as it still");
            Assert.IsNull(detail.Lambda.KeptUntil, "the tier keeps it");
            CollectionAssert.AreEqual(new[] { "Sandbox", "Production", "System" }, detail.Tiers.ToArray());
        }

        using (var refused = await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/lambdas/revived/tier", new TierRequest("platinum")))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, "a tier that does not exist");
        }

        using (await fixture.SendAsOperatorAsync(HttpMethod.Delete, "/api/v1/admin/lambdas/revived")) { }

        Assert.AreEqual(0, (await ListAsync(fixture, "")).Total);

        using var gone = await fixture.GetAsync($"/api/v1/lambdas/{revived.PrivateKey}");

        Assert.AreEqual(HttpStatusCode.NotFound, gone.StatusCode);
    }

    #region Helpers

    private static async Task<AdminListingResponse> ListAsync(LambdaFixture fixture, string query)
    {
        using var response = await fixture.GetAsOperatorAsync($"/api/v1/admin/lambdas?{query}");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, query);

        return await response.GetContentAsync<AdminListingResponse>();
    }

    private static async Task<AdminOverviewResponse> OverviewAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsOperatorAsync("/api/v1/admin/overview");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        return await response.GetContentAsync<AdminOverviewResponse>();
    }

    private static readonly System.Text.Json.JsonSerializerOptions Web = new(System.Text.Json.JsonSerializerDefaults.Web);

    private static HttpContent Json(object body) => System.Net.Http.Json.JsonContent.Create(body, options: Web);

    #endregion

}
