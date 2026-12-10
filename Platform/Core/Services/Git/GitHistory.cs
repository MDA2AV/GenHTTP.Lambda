using GenHTTP.Modules.Git;

using GenHTTP.Lambda.Services.Deployment;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Storage;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Git;

/// <summary>
/// Writes down the commits a lambda is read as: one for every version and
/// every save of a feature the platform made, when its repository is read.
/// </summary>
/// <remarks>
/// Made when somebody reads the repository rather than when a version is
/// saved, so saving - the editor, an agent, the API - stays as it was, and a
/// lambda nobody clones costs nothing. A commit is made from what it stands
/// for alone - the version, its time, its change - and kept from then on, so
/// it is the same commit for everybody who reads it later.
///
/// A version's commit follows the commit of the version before it. A
/// feature's follows the feature's tip, or the version it starts from; one
/// whose base was moved past what its tip holds - its owner or an agent
/// brought a newer version in - follows that version as well, so the branch
/// says it holds it. A feature that holds what its version holds is that
/// version's commit, until it changes.
///
/// A tip made before the platform laid a lambda out as it does now - main,
/// or a feature's - gets a commit on top of it that lays the same files out
/// anew (see <see cref="GitLayouts"/>), and what follows it follows that.
///
/// Called in the lambda's turn to be read (see <see cref="GitService"/>), and
/// away from the reactor: the first read of a lambda with a long history
/// lays out every version - from their manifests and the git ids the store
/// knows, copying into the commits' files what they do not have yet.
/// </remarks>
public sealed class GitHistory(GitStore store, ILambdaVersioning meta, IFeatureService features, IStorageService storage, ILogger<GitHistory> logger)
{

    /// <summary>
    /// Who the commits the platform makes are by.
    /// </summary>
    private const string Author = "GenHTTP Lambda";

    #region Bringing up to date

    /// <summary>
    /// Makes the commits that are missing, forgets those of versions and
    /// features that are gone, and says which commit is what now.
    /// </summary>
    /// <param name="withFeatures">Whether the features are read too - only for whoever holds the editor key</param>
    public async ValueTask<GitIndex> SyncAsync(GitLambda lambda, bool withFeatures)
    {
        var index = store.ReadIndex(lambda.Id);

        var changed = false;

        var dropped = false;

        var versions = (await meta.GetVersionsAsync(lambda.PrivateKey)).OrderBy(v => v.Version).ToList();

        var existing = versions.Select(v => v.Version).ToHashSet();

        // the commits of versions pruned since, which the next commit still follows
        var before = new SortedDictionary<int, string>(index.Versions);

        foreach (var gone in index.Versions.Keys.Where(v => !existing.Contains(v)).ToList())
        {
            index.Versions.Remove(gone);
            dropped = true;
        }

        foreach (var version in versions)
        {
            if (index.Versions.ContainsKey(version.Version))
            {
                continue;
            }

            // the commit of the version before it - or, where that was pruned
            // before anybody read it, of the newest before it that was read -
            // as it is laid out now
            var parent = before.Where(v => v.Key < version.Version).Select(v => index.Current(v.Value)).LastOrDefault();

            IReadOnlyList<VersionFile> files;

            try
            {
                files = (await meta.GetVersionAsync(lambda.PrivateKey, version.Version)).Files;
            }
            catch (LambdaException)
            {
                // pruned since the versions were listed: it is no part of the history any more
                continue;
            }

            var previous = parent != null ? store.ReadCommit(lambda.Id, GitObjectId.Parse(parent)) : null;

            var made = await CommitAsync(lambda, files, parent != null ? [parent] : [], previous,
                                         OneLine(version.Change) ?? $"Version {version.Version}", version.Created, version.Version);

            index.Versions[version.Version] = made;
            before[version.Version] = made;

            changed = true;
        }

        // main is what a clone builds on, so it is laid out as today
        if (versions.Count > 0 && index.Versions.TryGetValue(versions[^1].Version, out var newest) && !index.Moved.ContainsKey(newest))
        {
            try
            {
                changed |= await MoveAsync(lambda, index, newest, async () => (await meta.GetVersionAsync(lambda.PrivateKey, versions[^1].Version)).Files) != newest;
            }
            catch (LambdaException)
            {
                // pruned since the versions were listed: the next read lays out what is newest then
            }
        }

        if (withFeatures)
        {
            var open = await features.ListAsync(lambda.PrivateKey);

            var keys = open.Select(f => f.Key).ToHashSet(StringComparer.Ordinal);

            foreach (var gone in index.Features.Keys.Where(k => !keys.Contains(k)).ToList())
            {
                index.Features.Remove(gone);
                dropped = true;
            }

            foreach (var feature in open)
            {
                changed |= await SyncAsync(lambda, index, feature);
            }
        }

        if (changed || dropped)
        {
            store.WriteIndex(lambda.Id, index);
        }

        if (dropped)
        {
            var removed = store.Collect(lambda.Id, index);

            if (removed > 0)
            {
                logger.LogDebug("Collected {Count} commits of lambda #{LambdaId}", removed, lambda.Id);
            }
        }

        return index;
    }

    /// <summary>
    /// Makes the commit a feature needs, if it needs one.
    /// </summary>
    /// <returns>Whether its tip moved</returns>
    private async ValueTask<bool> SyncAsync(GitLambda lambda, GitIndex index, FeatureInfo feature)
    {
        index.Features.TryGetValue(feature.Key, out var tip);

        async ValueTask<IReadOnlyList<VersionFile>> Files() => (await features.GetAsync(lambda.PrivateKey, feature.Key)).Files;

        if (tip != null && tip.Revision == feature.Revision && tip.Base >= feature.Base)
        {
            try
            {
                // what a clone builds the branch on is laid out as today
                var laid = await MoveAsync(lambda, index, tip.Commit, Files);

                if (laid == tip.Commit)
                {
                    return false;
                }

                index.Features[feature.Key] = tip with { Commit = laid };
                return true;
            }
            catch (LambdaException)
            {
                // merged or deleted since the features were listed
                return false;
            }
        }

        if (!index.Versions.TryGetValue(feature.Base, out var based))
        {
            // the version it starts from is kept like the one online, so this
            // is a version saved after the versions were read - the next read
            return false;
        }

        IReadOnlyList<VersionFile> files;

        try
        {
            files = await Files();
        }
        catch (LambdaException)
        {
            // merged or deleted since the features were listed
            return false;
        }

        var own = tip != null && store.ReadCommit(lambda.Id, GitObjectId.Parse(tip.Commit)) is { Version: null };

        List<string> parents;

        if (!own)
        {
            var version = (await meta.GetVersionAsync(lambda.PrivateKey, feature.Base)).Files;

            // nothing of its own yet: as long as it holds what its version
            // holds, it is that version's commit - as it is laid out now
            if (LambdaSource.Same(files, version))
            {
                index.Features[feature.Key] = new FeatureTip(await MoveAsync(lambda, index, based, () => ValueTask.FromResult(version)), feature.Revision, feature.Base);
                return true;
            }

            parents = [index.Current(based)];
        }
        else
        {
            parents = tip!.Base < feature.Base ? [tip.Commit, index.Current(based)] : [tip.Commit];
        }

        var previous = store.ReadCommit(lambda.Id, GitObjectId.Parse(parents[0]));

        var message = parents.Count > 1
            ? $"Brings version {feature.Base} into the feature '{feature.Name}'"
            : OneLine(feature.Change) ?? feature.Name;

        var commit = await CommitAsync(lambda, files, parents, previous, message, feature.Modified, null);

        index.Features[feature.Key] = new FeatureTip(commit, feature.Revision, feature.Base);

        return true;
    }

    /// <summary>
    /// The commit that stands for a tip now: the tip itself where it lays the
    /// lambda out as today, and otherwise the commit on top of it that does -
    /// made from what the tip holds, where it was not made before.
    /// </summary>
    /// <remarks>
    /// Its Project.cs is made anew rather than kept, since what the platform
    /// puts around the snippet changed with the rest of its files.
    /// </remarks>
    /// <param name="files">What the tip holds: its version, or its feature as it is</param>
    /// <returns>The commit that stands for the tip</returns>
    private async ValueTask<string> MoveAsync(GitLambda lambda, GitIndex index, string tip, Func<ValueTask<IReadOnlyList<VersionFile>>> files)
    {
        if (index.Moved.TryGetValue(tip, out var moved))
        {
            return moved;
        }

        if (store.ReadCommit(lambda.Id, GitObjectId.Parse(tip)) is not { IsCurrent: false } before)
        {
            return tip;
        }

        var assets = before.Tree.Any(e => e.Path.StartsWith("assets/", StringComparison.Ordinal));

        var message = assets
            ? "Moves assets/ to resources/, where the platform keeps what a lambda reads and serves now"
            : "Brings the platform's files up to date with how it lays a lambda out now";

        var made = await CommitAsync(lambda, await files(), [tip], null, message, DateTime.UtcNow, null);

        index.Moved[tip] = made;

        logger.LogInformation("Laid out commit {Commit} of lambda {Lambda} anew as {Moved}", tip[..7], lambda.PublicKey, made[..7]);

        return made;
    }

    #endregion

    #region Commits

    /// <summary>
    /// Makes a commit of the platform's, keeps it, and says which it is.
    /// </summary>
    /// <remarks>
    /// The files are laid out by the git ids the store knows of them, and
    /// copied into the commits' own files where those do not have them yet -
    /// nothing of them read into memory but the snippet, which is put into
    /// its class.
    /// </remarks>
    private async ValueTask<string> CommitAsync(GitLambda lambda, IReadOnlyList<VersionFile> files, IReadOnlyList<string> parents, StoredCommit? previous,
                                                string message, DateTime when, int? version)
    {
        var at = new DateTimeOffset(DateTime.SpecifyKind(when, DateTimeKind.Utc));

        // the year a published source's license names is the year of the commit
        var project = lambda.Project.License is { } license ? lambda.Project with { License = license with { Year = at.Year } } : lambda.Project;

        // copied from the store below, while a save of the feature may land
        await storage.ReadingAsync(lambda.Id, files);

        var laid = ProjectTree.Lay(files, project, previous, await storage.GitIdsAsync(lambda.Id, files));

        foreach (var (blob, content) in laid.Contents)
        {
            store.WriteBlob(lambda.Id, GitObjectId.Parse(blob), content);
        }

        foreach (var (blob, file) in laid.Own)
        {
            store.WriteBlob(lambda.Id, GitObjectId.Parse(blob), file);
        }

        var tree = await TreeOf(lambda.Id, laid.Entries).ComputeIdAsync();

        var builder = GitCommit.Create()
                               .Tree(tree)
                               .Author(new GitSignature(Author, Email(lambda), at))
                               .Message(message);

        foreach (var parent in parents)
        {
            builder.Parent(GitObjectId.Parse(parent));
        }

        var commit = builder.Build();

        store.WriteCommit(lambda.Id, commit.Id, new StoredCommit(Convert.ToBase64String(commit.Data.Span), laid.Entries, laid.Files, version, GitLayouts.Current));

        return commit.Id.ToString();
    }

    /// <summary>
    /// Keeps a commit somebody pushed, exactly as it came.
    /// </summary>
    /// <param name="read">What the lambda makes of it, or nothing for one that was only on the way</param>
    /// <param name="version">The version it was saved as, if it was</param>
    public async ValueTask<StoredCommit> KeepAsync(long lambdaId, GitCommit commit, IReadOnlyList<GitFile> tree, ReadTree? read, int? version)
    {
        var entries = new List<StoredEntry>(tree.Count);

        foreach (var file in tree)
        {
            var id = file.Id ?? GitObjectId.ForBlob((await file.ReadAsync()).Span);

            if (!store.HasBlob(lambdaId, id))
            {
                store.WriteBlob(lambdaId, id, (await file.ReadAsync()).Span);
            }

            entries.Add(new StoredEntry(file.Path, id.ToString()));
        }

        foreach (var (blob, content) in read?.Contents ?? new Dictionary<string, byte[]>())
        {
            store.WriteBlob(lambdaId, GitObjectId.Parse(blob), content);
        }

        var stored = new StoredCommit(Convert.ToBase64String(commit.Data.Span), entries, read?.Files != null ? read.Stored : null, version, GitLayouts.Current);

        store.WriteCommit(lambdaId, commit.Id, stored);

        return stored;
    }

    /// <summary>
    /// The files of a kept commit, as the server reads them.
    /// </summary>
    public GitTree TreeOf(long lambdaId, IReadOnlyList<StoredEntry> entries)
    {
        var tree = GitTree.Create();

        foreach (var entry in entries)
        {
            var id = GitObjectId.Parse(entry.Blob);

            tree.Add(entry.Path, () => new ValueTask<ReadOnlyMemory<byte>>(store.ReadBlob(lambdaId, id)), GitFileMode.Regular, id);
        }

        return tree.Build();
    }

    #endregion

    #region Helpers

    /// <summary>
    /// The address the commits of the platform are by: the installation's.
    /// </summary>
    private static string Email(GitLambda lambda)
        => $"lambda@{(Uri.TryCreate(lambda.Project.Home, UriKind.Absolute, out var home) ? home.Host : "localhost")}";

    private static string? OneLine(string? text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return null;
        }

        return string.Join(' ', text.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries));
    }

    #endregion

}
