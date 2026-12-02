# Analytics, quiet hours and optimizing databases

Read whole before changing what is counted about requests to lambdas (`LambdaVisitConcern`, `LambdaVisit`, `AnalyticsQueue`, `Services/Analytics`, crawlers), the quiet hours (`IQuietHoursService`) or optimizing databases (`OptimizationService`). Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Analytics

Opt-in visit counts per lambda (visitors, page views, requests per day, and
pages, referrers, countries, devices, browsers, systems, crawlers), in the
editor's **Analytics** section.

- **Opt-in (owner).** Switching off deletes what was counted, so an agent may
  switch it on when asked (`analytics` with `enable`), never off. Demos and
  previews are not counted.
- **By day, kept a year, shown per tier (owner)**: the window is a tier limit
  (`analytics-days`); what is kept beyond it shows once the lambda moves up.
- **One visit per request (owner).** `LambdaVisitConcern` makes the
  `LambdaVisit` once; the overview figures, request log and analytics read it.
  Anything new that wants to know about requests to lambdas reads the visit,
  adding what is missing - nothing measures a request again. What only
  analytics need is read only for lambdas that count; derived values are
  worked out by the job, never on the request.
- **Collected on the request, written by a job (owner)**: a bounded lock-free
  queue (`AnalyticsQueue`), a job every five minutes, one transaction. Losing
  the queue on restart is accepted. Never write a database while serving.
- **A database of its own, a star (owner)**: `lambdas` and a fact table per
  statistic keyed by lambda and day, migrated from
  `Services/Analytics/Migrations` (numbered on their own). Only the switch is
  in the platform's database.
- **Crawlers by a maintained list and their addresses (owner)**:
  crawler-user-agents (refreshed daily); Google, Bing, OpenAI, Apple and
  Perplexity named only when the connection came from their published
  addresses, never a forwarded header's. A value the sender wrote is taken only
  if it is one of a known few. Matching stays linear: no backtracking
  expression reads a user agent.
- **A visitor is a person who opened a page (owner)**, counted once a day, so
  never more visitors than page views. **Bots' views are counted apart
  (owner)** (`bot_views`) and shown only with **Include bots**; referrers are
  people's either way.
- **Nothing that names a visitor is kept**: counts, the referrer's host, a
  daily hash under a random in-memory key. No cookie, no script in the lambda.
  The privacy page says so.
- In both views, in the simple view's words; charts, every one with its values
  as a table one click away; page-view and request breakdowns under separate
  headings **(owner)**. It does not poll.

## Quiet hours and optimizing databases

**(owner)** The platform knows when the installation and each lambda are
usually quiet (`IQuietHoursService`), independent of what uses it - it decides
nothing.

- **Light, an indication not a measurement (owner)**: two lock-free increments
  per request (`QuietHoursConcern`, `HourlyCounts`), a typical day of 24
  numbers per lambda (`QuietProfile`), written hourly (`QuietHoursJob`).
  UTC hours, quietest three in a row **(open)**.
- The panel shows the installation's quiet hours, and on a lambda's page **when
  it is used**, not when it is quiet **(owner)**. Nothing in the editor.

The platform optimizes its own records, analytics and every lambda's database
in the background - **not drafts' copies (owner)**.

- **The platform decides, the integration does (owner)**: whether, which and
  when are `OptimizationService`/`OptimizationSchedule`'s; how is
  `IDatabaseProvider.OptimizeAsync`, which judges what its database can bear.
- In the quiet hours (03:00-06:00 server time while unknown), never right after
  start; at most daily, only lambdas visited since, one at a time **(open)**.
- **Switched off under Settings (owner)** (`optimizeDatabases`, on by default),
  for DB engineers who do it themselves.
- **Never anything that changes what a database holds**: no SQLite `VACUUM` of
  a file with a table lacking an `INTEGER PRIMARY KEY` and an index (rowids
  renumbered), no `VACUUM FULL`. Optimizing never creates a database.
- Results are kept per database (`database_optimizations`), shown in the panel
  only, not on a lambda's page **(owner)**.
