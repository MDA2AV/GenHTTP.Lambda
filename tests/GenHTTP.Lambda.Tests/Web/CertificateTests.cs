using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;

using GenHTTP.Engine.Ioxide;

using GenHTTP.Lambda.Server;

using Microsoft.Extensions.Logging.Abstractions;

namespace GenHTTP.Lambda.Tests.Web;

/// <summary>
/// The certificate the TLS endpoint is secured with, including the reload that
/// keeps a renewal from needing a restart - and that a handshake is answered
/// without looking at the disk.
/// </summary>
[TestClass]
public sealed class CertificateTests
{

    [TestMethod]
    public void NoCertificateMeansNoSecureEndpoint()
    {
        Assert.IsFalse(new ServerSettings().Secure);

        Assert.IsFalse(new ServerSettings { SecurePort = 8443 }.Secure, "a port alone is not enough");

        Assert.IsFalse(new ServerSettings { CertificatePath = "/certs/full.pem" }.Secure, "a certificate alone is not enough");

        Assert.IsTrue(new ServerSettings { SecurePort = 8443, CertificatePath = "/certs/full.pem" }.Secure);
    }

    [TestMethod]
    public void PemPairsAreLoaded()
    {
        using var workspace = new TemporaryDirectory();

        var options = Write(workspace, "first.example");

        using var loader = new CertificateLoader(options, null, NullLogger<CertificateLoader>.Instance);

        Assert.AreEqual("CN=first.example", loader.Provide("first.example")?.Subject);
    }

    [TestMethod]
    public void MissingCertificatesAreReportedOnStartup()
    {
        var options = new ServerSettings { SecurePort = 8443, CertificatePath = "/does/not/exist.pem" };

        Assert.ThrowsExactly<FileNotFoundException>(() => new CertificateLoader(options, null, NullLogger<CertificateLoader>.Instance));
    }

    [TestMethod]
    public void RenewedCertificatesArePickedUpWithinAMinute()
    {
        using var workspace = new TemporaryDirectory();

        var options = Write(workspace, "before.example");

        var clock = new ManualClock();

        using var loader = new CertificateLoader(options, null, NullLogger<CertificateLoader>.Instance, clock);

        var before = loader.Provide(null);

        Assert.AreEqual("CN=before.example", before?.Subject);

        Write(workspace, "after.example");

        Assert.AreSame(before, loader.Provide(null), "a handshake within the minute is answered with what is loaded, without looking at the disk");

        clock.Advance(CertificateLoader.CheckEvery);

        Assert.AreEqual("CN=after.example", loader.Provide(null)?.Subject, "once the minute is up, the renewal is presented");
        Assert.AreNotEqual(IntPtr.Zero, before!.Handle, "the one replaced may still be in a handshake, so it is kept a while");

        clock.Advance(CertificateLoader.CheckEvery);

        Assert.AreEqual("CN=after.example", loader.Provide(null)?.Subject);
        Assert.AreEqual(IntPtr.Zero, before.Handle, "and let go of at the look after");
    }

    [TestMethod]
    public void BrokenRenewalsKeepThePreviousCertificate()
    {
        using var workspace = new TemporaryDirectory();

        var options = Write(workspace, "intact.example");

        var clock = new ManualClock();

        using var loader = new CertificateLoader(options, null, NullLogger<CertificateLoader>.Instance, clock);

        Touch(options.CertificatePath!, "-----BEGIN CERTIFICATE-----\nnot a certificate\n-----END CERTIFICATE-----");

        clock.Advance(CertificateLoader.CheckEvery);

        Assert.AreEqual("CN=intact.example", loader.Provide(null)?.Subject, "a half written file must not take the endpoint down");

        Write(workspace, "repaired.example");

        clock.Advance(CertificateLoader.CheckEvery);

        Assert.AreEqual("CN=repaired.example", loader.Provide(null)?.Subject, "the next write is another attempt");
    }

    [TestMethod]
    public void AChainYieldsTheLeafAndNotItsIssuer()
    {
        using var workspace = new TemporaryDirectory();

        var options = WriteChain(workspace, "leaf.example", "issuer.example");

        using var loader = new CertificateLoader(options, null, NullLogger<CertificateLoader>.Instance);

        var served = loader.Provide(null);

        Assert.AreEqual("CN=leaf.example", served?.Subject, "the issuer must not be served in place of the leaf");
        Assert.IsTrue(served!.HasPrivateKey, "the served certificate has to be able to answer a handshake");
    }

    [TestMethod]
    public void PemPairsAreHandedToTheEngineAsFiles()
    {
        using var workspace = new TemporaryDirectory();

        var options = Write(workspace, "first.example");

        using var loader = new CertificateLoader(options, null, NullLogger<CertificateLoader>.Instance);

        // through the interface, since that is the only way the io_uring engine asks
        IFileCertificateProvider files = loader;

        Assert.AreEqual(new CertificateFiles(options.CertificatePath!, options.CertificateKeyPath!), files.ProvideFiles(null));
        Assert.AreEqual(new CertificateFiles(options.CertificatePath!, options.CertificateKeyPath!), files.ProvideFiles("first.example"));
    }

    [TestMethod]
    public void FilesFollowTheNameTheClientAskedFor()
    {
        using var workspace = new TemporaryDirectory();

        var options = Write(Path.Combine(workspace.Path, "default"), "default.example");

        var second = Write(Path.Combine(workspace.Path, "hosts", "second.example"), "second.example");

        using var loader = new CertificateLoader(options with { CertificateDirectory = Path.Combine(workspace.Path, "hosts") }, null, NullLogger<CertificateLoader>.Instance);

        Assert.AreEqual(second.CertificatePath, loader.ProvideFiles("second.example")?.Certificate);
        Assert.AreEqual(options.CertificatePath, loader.ProvideFiles("unknown.example")?.Certificate, "a name nothing covers gets the default");
    }

    [TestMethod]
    public void TheWildcardOfTheHostingDomainIsPresentedToEveryNameNobodyListed()
    {
        using var workspace = new TemporaryDirectory();

        var site = Write(Path.Combine(workspace.Path, "default"), "genhttp.dev");

        var hosts = Path.Combine(workspace.Path, "hosts");

        var wildcard = Write(Path.Combine(hosts, "genhttp.run"), "*.genhttp.run", "genhttp.run");

        using var loader = new CertificateLoader(site with { CertificateDirectory = hosts }, "https://genhttp.run", NullLogger<CertificateLoader>.Instance);

        // the io_uring engine asks once, without a name, for what it presents
        // to a name it was not told about - and the lambdas are named after
        // keys that are claimed while it runs
        Assert.AreEqual(wildcard.CertificatePath, loader.ProvideFiles(null)?.Certificate);
        Assert.AreEqual(wildcard.CertificatePath, loader.ProvideFiles("quiz.genhttp.run")?.Certificate);
        Assert.AreEqual(wildcard.CertificatePath, loader.ProvideFiles("genhttp.run")?.Certificate, "the root of the hosting domain, where it names that too");

        Assert.AreEqual(site.CertificatePath, loader.ProvideFiles("genhttp.dev")?.Certificate, "the site keeps its own");
        CollectionAssert.Contains(loader.Hosts.ToList(), "genhttp.dev", "by the name the engine is told up front");

        // Kestrel asks per connection, and gets the same
        Assert.AreEqual("CN=*.genhttp.run", loader.Provide("quiz.genhttp.run")?.Subject);
        Assert.AreEqual("CN=*.genhttp.run", loader.Provide("unknown.example")?.Subject);
        Assert.AreEqual("CN=genhttp.dev", loader.Provide("genhttp.dev")?.Subject);
    }

    [TestMethod]
    public void WithoutAWildcardTheConfiguredCertificateIsPresented()
    {
        using var workspace = new TemporaryDirectory();

        var site = Write(Path.Combine(workspace.Path, "default"), "genhttp.dev");

        var hosts = Path.Combine(workspace.Path, "hosts");

        Write(Path.Combine(hosts, "other.example"), "*.other.example");

        using var loader = new CertificateLoader(site with { CertificateDirectory = hosts }, "https://genhttp.run", NullLogger<CertificateLoader>.Instance);

        Assert.AreEqual(site.CertificatePath, loader.ProvideFiles(null)?.Certificate, "a wildcard of another domain is not the hosting domain's");
        Assert.AreEqual(site.CertificatePath, loader.ProvideFiles("quiz.genhttp.run")?.Certificate);
    }

    [TestMethod]
    public void ArchivesAreLeftToTheLoadedCertificate()
    {
        using var workspace = new TemporaryDirectory();

        var options = WriteArchive(workspace, "archive.example");

        using var loader = new CertificateLoader(options, null, NullLogger<CertificateLoader>.Instance);

        Assert.IsNull(loader.ProvideFiles(null), "an archive has no key file to hand over, so the engine has to take the loaded certificate");
        Assert.IsNull(loader.ProvideFiles("archive.example"));

        Assert.AreEqual("CN=archive.example", loader.Provide(null)?.Subject);
    }

    #region Helpers

    /// <summary>
    /// Writes a self signed certificate into the workspace and returns the
    /// options pointing at it.
    /// </summary>
    private static ServerSettings Write(TemporaryDirectory workspace, string name) => Write(workspace.Path, name);

    private static ServerSettings Write(string directory, string name, params string[] alternatives)
    {
        using var key = RSA.Create(2048);

        var request = new CertificateRequest($"CN={name}", key, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);

        if (alternatives.Length > 0)
        {
            var names = new SubjectAlternativeNameBuilder();

            foreach (var alternative in alternatives.Prepend(name))
            {
                names.AddDnsName(alternative);
            }

            request.CertificateExtensions.Add(names.Build());
        }

        using var certificate = request.CreateSelfSigned(DateTimeOffset.UtcNow.AddDays(-1), DateTimeOffset.UtcNow.AddDays(1));

        Directory.CreateDirectory(directory);

        var certificatePath = Path.Combine(directory, "fullchain.pem");
        var keyPath = Path.Combine(directory, "privkey.pem");

        Touch(certificatePath, certificate.ExportCertificatePem());
        Touch(keyPath, key.ExportPkcs8PrivateKeyPem());

        return new ServerSettings
        {
            SecurePort = 8443,
            CertificatePath = certificatePath,
            CertificateKeyPath = keyPath
        };
    }

    /// <summary>
    /// Writes a self signed certificate as an archive, key included, the way
    /// it is configured when there is no separate key file.
    /// </summary>
    private static ServerSettings WriteArchive(TemporaryDirectory workspace, string name)
    {
        using var key = RSA.Create(2048);

        var request = new CertificateRequest($"CN={name}", key, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);

        using var certificate = request.CreateSelfSigned(DateTimeOffset.UtcNow.AddDays(-1), DateTimeOffset.UtcNow.AddDays(1));

        var archivePath = Path.Combine(workspace.Path, "certificate.pfx");

        File.WriteAllBytes(archivePath, certificate.Export(X509ContentType.Pfx));

        return new ServerSettings { SecurePort = 8443, CertificatePath = archivePath };
    }

    /// <summary>
    /// Writes a leaf followed by its issuer, the way an ACME client does.
    /// </summary>
    private static ServerSettings WriteChain(TemporaryDirectory workspace, string leaf, string issuer)
    {
        using var issuerKey = RSA.Create(2048);

        var issuerRequest = new CertificateRequest($"CN={issuer}", issuerKey, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);

        issuerRequest.CertificateExtensions.Add(new X509BasicConstraintsExtension(true, false, 0, true));

        using var authority = issuerRequest.CreateSelfSigned(DateTimeOffset.UtcNow.AddDays(-1), DateTimeOffset.UtcNow.AddDays(2));

        using var leafKey = RSA.Create(2048);

        var leafRequest = new CertificateRequest($"CN={leaf}", leafKey, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);

        using var signed = leafRequest.Create(authority, DateTimeOffset.UtcNow.AddDays(-1), DateTimeOffset.UtcNow.AddDays(1), Guid.NewGuid().ToByteArray());

        var certificatePath = Path.Combine(workspace.Path, "fullchain.pem");
        var keyPath = Path.Combine(workspace.Path, "privkey.pem");

        Touch(certificatePath, signed.ExportCertificatePem() + "\n" + authority.ExportCertificatePem());
        Touch(keyPath, leafKey.ExportPkcs8PrivateKeyPem());

        return new ServerSettings { SecurePort = 8443, CertificatePath = certificatePath, CertificateKeyPath = keyPath };
    }

    /// <summary>
    /// Writes a file and stamps it, so a rewrite within the resolution of the
    /// file system still reads as a change.
    /// </summary>
    private static void Touch(string path, string content)
    {
        File.WriteAllText(path, content);

        File.SetLastWriteTimeUtc(path, DateTime.UtcNow.AddSeconds(Interlocked.Increment(ref _tick)));
    }

    private static long _tick;

    /// <summary>
    /// A clock that moves only when it is told to, so a test says when the
    /// files are due to be looked at again.
    /// </summary>
    private sealed class ManualClock : TimeProvider
    {
        private long _ticks;

        public override long TimestampFrequency => TimeSpan.TicksPerSecond;

        public override long GetTimestamp() => _ticks;

        internal void Advance(TimeSpan by) => _ticks += by.Ticks;
    }

    private sealed class TemporaryDirectory : IDisposable
    {
        internal string Path { get; } = System.IO.Path.Combine(System.IO.Path.GetTempPath(), $"lambda-certs-{Guid.NewGuid():N}");

        internal TemporaryDirectory() => Directory.CreateDirectory(Path);

        public void Dispose()
        {
            try { Directory.Delete(Path, true); } catch (Exception) { /* best effort */ }
        }
    }

    #endregion

}
