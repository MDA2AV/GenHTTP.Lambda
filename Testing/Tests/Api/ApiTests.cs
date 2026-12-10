using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// The endpoints the editor talks to.
/// </summary>
[TestClass]
public sealed class ApiTests
{

    [TestMethod]
    public async Task ALambdaIsCreatedChangedPutOnlineMovedAndRemoved()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync("my-lambda");

        Assert.AreEqual("my-lambda", lambda.PublicKey);
        Assert.AreEqual("http://my-lambda.localhost:8080/", lambda.PublicUrl, "its own address, below the hosting domain");
        Assert.AreEqual(lambda.PublicUrl, lambda.Address, "which is where it is linked to while it has no domain");
        Assert.AreEqual($"/editor/{lambda.PrivateKey}", lambda.EditorPath);
        Assert.AreEqual(1, lambda.LatestVersion);
        Assert.IsNull(lambda.ActiveVersion);
        Assert.IsFalse((await DeploymentOfAsync(fixture, lambda)).Deployed);

        // a key that is taken is said to be and cannot be taken again
        Assert.IsFalse((await DescribeAsync(fixture, "my-lambda")).Available);

        using (var conflict = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new CreateLambdaRequest("my-lambda", true)))
        {
            Assert.AreEqual(HttpStatusCode.Conflict, conflict.StatusCode);
        }

        // versions are saved, listed and read
        using (var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions",
                                                   LambdaFixture.Version("return Content.From(Resource.FromString(\"before\"));")))
        {
            Assert.AreEqual(HttpStatusCode.Created, saved.StatusCode);
        }

        using (var listed = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions"))
        {
            Assert.HasCount(2, await listed.GetContentAsync<List<VersionResponse>>());
        }

        using (var read = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions/2"))
        {
            Assert.Contains("before", (await read.GetContentAsync<VersionContentResponse>()).Files[0].Code);
        }

        // a change applies to the newest version and may go online at once
        using (var changed = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions/changes?deploy=true",
                                                     new VersionChangeRequest(null, null, [new FileEdit("lambda.cs", "before", "after")])))
        {
            Assert.AreEqual(HttpStatusCode.Created, changed.StatusCode, await changed.Content.ReadAsStringAsync());

            var result = await changed.GetContentAsync<SavedVersionResponse>();

            Assert.AreEqual(3, result.Version);
            Assert.IsTrue(result.Deployment?.Success);
        }

        using (var served = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/"))
        {
            Assert.AreEqual("after", await served.GetContentAsync());
        }

        var online = await DeploymentOfAsync(fixture, lambda);

        Assert.IsTrue(online.Deployed);
        Assert.AreEqual(3, online.Version);
        Assert.IsNotNull(online.DeployedUntil);

        // a key is described in one answer
        var free = await DescribeAsync(fixture, "Free-Key");

        Assert.AreEqual("free-key", free.PublicKey, "the key comes back the way it would be stored");
        Assert.IsTrue(free.Valid);
        Assert.IsTrue(free.Available);
        Assert.IsFalse(free.Exists);

        var taken = await DescribeAsync(fixture, "my-lambda");

        Assert.IsFalse(taken.Available);
        Assert.IsTrue(taken.Exists);
        Assert.IsTrue(taken.Deployed);
        Assert.IsNotNull(taken.Reason);

        var invalid = await DescribeAsync(fixture, "no");

        Assert.IsFalse(invalid.Valid);
        Assert.IsFalse(invalid.Available);
        Assert.IsNotNull(invalid.Reason);

        using (var stopped = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/deployment/stop"))
        {
            Assert.AreEqual(HttpStatusCode.OK, stopped.StatusCode);
        }

        Assert.IsFalse((await DeploymentOfAsync(fixture, lambda)).Deployed);

        // moved to another key, and an update that names nothing leaves it there
        using (var moved = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{lambda.PrivateKey}", new UpdateLambdaRequest("second-key")))
        {
            Assert.AreEqual("second-key", (await moved.GetContentAsync<LambdaResponse>()).PublicKey);
        }

        Assert.IsFalse((await DescribeAsync(fixture, "my-lambda")).Exists);

        using (var unchanged = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{lambda.PrivateKey}", new UpdateLambdaRequest(null)))
        {
            Assert.AreEqual("second-key", (await unchanged.GetContentAsync<LambdaResponse>()).PublicKey, "an update changes only what it names");
        }

        // and removed, after which the editor key opens nothing
        using (var deleted = await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}"))
        {
            Assert.IsTrue(deleted.IsSuccessStatusCode);
        }

        foreach (var key in new[] { lambda.PrivateKey, "thereisnosuchkey" })
        {
            using var gone = await fixture.GetAsync($"/api/v1/lambdas/{key}");

            Assert.AreEqual(HttpStatusCode.NotFound, gone.StatusCode, key);
            Assert.AreEqual("NotFound", (await gone.GetContentAsync<ErrorResponse>()).Error, key);
        }
    }

    [TestMethod]
    public async Task WhatTheApiRefusesItSaysAndChangesNothing()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        using (var terms = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new CreateLambdaRequest("nope", false)))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, terms.StatusCode, "the terms have to be accepted");
            Assert.AreEqual("Invalid", (await terms.GetContentAsync<ErrorResponse>()).Error);
        }

        Assert.IsFalse((await DescribeAsync(fixture, "nope")).Exists);

        var lambda = await fixture.CreateLambdaAsync();

        // code that would read the server's files is checked, and nothing is saved by checking it
        using (var response = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/code/check",
                                                       LambdaFixture.Code("return Content.From(Resource.FromString(File.ReadAllText(\"/etc/passwd\")));")))
        {
            var outcome = await response.GetContentAsync<CompilationResponse>();

            Assert.IsFalse(outcome.Success);
            Assert.IsNotEmpty(outcome.Diagnostics);
        }

        using (var versions = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions"))
        {
            Assert.HasCount(1, await versions.GetContentAsync<List<VersionResponse>>(), "checking does not create a version");
        }

        // broken code is saved, and refused going online with what is wrong with it
        using (var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions", LambdaFixture.Version("return;")))
        {
            Assert.AreEqual(HttpStatusCode.Created, saved.StatusCode);
        }

        using (var response = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/deployment/start", new DeploymentRequest(2)))
        {
            Assert.AreEqual(422, (int)response.StatusCode);

            var deployment = await response.GetContentAsync<DeploymentOutcomeResponse>();

            Assert.IsFalse(deployment.Success);
            Assert.IsNotEmpty(deployment.Diagnostics);
        }

        // asked of every resource below /lambdas in turn, and none of them has it
        using (var unknown = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/nothing"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, unknown.StatusCode);
        }

        // a path that is served, with a method it is not served with
        using (var wrong = await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/versions"))
        {
            Assert.AreEqual(HttpStatusCode.MethodNotAllowed, wrong.StatusCode);
        }
    }

    [TestMethod]
    public async Task ALambdaOpensInTheViewItWasMadeForUntilItsOwnerChangesIt()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var plain = await fixture.CreateLambdaAsync("for-a-developer");

        Assert.AreEqual("Full", plain.View, "the full view, unless asked otherwise");

        using (var response = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new CreateLambdaRequest("for-an-owner", true, View: "simple")))
        {
            Assert.AreEqual(HttpStatusCode.Created, response.StatusCode);
            Assert.AreEqual("Simple", (await response.GetContentAsync<LambdaResponse>()).View, "the view is read in any case");
        }

        using (var refused = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new CreateLambdaRequest("fancy", true, View: "fancy")))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode);
            Assert.Contains("Simple", (await refused.GetContentAsync<ErrorResponse>()).Message, "the refusal names the views there are");
        }

        Assert.IsFalse((await DescribeAsync(fixture, "fancy")).Exists, "and nothing was made anyway");

        // changed, kept, and left alone by an update that does not name it
        var key = plain.PrivateKey;

        using (var simple = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{key}", new UpdateLambdaRequest(null, "Simple")))
        {
            Assert.AreEqual("Simple", (await simple.GetContentAsync<LambdaResponse>()).View);
        }

        var kept = await ReadAsync(fixture, key);

        Assert.AreEqual("Simple", kept.View, "it is kept");
        Assert.AreEqual("for-a-developer", kept.PublicKey, "and nothing else changed");

        using (var renamed = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{key}", new UpdateLambdaRequest("changed-view")))
        {
            Assert.AreEqual("Simple", (await renamed.GetContentAsync<LambdaResponse>()).View, "a request that leaves it out leaves it alone");
        }

        using (var both = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{key}", new UpdateLambdaRequest("view-changed", "full")))
        {
            var changed = await both.GetContentAsync<LambdaResponse>();

            Assert.AreEqual("view-changed", changed.PublicKey);
            Assert.AreEqual("Full", changed.View);
        }

        // an update with a view there is not changes nothing, not even the key it names
        using (var refused = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{key}", new UpdateLambdaRequest("moved-anyway", "compact")))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode);
        }

        var unchanged = await ReadAsync(fixture, key);

        Assert.AreEqual("view-changed", unchanged.PublicKey, "the key it named did not move either");
        Assert.AreEqual("Full", unchanged.View);

        // and the view of a demo stays as it is
        var demo = await fixture.CreateLambdaAsync("some-demo");

        await fixture.MakeDemoAsync("some-demo");

        using var forbidden = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{demo.PrivateKey}", new UpdateLambdaRequest(null, "Simple"));

        Assert.AreEqual(HttpStatusCode.Forbidden, forbidden.StatusCode);
    }

    [TestMethod]
    public async Task ThePlatformDescribesItselfAndItsApi()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        using (var response = await fixture.GetAsync("/api/v1/system"))
        {
            var platform = await response.GetContentAsync<PlatformResponse>();

            Assert.IsNotEmpty(platform.Terms ?? "");
            Assert.IsNotEmpty(platform.Starters);
            Assert.IsNotEmpty(platform.Imports);
            Assert.IsNotEmpty(platform.Completions);
            Assert.AreEqual(fixture.Options.Sandbox.BuildBytes, platform.BuildBytes);
            Assert.IsFalse(platform.Build.Available, "there is no agent in the tests");
        }

        using var specification = await fixture.GetAsync("/api/v1/openapi.json");

        Assert.AreEqual(HttpStatusCode.OK, specification.StatusCode);

        var document = await specification.GetContentAsync();

        // one path of each resource, so a resource that is routed but not
        // discovered shows up here rather than as a gap in the browser
        foreach (var path in new[] { "/lambdas", "/versions", "/versions/zip", "/deployment/start", "/files", "/folders", "/code/check", "/keys", "/builds", "/agent/start", "/system" })
        {
            Assert.Contains(path, document, $"'{path}' is missing from the specification");
        }

        // there is no page of prices to link to
        using var page = await fixture.GetAsync("/en/enterprise", "text/html");

        Assert.AreEqual(HttpStatusCode.NotFound, page.StatusCode, "the page of the enterprise edition's prices went with its switch");

        using var features = await fixture.GetAsync("/api/v1/system/features");

        Assert.AreEqual(HttpStatusCode.NotFound, features.StatusCode, "and so did what the header asked about it");
    }

    /// <summary>
    /// Every other test calls the API through reflection to start faster; an
    /// installation compiles it, and the code generated for a method can fail
    /// where reflection does not - for the owner's routes and the operator's.
    /// </summary>
    [TestMethod]
    public async Task TheApiWorksCompiledAsAnInstallationRunsIt()
    {
        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel, compiled: true);

        var lambda = await fixture.CreateLambdaAsync("compiled");

        Assert.IsFalse((await DescribeAsync(fixture, "compiled")).Available);

        await fixture.DeployAsync(lambda.PrivateKey, "return Content.From(Resource.FromString(\"compiled\"));");

        Assert.IsTrue((await DeploymentOfAsync(fixture, lambda)).Deployed);

        using (var served = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/"))
        {
            Assert.AreEqual("compiled", await served.GetContentAsync());
        }

        foreach (var path in new[] { "/api/v1/admin/lambdas?page=1", "/api/v1/admin/lambdas?state=online&uses=database,drafts&view=full&created=7&sort=visited",
                                     "/api/v1/admin/overview", "/api/v1/admin/storage", "/api/v1/telemetry?minutes=5", "/api/v1/telemetry/lambdas",
                                     "/api/v1/logs?level=info", "/api/v1/admin/quiet-hours", "/api/v1/admin/optimization" })
        {
            using var response = await fixture.GetAsOperatorAsync(path);

            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, path);
        }
    }

    private static async Task<KeyResponse> DescribeAsync(LambdaFixture fixture, string key)
    {
        using var response = await fixture.GetAsync($"/api/v1/keys/{key}");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        return await response.GetContentAsync<KeyResponse>();
    }

    private static async Task<LambdaResponse> ReadAsync(LambdaFixture fixture, string privateKey)
    {
        using var response = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}");

        return await response.GetContentAsync<LambdaResponse>();
    }

    private static async Task<DeploymentResponse> DeploymentOfAsync(LambdaFixture fixture, LambdaResponse lambda)
    {
        using var response = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/deployment");

        return await response.GetContentAsync<DeploymentResponse>();
    }

}
