# Git, the export, open source and the showcase

Read whole before changing the repositories (`Services/Git`, `GitHistory`), the export or a pack (`ProjectPacker`), `/source` and its stars, or the showcase. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Git

Every lambda is a repository: `/editor/{privateKey}/{name}.git` for its owner,
`/source/{publicKey}.git` for anybody while published. Served by
GenHTTP.Modules.Git from what the platform keeps (`Services/Git`); no
repository on disk.

- **One history per lambda.** `main` is the newest version, each version a
  commit tagged `v{n}`, each feature a branch. The public source has no
  feature branches. Commit messages are change lines - no specification or
  editor key.
- **A commit is made once and kept** (below `/data/git/{lambda}`), made lazily
  when the repository is read. Never make one again from the version: every
  clone would see its history rewritten. Pushed commits are kept as they came.
- **The tree is the export's shape.** What the platform puts around the lambda
  (`Program.cs`, project file, `Platform/`, `Dockerfile`, ignore files,
  `AGENTS.md`, `CLAUDE.md`, `LICENSE`) depends on nothing a version decides,
  so a push that leaves them alone is right. Keep it that way.
- **A changed layout is a commit on top, never rewritten history**
  (`GitHistory.MoveAsync`); a push built on the old layout is refused, saying
  to rebase onto `origin/main`. Do the same for any later layout change.
- **The platform's files are refused, not ignored**, with how to undo it.
- **Each commit pushed to main is a version**: linear, forward only; the newest
  must compile. Pushes go through the same services as every door.
- **A branch is a feature**: pushing starts or replaces it and deploys its
  preview; `-o merge` merges, `-o deploy` puts a version online. A feature's
  branch name is kept when it is renamed.
- **Every door takes a feature by its key, its branch, or a name no other
  feature has** (`FeatureLookup`), since a push names the branch and a person
  the name; answers and the agent journal name it by its key.
- **Answers never hold the editor key** (build logs may be read by others).
- Git appears in the full view and on `/source` only, never in the simple view
  or on `/build`.
- A test clones every demo and builds it with the .NET SDK.

## Showcase, export, ownership of the code

- **Showcasing is the owner's choice**: opt-in, never automatic.
- **Agents list it with the `showcase` tool, the picture named, never sent
  (owner)**: a file the user attached or a resource of the version - a picture
  in base64 is too large for a tool call. `PUT /lambdas/{privateKey}/showcase`
  with the body written to a file does the same (`platform_guide`,
  `showcase`). Only when the owner asks.
- **The code belongs to whoever created the lambda.** No lock-in; keep the
  export working.
- The export (`GET …/export`) is **as small as a GenHTTP project can be**: .NET
  10, `GenHTTP.Full` (internal engine) at the server's version, the default
  hosting snippet, the snippet in a static `Project` class, platform stand-ins
  in `Platform/`, a `Dockerfile`; SQLite, EF Core and Evolve only where used,
  the database in `database/`. A test builds the export of every demo.

## Open source

An owner may publish a lambda's code at `/source/{publicKey}` to read, star and
download.

- **Opt-in**, only with the private key (editor, `PUT …/source`, or
  `open_source`, which agents use only when asked). License from
  `SourceLicenses`, MIT by default.
- **Published: every version as the export packs it, with a `LICENSE`. Never
  the data** (`ProjectPacker.Publish` takes no database) **and never what only
  the owner may know**: specification, editor key, traffic, logs. A version is
  described by its change line.
- **Just the source**: no issues, PRs or wikis; nothing on `/source` acts on
  the lambda.
- `/source` is its own component (`SourcePages`), not prerendered: the server
  names each page, marks it up as `SoftwareSourceCode` and lists it in the
  sitemap. An unpublished source is not found, like an unknown key.
- **Search engines list what a source is, not its code (owner)**: the page of
  a source and its documentation, of the newest version, in English, are
  indexed, with no translations named; a file, the tests, the changes, every
  older version (`?version=`) and every other language are `noindex` and in no
  sitemap, a raw file `X-Robots-Tag: noindex`. Only the words around the code
  are translated, so another language is a duplicate **(owner)**. The list
  (`/source`) stays translated. What is not listed is also a `Disallow` in
  `robots.txt` **(owner)**, so a crawler does not spend its visits on
  thousands of files nobody is to find; `noindex` stays on the pages for
  crawlers that ignore the file. Before a page that is already listed is
  disallowed, it must have been read with `noindex` - a crawler kept away
  never learns it is to go. The server (`SourcePagesHandler.IsIndexed`), the
  page (`isIndexed`) and `SiteDiscovery.Robots` keep the same rule.
- Versions are the single source of truth; packs are a cache
  (`/data/sources`, `LAMBDA_SOURCE_CACHE_BYTES`).
- **Stars are a `POST` with a signed ticket** handed out at least a second
  before; one per address, remembered in memory as a keyed hash.
- Demos are published under MIT by the installation.
