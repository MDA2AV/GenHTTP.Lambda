# What agents and callers are told

Read whole before changing `platform_guide` (`GuideDocument`), the MCP instructions or a tool description, the demos (`DemoCatalog`, `Resources/Templates`), a repository's `AGENTS.md` (`Agents.md.txt`), the build agent's brief, or the API description (`ApiDocumentation`) - and before adding a tool, an endpoint or a rule agents must follow. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Rules said to agents in several places

These rules reach agents through more than one door. Change them in every
place at once, worded the same: the MCP instructions (a line, where the rule
would be broken before the guide is read), the named `platform_guide` section,
the tool descriptions where they apply, the build agent's brief, a
repository's `AGENTS.md`, and the reference.

| Rule | `platform_guide` section |
|---|---|
| Code and resources, the platform builds nothing | `code`, `resources` |
| A lambda that exists is changed in a feature | - |
| Documentation and tests, in proportion | `documentationAndTests` |
| Pages meant to be found | `beingFound` |
| Pushing, not polling | `liveUpdates` |
| The "Made with" line | `backlink` |
| Connectivity: the browser first, ask with a purpose | `connectivity` |
| Asynchronous database, workspace and secrets | - |
| Shared files, linked by their full address | `sharedFiles` |
| The showcase by reference, only when asked | `showcase` |
| What an app cannot do, or needs somebody for - never pretend | `possible` |
| Files the user attached, read and used by id | `attachments` |
| Analytics (also the privacy page and the cloud's front page) | `analytics` |
| Blocking (also the API's introduction, the terms, the privacy page) | `lifecycle` |

## MCP instructions and `platform_guide`

- **The MCP instructions (`McpEndpoint`) are short**: from nothing to something
  online, how an existing lambda is changed, the rules an agent would break
  before reading the guide - pretending an app can do what it cannot among
  them. The rest is in `platform_guide` and the tool descriptions - not
  repeated.
- **`platform_guide` is written for agents, not people (owner)**: one Markdown
  document read from start to end (`GuideDocument` in `Services/Guide`), terse,
  each rule said once where the agent decides it, no internal detail without
  consequence for the agent, nothing a tool description or demo already says.
  Its headings are the names the pointers use ("platform_guide,
  connectivity"); renaming one renames every pointer. **A test holds it under
  28 KB (owner)** (`TheGuideFitsIntoOneToolResult`): a new rule makes room for
  itself.
- **The operator adds rules for agents (owner)** in the panel's **Guide**
  section (`/admin/guide`): one section, a title and Markdown, **last, after
  the platform's own (owner)**. It applies where the guide leaves the agent the
  choice and changes nothing the platform requires. Its title may not be one of
  the platform's sections; no `#`/`##` headings, no open code block, at most 6
  KB. It reaches agents through `platform_guide` only.
- Limits the operator sets are never written as numbers in the guide, tool
  descriptions or API description: say where to read them (`GET /system`,
  `limits`). Fixed ones may be.

## The API description

The OpenAPI document (`/api/v1/openapi.json`) is written for whoever calls the
API, with GenHTTP's documentation attributes beside the code.

- **Behaviour, not just shape (owner)**: what an operation changes and leaves
  alone, every refusal and why (`[Response]` with `ErrorResponse`), what it
  answers (`[return: Summary]`, `[Response]` for 201, 202, 422), non-JSON
  bodies and downloads. Read the service before writing it.
- **Attributes for the caller, XML comments for the maintainer**; the same
  sentence is not in both. A summary is a short label; the rest goes into
  remarks.
- **Tags are concepts, not classes**, ordered and grouped in `ApiDocumentation`
  (`x-tagGroups`). The introduction is
  `src/Interfaces/GenHTTP.Lambda.Api/Resources/Introduction.md`; shared wording is a
  constant of `ApiDocumentation`.
- **Authentication describes itself**: the admin token's concern declares the
  `adminToken` scheme and its 401/403; elsewhere the editor key in the path is
  the credential.
- `ApiDocumentationTests` refuses anything undocumented; a new endpoint or field
  is documented in the same change.

## Demos

The demos (`DemoCatalog`, `Resources/Templates`) teach agents how to write apps
and give them a starting point.

- **Read-only** (tier `Demo`, `LambdaGuard.EnsureEditable`, every door); their
  editor key is public; `create_lambda` with a demo as template makes a copy.
- They follow **GenHTTP's best practices**
  (<https://genhttp.org/documentation/content/>) and its high-level APIs.
- **When you add functionality to the platform, add it to the demos where it
  makes sense.** `demo-crud` shows tools for AI agents (`Tools.cs`) and API
  documentation attributes. Every demo has its docs, tests and a test script
  (`EveryDemoSaysWhatItIsWhyAndHowItIsTested`). Records via Evolve + EF Core,
  files in the workspace, all awaited. A demo reading a secret gets a random
  value from the seeder (`LambdaDemo.Secrets`) and works without one.

## Pages meant to be found

Agents make a page meant to be found or shared findable, in proportion: title,
meta description, language, icon, Open Graph preview, content in the served
HTML, the domain as canonical. A tool for a few people gets a title only. The
platform writes none of it; the agent does.

- `og:image`, `og:url` and the canonical link take full addresses - the
  exception to relative links; the deploy warning for self-links
  (`McpCodeChecks.Leaks`) leaves them out.
- **No renderer - decided for now**: no headless browser on the server (it runs
  strangers' JavaScript beside the platform), and no tools or shell in the
  build agent's image (its token is in its environment). Not without the owner
  asking.
- **The sitemap names no lambda (owner)**: a sitemap names pages of its own
  host.

## The link back

**(owner)** Agents are asked - not required - to put a small "Made with
{installation name}" line at the foot of the pages they build.

- A **nofollow** link to the installation's public address at a subdomain; a
  plain link by path (same site); **plain text on a lambda with its own
  domain**. A line from before is corrected with the next change to the page.
- **The user may refuse**: the agent says it added the line, removes it when
  asked and notes in `decisions.md` that it is not wanted. A change does not
  add one to a lambda that has none.
- **None on an enterprise installation (owner)**: the agent adds none and
  removes it from pages it changes.
- The name only - no keywords, badge, script or anything hidden. The platform
  never writes it, nothing checks for it. The MCP instructions, fixed at
  start, leave the words and whether to add it to `platform_guide`
  (`backlink`).

## Pushing, not polling

Agents are told never to poll: what changes while a page is open is pushed -
server-sent events where the page listens (`demo-live`), a websocket where it
talks back (`demo-game`).
