# Translations: catalogs, registers and how a change is translated

Read whole before writing or changing any sentence a visitor or owner reads - a catalog, `pages.json`, a table of pages, `glossary.json` - and before running the translation script. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Catalogs

- **Every bundle has its own catalog** (`<component>/Frontend/src/locales/`);
  the kit's (`src/Kit/src/locales`) holds what several share (the workspace of
  `/build` among it, so formal in Italian and Spanish). Site catalogs combine
  both (`defineSite`).

- Languages: `id de en es fr it nl pl pt pt-pt tr ja ko`
  (`src/Kit/src/i18n/languages.ts`, mirrored in
  `GenHTTP.Lambda.Web/SiteLanguages.cs`). English is the source; every other
  catalog is typed as it, so a missing string fails the build. A new language
  goes into both lists, every catalog, every table of pages and the social
  images.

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

1. Write the English (the `en` catalogs and the English titles and
   descriptions of the tables of pages; the script lists them in `CATALOGS` and
   `TABLES` of `src/Kit/scripts/translations/places.mjs`). A sentence whose
   place is not plain from its key gets a doc comment saying where it appears.
2. `npm run translations -- extract` (at the root) writes requests into
   `.translations/`: the register above, the glossary
   (`src/Kit/src/locales/glossary.json`), each changed sentence with the old
   English and the current translation.
3. One `translator` agent (`.claude/agents/translator.md`) per request, all at
   once, each told only its request's path.
4. `npm run translations -- apply` puts the answers in, refuses one that lost a
   parameter, interpolation, kit call or link, removes what English dropped,
   and gives French its non-breaking spaces. Then `npm run build`.

- **The translator runs on Sonnet (owner)**, pinned in its definition; do not
  override it with the Agent tool's `model`.
- Fixed words per language are in `glossary.json`; a term changes there first.
- What a branch translated counts as done; after changing English again,
  commit and extract with `--base HEAD`. `--stale`, `--redo <path>`, `check`
  (CI fails on lost parameters or links) and `show <file> <path>` exist.
- **The script is a module per concern** in `src/Kit/scripts/translations/`:
  `cli.mjs` reads the command line and is the only one that does anything when
  loaded, so every other part is tested on its own (`*.test.mjs` beside it,
  `node --test 'src/Kit/scripts/translations/*.test.mjs'`, run by CI). A change
  to what it reads, asks or writes comes with its test.
