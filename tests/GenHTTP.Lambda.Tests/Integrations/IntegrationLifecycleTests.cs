using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Integrations.Secrets;
using GenHTTP.Lambda.Tests.Infrastructure;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Tests.Integrations;

/// <summary>
/// The life of an integration, as GenHTTP's handlers live theirs: built by a
/// builder that only configures it, prepared as the platform starts, let go
/// of with the platform - and let go of as well where another could not be
/// prepared.
/// </summary>
[TestClass]
public sealed class IntegrationLifecycleTests
{

    [TestMethod]
    public async Task EveryIntegrationIsPreparedAsThePlatformStartsAndLetGoOfWithIt()
    {
        var counter = new YieldingIntegrations.Counter();

        var root = NewRoot();

        try
        {
            await using (await Build(root, YieldingIntegrations.Secrets(counter), counter))
            {
                CollectionAssert.AreEqual(new[] { "prepared database", "prepared files", "prepared secrets" }, counter.Lifecycle.ToArray(),
                                          "in the order they were built, before the platform is handed out");
            }

            CollectionAssert.AreEqual(new[] { "prepared database", "prepared files", "prepared secrets", "disposed secrets", "disposed files", "disposed database" },
                                      counter.Lifecycle.ToArray(), "the other way round as the platform goes");
        }
        finally
        {
            Directory.Delete(root, true);
        }
    }

    [TestMethod]
    public async Task AnIntegrationThatCannotBeReachedStopsThePlatformAndEveryOneBuiltIsLetGoOf()
    {
        var counter = new YieldingIntegrations.Counter();

        var root = NewRoot();

        try
        {
            await Assert.ThrowsExactlyAsync<HttpRequestException>(async () => await Build(root, YieldingIntegrations.UnreachableSecrets(counter), counter));

            CollectionAssert.AreEqual(new[] { "prepared database", "prepared files", "disposed secrets", "disposed files", "disposed database" },
                                      counter.Lifecycle.ToArray(), "the one that failed as well");
        }
        finally
        {
            Directory.Delete(root, true);
        }
    }

    [TestMethod]
    public async Task TheLogIsPreparedFirstAndLetGoOfLast()
    {
        var counter = new YieldingIntegrations.Counter();

        var log = WriteOnlyLog.Create().Counting(counter);

        var root = NewRoot();

        try
        {
            await using (await Build(root, YieldingIntegrations.Secrets(counter), counter, log))
            {
                CollectionAssert.AreEqual(new[] { "prepared log", "prepared database", "prepared files", "prepared secrets" }, counter.Lifecycle.ToArray(),
                                          "so what the others say as they are prepared is kept where it is read");
            }

            CollectionAssert.AreEqual(new[] { "prepared log", "prepared database", "prepared files", "prepared secrets",
                                              "disposed secrets", "disposed files", "disposed database", "disposed log" },
                                      counter.Lifecycle.ToArray(), "and what is said as everything else goes is still written down");

            Assert.AreEqual(0, log.Late, "nothing is handed to a log that was let go of");
        }
        finally
        {
            Directory.Delete(root, true);
        }
    }

    [TestMethod]
    public async Task ThatThePlatformCouldNotStartIsSaidToTheLog()
    {
        var counter = new YieldingIntegrations.Counter();

        var log = WriteOnlyLog.Create().Counting(counter);

        var root = NewRoot();

        try
        {
            await Assert.ThrowsExactlyAsync<HttpRequestException>(async () => await Build(root, YieldingIntegrations.UnreachableSecrets(counter), counter, log));

            var failure = log.Events.OfType<LogRecord>().SingleOrDefault(r => r.Message == "The platform could not be started");

            Assert.IsNotNull(failure, "the last thing a platform that does not start says reaches the log before it is let go of");
            Assert.AreEqual(LogLevel.Critical, failure.Level);
            Assert.AreEqual(nameof(HttpRequestException), failure.Error?.Type, "with why");

            Assert.AreEqual("disposed log", counter.Lifecycle[^1], "the log last of all");
        }
        finally
        {
            Directory.Delete(root, true);
        }
    }

    private static string NewRoot() => Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", Guid.NewGuid().ToString("n"));

    private static async Task<LambdaPlatform> Build(string root, IIntegrationBuilder<ISecretProvider> secrets, YieldingIntegrations.Counter counter,
                                                    IIntegrationBuilder<ILogProvider>? log = null)
    {
        return await LambdaPlatform.Create()
                                   .Options(new LambdaOptions { DataDirectory = root })
                                   .Log(log ?? WriteOnlyLog.Create())
                                   .Database(YieldingIntegrations.Database(counter))
                                   .Files(YieldingIntegrations.Files(counter))
                                   .Secrets(secrets)
                                   .BuildAsync();
    }

}
