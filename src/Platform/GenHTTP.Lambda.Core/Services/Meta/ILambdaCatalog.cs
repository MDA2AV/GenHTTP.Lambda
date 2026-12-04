using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Meta.Model;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Creates, reads, lists, counts, deletes and sweeps lambdas.
/// </summary>
public interface ILambdaCatalog
{

    /// <summary>
    /// Creates a new lambda, generating a public key if none was requested and
    /// seeding it with the given template (the default one if none was named).
    /// </summary>
    /// <param name="view">How its editor opens for somebody who has not chosen a view of their own</param>
    ValueTask<LambdaInfo> CreateAsync(string? publicKey, string? template = null, EditorView view = EditorView.Full, VersionAuthor? author = null,
                                      CancellationToken cancellation = default);

    /// <summary>
    /// Reads a lambda by the private key of its editor.
    /// </summary>
    ValueTask<LambdaInfo?> GetAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// Changes how the editor of the lambda opens for somebody who has not
    /// chosen a view of their own.
    /// </summary>
    ValueTask<LambdaInfo> ChangeViewAsync(string privateKey, EditorView view, VersionAuthor? author = null, CancellationToken cancellation = default);

    /// <summary>
    /// Removes the lambda, its versions and its workspace.
    /// </summary>
    /// <param name="origin">Who is asking: the operator may delete a lambda they blocked, its owner may not</param>
    ValueTask DeleteAsync(string privateKey, VersionOrigin? origin = null);

    /// <summary>
    /// One page of the lambdas on the installation, narrowed and ordered as asked.
    /// </summary>
    ValueTask<LambdaPage> ListAsync(LambdaQuery query, int skip = 0, int take = int.MaxValue, CancellationToken cancellation = default);

    /// <summary>
    /// Which of the platform's features a lambda uses, for the operator's page of it.
    /// </summary>
    ValueTask<LambdaUses> GetUsesAsync(string privateKey, CancellationToken cancellation = default);

    /// <summary>
    /// Counts the lambdas, the deployed ones and the versions kept for them.
    /// </summary>
    ValueTask<LambdaCounts> CountAsync(CancellationToken cancellation = default);

    /// <summary>
    /// What has been happening on the installation, counted by day, oldest first.
    /// </summary>
    /// <param name="days">How far back to go</param>
    ValueTask<EventHistory> GetEventsAsync(int days, CancellationToken cancellation = default);

    /// <summary>
    /// Undeploys and removes lambdas that have outlived their tier.
    /// </summary>
    ValueTask<MaintenanceReport> RunMaintenanceAsync(DateTime now, CancellationToken cancellation = default);

}
