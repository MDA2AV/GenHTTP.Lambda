using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Server;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Web;

/// <summary>
/// The HTTP challenges of an ACME client, answered while the server runs -
/// for the platform and for a lambda's own domain alike.
/// </summary>
[TestClass]
public sealed class AcmeChallengeTests
{

    private const string Token = "Xk3-q_9ZtR2vB7mNcW4yLpAe";

    private const string Answer = "Xk3-q_9ZtR2vB7mNcW4yLpAe.thumbprint-of-the-account-key";

    /// <summary>
    /// On an installation that turns away every host it does not know - the
    /// certificate of a domain is issued before its owner enters it.
    /// </summary>
    [TestMethod]
    public async Task AChallengeIsAnsweredForThePlatformAndEveryDomainAndNothingButAChallengeIsServed()
    {
        await using var fixture = await CreateAsync(out var root, o => o with { PublicUrl = "https://genhttp.dev" });

        // a missing challenge is not found - and not the application either
        using (var missing = await fixture.GetAsync($"/.well-known/acme-challenge/{Token}", accept: "text/html"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, missing.StatusCode);
            Assert.DoesNotContain(LambdaFixture.SpaMarkup, await missing.GetContentAsync());
        }

        // nothing but a token is served
        await File.WriteAllTextAsync(Path.Combine(root, "secret"), "do not serve me");

        foreach (var path in new[] { "/.well-known/acme-challenge/..%2F..%2Fsecret", "/.well-known/acme-challenge/../../secret", "/.well-known/acme-challenge/sub/token", "/.well-known/acme-challenge/" })
        {
            using var response = await fixture.GetAsync(path);

            Assert.DoesNotContain("do not serve me", await response.GetContentAsync(), path);
        }

        Write(root, Token, Answer);

        // for the platform
        using (var platform = await fixture.GetAsync($"/.well-known/acme-challenge/{Token}"))
        {
            Assert.AreEqual(HttpStatusCode.OK, platform.StatusCode);
            Assert.AreEqual(Answer, await platform.GetContentAsync());
        }

        // for a domain nobody has yet
        using (var unclaimed = await fixture.GetAsync($"/.well-known/acme-challenge/{Token}", host: "shop.example.com"))
        {
            Assert.AreEqual(HttpStatusCode.OK, unclaimed.StatusCode);
            Assert.AreEqual(Answer, await unclaimed.GetContentAsync());
        }

        // and for a lambda's domain instead of the lambda, which answers every path
        var lambda = await fixture.CreateLambdaAsync("shop");

        await fixture.DeployAsync(lambda.PrivateKey, "return Inline.Create().Get(\":anything\", (string anything) => \"the lambda\");");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        using (await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/domain", new DomainChangeRequest("shop.example.com"))) { }

        using var claimed = await fixture.GetAsync($"/.well-known/acme-challenge/{Token}", host: "shop.example.com");

        Assert.AreEqual(Answer, await claimed.GetContentAsync());
    }

    [TestMethod]
    public async Task WithoutADirectoryThePathIsNotSpecial()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        using var response = await fixture.GetAsync($"/.well-known/acme-challenge/{Token}", accept: "text/html");

        Assert.Contains(LambdaFixture.SpaMarkup, await response.GetContentAsync(), "the single page application catches it, as before");
    }

    private static Task<LambdaFixture> CreateAsync(out string root, Func<LambdaOptions, LambdaOptions>? configure = null)
    {
        var directory = Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", "acme-" + Guid.NewGuid().ToString("n"));

        Directory.CreateDirectory(directory);

        root = directory;

        return LambdaFixture.CreateAsync(configure, new ServerSettings { AcmeDirectory = directory });
    }

    private static void Write(string root, string token, string answer)
    {
        var folder = Path.Combine(root, ".well-known", "acme-challenge");

        Directory.CreateDirectory(folder);

        File.WriteAllText(Path.Combine(folder, token), answer);
    }

}
