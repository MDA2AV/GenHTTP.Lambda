# Translations: catalogs, registers and how a change is translated

Read whole before writing or changing any sentence a visitor or owner reads - a catalog, a table (`pages.json`, the link previews' `cards.json`), `glossary.json` - and before running the translation script. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Catalogs

- **Every bundle has its own catalog** (`Frontend/<component>/src/locales/`);
  the kit's (`Frontend/Kit/src/locales`) holds what several share (the workspace of
  `/build` among it, so formal in Italian and Spanish). Site catalogs combine
  both (`defineSite`).

- Languages: `id de en es fr it nl pl pt pt-pt tr ja ko`
  (`Frontend/Kit/src/i18n/languages.ts`, mirrored in
  `Platform/Web/SiteLanguages.cs`). English is the source; every other
  catalog is typed as it, so a missing string fails the build. A new language
  goes into both lists, every catalog, every table - of pages, and of the link
  previews - and the social images.

- A profile's own wording is a section's `profiles`, only what differs, with a
  doc comment saying for whom.

- The editor's words are a file per section and language plus an `index.ts`; a
  new section gets its English file, its line in every `index.ts`, and the
  rest from `apply`.

## Registers

**Use the register normal for a product in that country**, professional,
never chummy; do not carry English idioms over. The form each language uses
today:

| Language | Form | Notes |
|---|---|---|
| de | formal - *Sie* | factual and precise, no marketing jokes |
| fr | formal - *vous* | |
| it | informal - *tu* everywhere except `/build` and an enterprise installation's front page, which are formal (*Lei*) | the pages that address non-developers |
| es | informal - *tú* everywhere except `/build` and an enterprise installation's front page, which are formal (*usted*) | as Italian |
| nl | informal - *je* | |
| pl | informal - *ty* | |
| pt | *você* (Brazil) | no colloquialisms |
| pt-pt | informal - *tu* (Portugal) | |
| tr | formal - *siz* | |
| ja | polite (です・ます) | |
| ko | polite (해요체 / 하세요) | |
| id | formal - *Anda* | |

The informal choices are deliberate. Changing a form or adding a language
changes this table in the same commit. **The translation script parses this
table**: keep one row per language, `code | form | notes`, and no other
three-column table in this file whose first cell is a language code.

## How a change is translated

A script hands each translator only what changed and puts the answers back:

1. Write the English (the `en` catalogs, the English titles and descriptions
   of the tables of pages, the English of the link previews; the script lists
   them in `CATALOGS` and `TABLES` of `Frontend/Kit/scripts/translations/places.mjs`).
   A sentence whose place is not plain from its key gets a doc comment saying
   where it appears - in a table, which is JSON, a note in its `notes`.
2. `npm run translations -- extract` (in `Frontend/`) writes requests into
   `.translations/`: the register above, the glossary
   (`Frontend/Kit/src/locales/glossary.json`), each changed sentence with the old
   English and the current translation.
3. One `translator` agent (`.claude/agents/translator.md`) per request, all at
   once, each told only its request's path.
4. `npm run translations -- apply` puts the answers in, refuses one that lost a
   parameter, interpolation, kit call, link or placeholder, removes what
   English dropped, and gives French its non-breaking spaces. Then `npm run
   build` - and where the link previews' words changed, which apply says,
   `node Frontend/Kit/brand/render.mjs` draws their pictures again.

- **The translator runs on Sonnet (owner)**, pinned in its definition; do not
  override it with the Agent tool's `model`.
- Fixed words per language are in `glossary.json`; a term changes there first.
  So are the words people search with for each page of genhttp.dev written for
  search (a language's `search`, by route): a request with sentences on such a
  page lists them, and the translator uses them in its title, description and
  headings ([sites.md](sites.md) says how they are found).
- What a branch translated counts as done; after changing English again,
  commit and extract with `--base HEAD`. `--stale`, `--redo <path>`, `check`
  (CI fails on lost parameters or links) and `show <file> <path>` exist.
- **The link previews' words are a table**, `Frontend/Kit/brand/cards.json` - a
  language each, then the words every card shares and each card's by the path
  of its page - so `extract`, `apply` and `check` cover them like the pages.
  `cards.html` reads it beside itself, so it is drawn from a server or through
  `render.mjs`. It is JSON and nothing else: what is not a language is not a
  key at its top, since every key there is drawn as one.
- **The script is a module per concern** in `Frontend/Kit/scripts/translations/`:
  `cli.mjs` reads the command line and is the only one that does anything when
  loaded, so every other part is tested on its own (`*.test.mjs` beside it,
  `node --test 'Frontend/Kit/scripts/translations/*.test.mjs'`, run by CI). A change
  to what it reads, asks or writes comes with its test.
