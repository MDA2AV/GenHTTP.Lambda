namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// The class a lambda reads the resources it shipped through, generated into it
/// as <c>Resources</c>.
/// </summary>
internal static class ResourceScaffold
{

    /// <summary>
    /// The resources a lambda shipped, as it can read them back.
    /// </summary>
    /// <remarks>
    /// Read only, and rewritten from the version being deployed every time one
    /// goes online. It is the other half of the workspace: this is what came
    /// with the code, that is what the code has written since.
    /// </remarks>
    internal static readonly string Code = $$"""
        internal sealed class {{SourceBuilder.ResourceType}}
        {
            private readonly string _root;

            internal {{SourceBuilder.ResourceType}}(string root)
            {
                _root = global::System.IO.Path.TrimEndingDirectorySeparator(global::System.IO.Path.GetFullPath(root))
                      + global::System.IO.Path.DirectorySeparatorChar;

                global::System.IO.Directory.CreateDirectory(_root);
            }

            /// <summary>The absolute path the resources were written to.</summary>
            public string Root => _root;

            /// <summary>Whether a resource was shipped under this name.</summary>
            public bool Exists(string name) => global::System.IO.File.Exists(Resolve(name));

            /// <summary>Reads a resource as UTF-8 text.</summary>
            public string ReadText(string name) => global::System.IO.File.ReadAllText(Resolve(name));

            /// <summary>Reads a resource as bytes.</summary>
            public byte[] ReadBytes(string name) => global::System.IO.File.ReadAllBytes(Resolve(name));

            /// <summary>Every resource that was shipped, relative to the root.</summary>
            public string[] List()
            {
                if (!global::System.IO.Directory.Exists(_root))
                {
                    return new string[0];
                }

                var files = global::System.IO.Directory.GetFiles(_root, "*", global::System.IO.SearchOption.AllDirectories);

                var result = new string[files.Length];

                for (var i = 0; i < files.Length; i++)
                {
                    result[i] = files[i].Substring(_root.Length).Replace('\\', '/');
                }

                return result;
            }

            /// <summary>The resources as a resource tree, ready to be served.</summary>
            public global::GenHTTP.Api.Content.IO.IResourceTree Tree()
                => global::GenHTTP.Modules.IO.ResourceTree.FromDirectory(_root).Build();

            /// <summary>One folder of the resources as a resource tree.</summary>
            public global::GenHTTP.Api.Content.IO.IResourceTree Tree(string folder)
                => global::GenHTTP.Modules.IO.ResourceTree.FromDirectory(Folder(folder)).Build();

            /// <summary>A handler that serves the resources as files.</summary>
            /// <remarks>
            /// Served from the directory rather than through a tree, which on the
            /// ioxide engine is its own file handler: descriptors opened once and
            /// read off the ring. The resources of a build do not change while it
            /// is served - a deployment writes them before it builds the handler -
            /// so the directory is never walked again to see whether they did.
            /// </remarks>
            public global::GenHTTP.Modules.Files.Multi.FileAssetsBuilder Files()
                => global::GenHTTP.Modules.Files.Assets.From(_root).RefreshInterval(global::System.Threading.Timeout.InfiniteTimeSpan);

            /// <summary>A handler that serves one folder of the resources as files.</summary>
            public global::GenHTTP.Modules.Files.Multi.FileAssetsBuilder Files(string folder)
                => global::GenHTTP.Modules.Files.Assets.From(Folder(folder)).RefreshInterval(global::System.Threading.Timeout.InfiniteTimeSpan);

            /// <summary>
            /// A single page application over the resources: index.html is the
            /// shell, and a path that matches no file is answered with it.
            /// </summary>
            public global::GenHTTP.Modules.SinglePageApplications.Provider.SinglePageBuilder App()
                => global::GenHTTP.Modules.SinglePageApplications.SinglePageApplication.From(Tree()).ServerSideRouting();

            /// <summary>
            /// A single page application over one folder of the resources.
            /// </summary>
            /// <remarks>
            /// So that a front end can be a folder of files added the same way
            /// every other file is, and served by naming it, rather than
            /// having to be the whole of what the lambda ships.
            /// </remarks>
            public global::GenHTTP.Modules.SinglePageApplications.Provider.SinglePageBuilder App(string folder)
                => global::GenHTTP.Modules.SinglePageApplications.SinglePageApplication.From(Tree(folder)).ServerSideRouting();

            /// <summary>The folders resources were shipped in, relative to the root.</summary>
            public string[] Folders()
            {
                if (!global::System.IO.Directory.Exists(_root))
                {
                    return new string[0];
                }

                var found = global::System.IO.Directory.GetDirectories(_root, "*", global::System.IO.SearchOption.AllDirectories);

                var result = new string[found.Length];

                for (var i = 0; i < found.Length; i++)
                {
                    result[i] = found[i].Substring(_root.Length).Replace('\\', '/');
                }

                return result;
            }

            private string Folder(string name)
            {
                var resolved = Resolve(name);

                if (!global::System.IO.Directory.Exists(resolved))
                {
                    var had = Folders();

                    var known = had.Length > 0
                              ? "The folders this lambda ships are: " + string.Join(", ", had) + "."
                              : "This lambda ships no folders - a resource has to be named like 'resources/site/index.html' to be in one.";

                    throw new global::System.InvalidOperationException(
                        "There is no folder called '" + name + "' in the resources. " + known);
                }

                return resolved;
            }

            private string Resolve(string name)
            {
                if (string.IsNullOrWhiteSpace(name))
                {
                    throw new global::System.ArgumentException("The name of a resource must not be empty.", "name");
                }

                var resolved = global::System.IO.Path.GetFullPath(global::System.IO.Path.Combine(_root, name));

                if (!resolved.StartsWith(_root, global::System.StringComparison.Ordinal))
                {
                    throw new global::System.ArgumentException("A resource must be inside the directory of the resources.", "name");
                }

                return resolved;
            }
        }
        """;

}
