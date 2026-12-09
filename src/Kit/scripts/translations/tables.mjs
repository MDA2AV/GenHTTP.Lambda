/**
 * The tables of page titles (pages.json, hosting.json): every language's title
 * and description of a page, read as a catalog of one root per route and
 * written back.
 */

import fs from 'node:fs';

import { tablePath } from './places.mjs';

/** Page titles and descriptions as a catalog: one root per route, its language's strings as leaves. */
export function parsePages(text, language)
{
  if (text === null)
  {
    return null;
  }

  const pages = JSON.parse(text);
  const roots = new Map();

  for (const [route, page] of Object.entries(pages))
  {
    const strings = page.text?.[language];

    if (!strings)
    {
      continue;
    }

    const children = new Map();
    const words = {};

    // The social image of a language is drawn, not translated.
    for (const [key, value] of Object.entries(strings))
    {
      if (key !== 'image')
      {
        children.set(key, { kind: 'leaf', json: JSON.stringify(value), comment: null });
        words[key] = value;
      }
    }

    roots.set(route, { kind: 'object', children, json: JSON.stringify(words, null, 2), comment: null });
  }

  return { roots, pages };
}

export function writePages(file, language, items, report)
{
  const pages = JSON.parse(fs.readFileSync(tablePath(file), 'utf8'));

  for (const item of items)
  {
    const [route, key] = item.path;
    const page = pages[route];

    if (!page)
    {
      continue;
    }

    page.text ??= {};

    if (item.action === 'remove')
    {
      if (key !== undefined && page.text[language]?.[key] !== undefined)
      {
        delete page.text[language][key];
        report.removed++;
      }

      continue;
    }

    if (key === undefined)
    {
      // A new page: its title and description. Its social image is drawn apart.
      page.text[language] = JSON.parse(item.text);
    }
    else
    {
      page.text[language] ??= {};
      page.text[language][key] = JSON.parse(item.text);
    }

    report.applied++;
  }

  fs.writeFileSync(tablePath(file), JSON.stringify(pages, null, 2) + '\n');
}
