# Addresses, tiers and connectivity

Read whole before changing where or how a lambda answers (addressing, domains, `www.`, unknown hosts, certificates, `ILambdaAddresses`), its tier and limits (`LambdaTier`, `TierPolicies`, `ILimitsService`, the panel's Limits), or whether it may connect (`ConnectivityRule`, `ConnectivityGuard`, `request_connectivity`). Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Where the lambdas answer

**(owner)** On genhttp.dev every lambda answers at a subdomain of the hosting
domain (`https://{key}.genhttp.run/`, `LAMBDA_HOSTING_URL`). The community
edition answers **by path** (`{public address}/lambda/{key}/`,
`LambdaAddressing.Paths`) and switches to subdomains when given a hosting URL;
`LAMBDA_ADDRESSING` decides over both.

- **A host of its own** keeps a lambda's scripts away from what the site keeps
  in the browser and from other lambdas. The hosting domain belongs on the
  Public Suffix List (the operator applies).
- **By path, the trade-off is said, not hidden**: a lambda shares the
  platform's origin. So the editor's pages send no referrer and are not
  indexed, the panel keeps its token in session storage while lambdas share
  its origin, and the docs (Security) say who should switch to subdomains.
- **The control plane stays on the site**: editor, API, MCP, git, panel - and
  the previews at `/features/{key}/`, the one place a lambda's code still runs
  on the site's host; moving them is a decision of its own.
- **A lambda on the site's host may not widen a service worker's scope**
  (`LambdaExecutionHandler`): a response with `Service-Worker-Allowed` is
  refused there with a 500 and a log line.
- **`/lambda/{key}/…` redirects permanently** where lambdas have hosts of their
  own (to the domain while it has one), with path and query, before anything
  else the server does (`LambdaRedirectConcern`). The subdomain redirects to
  the lambda's own domain while its tier serves one.
- **`www.` redirects to the domain (owner)** unless the owner entered it with
  `www.`; never served at both names, never where the `www.` name is another
  lambda's or the platform's.
- **A host nobody has is never the platform (owner).** With a public address
  (`LAMBDA_PUBLIC_URL`) the platform answers only at its own names
  (`localhost`, that host, the MCP origins); any other unknown host gets a 404
  page on every path (`UnknownHost`). ACME challenges are answered for every
  host.
- **Finding a lambda by address reads the key as spelled**
  (`LambdaKeys.TryRead`), never by the rules for claiming one
  (`TryNormalize`): a later rule must not take an existing lambda offline.
- The wildcard certificate is presented to every name with no certificate of
  its own (`CertificateLoader`). A handshake reads no file and takes no lock:
  the files are looked at again at most once a minute (`CheckEvery`), by one
  handshake while the others go on, and a certificate replaced is disposed of
  a look later, not while a handshake may hold it.
- The hosting domain's own page and a subdomain with nothing online
  (`HostingPages`) are rendered by the server - no script of the site at the
  hosting domain - with their words in `pages.json`.
- **Addresses come from `ILambdaAddresses`**, never assembled from strings.

## Tiers

**Named by purpose, not by price (owner)**, assigned by the operator, never
chosen by the owner (`LambdaTier`):

- **Sandbox** - trying something: offline when unused, then removed; no domain
  of its own; asks for connectivity; compiled on its first request.
- **Production** - an app people use: kept; a domain; connects by default;
  compiled as the server starts.
- **System** - what the installation depends on (the usage report collector):
  as production, never blocked, never in the showcase, deleted only by the
  operator. The intended hook for running a lambda apart from or ahead of the
  others, which nothing does yet.
- **Demo (owner)** - the installation's own demos, assigned by the seeder,
  read only.

- **One policy, resolved in one place.** `TierPolicies.Of` maps a tier and the
  installation's settings to a `TierPolicy` that every check reads
  (`ILimitsService.PolicyOf`, `TiersWhere`, `Above`). Nothing else compares a
  tier with a value. What a tier is *for* is fixed in code; its sizes,
  analytics window, connectivity default and **label** are the installation's
  (`TierSettings`, the panel's **Limits**). genhttp.dev gives no labels: its
  tiers go by their own names **(owner)**, since production is not sold there -
  non-profits (clubs, associations, open source projects) get it on request
  with a domain they bring, companies agree on terms. The simple view's tile
  offering production says so in the cloud profile's words. The API, MCP and
  code use identifiers only; pages and refusals use labels.
- The default tier for new lambdas is the sandbox **(owner)**.
- **A move changes the policy and nothing else (owner)**: no restart, no data
  moved; what is beyond the new limits stays readable and does not grow. Moved
  into the sandbox, a lambda is measured from the move (`tier_changed`).
- **Production and system are compiled as the server starts (owner)**
  (`TierPolicy.WarmedUp`, `LambdaWarmup`), in the background after the server
  answers, one at a time (compiling is one snippet at a time for memory)
  **(open)**, each built as a request would (`ResolvedLambda.Settings`).
- **The simple view offers the tier above** in a tile whose only action is a
  mail to the installation's contact naming the public address, never the
  editor key; no contact, no tile.
- **Tier limits are product settings, not server configuration**: set in the
  panel's **Limits** (`LimitsService`, rows in `settings`); a change applies to
  what is checked next. Ports, directories, keys, buffers,
  `LAMBDA_MAX_CONCURRENCY` and the execution timeout stay environment
  variables: they protect the process. Callers ask `ILimitsService`, never
  `LambdaOptions`, for a limit.
- **Enterprise** customers running their own instance are planned, but **do not
  anticipate enterprise features unless asked**, and do not shape the cloud
  code for them.

## Connectivity

Whether a lambda's code may connect to other servers (`HttpClient`, sockets,
WebSockets, mail, DNS). **Called connectivity everywhere (owner)**, not egress.
Lambdas were used as proxies, so **it is a grant per lambda, not a property of
its tier (owner)**: the operator allows or declines it; the tier only says what
holds while nothing was decided (`ConnectivityRule`,
`TierPolicy.Connectivity`).

- **Production connects by default (owner)**; the sandbox asks. A decision
  about the lambda comes first either way. Demos never connect; a blocked
  lambda cannot ask or be decided about.
- **The agent asks, the operator decides**: `request_connectivity` with a
  required purpose (servers and why); the owner can read, change or withdraw
  it in the editor; the operator allows or declines in the panel with a note.
- **Refused as it compiles, not filtered as it runs.** Without it, the
  connecting assemblies are not handed to the compiler (`ReferenceProvider`,
  `Network`); the code guard refuses their names with `LAMBDA0003` and binds
  what other assemblies fetch on the code's behalf (XML from a URL, a bearer
  issuer, `Resource.FromWeb`, mail clients; `ConnectivityGuard`).
  Governance, not a sandbox. Keep the three together: a new way to connect is
  excluded or refused, and named in the message.
- **Part of the build** (`BuildSettings`): taking it away rebuilds the lambda
  and previews on their next request; a build without it keeps serving once
  it may connect.
- **The browser first**: agents - the build agent above all - call public APIs
  from the page where the API allows it, and ask only where the server must
  make the call.
- **The words**: the API, MCP, the full view and the panel say connectivity;
  the simple view says the app wants to **use other services** and the owner
  asks for **permission**, in a tile shown only while there is something to
  ask, wait for or read.
