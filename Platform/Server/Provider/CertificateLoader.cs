using System.Security.Cryptography.X509Certificates;

using GenHTTP.Engine.Ioxide;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Server;

/// <summary>
/// Provides the certificate the TLS endpoint is secured with, reloading it
/// from disk after it has been renewed.
/// </summary>
/// <remarks>
/// Certificates issued by an ACME client are replaced every couple of months
/// while the server keeps running, so comparing the write timestamps of the
/// files picks a renewal up without a restart. A handshake is answered from
/// what is loaded, without a lock and without the disk: the files are looked
/// at again at most once a <see cref="CheckEvery">minute</see>, by one
/// handshake while the others are answered with what is loaded - so a renewal
/// is presented within a minute of being written. A certificate that was
/// replaced is let go of at the look after that, rather than at once, since
/// a handshake may still be using it.
///
/// The server answers to more than one hostname, and a certificate is only
/// good for the hosts it names, so there may be several: the one the client
/// asked for by name is presented, and the configured one answers for anything
/// left over - unless one of them is the wildcard of the hosting domain, which
/// then does. Every lambda answers at a subdomain of it named after its key,
/// so those are the names nobody can list beforehand, and the io_uring engine
/// matches names exactly: a wildcard covers its subdomains there only by being
/// what it presents to a name it was not told about.
///
/// Which of the two ways that happens depends on the engine. Kestrel and the
/// internal engine terminate TLS in .NET and ask for a certificate per
/// connection, so the name comes in through <see cref="Provide" />. The
/// io_uring engine terminates it itself and
/// reads the PEM files directly, so it wants the names up front and a path per
/// name instead - hence <see cref="Hosts" /> and <see cref="ProvideFiles" />.
/// It asks as it opens its port, and not again while it runs.
/// </remarks>
public sealed class CertificateLoader : IHostCertificateProvider, IFileCertificateProvider, IDisposable
{

    /// <summary>
    /// How long a handshake is answered with what is loaded before the files
    /// are looked at again.
    /// </summary>
    /// <remarks>
    /// An ACME client renews a certificate weeks before it runs out, so a
    /// minute is nothing to wait for it, and the files are statted once a
    /// minute rather than for every connection.
    /// </remarks>
    public static readonly TimeSpan CheckEvery = TimeSpan.FromMinutes(1);

    private readonly ILogger<CertificateLoader> _logger;

    private readonly TimeProvider _clock;

    /// <summary>
    /// Held by whoever looks at the files; a handshake that finds it taken is
    /// answered with what is loaded rather than wait.
    /// </summary>
    private readonly Lock _checking = new();

    /// <summary>
    /// When the files were looked at last, as a timestamp of the clock.
    /// </summary>
    private long _checked;

    /// <summary>
    /// The certificates replaced at the last look, let go of at the next.
    /// </summary>
    private readonly List<X509Certificate2> _retired = [];

    /// <summary>
    /// What is presented to a client asking for a name no certificate names:
    /// the wildcard of the hosting domain where there is one, and the
    /// configured certificate otherwise.
    /// </summary>
    private readonly Entry _fallback;

    /// <summary>
    /// Every certificate, the configured one first. Not changed once made, so
    /// it is read without a lock; what changes is what each holds.
    /// </summary>
    private readonly IReadOnlyList<Entry> _entries;

    #region Initialization

    /// <summary>
    /// Loads the configured certificates, so a missing or malformed one is
    /// reported on startup rather than on the first request.
    /// </summary>
    /// <param name="settings">The certificate, and the directory of the others</param>
    /// <param name="hostingUrl">The address the lambdas answer below, whose wildcard is the fallback; none where they answer by path</param>
    /// <param name="logger">Where what is missing is said</param>
    /// <param name="clock">What tells when the files are due to be looked at again: the system's, unless a test winds its own</param>
    public CertificateLoader(ServerSettings settings, string? hostingUrl, ILogger<CertificateLoader> logger, TimeProvider? clock = null)
    {
        _logger = logger;
        _clock = clock ?? TimeProvider.System;

        var path = settings.CertificatePath ?? throw new InvalidOperationException("No certificate has been configured.");

        var entries = new List<Entry>();

        try
        {
            foreach (var (file, key, password) in Discover(settings.CertificateDirectory, path).Prepend((path, settings.CertificateKeyPath, settings.CertificatePassword)))
            {
                var entry = new Entry(file, key, password, Load(file, key, password, Stamp(file, key)));

                entries.Add(entry);

                _logger.LogInformation("Loaded certificate for {Names}, valid until {Expiry:u}", string.Join(", ", entry.Current.Names), entry.Current.Certificate.NotAfter);
            }
        }
        catch (Exception)
        {
            foreach (var loaded in entries)
            {
                loaded.Current.Certificate.Dispose();
            }

            throw;
        }

        _entries = entries;
        _checked = _clock.GetTimestamp();

        var configured = entries[0];

        var wildcard = Wildcard(hostingUrl);

        _fallback = wildcard != null && entries.FirstOrDefault(e => e.Current.Names.Contains(wildcard, StringComparer.OrdinalIgnoreCase)) is { } hosting
                        ? hosting
                        : configured;

        if (_fallback != configured)
        {
            _logger.LogInformation("Presenting the certificate for {Names} to every name no certificate is listed for", string.Join(", ", _fallback.Current.Names));
        }

        // every lambda answers below the hosting domain and its old address
        // sends its visitors there, so a server without the certificate is a
        // server whose lambdas no browser opens - said where it is started
        if (wildcard != null && hostingUrl!.StartsWith("https:", StringComparison.OrdinalIgnoreCase))
        {
            if (_fallback == configured && !configured.Current.Names.Contains(wildcard, StringComparer.OrdinalIgnoreCase))
            {
                _logger.LogWarning("No certificate names {Wildcard}, so the address of every lambda is shown one that does not carry its name", wildcard);
            }

            if (!entries.Any(e => Covers(e.Current.Names, wildcard[2..])))
            {
                _logger.LogWarning("No certificate names {Domain}, where the hosting domain has its page - a wildcard does not cover it", wildcard[2..]);
            }
        }
    }

    /// <summary>
    /// The name a certificate for every subdomain of the hosting domain has,
    /// such as <c>*.genhttp.run</c> - or nothing, where the lambdas answer
    /// below localhost, which no certificate is issued for.
    /// </summary>
    private static string? Wildcard(string? hostingUrl)
        => hostingUrl != null && Uri.TryCreate(hostingUrl, UriKind.Absolute, out var url)
               ? $"*.{url.IdnHost.ToLowerInvariant()}"
               : null;

    /// <summary>
    /// Finds the certificates published next to the configured one, a
    /// subdirectory per name in the layout an ACME client keeps them in.
    /// </summary>
    private static IEnumerable<(string Path, string? KeyPath, string? Password)> Discover(string? directory, string configured)
    {
        if (string.IsNullOrWhiteSpace(directory) || !Directory.Exists(directory))
        {
            yield break;
        }

        var primary = Path.GetFullPath(configured);

        foreach (var candidate in Directory.EnumerateDirectories(directory).OrderBy(d => d, StringComparer.Ordinal))
        {
            var chain = Path.Combine(candidate, "fullchain.pem");

            var key = Path.Combine(candidate, "privkey.pem");

            if (!File.Exists(chain) || !File.Exists(key) || Path.GetFullPath(chain) == primary)
            {
                continue;
            }

            yield return (chain, key, null);
        }
    }

    #endregion

    #region Functionality

    public X509Certificate2? Provide(string? host)
    {
        CheckIfDue();

        if (host != null)
        {
            foreach (var entry in _entries)
            {
                // read once: the names and the certificate they belong to
                var loaded = entry.Current;

                if (Covers(loaded.Names, host))
                {
                    return loaded.Certificate;
                }
            }
        }

        return _fallback.Current.Certificate;
    }

    /// <summary>
    /// Every hostname the server holds a certificate for.
    /// </summary>
    /// <remarks>
    /// The io_uring engine registers a certificate per name when it starts, so
    /// a name missing here is one it will answer for with the default
    /// certificate however well covered it is.
    /// </remarks>
    public IEnumerable<string> Hosts
        => _entries.SelectMany(e => e.Current.Names)
                   .Distinct(StringComparer.OrdinalIgnoreCase)
                   .ToList();

    /// <summary>
    /// The files the certificate for a host is read from, for an engine that
    /// reads them itself rather than taking a loaded certificate.
    /// </summary>
    /// <remarks>
    /// Chooses the same certificate <see cref="Provide" /> would. An archive
    /// has no separate key file to hand over, so it answers with nothing and
    /// the engine falls back to the loaded certificate - falling through to
    /// the default files instead would serve that name someone else's.
    ///
    /// Asked without a name, it answers with what a name nothing covers is
    /// presented, which is what the io_uring engine asks it for once per port.
    /// </remarks>
    public CertificateFiles? ProvideFiles(string? host)
    {
        if (host != null)
        {
            foreach (var entry in _entries)
            {
                if (Covers(entry.Current.Names, host))
                {
                    return Files(entry);
                }
            }
        }

        return Files(_fallback);
    }

    private static CertificateFiles? Files(Entry entry)
        => !string.IsNullOrWhiteSpace(entry.KeyPath) ? new CertificateFiles(entry.Path, entry.KeyPath) : null;

    /// <summary>
    /// Whether a certificate names the host the client asked for, including
    /// the one level of subdomain a wildcard stands for.
    /// </summary>
    private static bool Covers(string[] names, string host)
    {
        foreach (var name in names)
        {
            if (string.Equals(name, host, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }

            if (name.StartsWith("*.", StringComparison.Ordinal))
            {
                var suffix = name[1..];

                // a wildcard covers one label, so what precedes the suffix has
                // to be a label itself rather than a further name of its own
                if (host.Length > suffix.Length
                    && host.EndsWith(suffix, StringComparison.OrdinalIgnoreCase)
                    && !host.AsSpan(0, host.Length - suffix.Length).Contains('.'))
                {
                    return true;
                }
            }
        }

        return false;
    }

    #endregion

    #region Renewals

    /// <summary>
    /// Looks at the files again where it has been a minute, unless another
    /// handshake is doing that already.
    /// </summary>
    private void CheckIfDue()
    {
        if (_clock.GetElapsedTime(Volatile.Read(ref _checked)) < CheckEvery)
        {
            return;
        }

        if (!_checking.TryEnter())
        {
            return;
        }

        try
        {
            // whoever held it may have looked just now
            if (_clock.GetElapsedTime(_checked) < CheckEvery)
            {
                return;
            }

            Refresh();

            Volatile.Write(ref _checked, _clock.GetTimestamp());
        }
        finally
        {
            _checking.Exit();
        }
    }

    /// <summary>
    /// Reloads every certificate that has been replaced on disk since it was
    /// read. Called with <see cref="_checking"/> held.
    /// </summary>
    private void Refresh()
    {
        // what was replaced a look ago has finished every handshake it was
        // handed to by now
        foreach (var certificate in _retired)
        {
            certificate.Dispose();
        }

        _retired.Clear();

        foreach (var entry in _entries)
        {
            var current = entry.Current;

            var stamp = Stamp(entry.Path, entry.KeyPath);

            if (stamp == current.Stamp)
            {
                continue;
            }

            try
            {
                entry.Current = Load(entry.Path, entry.KeyPath, entry.Password, stamp);

                _retired.Add(current.Certificate);

                _logger.LogInformation("Reloaded renewed certificate for {Names}, valid until {Expiry:u}", string.Join(", ", entry.Current.Names), entry.Current.Certificate.NotAfter);
            }
            catch (Exception e)
            {
                // the files may be halfway through being replaced - keep serving
                // the certificate we have, the next write is another attempt
                _logger.LogWarning(e, "Certificate '{Path}' changed on disk but could not be loaded, keeping the previous one", entry.Path);

                // this version has been seen, so a file that stays broken is
                // not retried (and not logged) on every look
                entry.Current = current with { Stamp = stamp };
            }
        }
    }

    /// <summary>
    /// Reads the certificate, either from a PEM pair or from a PKCS#12 archive,
    /// and notes the hosts it is good for.
    /// </summary>
    /// <remarks>
    /// Reading the files makes a certificate of every one in them, each with a
    /// native handle: all but the one served are let go of here, the issuers
    /// once the store has copies of them.
    /// </remarks>
    private Loaded Load(string path, string? keyPath, string? password, DateTime stamp)
    {
        if (!File.Exists(path))
        {
            throw new FileNotFoundException($"The certificate '{path}' does not exist.", path);
        }

        X509Certificate2? certificate = null;

        if (!string.IsNullOrWhiteSpace(keyPath))
        {
            if (!File.Exists(keyPath))
            {
                throw new FileNotFoundException($"The certificate key '{keyPath}' does not exist.", keyPath);
            }

            // a PEM chain holds the issuers after the leaf, and reading the file
            // as a certificate keeps only the first of them
            var chain = new X509Certificate2Collection();

            try
            {
                chain.ImportFromPemFile(path);

                Publish(chain);
            }
            finally
            {
                Release(chain, null);
            }

            certificate = X509Certificate2.CreateFromPemFile(path, keyPath);
        }
        else
        {
            var archive = X509CertificateLoader.LoadPkcs12CollectionFromFile(path, password);

            try
            {
                Publish(archive);

                certificate = archive.FirstOrDefault(c => c.HasPrivateKey)
                              ?? X509CertificateLoader.LoadPkcs12FromFile(path, password);
            }
            finally
            {
                Release(archive, certificate);
            }
        }

        try
        {
            return new Loaded(certificate, Names(certificate), stamp);
        }
        catch (Exception)
        {
            certificate.Dispose();
            throw;
        }
    }

    /// <summary>
    /// Lets go of the certificates read from a file, but the one kept.
    /// </summary>
    private static void Release(X509Certificate2Collection read, X509Certificate2? kept)
    {
        foreach (var certificate in read)
        {
            if (!ReferenceEquals(certificate, kept))
            {
                certificate.Dispose();
            }
        }
    }

    /// <summary>
    /// The hosts a certificate is valid for.
    /// </summary>
    /// <remarks>
    /// Modern certificates carry every name in the subject alternative name
    /// extension and browsers read nothing else, but the common name is taken
    /// as well so a certificate issued without the extension still matches.
    /// </remarks>
    private static string[] Names(X509Certificate2 certificate)
    {
        var names = new List<string>();

        foreach (var extension in certificate.Extensions.OfType<X509SubjectAlternativeNameExtension>())
        {
            names.AddRange(extension.EnumerateDnsNames());
        }

        var common = certificate.GetNameInfo(X509NameType.DnsName, false);

        if (!string.IsNullOrWhiteSpace(common) && !names.Contains(common, StringComparer.OrdinalIgnoreCase))
        {
            names.Add(common);
        }

        return [..names];
    }

    /// <summary>
    /// Puts the issuers of the certificate where the runtime will find them.
    /// </summary>
    /// <remarks>
    /// A server has to send the chain, not just its own certificate, or a client
    /// has nothing to build a path to a root with. .NET assembles that chain from
    /// the certificates it can find locally, so the issuers have to be in a store
    /// before the first handshake rather than in a file nobody reads. Kestrel
    /// and the internal engine hide the omission by fetching the issuer over
    /// the network on demand; the
    /// io_uring engine sends what it was given and the connection fails.
    /// </remarks>
    private void Publish(X509Certificate2Collection chain)
    {
        if (chain.Count < 2)
        {
            return;
        }

        try
        {
            using var store = new X509Store(StoreName.CertificateAuthority, StoreLocation.CurrentUser);

            store.Open(OpenFlags.ReadWrite);

            var published = 0;

            foreach (var issuer in chain.Skip(1).Where(c => !c.HasPrivateKey))
            {
                store.Add(issuer);
                published++;
            }

            _logger.LogInformation("Published {Count} issuer(s) of the certificate for chain building", published);
        }
        catch (Exception e)
        {
            // a read only or missing store is survivable: clients that already
            // know the issuer still connect, the rest get a verification error
            _logger.LogWarning(e, "The issuers of the certificate could not be published, clients may fail to verify the chain");
        }
    }

    /// <summary>
    /// The newest write timestamp across the files the certificate is read from.
    /// </summary>
    private static DateTime Stamp(string path, string? keyPath)
    {
        var stamp = Written(path);

        var key = Written(keyPath);

        return key > stamp ? key : stamp;
    }

    private static DateTime Written(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return DateTime.MinValue;
        }

        try
        {
            // resolves the symlinks an ACME client leaves behind, so a renewal
            // that only repoints them is still seen as a change
            return File.ResolveLinkTarget(path, true) is { } target ? target.LastWriteTimeUtc : File.GetLastWriteTimeUtc(path);
        }
        catch (Exception)
        {
            return DateTime.MinValue;
        }
    }

    public void Dispose()
    {
        lock (_checking)
        {
            foreach (var entry in _entries)
            {
                entry.Current.Certificate.Dispose();
            }

            foreach (var certificate in _retired)
            {
                certificate.Dispose();
            }

            _retired.Clear();
        }
    }

    #endregion

    #region Types

    /// <summary>
    /// One certificate: the files it is read from, and what was read of them.
    /// </summary>
    private sealed class Entry(string path, string? keyPath, string? password, Loaded loaded)
    {
        private Loaded _current = loaded;

        public string Path { get; } = path;

        public string? KeyPath { get; } = keyPath;

        public string? Password { get; } = password;

        /// <summary>
        /// What is served now, replaced as a whole when the files are reloaded,
        /// so a handshake reads a certificate and its names together.
        /// </summary>
        public Loaded Current
        {
            get => Volatile.Read(ref _current);
            set => Volatile.Write(ref _current, value);
        }
    }

    /// <summary>
    /// A certificate as it was read, the hosts it answers for, and the write
    /// timestamp of the files it was read from.
    /// </summary>
    private sealed record Loaded(X509Certificate2 Certificate, string[] Names, DateTime Stamp);

    #endregion

}
