# Blocking and the operator's doors

Read whole before changing blocking (`LambdaGuard.EnsureUnblocked`, address blocks), the operator's panel (`Platform/Administration`, `Frontend/Administration`) or the operator's MCP endpoint (`/admin/mcp`) - and before adding a door, an operator route or a section to the editor. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Blocking

What the operator does about abuse (phishing, malware, attacks), in the panel
only.

- **A blocked lambda is offline and frozen**: with its previews, and every
  change refused through every door in `LambdaGuard.EnsureUnblocked` (a new
  door calls it too; `LambdaError.Blocked`, 403). The operator may only lift
  the block or delete it.
- **Reading and the export stay.** The owner sees a banner **with the
  operator's reason (owner)** (`blockReason`); refusals leave the reason out,
  since build logs may be read by others.
- Offline, out of the showcase, source not found - all back once lifted.
- **Kept until the operator decides**, never removed for going unused (its key
  would be free for whoever it was blocked for). Demos and **system lambdas
  (owner)** cannot be blocked (`TierPolicy.Blockable`).
- **The addresses a lambda was changed from are recorded**
  (`EditorAddresses`), at most hourly, for 30 days, only where the server
  keeps addresses (`LAMBDA_LOG_CLIENT_ADDRESS`), never the operator's own. The
  privacy page says so.
- **Address blocks**: never the installation's own networks
  (`LAMBDA_UNBLOCKABLE_NETWORKS` - the build agent's container gets a fresh
  address each build); the connection's address, never a forwarded one; IPv6
  by its /64. Refused first of all (`AddressBlockConcern`, outermost) with a
  plain 403 counted in memory, on every host. **The panel stays reachable
  from a blocked address (owner)**, so an operator can unblock themselves.
  **Blocks lapse after two weeks (owner)** (`AddressBlockJob`): addresses
  change hands.

## The operator's panel

**(owner)** Sections in groups like the editor's (the kit's `Navigation`):
Dashboard; Lambdas; Security; Performance; Platform. A new section joins the
group it belongs to; an empty group is hidden. A mark beside a section says what
waits there (`GET /admin/overview`, read as the operator moves, never on a
timer).

- **What is shown and what is done are kept apart (owner).** Information in
  cards; actions only in a section's header, a card titled as such (**Manage**)
  or a row's last cell. Each action that changes something confirms in a
  dialog first; a setting's switch or field is the exception. Notices lead to
  where something is decided. Built from `console/parts.tsx` and the kit's
  charts (`Chart`, `ui/Columns`, `ui/Ranked`); a dialog of a page that does
  more than confirm is a file of its own (`LambdaDialogs.tsx`).
- **The operator never opens the editor to see how a lambda is set up
  (owner)**: its page sums up every editor section, read only. A feature the
  editor gains gets its line there (`console/uses.tsx`) and a census count.
- **The operator's actions**: online, tier, domain, connectivity, block,
  remove. Nothing that is the owner's (data, analytics, showcase, source).
- **Dashboards are drawn from counts**, never a walk while a request waits
  (`ICensusService`; storage walked hourly by `StorageCensusJob`). Demos are
  counted and listed apart. Free space is read every time and warned about
  (`diskState`).
- English only.

## The operator's MCP endpoint

**(owner)** `/admin/mcp` covers everything the panel does and shows, for an
agent the operator runs, authenticated by the `X-Admin-Token` header as the
REST API is: 401, 403, 404 without a token. What only the operator does is
never on `/mcp`, where every agent would be shown it (`customize_installation`
left it after 0.8.0).

- **Put in front of the panel by the host**, as a concern
  (`AdminPanel.Create(platform).Add(OperatorMcp.Create(platform))`): it takes
  `/admin/mcp` and hands every other path to the panel as it came - a layout
  at `/admin` would redirect `/admin` first. Neither serves the other's
  content. Without a token `/admin/mcp` is not found rather than handed to the
  panel's pages. No browser origin is allowed.
- **The panel's actions and reads, nothing of the owner's**, through the same
  services, refusals and log lines (the operator's region of `OperationLog`) as
  the API's operator routes. A rule both doors need moves into the services.
  `EveryRouteOfTheOperatorsApiHasATool` maps every operator route to its tool:
  a new route gets its tool in the same change.
- **No editor key in an answer** (lambdas by public key; keys masked in log
  lines' paths), bounded answers (pages, the newest twenty, one file, a cursor,
  readings summed up), what strangers wrote said to be data in the
  instructions. A change takes what it names and leaves the rest.
- **Annotations**: reads `ReadOnly`; `Destructive` exactly what cannot be
  undone (deleting a lambda or a shared file, removing the guide section, a
  logo taken away).
