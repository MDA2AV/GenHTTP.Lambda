# GenHTTP Lambda - steering file for agents

This file holds the product and architectural decisions every change needs: the
*why* and the rules. **Each area's decisions are in a file of its own in
`docs/steering/`, listed under The areas - they bind as this file does.** Before
planning a change, read whole the file of every area it touches, in its code or
in its words; where unsure, read it. The [reference](docs/reference.md) has the
routes, API, configuration and operations - read its section before touching a
feature; it describes, the steering decides. The documentation at
<https://community.genhttp.run/docs/> is for whoever runs or uses the community
edition.

When a decision is made or changed - by the owner in a conversation, in a
review, anywhere - **write it down in the same change**, where an agent about to
break it would read it: its area's file, or here where any change could break
it. A rule that only lives in a chat is lost. A new area gets a file and a line
under The areas. This file stays under 40 KB, an area's file under 12 KB
(`docs/steering.test.mjs`): make room by moving detail into an area's file or
the reference, never by dropping or softening a rule marked (owner).

Marks: **(owner)** - decided by the owner; do not change it without asking.
**(open)** - chosen with the owner, open to change. Unmarked rules are the
project's own and may be improved with a reason.

## The areas

What leads to each, and a few of its rules as a reminder - not instead of
reading it.

- [**The workspace**](docs/steering/workspace.md) - the chat on `/build`
  (`Frontend/Kit/src/workspace`). Above all: kept in the browser, no accounts; every
  message through the existing doors; under an answer only what the file lists
  **(owner)**.

- [**The build agent**](docs/steering/agent.md) - a run and what it shows:
  `Services/Agents`, `IAgentProvider`, `deploy/claude-code`, the options, the Change
  section and what it shares with `/build` (`Frontend/Kit/src/agent`), a new MCP tool.
  Above all: just another client; what only the owner does is refused to a run
  at every door; outcomes from the records, never the agent's word.

- [**The editor**](docs/steering/editor.md) - its pages
  (`Frontend/Editing`), views and sections. Above all: Monaco
  only through `monacoLoader.ts`; on a phone the sections are a bar, never a
  sideways row **(owner)**.

- [**The pages of both editions**](docs/steering/sites.md) - front pages, menu,
  `/ship`, `/self-hosting`, footers, `pages.json`, the profile
  (`InstallationProfile`). Above all: nothing in the pages names the cloud; the
  profile is never a switch spread through the code **(owner)** - only words,
  steering and links depend on it.

- [**Branding, the look and shared files**](docs/steering/branding.md) -
  `Brand`, `BrandPalette`, the kit's `index.css`, `/admin/shared` - and any
  color, radius or button in a frontend. Above all: the Warm Craft Studio look
  (#267) **(owner)**; no accent as a hex: `bg-accent-fill text-accent-ink`,
  never `bg-accent-500 text-white`.

- [**Versions**](docs/steering/code.md) - layout, names, storage and reading of
  a version (`LambdaSource`, `ContentStore`, manifests, zips), its `docs/` and
  `tests/`. Above all: the platform builds nothing **(owner)**; stored versions
  are never rewritten.

- [**Git, export, open source, showcase**](docs/steering/publishing.md) -
  `Services/Git`, `ProjectPacker`, `/source`. Above all: a commit is made once
  and kept; nothing published holds data or what only the owner may know.

- [**Secrets and databases**](docs/steering/data.md) - `SecretVault`,
  `DatabaseVault`, `ConnectionGuard`, what lambdas are taught about records and
  keys. Above all: a secret's value is never read back or logged; a lambda names
  no database and opens no connection of its own.

- [**Analytics, quiet hours, optimizing**](docs/steering/analytics.md) -
  `LambdaVisitConcern`, `Services/Analytics`, `IQuietHoursService`,
  `OptimizationService` - anything about requests to lambdas. Above all: one
  visit per request; written by a job, never while serving; nothing that names a
  visitor is kept.

- [**Addresses, tiers, connectivity**](docs/steering/hosting.md) - addressing,
  domains, unknown hosts, `TierPolicies`, `ILimitsService`, `ConnectivityRule`.
  Above all: addresses from `ILambdaAddresses`; only `TierPolicies.Of` compares
  a tier; a new way to connect is refused as it compiles.

- [**Blocking and the operator's doors**](docs/steering/operator.md) - blocking,
  the panel (`GenHTTP.Lambda.Administration`), `/admin/mcp` - and any new door,
  operator route or editor section. Above all: a new door calls
  `EnsureUnblocked`; an operator route gets its tool; an editor feature gets its
  line in the panel.

- [**Integrations in detail**](docs/steering/integrations.md) -
  `GenHTTP.Lambda.Api`, `GenHTTP.Lambda.Integrations.*`, the log (`ILogProvider`, `LocalLog`),
  PostgreSQL. Above all: the log is fired and asked; towards a lambda nothing
  changes when an integration does.

- [**What agents and callers are told**](docs/steering/guide.md) -
  `platform_guide`, the MCP instructions and tools, the demos, `AGENTS.md`, the
  API description - and any new tool, endpoint or rule for agents. Above all: a
  rule said in several places changes in all at once; the guide under 28 KB; a
  new endpoint documented; new functionality in the demos where it fits.

- [**Translations**](docs/steering/translations.md) - any sentence a visitor or
  owner reads (catalogs, `pages.json`, `glossary.json`). Above all: write the
  English, then the script and one `translator` agent per request, which runs on
  Sonnet **(owner)**.

- [**Usage reports**](docs/steering/usage-reports.md) - `Services/UsageReports`,
  `docs/telemetry.md`. Above all: how an installation runs, never what it runs.

- [**Images, backups, releases**](docs/steering/docker.md) - Dockerfiles,
  `deploy/cloud`, `release.yml`. Above all: both images chiseled, no shell
  **(owner)**; published on a `v*` tag or by hand only.

## What this is

A platform on which somebody describes an app - or an agent writes a C# snippet
that returns a GenHTTP `IHandler` - and gets a public URL that serves it. The
snippet is compiled with Roslyn at runtime and hosted by the same GenHTTP
server (`GenHTTP.Full.Ioxide`, .NET 11) that serves the platform. Open source
under MIT, the whole repository **(owner)**.

## The number one rule: asymmetric interfaces

This is a platform for **agentic coding**. Not every actor works in the same
tools with the same workflow:

- **Agents get the best interface for producing and changing functionality**:
  MCP tools, the REST API, `platform_guide`, the demos, targeted changes
  (`change_code`), compile checks, logs.
- **Humans get the best interface for controlling and reviewing what was
  generated**: the editor, the history with the change and specification of
  every version, diffs, previews, a way back, the dashboard.

Every design decision is measured against this first. Do not build a symmetric
view where a human and an agent use the same screen for the same job; if a
feature makes one's job harder to make the other's easier, find the interface
that serves each.

## How the work is done

**(owner)** This is an ambitious project. Take the time a change needs - read,
try, look at the result, rework it; tokens are not the constraint, the quality
of the result is.

- **Alpha, with few installations (owner)**: backwards compatibility outside
  the cloud is kept to a minimum - a variable, option or API that changes
  needs no shim, refusal or migration path for self-hosted installations;
  say what changed in the release's notes. genhttp.dev's data keeps working
  through every release, and the rules on stored data stand (migrations,
  versions never rewritten).
- **Great UI/UX is expected (owner)**, not a screen that merely works: clear,
  calm, consistent with the rest of the platform, pleasant on a phone and in
  both themes.
- **The user's perspective first (owner)**: before drafting a page, a section
  or a flow, decide who uses it - a no-code viber, a home user, a colleague on
  an enterprise installation, a developer, an operator - and ask what they want
  to see, in which words, and how they would go about it. Then draft. Question
  the functionality itself where it would serve them badly.
- **Every change to the public surface is documented in the community
  documentation (owner)** - the lambda `community` on genhttp.dev
  (<https://community.genhttp.run/docs/>) - as part of the same change or PR,
  besides the places listed under Documentation. The public surface is
  whatever somebody can see or use: pages and the editor, the REST API, MCP,
  git, integrations, configuration. What nobody can interact with - internals,
  refactorings, performance - is not documented there.
- **Into the draft `next` (owner)**: changes to the documentation lambda go
  into its draft (feature) named `next`, merged with the next release - never
  a draft per change. Start it from the newest version where there is none;
  bring it up to date (`update_feature`) where it is out of date.
- **Re-read the whole page when changing documentation (owner)**: a page reads
  as written in one go, never patched. Rework the page where the change
  touches it - order, wording, what is now said twice - not only the paragraph
  added.

## Two target groups

| | No-code "vibers" | Developers |
|---|---|---|
| Entry | the workspace at `/build`, the editor's **Change** section | `/ship`, their own agent via MCP |
| Editor | the **simple view** (`view: Simple`) | the **full view** (`view: Full`) |
| Cares about | what the app does, whether it is online, what changed | code, files, versions, deployments, logs |

- **No developer slang in the simple view or on `/build`**: not merge, base,
  branch, rebase, commit, compile error; no files or logs. Fixed vocabulary: a
  feature is a **draft**, its data copy **test data**, merging **putting it
  online**, a feature behind the newest version **out of date**, a version is
  described by the **change** it made (its number only where the owner must
  name one), the database is **records**, secrets are **keys and passwords**,
  the workspace is **what your app saved**. A compile error is the agent's to
  fix. The full view, `/ship`, the API, MCP, the guide and the docs use the
  precise words.

- The view a lambda opens in is a default only (`view`): the build agent
  creates `Simple` lambdas, everything else `Full`.

## Editions and components

**(owner)** The platform is a set of components that hosts put together the
GenHTTP way. Two hosts, two editions:

- **Cloud** (`Hosts/Cloud`) is genhttp.dev: lambdas at subdomains
  of the hosting domain, the marketing site (front page of features, `/build`,
  `/ship`, `/self-hosting`), legal pages, terms, contact and abuse mailbox,
  structured data (`CloudInstallation`, `CloudStructuredData`).

- **Community** (`Hosts/Community`), the Docker image
  `genhttp/lambda`: every feature of the cloud, the build agent included,
  behind a simpler front page for developers (`GenHTTP.Lambda.Landing`), the
  same `/build` and `/ship`, and the showcase - translated, crisp, selling
  nothing. No terms, legal pages or organization; only what its operator names
  (`LAMBDA_CONTACT`, `LAMBDA_ABUSE_CONTACT`) is shown.

- **Enterprise** (`docs/samples/enterprise`) is a sample host, not an edition
  **(owner)**: how an organization puts the components together for itself.
  No release, nothing configurable - no environment read, its integrations
  (PostgreSQL) and options hard-coded, since whoever builds it knows what it
  runs on. A plain image of its own, built by its `docker-compose.yml` beside
  PostgreSQL and never pushed to Docker Hub. It stays in the solution so that
  it compiles. Proving
  the platform on Kubernetes with the log, the database and the files on
  systems of their own belongs in the samples too.

### Components

Each a project with a builder in front (`X.Create(...)`); what a component
needs is given to its builder, not read from the environment.

- **The projects** - their builders, where each is mounted, a host's
  `Program.cs` - are in the reference (How it is put together).

- **The top-level folders are the roles (owner)**, matching the solution
  folders and keeping a C#-backend first impression at the root: `API/`
  (`GenHTTP.Lambda.Api`, programmatic extension contracts), `Platform/` (every
  composable platform module: `Core`, `Web`, `Execution`, `Server`, `Rest`,
  `Mcp`, `Editing`, `Administration`, `Sources`, `Landing`), `Integrations/`
  (one project/package per integration: `ClaudeCode`, `Local`, `PostgreSql`,
  `Sqlite`), `Hosts/` (`Cloud`, `Community`), `Frontend/` (all Node/React
  workspace files and `Kit/`), `Testing/` (`Tests`, `Analyzers`), `Resources/`
  (`icon.png`, `BannedSymbols.txt`), `deploy/` (`cloud/`, `claude-code/`), and
  `docs/` (including `docs/samples/`). A new project joins its role folder and
  keeps its `GenHTTP.Lambda.*` assembly/package name. Moving one moves every
  path that names it (project references, the slnx, the Dockerfiles, the npm
  workspaces, the ignore files, the translation script, the workflows, the
  docs).

- **A host's `Program.cs` is the composition, short and plain**: read the
  settings, build the platform, lay out the components, hand it to the runner
  and the server. Read both before adding a component.

- **Several platforms may run in one process (owner)**, as handlers of one
  GenHTTP application - an installation per customer, at a host each - without
  the two hosts being any different. What belongs to the process and what
  belongs to an installation are kept apart: the process's is in
  `LambdaRuntime`, made by the platform itself unless a host hands it one.
  - Before adding something to the platform, decide whose it is. What is read
    once for everybody, costs memory or CPU the process has once, or is about
    the process (the console, the run, its readings) is the runtime's, or
    exists only where the platform owns its process
    (`LambdaPlatform.OwnsProcess`). Never anything that is somebody's data.
  - Nothing of a platform's is kept on the server or in a static: a server may
    have several. A static holding what a platform made keeps it alive after
    it is gone (`SeveralPlatformsTests.OneThatIsGoneIsLetGoOf`).
  - A turn of the process is never held while code of a lambda runs, or is
    over after a while (`Lane`): compiling takes the turn, starting does not.
    What is prepared before anybody asks for it takes `IPreparationLane`, so
    it is one lambda at a time that a visitor finds in front of them.
  - What a lambda prints goes to the log of its installation, and to the
    console only where its platform owns the process.
  - A failure nothing waits for ends the process unless the host decides
    otherwise. The platform does not decide it, and cannot always tell whose
    it was: a timer has left its context by then.
  - It is not isolation, and not described as such.

- **Nothing below the hosts reads the environment (owner).**
  `LambdaSettings.FromEnvironment()` (in `Server`) reads `LAMBDA_*` into
  `LambdaOptions` (the DTO components share) and `ServerSettings`; a host adds
  its own (`CloudInstallation.Of`). A value it cannot read is read as unset and
  warned about as it starts, never dropped silently; what would serve
  elsewhere (a port beyond 65535, a database not offered) stops it. An enum
  is read by its mapper, numbers in the invariant culture.

- **Mount paths are fixed** (`PlatformRoutes`): components link to one another.

- **The runner goes around the site**: a lambda's own host owns every path; on
  the platform's host it takes `/features/` and, by path, `/lambda/`.

- **The editor and the panel talk to the platform through the REST API only**;
  the API and MCP share logic through the services (`OperationLog`,
  `LambdaAccess`, the analytics' wire shape), never one door reaching into the
  other.

- **Every component with pages owns its bundle (owner)**: sources live in the
  npm workspace under `Frontend/` (`Frontend/Kit` as `@genhttp-lambda/kit`,
  plus a workspace per UI component), built into each component's `bundle/`,
  copied beside the host's assemblies (`bundles/<name>/`, `Bundle.Beside`), and
  packed into the component's NuGet package via `buildTransitive/*.targets`. No
  component serves another's bundle. A link into another bundle loads it
  (`claim`, `owns`).

- **Composable parts ship as NuGet packages (owner)**: `GenHTTP.Lambda.Api`,
  every `Platform/*` module and every `Integrations/*` project are packable
  NuGet packages (published on `v*` tags via Trusted Publishing); hosts
  (`Hosts/*`), samples (`docs/samples/*`), tests and analyzers opt out
  (`IsPackable=false`). A component takes nothing from a host.

## Domain model

The words every change needs; the rest of the domain is in the areas' files.

### Keys and ownership

A lambda has a **public key** (names its address, may be changed) and a
**private key** (the editor link). Whoever holds the private key owns the
lambda; **editing is only possible with it**. It is shown only to the creator,
travels in a brief, and never appears in a log line about what was done - the
request line, which logs the path as requested, is the exception **(owner)**:
the log is behind the admin token. There are no accounts.

`/admin` authenticates with `X-Admin-Token` (`AdminAuthentication`, GenHTTP's
API key auth): 401 without, 403 wrong, 404 on an installation without a
token. The token is the platform's (`LambdaOptions.AdminToken`) **(owner)**;
the REST API's operator routes and the operator's MCP endpoint answer to it,
in that header - never as a tool argument. **The editor has no admin section
(owner)**: what only the operator decides about a lambda (block, tier) is on
its page in the panel. Telemetry is seen only by owners (their lambda's) and
the operator.

### Versions and data

- A **version** is the program - code, resources, and the documentation and
  tests in its code. It never changes once saved.
- **Data** - database, workspace, secrets - belongs to the lambda and is
  **shared by all versions**; deploys, rollbacks and merges never touch it.
- Records go in the database, files in the workspace, never in resources. The
  front end goes in the version. Keys and passwords go in secrets, nowhere
  else.
- Every kind of data is switched on before use. An agent may switch one on
  (`enable_data`); **switching off deletes, so only the owner does it**. Each
  kind is a section of its own in the editor, all drawn alike (`DataTab`); a
  new kind joins `DataKinds`, the editor's `DATA_KINDS` and that group.
- Data outlives versions, so **agents find a compromise between compatibility
  across versions and its cost**: additive, tolerant formats over migrations,
  no machinery nobody needs.

### Features ("Drafts")

New functionality is developed in a **feature** (a *draft* in the editor):
based on a version, edited in place until done, with a **copy of the data**
and its own preview (`/features/{key}/`); merging makes it a new version.

- **Only a feature based on the newest version can be merged.** Otherwise the
  agent brings the newer changes in and moves its `base` (`update_feature`).
- **GenHTTP Lambda provides no merging or rebasing and must not grow any.** The
  agent does that work; the platform checks the base under the lambda's lock.
- A lambda that exists is changed in a feature; a new lambda is written as
  versions.

## Architecture

Read the reference's "How it is put together" before touching services.

- **Never one host, never one agent container (owner)**: both are to scale, so
  add no state only one host or container holds. What already does (turns,
  in-memory caches and queues, jobs) is known and will be resolved soon - not
  in your change, and not a pattern to copy.

- The services are one project, `GenHTTP.Lambda.Core`, behind interfaces.
  `Meta` alone speaks to the database, with hand-mapped DTOs. Code lives on the
  file system (`Storage`), never in the database.

- **A service orchestrates; the concerns it would mix are units of their own.**
  A protocol, a count, a check goes into a class beside the service in its
  folder - not a class per method. `Services/Building` is the template. A rule
  another service needs too goes into a unit both call, not a static of one
  service.

- **Outside its folder a service is taken only by its interfaces (owner)**,
  enforced by `ServiceBoundaryTests`, for the API, MCP and every other service
  and component. Units have no interface and stay in `Services/<Name>`. What
  another folder needs of a unit is added to the service's interface. An
  exception is an entry in the test with its reason.

- Compiled lambdas run in the server process. The `CodeGuard` raises the cost
  of misbehaving; **it is not a sandbox.** Do not describe it as one.

- **Platform schema**: EF Core migrated by Evolve from
  `Data/Migrations/V<n>__*.sql` (SQLite) and `Data/PostgreSql/V<n>__*.sql`;
  **a schema change is a migration in every set**, each numbered on its own,
  and a new table gets its mapping in `Data/Mappings/`, a class per table.
  Existing migrations are never edited. **Before pushing a migration check the
  highest `V` on `origin/main`** - a duplicate fails every test.

- Frontends: React in an npm workspace under `Frontend/` - the kit and a bundle
  per component; public pages prerendered per language. The REST API is called
  through the kit's client, a module per domain in `Frontend/Kit/src/api/`,
  imported through its index only (`@genhttp-lambda/kit/api`). A new call
  that serves a lambda and a feature's copy alike is one call, the feature
  last and optional, its path from `scope`.

- **Links in a lambda's front end are relative**: a lambda answers at the root
  of its address or below `/lambda/{key}/`, a preview below `/features/{key}/`.

- **Wired through the container**, not by hand or statics: a concern needing
  only services is an `IDependentConcern` added with
  `ServiceConcern.Of<T>(services)`, which takes it from the platform's
  container as the chain is built - never with `Dependent.Concern<T>()`, whose
  container is the server's, of which there is one. A component's
  singletons are made once by its builder (`ActivatorUtilities`); the
  container is Core's and registers nothing of the components; a class of
  Core's is registered in its area's method of `PlatformServices`. What only one
  door needs stays at the door (`WorkspaceFiles`). What is one per process
  (the console, the compiled assemblies) is the runtime's, or installed by a
  service the platform owns where the process is its own (`ConsoleCapture`).

### Integrations

**(owner)** The database, the files, the secrets, the log and the agent are
integrations that can be exchanged (PostgreSQL, S3, Vault, Seq, another agent
system…) without the rules changing. Observability is not one, for now.

- One of each kind per installation, behind the contracts in
  `GenHTTP.Lambda.Api` (`ILogProvider`, `IDatabaseProvider`,
  `IFileProvider`, `ISecretProvider`, `IAgentProvider`), which takes nothing
  of the platform's. A host chooses them on the builder (`.Log(...)`,
  `.Database(...)`, `.Files(...)`, `.Secrets(...)`, `.Agent(...)`); defaults
  are `LocalLog`, SQLite, `LocalFiles`, `DatabaseSecrets` (in Core, since it
  needs the platform's database) and the Claude Code runner where
  `LAMBDA_AGENT_URL` names one - none otherwise. **Data is never moved
  between integrations (owner)**. **Both editions keep to the defaults, with
  no variable to choose another (owner)**: PostgreSQL or any other
  integration is a host of one's own, chosen in its code.

- **An integration keeps; the platform decides (owner).** Whether a lambda has
  a kind of data, its room, names, values, counts, who reads what - all in the
  services (`DatabaseVault`, `SecretVault`, `WorkspaceService`,
  `LambdaWorkspace`). Addressed by ids (`DataScope`), never keys.

- **The contracts are asynchronous (owner)**: every member that reaches
  infrastructure returns a `ValueTask` and takes a `CancellationToken`; what
  describes (`Describe`, `Guide`) or configures stays synchronous. Whole
  copies and exports go through `Offload` in the platform.

- **Kinds, dialects and stores are enums, never strings (owner)**; where one
  becomes a name (file, schema, directory, JSON, env var) a mapper spells it
  out, never `ToString()`: stored names must not follow a code rename.

- **A column of a few known values is an enum with explicit numbers, stored as
  a small integer (owner)** - the tier, the editor view, connectivity, where a
  version, deployment or feature came from, why an activation ended, an
  event's kind, and the analytics' devices, browsers and systems
  (`AnalyticsCodes`). A member keeps its number for good; a new one takes the
  next. **The wire stays strings**: the API, MCP, editor and panel get each
  name from its mapper beside the enum (`LambdaTierNames`,
  `VersionOriginNames`, …), never `ToString()` or `Enum.Parse`. A number no
  member has reads as the least it could mean - a tier as the sandbox, a view
  as the full one (`StoredValues`) - or as nothing recorded. Open sets stay
  text: pages, referrers, countries, crawler names.

- **The platform uses them too (owner)**: its records and analytics are kept by
  the database integration in its dialect. **No picture is kept in a database
  (owner)**: the logo, the showcase pictures and the shared files are files of
  the files integration.

The rest: [integrations.md](docs/steering/integrations.md).

### Serving, and the threads it runs on

On Ioxide a request runs on a **reactor**: one thread per core that owns that
core's connections and resumes requests inline. Whatever a request does there,
every other connection of that core waits for. `async` works on it (awaits are
posted back to the reactor; a completed task never leaves the thread). Kestrel
and the internal engine serve on the thread pool, where a blocked thread is
taken from every other request. So:

- **Async is fine in integrations (owner).** One that waits on the network
  awaits it. An integration meant for Ioxide answers on the asking thread,
  every task completed (SQLite, local files, the platform's secrets), so
  nothing leaves the reactor.
- **Whatever reaches an integration, the records, compiling, packing, a body or
  the network is `async` and awaited**, up the chain: vaults, services and
  their interfaces (`…Async`), resources and MCP tools (names kept - operation
  ids and tool names come from them), jobs, the platform's start
  (`LambdaPlatformBuilder.BuildAsync`). Anything else stays plain. **The
  platform's records are awaited (owner)** - `CreateDbContextAsync`, `await
  using`, `ToListAsync`, `SaveChangesAsync`, `ExecuteUpdateAsync`. Evolve at
  start stays synchronous. Do not add a synchronous path beside an async one.
- **What every request reads is read from memory**, loaded awaited before
  anything is served (`LambdaPlatform.PrepareAsync`) and written through on
  change: limits, switches, brand, guide section, domains, address blocks.
  Reading one before it was loaded is an error, not a query.
- **Serving a lambda does not touch the database**: `ResolutionCache` answers
  keys, made stale by every write (`DatabaseChanges`, an EF interceptor) - so
  every write goes through EF.
- **Lambdas are taught the async form (owner)**: `await
  Database.GetConnectionAsync()`, `Workspace.ReadTextAsync`, `await
  Secret.ReadAsync`, EF's async methods in async routes. The plain forms stay
  for old code, through `Synchronous`, which takes the synchronization context
  off before waiting. Only functions handed to lambdas go through it.
- **Enforced when compiling, noticed when running**: `Resources/BannedSymbols.txt`
  (RS0030) bans EF's synchronous methods, waiting on tasks, `File.*Async`
  helpers and `Task.Run`, every overload by id; only `Synchronous` and
  `Offload` suppress it (and background starts, saying why). A query
  enumerated synchronously compiles, so `SynchronousRecords` logs and counts
  it, and every test fixture fails on the count.
- **Long work leaves the reactor in one hop through `Offload`**: Roslyn,
  packing, copying or exporting a workspace or database, hashing large content,
  reading a lambda's database for the editor. Not many small async steps
  (`File.ReadAllTextAsync`), not in place. Small things (a manifest, a
  version's C#) are done in place.
- **A lock held across an await is a `SemaphoreSlim` with `WaitAsync`**, never
  `Wait()` or a plain `Lock`. Lambda and feature turns are striped semaphores
  (`Infrastructure/Turns.cs`); not re-entrant, so what holds a turn never asks
  for another of its kind, and they nest one way only: a feature's before its
  lambda's. Compiling happens before taking the turn, which only records the
  result; serving rebuilds where the build differs from what is online.
  Integration copies and removals wait until the turn is over.
- **Never wait on a task** (`.Result`, `.Wait()`, `GetAwaiter().GetResult()`):
  on a reactor that core deadlocks for good. The code guard holds lambdas to it
  (`WaitingGuard`).
- **No lock every request takes is held for more than a moment** (the log
  ring's: append under it, readers walk back only to their cursor).
- **The console's lock comes first**: whatever writes to the real console takes
  `Console.Out` first (`ProcessConsole`, what a log integration is handed);
  the other order deadlocked startup.
- What is read off a version is read once (`VersionFactsCache`).

### Logging what was done

Every API call that changes something and every MCP tool call logs at
information level **what it did**, once done - the operation and arguments,
not the request. A new endpoint or tool gets its line in the same change
(`OperationLog`).

- **Terse, backend style**: past-tense verb, the object and its key, arguments
  as pairs - `Deployed lambda {Lambda} version {Version}`, `Failed to merge
  feature '{Feature}' of lambda {Lambda}`. Names that may hold spaces quoted.
  Services log the same way.
- **The same properties everywhere**: `{Lambda}` a public key
  (`PublicKeyOfAsync`; `lambda #{LambdaId}` where only the id is known),
  `{Feature}` a feature's name, `{Version}`, `{Path}`, `{Name}`. One template
  per case, never a prebuilt fragment. Never the editor key or a feature's key.
- **Never a model as a whole** (`ToString()` of a record prints the editor
  key); name the properties.
- No secret values, code, file contents, pictures, specifications or
  descriptions. **The exception: the build agent's prompts are logged in full
  (owner)**; the privacy page says so.
- API reads are not logged (but exports and downloads); MCP reads are. Refusals
  are not logged here (the request line has the status). The MCP module's own
  lines are filtered below warnings (`PlatformLogging`).

### Frameworks: GenHTTP and Ioxide

- **If you find a bug in GenHTTP or Ioxide, flag it clearly** - what, where, a
  reproduction - **instead of working around it**, in your answer to the owner,
  not a comment.
- **Use what the framework offers the way it is meant (owner)** ("embrace
  it"): where GenHTTP has a module for something done by hand, move onto it.
- **The MCP endpoints are GenHTTP's MCP module**: tools are `[Tool]` methods of
  the `…McpTools` classes (the operator's of the `…OperatorTools`), `[Summary]` their
  description; fixed argument limits are
  attributes (`[Range]`, `[MaxLength]`, `[AllowedValues]`), not checks of our
  own - an optional argument's `[AllowedValues]` lists `null`, which the
  module validates too. A `LambdaException` is turned into an error that says
  why (`Refusing`), never a crash.
- **Do not write tests for the frameworks.**
- The framework source is beside this repository (`../GenHTTP`); read it rather
  than decompiling packages.
- GenHTTP releases request headers once a body is bound: check headers in a
  concern in front of the resource (`AdminAuthentication`). A new instance of
  this kind of problem is a bug to flag.

## Testing

- **Every feature has functional tests written as acceptance criteria**: start
  the real application (`LambdaFixture`), act as a user or agent through the
  API, MCP or a deployed lambda, assert what they would see. Name tests after
  the behaviour (`AFeatureStartsAsACopyOfTheNewestVersion`).
- **A test is a use case, not an aspect (owner)**: starting a host is what a
  test costs, so one test takes a function of the platform through as a
  person or agent would - made, used, refused, changed, removed - asserting
  along the way, each assertion with a message saying what broke. Several
  stories one installation can tell are scenarios of one test (private
  methods it calls in turn); where the platform lists or counts everything
  (the showcase, the panel's census, sources), `DeleteEveryLambdaAsync`
  between them. A test of its own only for a configuration of its own or
  state that cannot be shared: a restart, a sweep, a simulated clock, the
  whole log. Rows of data are a loop in one test, never a `DataRow` per host.
  What needs no host (a parser, a classifier) stays a plain unit test.
- **No mocks.** A fake only for what is outside our process: `FakeAgent` for
  the build agent's runner, `YieldingIntegrations` for infrastructure on
  another machine (yielding before every call, so awaiting and the plain
  calls' bridge are tested on incomplete tasks).
- A fixture fails where the platform asked for its records synchronously
  (`SynchronousRecords`); tests that touch the records await them too.
- Each test has its own data directory and runs in parallel. MSTest,
  `TreatWarningsAsErrors`.
- The fixture composes the components like the cloud host, with stand-in
  bundles (`LambdaFixture.BundleOf`); path addressing via `Addressing =
  LambdaAddressing.Paths`. PostgreSQL is tested against a real server where
  `LAMBDA_TEST_POSTGRES` names one (CI starts one; inconclusive without).

```bash
dotnet build GenHTTP.Lambda.slnx -c Release
dotnet test GenHTTP.Lambda.slnx -c Release
cd Frontend && npm run build   # type checks and builds every bundle; CI runs it too
```

The server starts on GenHTTP's internal engine, which runs anywhere; Ioxide
(`LAMBDA_ENGINE=ioxide`) needs Linux and io_uring, and is never fallen back to.
Build the frontend before the server when checking a page by hand.

## Translations

- **Everything a visitor or owner sees is translated into all supported
  languages, except the admin panel** (English only). That includes both
  sites, the workspace, showcase, sources, editor, the runner's hosting pages,
  page metadata in every table of pages, and link previews
  (`Frontend/Kit/brand/cards.json`).

Catalogs, registers and how a change is translated:
[translations.md](docs/steering/translations.md).

## Documentation

**The documentation contains every feature and changes in the same change as
the feature.** The places, each touched where it applies:

1. `docs/reference.md` - routes, API, configuration, operations, how it fits
   together ("the reference").
2. The user documentation at <https://community.genhttp.run/docs/> (the lambda
   `community` on genhttp.dev): concepts and every door as contracts, with
   screenshots. A change people would notice is followed there, in the draft
   `next`, each page changed re-read whole (see How the work is done).
3. For agents: `platform_guide`, the MCP instructions and tool descriptions
   (`GenHTTP.Lambda.Mcp`), `AGENTS.md` of every lambda's repository
   (`Resources/Export/Agents.md.txt`), and the build agent's briefs.
4. The API description (Scalar at `/api/v1/scalar/`).

**No sample in the documentation that was not fully tested (owner)**: a
listing people copy runs as shown, against the release the page describes,
or it is left out and the contract described instead.

`README.md` is **short and leads to the documentation (owner)**: what GenHTTP
Lambda is, the teaser picture, the entry points, a two-command quick start, why
it exists, what to know first (not a sandbox; the usage report), building from
source. Its tone is a professional project README, not this file's. There is
no guide on the sites **(owner)**: agents have `platform_guide`, owners the
editor.

What agents and callers are told: [guide.md](docs/steering/guide.md).

## Working conventions

- Code is written to be read: XML documentation with `<remarks>` that say
  *why*, `#region` blocks per concern, braces on their own line. Match the file
  you are in.
- **One top-level type per file, named after it (owner)** - records, enums,
  interfaces and delegates too - so a type is found by its name. A group of
  DTOs is a folder (`Api/Model/Admin/`, a service's `Model/`). Nested types,
  and `file` types only their file uses, stay with their owner; the parts of a
  partial type may add a suffix (`McpTools.Lambdas.cs`). The build enforces it
  for every `GenHTTP.Lambda.*` project (`Testing/Analyzers/`, `GL0001` and `GL0002`),
  not for a host somebody builds in a checkout of their own. **The tests
  follow the same rule**, foldered by area.
- **The top level of a project is its public surface (owner)**: builders,
  contracts, whatever a host or another component uses. The implementation is
  in sub-folders - `Provider/` the way GenHTTP's modules keep theirs, the REST
  resources in `Endpoints/`, the platform's `Services/`, `Data/`,
  `Infrastructure/`. A host stays flat: it is its composition. Folders never
  change a namespace, which follows the project. No folder is called `Logs`,
  `Log`, `Data`/`data` (Windows), `bin` or `obj` - the root `.gitignore` hides
  it.
- Comments say why, not what. Prose, not marketing.
- Tailwind, light and dark themes, phones included.
- Check a UI change by running the app and looking at it; type checks and tests
  are no proof that a UI works.
- PR screenshots go through the `pr-screenshots` skill **(owner)**.
