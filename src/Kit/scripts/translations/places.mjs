/**
 * What is translated and where: the catalogs of the frontends, the tables -
 * of page titles, and of the words of the link previews - the languages, the
 * glossary, and the folder the requests and answers are kept in. A new catalog
 * or table is added here.
 */

import fs from 'node:fs';
import path from 'node:path';

/** The kit, whose script this is. */
export const KIT = path.resolve(import.meta.dirname, '..', '..');

/** The root of the repository, which the catalogs and tables are named relative to. */
export const REPOSITORY = path.resolve(KIT, '..', '..');

/** The steering of the translations, whose table says each language's register. */
export const STEERING = path.join(REPOSITORY, 'docs', 'steering', 'translations.md');
/** Where extract writes the requests and the plan, and the translators their answers. */
export const WORK = path.join(REPOSITORY, '.translations');

/** The catalogs of the frontends by name, each a folder per language. */
export const CATALOGS = {
  kit: 'src/Kit/src/locales',
  editor: 'src/Applications/GenHTTP.Lambda.Editing/Frontend/src/locales',
  sources: 'src/Applications/GenHTTP.Lambda.Sources/Frontend/src/locales',
  cloud: 'src/Hosts/GenHTTP.Lambda.Cloud/Frontend/src/locales',
  community: 'src/Hosts/GenHTTP.Lambda.Community/Frontend/src/locales',
};

/** How a new file of a catalog is typed, where its English names no type of its own. */
export const CATALOG_TYPES = {
  kit: 'KitMessages',
  editor: 'EditorMessages',
  sources: 'SourceMessages',
  cloud: 'Messages',
  community: 'Messages',
};

/**
 * The tables - JSON files that hold every language's words of something - by
 * how the requests and answers name them: where each is, how it keeps a
 * language's words (its `kind`, see tables.mjs), what its words are where the
 * key does not say it (`notes`, as JSON has no doc comments) and what is done
 * once it changed (`then`).
 */
export const TABLES = {
  'cloud/pages.json': { path: 'src/Hosts/GenHTTP.Lambda.Cloud/Frontend/src/pages.json', kind: 'pages' },
  'community/pages.json': { path: 'src/Hosts/GenHTTP.Lambda.Community/Frontend/src/pages.json', kind: 'pages' },
  'sources/pages.json': { path: 'src/Applications/GenHTTP.Lambda.Sources/Frontend/src/pages.json', kind: 'pages' },
  'hosting/hosting.json': { path: 'src/Serving/GenHTTP.Lambda.Execution/Resources/hosting.json', kind: 'pages' },
  'brand/cards.json': {
    path: 'src/Kit/brand/cards.json',
    kind: 'languages',
    notes: {
      facts: 'three short facts under the headline, each beside a tick',
      public: 'a label on the address bar of an app anybody can open',
      live: 'a label beside each app shown, which is online',
      you: 'the face of the person using the app among the others: one word or an initial, in a small circle',
      shared: 'the agent\'s answer in the chat: the app is online, here is its link',
      title: 'the headline, in two lines - the second drawn in color',
      sub: 'the sentence under the headline',
      ask: 'what somebody asks the agent for, in a chat bubble',
      reply: 'the agent\'s answer in the chat',
      count: 'after the number of people using the app ("5 voting"); where the language writes the number elsewhere, {n} places it ("{n}人が投票中")',
      apps: 'the names of apps people made and show',
      tier: 'the label of the tier the app runs in, as the editor names it',
      features: 'what every app has, one a line',
      cloud: 'the label of an app running on genhttp.dev',
      own: 'the label of the same app on a server of one\'s own',
    },
    then: 'The words of the link previews changed: draw them again with node src/Kit/brand/render.mjs.',
  },
};

/** The words every language has fixed. */
export const GLOSSARY = path.join(REPOSITORY, CATALOGS.kit, 'glossary.json');

/** How the bundles import the kit, which is resolved to its sources. */
export const KIT_PACKAGE = '@genhttp-lambda/kit/';

/** Whether a file is a table rather than a catalog. */
export const isTable = (file) => Object.hasOwn(TABLES, file);

/** Where a table is. */
export const tablePath = (file) => path.join(REPOSITORY, TABLES[file].path);

/** A file's catalog, and its path within a language's folder of that catalog. */
export function split(file)
{
  const cut = file.indexOf('/');
  return [file.slice(0, cut), file.slice(cut + 1)];
}

/** Where a file of a catalog is, in a language. */
export function localeFile(file, language)
{
  const [catalog, relative] = split(file);
  return path.join(REPOSITORY, CATALOGS[catalog], language, relative);
}

/** The language every other one is translated from. */
export const SOURCE = 'en';

/** The text of a file, or null where there is none. */
export function onDisk(absolute)
{
  return fs.existsSync(absolute) ? fs.readFileSync(absolute, 'utf8') : null;
}

/** The languages, read from the list the site itself uses. */
export function languages()
{
  const text = fs.readFileSync(path.join(KIT, 'src', 'i18n', 'languages.ts'), 'utf8');
  const list = /export const LANGUAGES = \[([^\]]*)\]/.exec(text);

  if (!list)
  {
    throw new Error('Could not find LANGUAGES in src/i18n/languages.ts.');
  }

  return [...list[1].matchAll(/'([^']+)'/g)].map((match) => match[1]);
}

/**
 * The catalog files of a language in every catalog, named by their catalog.
 * Not what only puts a catalog together - index.ts, and site.ts where a
 * bundle adds its own words to the kit's.
 */
export function catalogFiles(language)
{
  const found = [];

  for (const [catalog, folder] of Object.entries(CATALOGS))
  {
    const root = path.join(REPOSITORY, folder, language);

    if (!fs.existsSync(root))
    {
      continue;
    }

    const visit = (directory) =>
    {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true }))
      {
        const full = path.join(directory, entry.name);

        if (entry.isDirectory())
        {
          visit(full);
        }
        else if (/\.tsx?$/.test(entry.name) && entry.name !== 'index.ts' && entry.name !== 'site.ts')
        {
          found.push(`${catalog}/${path.relative(root, full).split(path.sep).join('/')}`);
        }
      }
    };

    visit(root);
  }

  return found.sort();
}
