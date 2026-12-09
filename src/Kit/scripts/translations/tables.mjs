/**
 * The tables: JSON files that hold every language's words of something, read
 * into the tree a catalog is read into (catalog.mjs) - so extract, apply and
 * check treat a table like a catalog - and written back as JSON.
 *
 * A table keeps a language's words in one of two ways, its kind (TABLES in
 * places.mjs):
 *
 * - `pages`: by route, each language's title and description below `text`
 *   (pages.json, hosting.json). The social image beside them is drawn, not
 *   translated, and stays as it is.
 * - `languages`: each language's words below its code, in objects and arrays
 *   of any depth (the link previews' cards.json).
 */

import fs from 'node:fs';

import { SOURCE, TABLES, tablePath } from './places.mjs';

/** How each kind of table keeps a language's words: read as an object, its keys the roots, and put back. */
const KINDS = {
  pages: {
    /** Every route the language has words for, without the image; none is an empty object. */
    words(table, language)
    {
      const words = {};

      for (const [route, page] of Object.entries(table))
      {
        const strings = page.text?.[language];

        if (strings)
        {
          words[route] = Object.fromEntries(Object.entries(strings).filter(([key]) => key !== 'image'));
        }
      }

      return words;
    },

    put(table, language, words)
    {
      for (const [route, value] of Object.entries(words))
      {
        const page = table[route];

        if (page)
        {
          const image = page.text?.[language]?.image;
          page.text ??= {};
          page.text[language] = image === undefined ? value : { ...value, image };
        }
      }
    },

    /** A route English has no words for may still be drawn in another language: it is not removed. */
    removesRoots: false,
  },

  languages: {
    /** The words of the language, or null where the table does not have it. */
    words: (table, language) => table[language] ?? null,

    put(table, language, words)
    {
      table[language] = words;
    },

    removesRoots: true,
  },
};

/** Whether what a language has and English does not is removed at the top of a table, as in a catalog. */
export const removesRoots = (file) => KINDS[TABLES[file].kind].removesRoots;

/**
 * A language's words of a table as a catalog: one root per key of its words,
 * each a tree of JSON. Null where there is no table, or the table no words of
 * the language.
 */
export function parseTable(file, text, language)
{
  if (text === null)
  {
    return null;
  }

  const { kind, notes = {} } = TABLES[file];
  const words = KINDS[kind].words(JSON.parse(text), language);

  return words === null ? null : { roots: new Map(Object.entries(words).map(([key, value]) => [key, jsonNode(value, key, notes)])) };
}

/**
 * A value of a table as a node of the tree: an object or an array as such,
 * anything else a leaf, each with its JSON as its text. What a word is, where
 * its key does not say it, is its note, read like a catalog's doc comment.
 */
export function jsonNode(value, key = null, notes = {})
{
  const node = { json: JSON.stringify(value, null, 2), comment: (typeof key === 'string' && Object.hasOwn(notes, key) && notes[key]) || null };

  if (Array.isArray(value))
  {
    node.kind = 'array';
    node.children = value.map((element) => jsonNode(element, null, notes));
  }
  else if (value !== null && typeof value === 'object')
  {
    node.kind = 'object';
    node.children = new Map(Object.entries(value).map(([name, inner]) => [name, jsonNode(inner, name, notes)]));
  }
  else
  {
    node.kind = 'leaf';
  }

  return node;
}

/** Puts the items into a table on disk; whether it changed. */
export function writeTable(file, language, items, report)
{
  const text = fs.readFileSync(tablePath(file), 'utf8');
  const table = JSON.parse(text);

  rewriteTable(table, TABLES[file].kind, language, items, report);

  const written = JSON.stringify(table, null, 2) + '\n';
  fs.writeFileSync(tablePath(file), written);
  return written !== text;
}

/**
 * Puts the items into a table, read: each answer set where it is or added
 * where English has it, in the order of English, and what English dropped
 * removed - counted in the report.
 */
export function rewriteTable(table, kind, language, items, report)
{
  const english = KINDS[kind].words(table, SOURCE) ?? {};
  const words = KINDS[kind].words(table, language) ?? {};

  for (const item of items)
  {
    const parent = at(words, item.path.slice(0, -1));
    const key = item.path.at(-1);

    if (item.action === 'remove')
    {
      if (isObject(parent) && Object.hasOwn(parent, key))
      {
        delete parent[key];
        report.removed++;
      }

      continue;
    }

    const value = JSON.parse(item.text);

    if (Array.isArray(parent) && typeof key === 'number')
    {
      parent[key] = value;
    }
    else if (isObject(parent) && typeof key === 'string')
    {
      put(parent, key, value, at(english, item.path.slice(0, -1)));
    }
    else
    {
      report.refused.push(`${item.name}: there is no object to put it in`);
      continue;
    }

    report.applied++;
  }

  KINDS[kind].put(table, language, words);
}

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

/** The value at a path of a language's words, or undefined. */
function at(words, segments)
{
  return segments.reduce((value, segment) => (value === null || typeof value !== 'object' ? undefined : value[segment]), words);
}

/**
 * Sets a key of an object; one it does not have yet goes where English has it
 * - after the nearest key before it that the object has, or before the
 * nearest one after it - so a language's words read in the order of English.
 */
function put(object, key, value, english)
{
  if (Object.hasOwn(object, key) || !isObject(english))
  {
    object[key] = value;
    return;
  }

  const order = Object.keys(english);
  const position = order.indexOf(key);
  const entries = Object.entries(object);
  const previous = order.slice(0, position).reverse().find((name) => Object.hasOwn(object, name));
  const next = order.slice(position + 1).find((name) => Object.hasOwn(object, name));

  const index = previous !== undefined
    ? entries.findIndex(([name]) => name === previous) + 1
    : next !== undefined
      ? entries.findIndex(([name]) => name === next)
      : entries.length;

  entries.splice(index, 0, [key, value]);

  for (const [name] of entries)
  {
    delete object[name];
  }

  for (const [name, inner] of entries)
  {
    object[name] = inner;
  }
}
