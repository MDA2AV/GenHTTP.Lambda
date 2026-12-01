# Versions: code, storage, documentation and tests

Read whole before changing how a version is laid out, named, kept or read (`LambdaSource`, `ContentStore`, manifests, `ProjectPaths`, `IgnoredPaths`, zips, `StoreMigration`) or what is said about a version's documentation and tests. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Code and resources

**(owner)** A version is two parts, nothing else.

- Its **code** is every file that is not a resource: `.cs` files compiled in
  any folder, as a C# project compiles; every other file (docs, tests, front
  end sources, scripts) kept and never compiled or served. Its **resources**
  in `resources/` are what it reads and serves (`Resources`; `Assets` stays an
  alias).
- **No `.lambda/`, no special kinds of file.** `docs/` and `tests/` are
  folders by convention; how the rest is arranged is the agent's to decide and
  nothing detects it.
- **Two allowances in bytes (owner)**: a version (code and resources,
  `build-bytes`) and the data (database and workspace, `data-bytes`). The
  database gets what the workspace leaves (`DatabaseVault.RoomOf`).
- **Lambdas saved in older layouts keep working, untouched on disk**: read and
  translated as read (`LambdaSource.Parse`). Never rewrite stored versions; git
  gets a commit on top (see Git in [publishing.md](publishing.md)). A top-level `assets/` or `.lambda/` is
  refused with a hint.
- Names: C# files as C# names them; resources with an extension, no dot
  names, six folders deep; the rest as tools name files (no spaces, no `.git`,
  sixteen deep). What a project has at its top (`ProjectPaths`) is refused
  there.
- **The platform builds nothing (owner).** No build on push, no tool run. The
  agent builds where it works and saves the result with its sources. Do not
  add build machinery. The build agent has no shell and writes plain front
  ends; the demos teach with plain files.
- **`.gitignore` files of the code keep out what a build installs or caches
  (owner)**, for any technology - nothing is refused by name. A zip put back
  follows them (`IgnoredPaths`) but keeps what the lambda has; a save naming a
  file keeps it. The root `.gitignore` stays the platform's, taking `build/`
  back in (`!/build/`). A zip holds what a commit would and is counted as sent.
- **One layout everywhere**: version, zip, clone, export and published source
  lay files out the same; `?layout=project` reads a zip as a clone's commit.
- Nothing of the layout is in the simple view or on `/build`.

## How versions are kept

**(owner)** A version is a **manifest over a content store per lambda**:
`v{n}.manifest.json` names the files (size, text or binary, SHA-256), and the
content is kept once per lambda below `code/{lambda}/blobs/` (`ContentStore`)
however many versions, features and previews hold it. Features and previews
are manifests over the same store, so starting, deploying and merging copy no
content. The store per lambda and the manifests' shape are **(open)**.

- **Git's ids are git's concern, kept as data (owner)**: a `blobs` row per
  piece of content holds its size and its git ids (SHA-1 and SHA-256) so a
  push reads no file and a commit needs no hashing. The store names content by
  the SHA-256 of its bytes, none of git's.
- **Services hand on `VersionFile`s, never a string of the whole version.**
  Content is read only where needed (compiling, the facts, deploying, zips,
  exports, git); `ContentReads` counts reads and `StoreTests` holds every path
  that needs no resource to reading none - keep it so when adding one.
- **Kept before the turn, named in it**: a save stores new content before
  taking the lambda's or feature's turn and writes the manifest inside it. The
  store's own turn is taken last and takes no other.
- **What nothing names is collected**: maintenance removes content no manifest
  names, leaving what was written or named in the last hour
  (`ContentStore.Fresh`).
- Versions from before are moved into the store at start (`StoreMigration`),
  a manifest beside the untouched old file **(owner)**, before anything is
  served **(open)**.
- **The git store stays apart (owner)**: commits are served as long as they
  are reachable, longer than a version may be kept.
- The doors (API, MCP, git, zips, export) keep their shapes.

## Documentation and tests

Every version keeps `docs/product.md` (what the app is, for whom, why, in the
user's terms; first paragraph = the app in a sentence or two),
`docs/decisions.md` (technical decisions and why) and `tests/README.md` (how it
is tested), and beside them more pages, pictures, scripts and test data.

- **Files of the version**, saved, diffed, rolled back and merged like any
  file. Never in the database or workspace.
- **A convention, not a kind of file (owner)**: never compiled or served, left
  out of what identifies a build, counted towards the version. Only the editor
  reads them as markdown pages (one component for both).
- **Agents write them, humans read them.** Agents write all three with a new
  lambda, update what a change affects in the same save, read them before
  changing a lambda, and run the tests against a preview before merging.
- **In proportion to the lambda**: a small lambda gets a short paragraph a page
  and one quick check, no test suite; they grow with the app. Agents overdid
  it, so this is said wherever they are told to write them.
- Editor: **Documentation** second after the overview in both views (**About**
  in the simple view, the product page only, corrected by telling the agent);
  **Tests** in the full view only.
