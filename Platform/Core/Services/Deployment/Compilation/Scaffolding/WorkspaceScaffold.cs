using GenHTTP.Lambda.Services.Data;

namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// The class a lambda keeps its files through, generated into it as
/// <c>Workspace</c>.
/// </summary>
internal static class WorkspaceScaffold
{

    /// <summary>
    /// The only door a lambda has to files it keeps: its workspace, handed to
    /// the snippet as <c>Workspace</c>. Generated into the lambda rather than
    /// referenced, so the assembly of this application stays invisible to the
    /// code being compiled.
    /// </summary>
    /// <remarks>
    /// Like the secrets, the class holds functions the platform hands it once
    /// the lambda is loaded - one for each thing it does, awaited and plain -
    /// and does nothing with files itself: the platform resolves the names,
    /// holds a write to the room of the lambda's data and asks the files
    /// integration, the same way for what the lambda writes and what its owner
    /// puts there (see <c>LambdaWorkspace</c>). So the code is the same
    /// whatever keeps its files, and never learns where they are. Without the
    /// platform's functions - nothing is running - there is nothing to read
    /// or write. The plain calls are the awaited ones through the platform's
    /// bridge, which waits for nothing where the files answer at once; a tree
    /// is made rather than read, and has a plain form only.
    ///
    /// A workspace its owner switched off is still the same class, so code
    /// that names it compiles, but every member refuses with the reason and
    /// the way to switch it on - which is what the stack trace in the log then
    /// says. Written as two bodies of one method rather than a flag to test,
    /// so the compiler has no unreachable branch to warn the author about.
    /// </remarks>
    internal static string Code(bool enabled) => $$"""
        internal sealed class {{SourceBuilder.WorkspaceType}}
        {
            private static global::System.Func<string, bool> {{SourceBuilder.WorkspaceFields.Exists}} = null;

            private static global::System.Func<string, byte[]> {{SourceBuilder.WorkspaceFields.Read}} = null;

            private static global::System.Action<string, byte[]> {{SourceBuilder.WorkspaceFields.Write}} = null;

            private static global::System.Action<string> {{SourceBuilder.WorkspaceFields.Delete}} = null;

            private static global::System.Func<string[]> {{SourceBuilder.WorkspaceFields.List}} = null;

            private static global::System.Func<string[]> {{SourceBuilder.WorkspaceFields.Folders}} = null;

            private static global::System.Action<string> {{SourceBuilder.WorkspaceFields.CreateFolder}} = null;

            private static global::System.Func<string, global::GenHTTP.Api.Content.IO.IResourceTree> {{SourceBuilder.WorkspaceFields.Tree}} = null;

            private static global::System.Func<string, global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<bool>> {{SourceBuilder.WorkspaceFields.ExistsAsync}} = null;

            private static global::System.Func<string, global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<byte[]>> {{SourceBuilder.WorkspaceFields.ReadAsync}} = null;

            private static global::System.Func<string, byte[], global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask> {{SourceBuilder.WorkspaceFields.WriteAsync}} = null;

            private static global::System.Func<string, global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask> {{SourceBuilder.WorkspaceFields.DeleteAsync}} = null;

            private static global::System.Func<global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<string[]>> {{SourceBuilder.WorkspaceFields.ListAsync}} = null;

            private static global::System.Func<global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<string[]>> {{SourceBuilder.WorkspaceFields.FoldersAsync}} = null;

            private static global::System.Func<string, global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask> {{SourceBuilder.WorkspaceFields.CreateFolderAsync}} = null;

            {{(enabled
                ? "private static void Guard() { }"
                : $"private static void Guard() => throw new global::System.InvalidOperationException({SourceBuilder.Literal(DataKinds.WorkspaceOff)});")}}

            /// <summary>Checks whether the given file exists.</summary>
            public global::System.Threading.Tasks.ValueTask<bool> ExistsAsync(string name, global::System.Threading.CancellationToken cancellation = default)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.ExistsAsync}})(name, cancellation);
            }

            /// <summary>Reads a file as UTF-8 text.</summary>
            public async global::System.Threading.Tasks.ValueTask<string> ReadTextAsync(string name, global::System.Threading.CancellationToken cancellation = default)
                => Text(await ReadBytesAsync(name, cancellation));

            /// <summary>Reads a file as bytes.</summary>
            public global::System.Threading.Tasks.ValueTask<byte[]> ReadBytesAsync(string name, global::System.Threading.CancellationToken cancellation = default)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.ReadAsync}})(name, cancellation);
            }

            /// <summary>Writes UTF-8 text into a file, replacing it if it exists.</summary>
            public global::System.Threading.Tasks.ValueTask WriteTextAsync(string name, string content, global::System.Threading.CancellationToken cancellation = default)
                => WriteBytesAsync(name, Bytes(content), cancellation);

            /// <summary>Writes bytes into a file, replacing it if it exists.</summary>
            public global::System.Threading.Tasks.ValueTask WriteBytesAsync(string name, byte[] content, global::System.Threading.CancellationToken cancellation = default)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.WriteAsync}})(name, content, cancellation);
            }

            /// <summary>Removes a file, if it exists.</summary>
            public global::System.Threading.Tasks.ValueTask DeleteAsync(string name, global::System.Threading.CancellationToken cancellation = default)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.DeleteAsync}})(name, cancellation);
            }

            /// <summary>Lists the files in this workspace, relative to its root.</summary>
            public global::System.Threading.Tasks.ValueTask<string[]> ListAsync(global::System.Threading.CancellationToken cancellation = default)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.ListAsync}})(cancellation);
            }

            /// <summary>The folders of this workspace, relative to its root.</summary>
            public global::System.Threading.Tasks.ValueTask<string[]> FoldersAsync(global::System.Threading.CancellationToken cancellation = default)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.FoldersAsync}})(cancellation);
            }

            /// <summary>Makes a folder, so files can be written into it.</summary>
            public global::System.Threading.Tasks.ValueTask CreateFolderAsync(string name, global::System.Threading.CancellationToken cancellation = default)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.CreateFolderAsync}})(name, cancellation);
            }

            /// <summary>Checks whether the given file exists, with a plain call - prefer ExistsAsync.</summary>
            public bool Exists(string name)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.Exists}})(name);
            }

            /// <summary>Reads a file as UTF-8 text, with a plain call - prefer ReadTextAsync.</summary>
            public string ReadText(string name) => Text(ReadBytes(name));

            /// <summary>Reads a file as bytes, with a plain call - prefer ReadBytesAsync.</summary>
            public byte[] ReadBytes(string name)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.Read}})(name);
            }

            /// <summary>Writes UTF-8 text into a file, replacing it if it exists, with a plain call - prefer WriteTextAsync.</summary>
            public void WriteText(string name, string content) => WriteBytes(name, Bytes(content));

            /// <summary>Writes bytes into a file, replacing it if it exists, with a plain call - prefer WriteBytesAsync.</summary>
            public void WriteBytes(string name, byte[] content)
            {
                Guard();
                Port({{SourceBuilder.WorkspaceFields.Write}})(name, content);
            }

            /// <summary>Removes a file, if it exists, with a plain call - prefer DeleteAsync.</summary>
            public void Delete(string name)
            {
                Guard();
                Port({{SourceBuilder.WorkspaceFields.Delete}})(name);
            }

            /// <summary>Lists the files in this workspace, relative to its root, with a plain call - prefer ListAsync.</summary>
            public string[] List()
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.List}})();
            }

            /// <summary>Provides this workspace as a resource tree.</summary>
            public global::GenHTTP.Api.Content.IO.IResourceTree Tree()
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.Tree}})(null);
            }

            /// <summary>One folder of this workspace as a resource tree.</summary>
            public global::GenHTTP.Api.Content.IO.IResourceTree Tree(string folder)
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.Tree}})(folder ?? throw new global::System.ArgumentException("The name of a workspace file must not be empty.", "name"));
            }

            /// <summary>
            /// A single page application over this workspace.
            /// </summary>
            /// <remarks>
            /// The same thing Resources.App does, over the other files. Which
            /// one a front end belongs in is a real choice rather than a
            /// detail: shipped with the code it is versioned, travels with a
            /// clone and is replaced wholesale on every deploy; here it is
            /// uploaded once, outlives every deployment, and a deploy never
            /// touches it. A site that is part of the program wants the first.
            /// A site somebody uploads and changes without redeploying wants
            /// this one.
            /// </remarks>
            public global::GenHTTP.Modules.SinglePageApplications.Provider.SinglePageBuilder App()
                => global::GenHTTP.Modules.SinglePageApplications.SinglePageApplication.From(Tree()).ServerSideRouting();

            /// <summary>A single page application over one folder of this workspace.</summary>
            public global::GenHTTP.Modules.SinglePageApplications.Provider.SinglePageBuilder App(string folder)
                => global::GenHTTP.Modules.SinglePageApplications.SinglePageApplication.From(Tree(folder)).ServerSideRouting();

            /// <summary>A handler that serves one folder of this workspace.</summary>
            public global::GenHTTP.Modules.Files.Multi.TreeAssetsBuilder Files(string folder)
                => global::GenHTTP.Modules.Files.Assets.From(Tree(folder));

            /// <summary>Makes a folder, so files can be written into it, with a plain call - prefer CreateFolderAsync.</summary>
            public void CreateFolder(string name)
            {
                Guard();
                Port({{SourceBuilder.WorkspaceFields.CreateFolder}})(name);
            }

            /// <summary>The folders of this workspace, relative to its root, with a plain call - prefer FoldersAsync.</summary>
            public string[] Folders()
            {
                Guard();
                return Port({{SourceBuilder.WorkspaceFields.Folders}})();
            }

            /// <summary>Creates a handler that serves the files of this workspace.</summary>
            public global::GenHTTP.Modules.Files.Multi.TreeAssetsBuilder Files()
                => global::GenHTTP.Modules.Files.Assets.From(Tree());

            private static string Text(byte[] bytes)
            {
                using var reader = new global::System.IO.StreamReader(new global::System.IO.MemoryStream(bytes), global::System.Text.Encoding.UTF8, true);

                return reader.ReadToEnd();
            }

            private static byte[] Bytes(string content) => content == null ? new byte[0] : global::System.Text.Encoding.UTF8.GetBytes(content);

            private static T Port<T>(T function) where T : class
                => function ?? throw new global::System.InvalidOperationException("The workspace of this lambda is not available here.");
        }
        """;

}
