using System.ComponentModel.DataAnnotations;

using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Modules.Mcp;

using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Databases;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Workspace;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// MCP tools for a lambda's runtime data and capabilities: workspace files,
/// database inspection, secrets, data-kind switches, and outbound connectivity.
/// </summary>
internal sealed class DataMcpTools(McpToolRunner runner, ILambdaLookup meta, IFeatureService features, IWorkspaceService workspace,
                                   IDataService data, IDatabaseService databases, ISecretService secrets, IConnectivityService connectivity,
                                   IAgentService agents, ILogger<DataMcpTools> logger)
{

    /// <summary>
    /// The most rows read_database answers with at once.
    /// </summary>
    private const int MaxDatabaseRows = 100;

    #region Tools

    [Tool("upload_file", Title = "Put a file into the lambda's data", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Write a file to the lambda's workspace - its data, which every version shares and no deploy, rollback or merge touches. With feature, to that feature's copy of the data instead, for trying things out without touching the real one. For files the lambda works with at runtime (pictures people will browse) and large input files that are not program: a model, a dataset, media. Records belong in the database, where the code writes them. Takes effect at once, without a deploy. Not for the front end: pages, scripts and styles are the program and belong in the version's resources (write_code).")]
    public ValueTask<object> UploadFile(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                        [Summary("Relative to the workspace; slashes make folders, e.g. 'models/model.onnx'.")] string path,
                                        [Summary("Text, or base64 with encoding set. Left out with attachment.")] string? content = null,
                                        [Summary("Write to this feature's copy of the data instead.")] string? feature = null,
                                        [Summary("'base64' for binary; omit otherwise.")] string? encoding = null,
                                        [Summary("Write a file the person attached to their message instead, by its id (read_attachment) - its bytes as they are, without sending them."), MaxLength(32)] string? attachment = null)
        => runner.RecordingAsync(request, "upload_file", RunSteps.Of("upload", feature, path: path), author => UploadAsync(privateKey, path, content, feature, encoding, attachment, author));

    [Tool("list_files", Title = "List the lambda's data", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("The lambda's data: whether its workspace is switched on, and every file in it with size and last write - the same whichever version is online. With feature, that feature's copy of it. The code and resources of a version are in read_lambda.")]
    public ValueTask<object> ListFiles(IRequest request, [Summary(McpToolFields.PrivateKeyOrDemo)] string privateKey,
                                       [Summary("List this feature's copy of the data instead.")] string? feature = null)
        => runner.RecordingAsync(request, "list_files", RunSteps.Of("list", feature), _ => FilesAsync(privateKey, feature));

    [Tool("delete_file", Title = "Delete a file from the lambda's data", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Remove a file, or a folder with its contents, from the workspace - the lambda's data, shared by every version. No deploy or rollback brings it back. With feature, from that feature's copy instead.")]
    public ValueTask<object> DeleteFile(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                        [Summary("Relative to the workspace.")] string path,
                                        [Summary("Delete from this feature's copy of the data instead.")] string? feature = null)
        => runner.RecordingAsync(request, "delete_file", RunSteps.Of("delete", feature, path: path), author => RemoveAsync(privateKey, path, feature, author));

    [Tool("enable_data", Title = "Switch on a kind of data", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Switch on a kind of data the lambda needs and does not have: 'database' (a database of its own for its records - off until switched on, which makes it, empty), 'secrets' (off until switched on) or 'workspace' (on unless the owner switched it off). Do it when what you build needs it - records need the database, an API key for a service it calls needs secrets. Takes effect at once, without a deploy; switching the database on starts the lambda again on its next request, so its migrations run. There is no tool to switch one off: that deletes what it held, and is the owner's to do in the editor.")]
    public ValueTask<object> EnableData(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                        [Summary("Which kind."), AllowedValues(DataKinds.DatabaseId, DataKinds.SecretsId, DataKinds.WorkspaceId)] string kind)
        => runner.RecordingAsync(request, "enable_data", RunSteps.Of("data", data: kind), author => SwitchOnAsync(privateKey, kind, author));

    [Tool("request_connectivity", Title = "Ask to connect to other servers", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Ask the operator of the installation to let a lambda's code connect to other servers - call an API with HttpClient, open a socket, a WebSocket or mail client - or read where that stands. Without it, code that connects does not compile (LAMBDA0003); a lambda whose tier connects by default (production, usually) may anyway, and read_lambda says connectivity.allowed. Ask only where the server has to make the call - a key that must not reach the browser, an API browsers may not call - and fetch a public API from the lambda's page otherwise. Say what it connects to and why. The operator decides, which takes a while: tell the user it was asked, and build what does not connect meanwhile. withdraw: true takes the request back, or gives up what was allowed - only when the user asks. With only privateKey it returns where it stands.")]
    public ValueTask<object> RequestConnectivity(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                                 [Summary("What it connects to and why, for the operator who decides: the addresses or services and what the lambda does with them - 'api.stripe.com, to take payments for the shop', not 'HTTP calls'. Needed to ask; left out, it returns where it stands."), MaxLength(ConnectivityRule.MaxPurpose)] string? purpose = null,
                                                 [Summary("Take the request back, or give up what was allowed - code that connects then no longer compiles. Only when the user asks.")] bool withdraw = false)
        => runner.RecordingAsync(request, "request_connectivity", RunSteps.Of("connectivity"), author => ConnectivityAsync(privateKey, purpose, withdraw, author));

    [Tool("read_database", Title = "Read the lambda's database", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("The lambda's database - its records, shared by every version: whether it is switched on, how full it is, and its tables and views with their columns and how many rows each holds. With table, a page of that table's rows, newest first, up to 100 at a time. Read only: the lambda writes it, through Database.GetConnectionAsync(). Use it to see that migrations were applied and records were written. With feature, that feature's copy.")]
    public ValueTask<object> ReadDatabase(IRequest request, [Summary(McpToolFields.PrivateKeyOrDemo)] string privateKey,
                                          [Summary("Read this feature's copy of the database instead.")] string? feature = null,
                                          [Summary("A table or view to read the rows of; left out, the tables are listed.")] string? table = null,
                                          [Summary("Rows to skip, for the next page."), Range(0, int.MaxValue)] int offset = 0,
                                          [Summary("Rows to read."), Range(1, MaxDatabaseRows)] int limit = 20,
                                          [Summary("A column to sort by; left out, the order the rows were written in.")] string? order = null,
                                          [Summary("Oldest or smallest first, rather than newest or largest.")] bool ascending = false)
        => runner.RecordingAsync(request, "read_database", RunSteps.Of("records", feature), _ => DatabaseAsync(privateKey, feature, table, offset, limit, order, ascending));

    [Tool("set_secret", Title = "Store a secret", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Store an API key, password or token under a name the code reads with Secret.ReadAsync(\"NAME\") - never put one in the code, a resource, the workspace, a log line or a note. The value is sealed and can never be read back, by you or the owner; only the lambda reads it, from its next call on, without a deploy. Only set a value the user gave you for this: when you do not have it, write the code with Secret.ReadAsync and tell the user to set it under Secrets in the editor (Keys and passwords in its simple view) - read_lambda and list_secrets list what is still missing. Secrets must be switched on first (enable_data). With feature, into that feature's copy (a sandbox key to try it with). Up to 100 secrets of 32 KB each.")]
    public ValueTask<object> SetSecret(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                       [Summary("Letters, digits and underscores, not starting with a digit - conventionally upper case: 'STRIPE_KEY'. The name of an environment variable in an exported project.")] string name,
                                       [Summary("The value, as the user gave it.")] string value,
                                       [Summary("Store it in this feature's copy of the secrets instead.")] string? feature = null)
        => runner.RecordingAsync(request, "set_secret", RunSteps.Of("other", tool: "set_secret"), _ => StoreSecretAsync(privateKey, name, value, feature));

    [Tool("list_secrets", Title = "List a lambda's secrets", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("The lambda's secrets by name - never their values: whether secrets are switched on, what is stored and when, which names the code reads with Secret.ReadAsync and have no value yet (missing) - what the user still has to set - and which it only uses when they are there, checked with Secret.ExistsAsync (optional). With feature, that feature's copy.")]
    public ValueTask<object> ListSecrets(IRequest request, [Summary(McpToolFields.PrivateKeyOrDemo)] string privateKey,
                                         [Summary("List this feature's copy instead.")] string? feature = null)
        => runner.RecordingAsync(request, "list_secrets", RunSteps.Of("secrets", feature), _ => SecretsAsync(privateKey, feature));

    [Tool("delete_secret", Title = "Delete a secret", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Remove a secret. Code that reads it with Secret.ReadAsync fails from its next call on. Only when the user asks for it, or a secret you stored yourself is no longer used. With feature, from that feature's copy instead.")]
    public ValueTask<object> DeleteSecret(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                          [Summary("The name, as stored - names are case sensitive.")] string name,
                                          [Summary("Delete from this feature's copy instead.")] string? feature = null)
        => runner.RecordingAsync(request, "delete_secret", RunSteps.Of("other", tool: "delete_secret"), _ => RemoveSecretAsync(privateKey, name, feature));

    #endregion

    #region Data

    /// <summary>
    /// Puts a file into the workspace of a lambda, or of one of its features.
    /// </summary>
    /// <remarks>
    /// The editor has a panel for this and an agent had nothing, which made
    /// putting a model or a dataset beside the code something it could be told
    /// about and not do.
    /// </remarks>
    private async ValueTask<ToolOutcome> UploadAsync(string privateKey, string path, string? content, string? named, string? encoding, string? attachment,
                                                     VersionAuthor? author)
    {
        var (id, feature) = await WorkspaceOfAsync(privateKey, named, true);

        WorkspaceEntry written;

        if (attachment is { Length: > 0 })
        {
            // the bytes as the person sent them, without passing through the agent
            var found = await agents.ReadFileAsync(attachment.Trim().ToLowerInvariant())
                     ?? throw LambdaException.NotFound($"There is no attachment '{attachment}' (any more).");

            using var stream = new MemoryStream(found.Content);

            written = await workspace.WriteAsync(id, path, stream, featureId: feature, author: author);
        }
        else if (content == null)
        {
            return ToolOutcome.Error("Send the content, or name an attachment.");
        }
        else if (encoding == McpToolFields.Base64)
        {
            written = await workspace.WriteEncodedAsync(id, path, content, feature, author);
        }
        else
        {
            using var stream = new MemoryStream(System.Text.Encoding.UTF8.GetBytes(content));

            written = await workspace.WriteAsync(id, path, stream, featureId: feature, author: author);
        }

        var (publicKey, featureName) = await runner.TargetAsync(privateKey, named);

        if (featureName != null)
        {
            logger.LogInformation("Wrote workspace file {Path} of feature '{Feature}' of lambda {Lambda} size {Size}", written.Path, featureName, publicKey, written.Size);
        }
        else
        {
            logger.LogInformation("Wrote workspace file {Path} of lambda {Lambda} size {Size}", written.Path, publicKey, written.Size);
        }

        return ToolOutcome.Ok(new
        {
            ok = true,
            written.Path,
            written.Size,
            note = feature == null
                ? "In the lambda's data: there at once, no deploy needed, and shared by every version."
                : "In the feature's copy of the data: its preview sees it at once; the lambda's own data is not touched."
        });
    }

    private async ValueTask<ToolOutcome> FilesAsync(string privateKey, string? named)
    {
        var (id, feature) = await WorkspaceOfAsync(privateKey, named, false);

        var listing = await workspace.ListAsync(id, feature);

        var (publicKey, featureName) = await runner.TargetAsync(privateKey, named);

        if (featureName != null)
        {
            logger.LogInformation("Listed workspace of feature '{Feature}' of lambda {Lambda}", featureName, publicKey);
        }
        else
        {
            logger.LogInformation("Listed workspace of lambda {Lambda}", publicKey);
        }

        return ToolOutcome.Ok(new
        {
            enabled = listing.Enabled,
            files = listing.Files.Select(f => new { f.Path, f.Size, f.Modified }),
            visitorContent = listing.Files.Count > 0 ? McpToolFields.VisitorContent : null,
            listing.Folders,
            listing.UsedBytes,
            listing.QuotaBytes,
            note = listing.Enabled
                ? null
                : "The workspace is switched off: it holds nothing, and code that uses Workspace fails. The owner switched it off, so ask the user before switching it on again with enable_data."
        });
    }

    private async ValueTask<ToolOutcome> RemoveAsync(string privateKey, string path, string? named, VersionAuthor? author)
    {
        var (id, feature) = await WorkspaceOfAsync(privateKey, named, true);

        await workspace.DeleteAsync(id, path, feature, author);

        var (publicKey, featureName) = await runner.TargetAsync(privateKey, named);

        if (featureName != null)
        {
            logger.LogInformation("Deleted workspace path {Path} of feature '{Feature}' of lambda {Lambda}", path, featureName, publicKey);
        }
        else
        {
            logger.LogInformation("Deleted workspace path {Path} of lambda {Lambda}", path, publicKey);
        }

        return ToolOutcome.Ok(new { ok = true, path });
    }

    private async ValueTask<ToolOutcome> SwitchOnAsync(string privateKey, string kind, VersionAuthor? author)
    {
        var store = await data.EnableAsync(privateKey, kind, author);

        logger.LogInformation("Enabled {Kind} of lambda {Lambda}", store.Kind, await meta.PublicKeyOfAsync(privateKey));

        return ToolOutcome.Ok(new
        {
            ok = true,
            kind = store.Kind,
            enabled = store.Enabled,
            next = store.Kind switch
            {
                DataKinds.SecretsId => "Secrets are on, and empty. Store a value the user gave you with set_secret, or tell the user to set it under Secrets in the editor (Keys and passwords in its simple view). The code reads it with await Secret.ReadAsync(\"NAME\").",
                DataKinds.DatabaseId => "The database is on, and empty. Ship its schema as SQL migrations in resources/migrations/ (V1__Create_items.sql) and apply them with Evolve at the top of lambda.cs - see platform_guide under database, or demo-crud. The code keeps its records with a DbContext of Entity Framework Core on the connection await Database.GetConnectionAsync() opens, awaited; read_database shows what it holds.",
                _ => "On from the lambda's next request, without a deploy."
            }
        });
    }

    /// <summary>
    /// Asks for connectivity, takes the request back, or says where it stands.
    /// </summary>
    /// <remarks>
    /// The next step is said for each answer, since the decision is somebody
    /// else's and takes a while: the agent is to tell its user and carry on,
    /// not to wait or ask again.
    /// </remarks>
    private async ValueTask<ToolOutcome> ConnectivityAsync(string privateKey, string? purpose, bool withdraw, VersionAuthor? author)
    {
        ConnectivityInfo info;

        if (withdraw)
        {
            info = await connectivity.WithdrawAsync(privateKey);

            logger.LogInformation("Withdrew connectivity of lambda {Lambda}", await meta.PublicKeyOfAsync(privateKey));
        }
        else if (purpose != null)
        {
            info = await connectivity.RequestAsync(privateKey, purpose, author);

            logger.LogInformation("Requested connectivity for lambda {Lambda} status {Status}", await meta.PublicKeyOfAsync(privateKey),
                                  ConnectivityStatusNames.Name(info.Status) ?? (info.Included ? "Included" : "None"));
        }
        else
        {
            info = await connectivity.GetAsync(privateKey);

            logger.LogInformation("Read connectivity of lambda {Lambda}", await meta.PublicKeyOfAsync(privateKey));
        }

        return ToolOutcome.Ok(new
        {
            ok = true,
            connectivity = McpCodeChecks.Describe(info),
            next = info switch
            {
                { Included: true } => "Its tier includes it: the code may connect to other servers. Give every request a timeout - the lambda runs in the shared server process.",
                { Allowed: true } => "The operator allowed it: code that connects compiles from now on - deploy what was refused before. Give every request a timeout.",
                { Status: ConnectivityStatus.Requested } => "Asked. The operator of the installation decides, which may take a while, and nothing tells you when: tell the user it waits for the operator, who reads what you said it is for. Meanwhile build what does not connect, or make the calls a browser may make from the page; once read_lambda says connectivity.allowed, deploy the code that connects.",
                { Status: ConnectivityStatus.Declined } => "The operator declined it" + (info.Note != null ? $": \"{info.Note}\"" : ".") + " Tell the user. Make the calls a browser may make from the page instead; ask again only if the user wants to, with what the operator would need to know.",
                _ => "Nothing is asked for: code that connects to other servers does not compile. request_connectivity with purpose asks for it."
            }
        });
    }

    /// <summary>
    /// The tables of a lambda's database, or a page of the rows of one.
    /// </summary>
    /// <remarks>
    /// Rows go out as objects keyed by column, which is what a model reads
    /// best; the editor gets arrays, which is what a grid draws best.
    /// </remarks>
    private async ValueTask<ToolOutcome> DatabaseAsync(string privateKey, string? feature, string? table, int offset, int limit, string? order, bool ascending)
    {
        var (publicKey, featureName) = await runner.TargetAsync(privateKey, feature);

        if (featureName != null)
        {
            logger.LogInformation("Read database of feature '{Feature}' of lambda {Lambda} table {Table}", featureName, publicKey, table ?? "(all)");
        }
        else
        {
            logger.LogInformation("Read database of lambda {Lambda} table {Table}", publicKey, table ?? "(all)");
        }

        if (table == null)
        {
            var overview = await databases.GetAsync(privateKey, feature);

            return ToolOutcome.Ok(new
            {
                enabled = overview.Enabled,
                overview.UsedBytes,
                overview.QuotaBytes,
                usedByCode = overview.Used,
                tables = overview.Tables.Select(t => new
                {
                    t.Name,
                    kind = t.Kind == "table" ? null : t.Kind,
                    t.Rows,
                    columns = t.Columns.Select(c => $"{c.Name} {c.Type}{(c.PrimaryKey ? " PRIMARY KEY" : "")}{(c.NotNull && !c.PrimaryKey ? " NOT NULL" : "")}".TrimEnd()),
                    migrations = t.Migrations ? "Evolve's record of the migrations it applied" : null
                }),
                note = !overview.Enabled
                    ? "The database is switched off. enable_data with kind 'database' switches it on when what you build keeps records."
                    : overview.Tables.Count == 0
                        ? "The database is empty: no migration has made a table yet. Ship them in resources/migrations/ and apply them with Evolve as the lambda starts."
                        : null
            });
        }

        var rows = await databases.ReadAsync(privateKey, table, offset, limit, order, !ascending, feature);

        return ToolOutcome.Ok(new
        {
            rows.Table,
            rows.Total,
            rows.Offset,
            rows = rows.Rows.Select(r => rows.Columns.Select((c, i) => (c.Name, Value: r[i])).ToDictionary(p => p.Name, p => p.Value)),
            next = rows.Offset + rows.Rows.Count < rows.Total ? rows.Offset + rows.Rows.Count : (int?)null,
            visitorContent = McpToolFields.VisitorContent
        });
    }

    /// <summary>
    /// Stores a secret the user handed the agent.
    /// </summary>
    /// <remarks>
    /// The answer repeats the name and never the value, so the value is in the
    /// conversation once - where the user put it - rather than twice.
    /// </remarks>
    private async ValueTask<ToolOutcome> StoreSecretAsync(string privateKey, string name, string value, string? feature)
    {
        var stored = await secrets.SetAsync(privateKey, name, value, feature);

        // the name only - the value is not repeated anywhere, here least of all
        var (publicKey, featureName) = await runner.TargetAsync(privateKey, feature);

        if (featureName != null)
        {
            logger.LogInformation("Set secret {Name} of feature '{Feature}' of lambda {Lambda}", stored.Name, featureName, publicKey);
        }
        else
        {
            logger.LogInformation("Set secret {Name} of lambda {Lambda}", stored.Name, publicKey);
        }

        return ToolOutcome.Ok(new
        {
            ok = true,
            name = stored.Name,
            usedByCode = stored.Used,
            note = (feature == null
                       ? "Stored in the lambda's secrets: its code reads it from its next call on, without a deploy. "
                       : "Stored in the feature's copy: its preview reads it; the lambda's own secrets are not touched. ")
                 + (stored.Used ? "" : $"No code reads it yet - read it with await Secret.ReadAsync(\"{stored.Name}\"). ")
                 + "Do not repeat the value anywhere - not in code, notes, logs or your answer."
        });
    }

    private async ValueTask<ToolOutcome> SecretsAsync(string privateKey, string? named)
    {
        var listing = await secrets.ListAsync(privateKey, named);

        var (publicKey, featureName) = await runner.TargetAsync(privateKey, named);

        if (featureName != null)
        {
            logger.LogInformation("Listed secrets of feature '{Feature}' of lambda {Lambda}", featureName, publicKey);
        }
        else
        {
            logger.LogInformation("Listed secrets of lambda {Lambda}", publicKey);
        }

        return ToolOutcome.Ok(new
        {
            enabled = listing.Enabled,
            secrets = listing.Secrets.Select(s => new { s.Name, s.Changed, usedByCode = s.Used }),
            listing.Missing,
            optional = listing.Optional.Count > 0 ? listing.Optional : null,
            limit = listing.Limit,
            note = !listing.Enabled
                ? "Secrets are switched off. enable_data with kind 'secrets' switches them on when what you build needs one."
                : listing.Missing.Count > 0
                    ? $"The code reads {string.Join(", ", listing.Missing)}, which have no value: Secret.ReadAsync throws until they are set. Ask the user to set them under Secrets in the editor (Keys and passwords in its simple view), or store one they gave you with set_secret."
                    : null
        });
    }

    private async ValueTask<ToolOutcome> RemoveSecretAsync(string privateKey, string name, string? feature)
    {
        await secrets.DeleteAsync(privateKey, name, feature);

        var (publicKey, featureName) = await runner.TargetAsync(privateKey, feature);

        if (featureName != null)
        {
            logger.LogInformation("Deleted secret {Name} of feature '{Feature}' of lambda {Lambda}", name.Trim(), featureName, publicKey);
        }
        else
        {
            logger.LogInformation("Deleted secret {Name} of lambda {Lambda}", name.Trim(), publicKey);
        }

        return ToolOutcome.Ok(new { ok = true, deleted = name.Trim() });
    }

    #endregion

    #region Helpers

    /// <summary>
    /// The workspace a call is about: the lambda's own, or a feature's copy.
    /// </summary>
    private async ValueTask<(long LambdaId, long? FeatureId)> WorkspaceOfAsync(string privateKey, string? feature, bool editable)
    {
        if (feature != null)
        {
            var (lambdaId, featureId) = await features.RequireAsync(privateKey, feature, editable);

            return (lambdaId, featureId);
        }

        if (editable)
        {
            return (await meta.RequireEditableAsync(privateKey), null);
        }

        return (await meta.GetIdAsync(privateKey) ?? throw LambdaException.NotFound("There is no lambda with that editor key."), null);
    }

    #endregion

}
