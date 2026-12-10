# Integrations in detail

Read whole before changing an integration or its contract (`GenHTTP.Lambda.Api`, `GenHTTP.Lambda.Integrations.*`), the log (`ILogProvider`, `LocalLog`, `PlatformLogging`, `LogService`), PostgreSQL, or the panel's Integrations section. The rules every change needs are under Integrations in CLAUDE.md. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

- **The log is stateless: fired and asked (owner).** The platform keeps
  nothing of the integration's between two calls - no scope, handle or
  subscription: it hands over every event whole (`ILogProvider.Write`, fire
  and forget: returns at once, never waits, never throws) and asks questions
  (`ReadAsync` from a position the integration chose, `CallersAsync`).

- **The platform catches, the log integration processes (owner).** Nothing of
  logging is the platform's but what catches events - its loggers and their
  filters (`PlatformLogging`, `PlatformLoggerProvider`), the event of every
  request (`CallerConcern`), the tee and the per-request cap on prints - and
  writing out what it reads back, so a line reads the same whatever keeps it
  (`LogService`, `LogLines`). Keeping, folding, the console, a log server:
  the integration's. Events carry values, never the platform's objects.

- **A log declares what it can (owner)** (`LogCapabilities`: reads back, lists
  callers, how many lines it holds in memory). One that only writes - Seq,
  Graylog - is never asked to read; every door then says where the log went
  instead of showing nothing (`readable: false`), and an agent is told to
  call the address instead. It is built before every other integration and
  let go of after them and the loggers, so it hears why a platform could not
  start. The platform's own is `LocalLog` (`Integrations.Local`), which both
  hosts use; one replacing it writes the platform's records to the console it
  is handed (`IntegrationContext.Console`) as well. **No log integration of
  another system ships for now (owner).**

- **The agent's contract is faked in the test's process** (`FakeAgentProvider`,
  options no real agent has), so any integration's runs are tested through the
  platform's doors; `FakeAgent` stays the runner's stand-in over HTTP.

- **An integration lives as a GenHTTP handler does**: its builder only
  configures (`Build`), `PrepareAsync` reaches the infrastructure once as the
  platform starts, and it is `IAsyncDisposable`, disposed of with the
  platform - also where it was never prepared.

- **Towards a lambda nothing changes when an integration does (owner)**:
  `Database.GetConnectionAsync()`/`UseDatabase`, `Secret.ReadAsync`, and the
  generated `Workspace` class, which calls functions the platform hands it and
  touches no directory - so there is no `Workspace.Root` **(owner)**.
  `Resources.Root` stays: resources are the version's files on disk.

- An integration may add lines to the guide (`IIntegration.Guide`), counted
  in its budget.

- **The panel's Integrations section (owner)**: terse cards (kind, name,
  assembly, facts) from `Describe` - never a password, key or connection
  string - the log among them; the agent's with what it says of itself and
  where a run sends what.
  What the operator decides about the agent and how it was used are the
  **Build agent** section's **(owner)**. The usage report names them, never
  where they are.

- **The images choose no integration from the environment (owner)**: both
  editions keep everything on their own disk - SQLite, `LocalFiles`,
  `LocalLog`, `DatabaseSecrets` - with no variable to choose another; the agent
  is the one exception, the Claude Code runner where `LAMBDA_AGENT_URL` names
  one. Another integration is a host of one's own, which adds it in code on
  the platform's builder. So no edition references PostgreSQL;
  `docs/samples/enterprise` and the tests do.
- **PostgreSQL's shape is (open)**: one database (the connection it is built
  with), schemas
  `platform`, `analytics`, one per lambda and per draft, a role per lambda
  reaching its own schemas only, a pool per lambda, room enforced by
  read-only connections once over it, drafts copied from the catalog in one
  repeatable-read transaction.
- **A role's password is the same on every server (open)**, made from the
  connection's password and kept nowhere (#220): a second server must never
  lock the first out. It is sent as a SCRAM verifier, never itself, and set
  only as the role is made or where a login is refused - not on every start.
  Not `SET ROLE` from a shared login: a lambda could `RESET ROLE` out of it.

- A new integration keeps to this, and `docs/reference.md` (Integrations) says
  how to add one.
