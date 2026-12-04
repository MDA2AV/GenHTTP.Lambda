using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Compilation;

/// <summary>
/// What a snippet may and may not do, as decided by the compiler and the code guard.
/// </summary>
[TestClass]
public sealed class CompilationTests
{

    /// <summary>
    /// Every way of waiting for a task, which deadlocks a reactor for good.
    /// </summary>
    private static readonly (string Code, string How)[] Waiting =
    [
        ("var x = Task.FromResult(1).Result;\nreturn Inline.Create();", ".Result"),
        ("var x = new ValueTask<int>(1).Result;\nreturn Inline.Create();", ".Result of a value task"),
        ("Task<int>? t = null;\nvar x = t?.Result;\nreturn Inline.Create();", ".Result behind a null check"),
        ("Task.Delay(1).Wait();\nreturn Inline.Create();", ".Wait()"),
        ("var x = Task.FromResult(1).GetAwaiter().GetResult();\nreturn Inline.Create();", ".GetAwaiter().GetResult()"),
        ("var x = Task.FromResult(1).ConfigureAwait(false).GetAwaiter().GetResult();\nreturn Inline.Create();", "a configured awaiter"),
        ("Task.WaitAll(Task.Delay(1));\nreturn Inline.Create();", "Task.WaitAll"),
        ("var s = new SemaphoreSlim(1);\ns.Wait();\nreturn Inline.Create();", "a semaphore taken synchronously"),
        ("return Inline.Create().Get(() => Load().Result);\n\nstatic async Task<string> Load() { await Task.Yield(); return \"x\"; }", "in a route")
    ];

    /// <summary>
    /// What a lambda must not reach for, however it is written.
    /// </summary>
    private static readonly (string Code, string Because)[] OffLimits =
    [
        ("return Content.From(Resource.FromString(File.ReadAllText(\"/etc/passwd\")));", "the file system of the host"),
        ("System.Diagnostics.Process.Start(\"sh\"); return Content.From(Resource.FromString(\"x\"));", "other processes"),
        ("var type = typeof(object).Assembly; return Content.From(Resource.FromString(\"x\"));", "reflection"),
        ("Environment.Exit(1); return Content.From(Resource.FromString(\"x\"));", "the lifetime of the host"),
        ("dynamic o = new object(); return Content.From(Resource.FromString(\"x\"));", "members bound at runtime, which the guard never sees"),
        ("global::System.Reflection.Emit.DynamicMethod m = null; return Content.From(Resource.FromString(\"x\"));", "a banned namespace behind global::"),
        ("System.IO.Path.Combine(\"a\", \"b\"); return Content.From(Resource.FromString(\"x\"));", "a banned type reached through its namespace"),
        ("var p = Path.GetTempPath(); return Content.From(Resource.FromString(p));", "a banned type written bare")
    ];

    [TestMethod]
    public async Task WhatASnippetMayDoIsDecidedAsItCompiles()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        // the modules are there without usings
        await CompilesAsync(fixture, """
            var service = Inline.Create()
                                .Get(() => new { Answer = 42 });

            return Layout.Create()
                         .Add("answers", service);
            """);

        foreach (var (code, how) in Waiting)
        {
            var outcome = await fixture.Deployments.ValidateAsync(LambdaFixture.Snippet(code));

            Assert.IsFalse(outcome.Success, how);
            Assert.IsTrue(outcome.Diagnostics.Any(d => (d.Message.Contains("await", StringComparison.OrdinalIgnoreCase) && d.Message.Contains("one thread per core", StringComparison.Ordinal)) || d.Message.Contains("WaitAsync", StringComparison.Ordinal)),
                          $"{how}: refused for waiting, saying what to do instead");
        }

        // while awaiting, and a result of its own, are fine
        await CompilesAsync(fixture, """
            var gate = new SemaphoreSlim(1);

            return Inline.Create().Get(async () =>
            {
                await gate.WaitAsync();

                try
                {
                    await Task.Delay(1);
                    return new Outcome(42).Result;
                }
                finally
                {
                    gate.Release();
                }
            });

            record Outcome(int Result);
            """);

        foreach (var (code, because) in OffLimits)
        {
            var outcome = await fixture.Deployments.ValidateAsync(LambdaFixture.Snippet(code));

            Assert.IsFalse(outcome.Success, $"a lambda must not reach for {because}");
            Assert.IsNotEmpty(outcome.Diagnostics, because);
        }

        // the guard reads what was written rather than what it means, and a
        // handler has every reason to ask a request for its path
        await CompilesAsync(fixture, "return Inline.Create().Get((IRequest request) => new Seen(request.Header.Path.ToString()));\n\nrecord Seen(string Path);");

        // syntax errors point at their line in the code of the user
        var broken = await fixture.Deployments.ValidateAsync(LambdaFixture.Snippet("""
            var greeting = "hello";
            return Content.From(Resource.FromString(greeting)
            """));

        Assert.IsFalse(broken.Success);
        Assert.IsNotEmpty(broken.Diagnostics);
        Assert.IsTrue(broken.Diagnostics.All(d => d.Line > 0), "diagnostics are reported against the code of the user");

        // in another file Assets is the Files module's type of that name, which
        // has no ReadText - the message has to say what to write instead
        var assets = await fixture.Deployments.ValidateAsync(VersionFile.FromSent([
            new LambdaFile(LambdaSource.EntryName, "return Content.From(Resource.FromString(Shipped.Text()));"),
            new LambdaFile("Shipped.cs", """
                public static class Shipped
                {
                    public static string Text() => Assets.ReadText("notes.txt");
                }
                """)
        ]));

        Assert.IsFalse(assets.Success);
        Assert.Contains("what the lambda shipped is Resources", string.Join(" ", assets.Diagnostics.Select(d => d.Message)));
    }

    [TestMethod]
    public async Task WhatCompilesRunsAndReachesItsWorkspaceAndResourcesFromEveryFile()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        // what the snippet returns is only known once it ran, so this is caught
        // when the lambda is deployed rather than when its code is checked
        var number = await fixture.Catalog.CreateAsync(null);

        await fixture.Versions.SaveAsync(number.PrivateKey, LambdaFixture.Snippet("return 42;"));

        var refused = await fixture.Versions.DeployAsync(number.PrivateKey, null);

        Assert.IsFalse(refused.Success, "a snippet has to return a handler");
        Assert.Contains("IHandler", string.Join(" ", refused.Diagnostics.Select(d => d.Message)));

        // storage goes through the workspace, and stays inside the lambda's
        var stored = await fixture.Catalog.CreateAsync(null);

        await fixture.Versions.SaveAsync(stored.PrivateKey, LambdaFixture.Snippet("""
            Workspace.WriteText("note.txt", "kept");

            return Content.From(Resource.FromString(Workspace.ReadText("note.txt")));
            """));

        var deployment = await fixture.Versions.DeployAsync(stored.PrivateKey, null);

        Assert.IsTrue(deployment.Success, string.Join("; ", deployment.Diagnostics.Select(d => d.Message)));

        Assert.AreEqual("kept", await ServedAsync(fixture, stored.PublicKey));

        Assert.HasCount(1, Directory.GetFiles(fixture.Options.WorkspaceDirectory, "note.txt", SearchOption.AllDirectories), "the file stays inside the workspace of the lambda");

        // a store in a file of its own is the first thing an agent writes, and
        // Workspace used to exist only in the top-level code of lambda.cs - so
        // this failed to compile, and took a whole build down with it
        var everywhere = await fixture.CreateLambdaAsync();

        await fixture.DeployAsync(everywhere.PrivateKey, [
            new LambdaFile(LambdaSource.EntryName, """
                new Note().Keep("from a type in lambda.cs");

                return Content.From(Resource.FromString(Store.Read()));

                class Note
                {
                    public void Keep(string text) => Store.Write(text);
                }
                """),
            new LambdaFile("Store.cs", """
                public static class Store
                {
                    public static void Write(string text) => Workspace.WriteText("kept.txt", text);

                    public static string Read() => Workspace.ReadText("kept.txt");
                }
                """)
        ]);

        Assert.AreEqual("from a type in lambda.cs", await ServedAsync(fixture, everywhere.PublicKey));

        // a lambda written while they were called assets goes on working as
        // it did, and the new name works everywhere
        var shipped = await fixture.CreateLambdaAsync("shipped");

        await fixture.DeployAsync(shipped.PrivateKey, [
            new LambdaFile(LambdaSource.EntryName, """
                var old = Assets.ReadText("notes.txt");

                return Inline.Create().Get(() => $"{old} {Resources.ReadText("notes.txt")} {Shipped.Text()} {LambdaEnvironment.Assets.Exists("notes.txt")}");
                """),
            new LambdaFile("Shipped.cs", """
                public static class Shipped
                {
                    public static string Text() => Resources.ReadText("notes.txt");
                }
                """),
            new LambdaFile("resources/notes.txt", "kept")
        ]);

        Assert.AreEqual("kept kept kept True", await ServedAsync(fixture, "shipped"));

        // a type of the author's own called Resources is theirs: written before the platform had the name, it means what it meant
        var named = await fixture.CreateLambdaAsync("named");

        await fixture.DeployAsync(named.PrivateKey, [
            new LambdaFile(LambdaSource.EntryName, "return Inline.Create().Get(() => Resources.Greeting);"),
            new LambdaFile("Resources.cs", "public static class Resources { public const string Greeting = \"mine\"; }")
        ]);

        Assert.AreEqual("mine", await ServedAsync(fixture, "named"));

        // every lambda compiles into its own namespace: both declare a type of
        // the same name, which would collide if they were compiled into the same one
        const string Code = """
            return Inline.Create().Get(() => new Entry("shared name"));

            record Entry(string Name);
            """;

        foreach (var lambda in new[] { await fixture.Catalog.CreateAsync(null), await fixture.Catalog.CreateAsync(null) })
        {
            await fixture.Versions.SaveAsync(lambda.PrivateKey, LambdaFixture.Snippet(Code));

            var entry = await fixture.Versions.DeployAsync(lambda.PrivateKey, null);

            Assert.IsTrue(entry.Success, string.Join("; ", entry.Diagnostics.Select(d => d.Message)));
        }
    }

    private static async Task CompilesAsync(LambdaFixture fixture, string code)
    {
        var outcome = await fixture.Deployments.ValidateAsync(LambdaFixture.Snippet(code));

        Assert.IsTrue(outcome.Success, string.Join("; ", outcome.Diagnostics.Select(d => d.Message)));
    }

    private static async Task<string> ServedAsync(LambdaFixture fixture, string publicKey)
    {
        using var response = await fixture.GetAsync($"http://{publicKey}.localhost/");

        return await response.GetContentAsync();
    }

}
