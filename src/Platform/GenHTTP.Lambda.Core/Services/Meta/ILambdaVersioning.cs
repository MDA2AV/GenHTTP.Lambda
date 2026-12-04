using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Meta.Model;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Versions, compilation checks, deployments, activation history and version
/// facts of lambdas.
/// </summary>
public interface ILambdaVersioning
{

    /// <summary>
    /// Lists the stored versions of a lambda, newest first.
    /// </summary>
    ValueTask<IReadOnlyList<LambdaVersionInfo>> GetVersionsAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// Reads a single version with its files.
    /// </summary>
    ValueTask<LambdaVersionContent> GetVersionAsync(string privateKey, int version, CancellationToken cancellation = default);

    /// <summary>
    /// The files of the newest version of a lambda, or none before its first.
    /// </summary>
    /// <remarks>
    /// What a change is applied to, through either door: the API's and the
    /// MCP tools' edits both start from here. Nothing of them is read until a
    /// change reads the file it edits.
    /// </remarks>
    ValueTask<IReadOnlyList<VersionFile>> GetLatestFilesAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// Stores the given files as a new version.
    /// </summary>
    /// <remarks>
    /// Versions are never changed once they are stored: every change to the
    /// code is a new one, and the one online stays exactly what it was.
    /// </remarks>
    /// <param name="note">Why it was written, and which door it came through</param>
    /// <param name="after">
    /// The version this one has to follow directly, if it must: a feature is
    /// merged only on top of the version it is based on, and refused if
    /// another was saved first
    /// </param>
    ValueTask<LambdaVersionInfo> SaveAsync(string privateKey, IReadOnlyList<VersionFile> files, VersionNote? note = null, int? after = null, CancellationToken cancellation = default);

    /// <summary>
    /// Compiles the given files without deploying them.
    /// </summary>
    ValueTask<CompilationOutcome> CheckAsync(string privateKey, IReadOnlyList<VersionFile> files, CancellationToken cancellation = default);

    /// <summary>
    /// Builds the given version (or the latest one) and makes it the active deployment.
    /// </summary>
    /// <param name="origin">Who is putting it online, for the deployment history</param>
    ValueTask<DeploymentResult> DeployAsync(string privateKey, int? version, VersionOrigin? origin = null, VersionAuthor? author = null,
                                            CancellationToken cancellation = default);

    /// <summary>
    /// Takes the lambda off the air, keeping its code.
    /// </summary>
    /// <param name="endedBy">Why, for the deployment history: stopped by the owner unless said otherwise</param>
    ValueTask<LambdaInfo> UndeployAsync(string privateKey, ActivationEnding? endedBy = null);

    /// <summary>
    /// Every stretch of time the lambda was online, newest first.
    /// </summary>
    ValueTask<IReadOnlyList<LambdaActivation>> GetActivationsAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// What a version of the lambda filed under the given identity is made
    /// of - its size, what its code reaches for, what its documentation says -
    /// or nothing at all for no version.
    /// </summary>
    /// <remarks>
    /// Read off the version once and kept, since a version never changes.
    /// </remarks>
    VersionFacts GetFacts(long lambdaId, int? version);

}
