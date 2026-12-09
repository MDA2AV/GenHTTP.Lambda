/**
 * What is translated and where: the catalogs of the frontends, the tables of
 * page titles, the languages, the glossary, and the folder the requests and
 * answers are kept in. A new catalog or table is added here.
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

/** The tables of page titles, by how the requests and answers name them. */
export const TABLES = {
  'cloud/pages.json': 'src/Hosts/GenHTTP.Lambda.Cloud/Frontend/src/pages.json',
  'community/pages.json': 'src/Hosts/GenHTTP.Lambda.Community/Frontend/src/pages.json',
  'sources/pages.json': 'src/Applications/GenHTTP.Lambda.Sources/Frontend/src/pages.json',
  'hosting/hosting.json': 'src/Serving/GenHTTP.Lambda.Execution/Resources/hosting.json',
};

/** The words every language has fixed. */
export const GLOSSARY = path.join(REPOSITORY, CATALOGS.kit, 'glossary.json');

/** How the bundles import the kit, which is resolved to its sources. */
export const KIT_PACKAGE = '@genhttp-lambda/kit/';

/** Whether a file is a table of page titles rather than a catalog. */
export const isTable = (file) => Object.hasOwn(TABLES, file);

/** Where a table is. */
export const tablePath = (file) => path.join(REPOSITORY, TABLES[file]);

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
