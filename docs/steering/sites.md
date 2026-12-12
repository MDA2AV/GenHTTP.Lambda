# The pages of both editions

Read whole before changing the front pages, the menu, `/ship`, `/self-hosting`, a footer, `pages.json`, or anything that depends on whom an installation is for (`InstallationProfile`, `wordsFor`, `EnterpriseLanding`). Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Rules of both editions

- **Nothing in the pages names the cloud.** What differs per installation -
  where a lambda answers, the git address, where a domain points
  (`DomainResponse.Target`), the workspace page (`LambdaOptions.StartPage`) -
  is asked of the installation, never written into a bundle.
- **What only one installation says is the host's**: terms, contact, abuse
  mailbox, legal pages (`LambdaOptions.Terms`, `Contact`, `AbuseContact`,
  `LegalPages`). Without terms nothing is accepted on creating a lambda; shared
  pages read the rest from `/system` (`operator`) and leave out what is not
  there.
- **The menu (owner)**: the front page, Build, Ship; the cloud adds
  Self-hosting, then the Showcase; the community the Showcase; the panel last.
  The menu and build box say **app** on every installation **(owner)**.
- **`/ship` is a guide (owner)**: connecting one's own agent and having it
  publish an app in three steps (the kit's `AgentGuide`), then the site's own
  words.
- **Every page links to the platform's source (owner)** (`REPOSITORY` in the
  kit's `installation.ts`, beside Discord) in the footer; `/build` and `/ship`
  only there. The cloud's top bar and menu also show Discord beside GitHub
  **(owner)**. **Not on an enterprise installation (owner)**: no GitHub or
  Discord link anywhere (`useProjectLinks`).
- **Lambdas answer by path on the community edition (owner)** - see Where the
  lambdas answer ([hosting.md](hosting.md)).
- **What a page sends is for its visitor (owner)**: no comments in the HTML a
  bundle serves. An `index.html` explains itself in comments, which the kit's
  build takes out, minifying the inline scripts (`sentPage` in `Kit/vite.ts`) -
  never a note to whoever works on the page in what a visitor gets.
- **A prerendered page holds everything without its script**: nothing is
  hidden in the markup as sent. What is hidden for an entrance (`Reveal`) is
  hidden only under `js`, which the build sets on the root element before the
  first paint - a crawler that runs no script, or a browser with scripts off,
  reads the whole page.

## The cloud's pages

- **The front page is the features (owner)**: what every app gets beyond being
  built (drafts, history, documentation, records, keys, analytics, a domain,
  the code, publishing), a section each with a screenshot of the real editor -
  all of one made-up example app (a tennis club's court booking), both themes.
  Its first picture is that app being built on `/build` **(owner)**. When a
  feature an owner would notice is added, or the editor's look changes, its
  section and picture change with it.
- **`/self-hosting` (owner)** sets genhttp.dev and the community edition side
  by side: **neither preferred** - drawn alike, same order, same weight of
  button, every row a fact taken from the code, not memory.
- **The words each page is found by** are measured, not guessed: Google
  Autocomplete (what people type) and Google Trends (how often, one phrasing
  against another, in the language's country). Each page has its own words so
  they do not compete - `/` a *free AI app builder* with hosting and *a
  database*, *make an app with AI*; `/build` a *free AI website builder*,
  *make a website with AI*, *no sign-up*; `/ship` *deploy* from Claude Code,
  Codex and Cursor, *free hosting with a database* (a free backend) for
  vibe-coded apps, *localhost* to a *public link*; `/self-hosting` an *open
  source AI app builder*, self-hosted. What nobody should need (a server, a
  domain, a sign-up, a card) is said as not their concern. Words go in
  `pages.json`, the H1 and H2s, and the questions. Nothing is claimed the
  platform does not keep: no "unlimited", no "forever" - a question may ask it
  in the words people search with, and its answer says what is kept: online
  while it is used, and for good for non-profits (open source projects, clubs,
  associations), who get production on request with a domain they bring and
  set up **(owner)**. The
  community's pages are not written for search.
- **Each language has its own words**, in `glossary.json` (`search`), which the
  translation script hands every translator of these pages - a literal
  translation of the English phrase is often one nobody types: "KI-App-Builder"
  and "créer une app avec l'IA" are hardly searched, "App mit KI erstellen" and
  "créer une application" are. A change to a page's words measures them again
  and updates the glossary in the same change.
- **What was measured (December 2026)**: worldwide "AI app builder" and "AI
  website builder" are searched alike, both far below Lovable, Replit or
  Vercel: head terms a young domain does not win soon. The long tail is where it
  does: the questions people ask ("can AI build a website for me for free",
  "how to deploy an app made with Claude Code", "how to share a Claude artifact
  with anyone", "free backend hosting with a database") and the uses ("make a
  booking website / a poll / a sign-up sheet free"). So each page answers them
  in its questions (`Questions`, folded, in the page as it is sent), in the
  words people ask them with. "Host a vibe-coded app" and "MCP hosting" are
  hardly searched; "vibe coding" and "Claude Code" are, in every language.
  Google shows no FAQ rich results for a site like this, so the questions get
  no `FAQPage` markup.
- **IndexNow**: genhttp.dev serves its key at the root, a file of the cloud
  frontend's `public/` named after the key and holding it, so Bing and the
  other IndexNow engines take the pages submitted for the host as its owner's.
  Public by design. It stays at the root - a key further down covers only the
  pages below it - and the cloud image's smoke test fails without it. Pages
  are submitted after a deploy that changed them (the reference, Redeploying).

## Who an installation is for

**(owner)** A profile (`InstallationProfile`): `cloud` (a public platform),
`home` (somebody and the people around them), `enterprise` (an organization).
The host says which may be chosen (`LambdaOptions.Profile`, `Profiles`): fixed
`cloud` on genhttp.dev; `home` (default) or `enterprise` on the community
edition, chosen under **Settings**.

- **Used where it clearly fits, never as a switch spread through the code
  (owner)** ("avoid spaghetti code and too many ifs"). Only words, steering and
  the platform's own links depend on it - no limit, tier, default,
  connectivity, block or decline **(open)**.
- **The words are the catalogs'**: a section's `profiles` holds only what a
  profile says differently, and the kit hands every page its profile's words
  (`profile.ts`, `wordsFor`), so no component asks which it is. `enterprise`
  has words of its own; `cloud` only where genhttp.dev's own terms are said
  (the tile offering production); `home` says what every profile says.
- **Enterprise (owner)**: the community front page addresses the colleagues,
  not the operator (`EnterpriseLanding`) - people who do not write code and
  come to have tools built; no "Made with" line; no GitHub or Discord links.
- Prerendered per profile; `#site-facts` says which, and a visitor is sent that
  page only (bundles serve neither `prerender.json` nor `pages.json`). The
  editor asks `/system`. The guide's introduction says whom the apps are for.
