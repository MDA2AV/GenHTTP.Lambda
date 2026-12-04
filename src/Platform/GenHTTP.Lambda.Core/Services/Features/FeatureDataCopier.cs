using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Databases;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Workspace;

namespace GenHTTP.Lambda.Services.Features;

/// <summary>
/// Copies a lambda's data into a feature and removes that copy again when the
/// feature ends.
/// </summary>
/// <remarks>
/// Kept apart from the feature's turn to change, which a save would otherwise
/// wait for across what can be gigabytes of workspace or database content:
/// copies into the same feature serialize on a <see cref="Turns"/> of their
/// own so two concurrent refreshes never overwrite each other's staging.
/// </remarks>
public sealed class FeatureDataCopier(ISecretVault secrets, IDatabaseVault stores, IWorkspaceVault workspaces)
{
    private readonly Turns _copying = new();

    #region Functionality

    /// <summary>
    /// Copies the data of the lambda into the feature as it is now, so trying
    /// the feature cannot touch what the lambda's visitors keep.
    /// </summary>
    /// <remarks>
    /// The workspace and the database can be gigabytes, so they are copied
    /// away from the reactor and in the feature's turn to be copied - not in
    /// its turn to change, which a save would wait for meanwhile.
    /// </remarks>
    public async ValueTask CopyAsync(long lambdaId, long featureId, bool workspace, CancellationToken cancellation = default)
    {
        using var turn = await _copying.TakeAsync(featureId, cancellation);

        if (workspace)
        {
            await workspaces.CopyAsync(lambdaId, featureId, cancellation);
        }

        // and the secrets, so the preview can call what the lambda calls
        await secrets.CopyAsync(lambdaId, featureId, cancellation);

        // and the database, so the preview can change its records - and
        // its schema - without the lambda's visitors noticing
        await stores.CopyAsync(lambdaId, featureId, cancellation);
    }

    /// <summary>
    /// Removes a feature's copy of the data - its secrets, its database, its
    /// workspace - wherever the integrations keep them, letting go of the
    /// connections to its database before its folder goes.
    /// </summary>
    public async ValueTask RemoveAsync(long lambdaId, long featureId)
    {
        await secrets.RemoveCopyAsync(lambdaId, featureId);

        await stores.RemoveCopyAsync(lambdaId, featureId);

        await workspaces.RemoveCopyAsync(lambdaId, featureId);
    }

    #endregion

}
