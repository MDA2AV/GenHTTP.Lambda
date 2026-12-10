/**
 * extract: what changed in English, written as a request per language for a
 * translator to answer - the register and fixed words of the language, then
 * each sentence it needs with what it said before and says now.
 */

import fs from 'node:fs';
import path from 'node:path';

import ts from 'typescript';

import { formatPath, load, nodeAt, textOf, unwrap, walkLeaves } from './catalog.mjs';
import { compare } from './diff.mjs';
import { git } from './git.mjs';
import { catalogFiles, GLOSSARY, isTable, languages, SOURCE, STEERING, TABLES, WORK } from './places.mjs';
import { removesRoots } from './tables.mjs';

export function extract(options)
{
  const base = options.base ?? git(['merge-base', 'HEAD', 'origin/main']).trim();
  const targets = languages().filter((language) => language !== SOURCE);
  const files = [...catalogFiles(SOURCE), ...Object.keys(TABLES)];
  const glossary = JSON.parse(fs.readFileSync(GLOSSARY, 'utf8'));
  const registers = readRegisters();

  const english = new Map(files.map((file) => [file, load(file, SOURCE, base)]));
  const context = { ...options, history: new Map() };
  const plan = { base, languages: {} };
  let total = 0;

  fs.rmSync(WORK, { recursive: true, force: true });
  fs.mkdirSync(WORK, { recursive: true });

  context.labels = labelsOf(english);

  for (const language of targets)
  {
    const work = { items: [], removals: [], requests: [] };
    const loaded = new Map(files.map((file) => [file, load(file, language, base)]));
    context.translated = (file, segments) => nodeAt(loaded.get(file)?.now?.roots, segments);

    for (const file of files)
    {
      const { base: before, now } = english.get(file);
      const target = loaded.get(file);
      context.file = file;

      for (const [root, node] of now.roots)
      {
        const items = [];
        const removals = [];

        compare(context, [root], node, before?.roots.get(root), target.now?.roots.get(root), target.base?.roots.get(root), items, removals);

        work.items.push(...items.map((item) => describe(context, file, item, now, target.now)));
        work.removals.push(...removals.map((segments) => ({ file, path: segments })));
      }

      for (const root of target.now?.roots.keys() ?? [])
      {
        if (!now.roots.has(root) && (!isTable(file) || removesRoots(file)))
        {
          work.removals.push({ file, path: [root] });
        }
      }
    }

    plan.languages[language] = work;
    total += work.items.length;

    if (work.items.length > 0)
    {
      const parts = requests(language, work.items, glossary, registers[language]);
      work.requests = parts.map((_, index) => (parts.length === 1 ? `${language}.request.md` : `${language}.${index + 1}.request.md`));

      parts.forEach(({ text, items }, index) =>
      {
        fs.writeFileSync(path.join(WORK, work.requests[index]), text);
        items.forEach((item) => (item.request = work.requests[index]));
      });
    }
  }

  fs.writeFileSync(path.join(WORK, 'plan.json'), JSON.stringify(plan, null, 2) + '\n');

  const asked = targets.filter((language) => plan.languages[language].items.length > 0);
  const removed = targets.reduce((sum, language) => sum + plan.languages[language].removals.length, 0);

  console.log(`Base ${base.slice(0, 10)}: ${total} sentences to translate in ${asked.length} languages, ${removed} to remove.`);

  for (const language of asked)
  {
    const { items, requests: files } = plan.languages[language];
    const sizes = files.map((file) => `${file} (${Math.round(fs.statSync(path.join(WORK, file)).size / 1024)} KB)`);
    console.log(`  ${language.padEnd(6)} ${String(items.length).padStart(3)} sentences  ${sizes.join(', ')}`);
  }

  if (asked.length > 0)
  {
    const count = asked.reduce((sum, language) => sum + plan.languages[language].requests.length, 0);
    console.log(`\nNext: ${count} \`translator\` agents, all at once (Claude Code runs 20 at a time), each told only the path of its request:`);

    for (const language of asked)
    {
      plan.languages[language].requests.forEach((file) => console.log(`  .translations/${file}`));
    }

    console.log('Then: npm run translations -- apply');
  }
  else if (removed > 0)
  {
    console.log('\nNothing to translate. Run apply to remove what English no longer has.');
  }
}

/**
 * Where each label of the screen is in English - every sentence that is a
 * plain string - so a sentence that names one (`k.b('Put it online')`) can be
 * shown what the language calls it there.
 */
function labelsOf(english)
{
  const labels = new Map();

  for (const [file, { now }] of english)
  {
    for (const [segments, node] of walkLeaves(now?.roots))
    {
      const value = node.json !== undefined ? null : unwrap(node.expression);

      if (value && (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) && value.text.length <= 60 && !labels.has(value.text))
      {
        labels.set(value.text, { file, segments });
      }
    }
  }

  return labels;
}

/** An item as the plan keeps it: the texts it was asked with, its neighbours for tone, and the labels it names. */
function describe(context, file, item, englishCatalog, targetCatalog)
{
  const segments = item.path;
  const described = {
    file,
    path: segments,
    name: formatPath(segments),
    kind: item.kind,
    english: textOf(item.english),
    before: item.before ? textOf(item.before) : null,
    current: item.current ? textOf(item.current) : null,
    note: noteFor(englishCatalog, segments),
    neighbours: [],
  };

  if ((item.kind === 'new' || item.kind === 'missing') && segments.length > 1 && typeof segments.at(-1) === 'string')
  {
    const parent = nodeAt(englishCatalog.roots, segments.slice(0, -1));
    const keys = [...parent.children.keys()];
    const at = keys.indexOf(segments.at(-1));

    for (const key of [keys[at - 1], keys[at + 1]])
    {
      const english = key === undefined ? undefined : parent.children.get(key);
      const translated = key === undefined ? undefined : nodeAt(targetCatalog?.roots, [...segments.slice(0, -1), key]);

      if (english?.kind === 'leaf' && translated?.kind === 'leaf' && textOf(english).length <= 240 && textOf(translated).length <= 240)
      {
        described.neighbours.push({ name: formatPath([...segments.slice(0, -1), key]), english: textOf(english), translated: textOf(translated) });
      }
    }
  }

  described.labels = [];

  for (const [, label] of described.english.matchAll(/\bb\('((?:[^'\\]|\\.)+)'\)/g))
  {
    const place = context.labels.get(label.replace(/\\'/g, "'"));
    const translated = place ? context.translated(place.file, place.segments) : undefined;

    if (translated?.kind === 'leaf' && !described.labels.some((known) => known.english === label))
    {
      described.labels.push({ english: label, translated: textOf(translated) });
    }
  }

  return described;
}

/** What the English says about a sentence: its own doc comment, or the nearest one above it. */
function noteFor(catalog, segments)
{
  for (let length = segments.length; length > 0; length--)
  {
    const node = nodeAt(catalog.roots, segments.slice(0, length));

    if (node?.comment)
    {
      return length === segments.length ? node.comment : `About ${formatPath(segments.slice(0, length))}: ${node.comment}`;
    }
  }

  return null;
}

/**
 * The register of each language, read from the table in the steering
 * (docs/steering/translations.md) so it is written down once.
 */
function readRegisters()
{
  const text = fs.readFileSync(STEERING, 'utf8');
  const registers = {};

  for (const match of text.matchAll(/^\|\s*([a-z]{2}(?:-[a-z]{2})?)\s*\|([^|\n]*)\|([^|\n]*)\|\s*$/gm))
  {
    const [, language, form, notes] = match;
    registers[language] = [form.trim(), notes.trim()].filter(Boolean).join('; ');
  }

  for (const language of languages().filter((code) => code !== SOURCE))
  {
    if (!registers[language])
    {
      throw new Error(`docs/steering/translations.md has no row for "${language}" in the table of registers.`);
    }
  }

  return registers;
}

const PAGE_OF_FILE = {
  'cloud/build.tsx': '/build - the page for people who do not code',
  'cloud/ship.tsx': '/ship - the guide for developers who connect their own agent',
  'cloud/platform.tsx': '/ - the front page of genhttp.dev, told as the features of every app, for people who do not code as much as for developers: the simple view\'s words (draft, test data, put online, records, keys and passwords), developer words only where a feature is about code',
  'cloud/selfHosting.tsx': '/self-hosting - genhttp.dev and the community edition compared; strictly neutral, neither is better, and both are said in the same words',
  'cloud/terms.tsx': '/terms - legal',
  'cloud/privacy.tsx': '/privacy - legal',
  'cloud/imprint.tsx': '/imprint - legal',
  'community/landing.tsx': '/ - the front page of an installation somebody runs for themselves, for developers - technical, but in plain words',
  'community/enterpriseLanding.tsx': '/ - the front page of an installation an organization runs for its people, for colleagues who do not write code: the simple view\'s words, no developer words (formal in Italian and Spanish, as on /build)',
  'community/build.tsx': '/build of an installation somebody runs for themselves - plain words',
  'community/ship.tsx': '/ship of an installation somebody runs for themselves: connecting one\'s own agent, for developers - technical, but in plain words',
  'kit/buildBox.tsx': '/build - building a new website in the workspace, for people who do not code (on /build: formal in Italian and Spanish)',
  'kit/workspace.tsx': '/build - the workspace where people who do not code have apps built and talk to the agent about them, like a chat; the simple view\'s words, no developer words (on /build: formal in Italian and Spanish)',
  'kit/showcase.tsx': '/showcase',
  'kit/connect.tsx': 'connecting an agent over MCP',
  'kit/common.tsx': 'every page: the frame, the menu, the footer',
  'kit/licenses.tsx': 'the licenses a published source can be under',
  'sources/source.tsx': '/source - published code',
  'editor/create.tsx': 'the page that creates a lambda',
  'cloud/pages.json': 'the title and description search engines show for a page',
  'community/pages.json': 'the title and description search engines show for a page',
  'sources/pages.json': 'the title and description search engines show for a page',
  'hosting/hosting.json': 'the page shown where no app is online, at the domain the apps answer below',
  'brand/cards.json': 'the picture a chat or a feed shows for a shared link: a headline, a sentence and a small scene of an app, drawn on it - as short as the English, or it is drawn smaller',
};

function pageOf(file, name)
{
  // a card of a page, or what every card shares
  if (file === 'brand/cards.json')
  {
    const card = /^\/[\w-]*/.exec(name)?.[0];
    const register = card === '/build' ? ', formal in Italian and Spanish as /build itself' : '';
    return `${card ? `the link preview of ${card}${register}` : 'every link preview'} - ${PAGE_OF_FILE[file]}`;
  }

  // a page of the editor's bundle, but not the editor
  if (file === 'editor/create.tsx')
  {
    return PAGE_OF_FILE[file];
  }

  if (file === 'editor/simple.tsx' || (file === 'editor/data.tsx' && /^data\.simple\b/.test(name)))
  {
    return 'the simple view of the editor, for owners who do not write code - no developer words';
  }

  if (file === 'editor/change.tsx')
  {
    return 'the editor\'s Change section, where an owner who may not write code tells the agent what to change - no developer words';
  }

  if (file.startsWith('editor/'))
  {
    return 'the editor, where an owner controls a lambda';
  }

  return PAGE_OF_FILE[file] ?? file;
}

/**
 * The pages of genhttp.dev whose words are chosen for a search engine, by the
 * catalog file their sentences are in. Their titles and descriptions are the
 * routes of cloud/pages.json; the community's pages are not written for search.
 */
const SEARCHED = {
  'cloud/platform.tsx': '/',
  'cloud/build.tsx': '/build',
  'cloud/ship.tsx': '/ship',
  'cloud/selfHosting.tsx': '/self-hosting',
};

/** The page of genhttp.dev a sentence is on, where it is one people find by searching; null otherwise. */
function searchedPage(item)
{
  if (item.file === 'cloud/pages.json')
  {
    return /^\/[\w-]*/.exec(item.name)?.[0] ?? null;
  }

  return SEARCHED[item.file] ?? null;
}

/**
 * What people type into a search engine in the language, for each page of
 * genhttp.dev the request has sentences on - from the glossary, where it was
 * researched, so a translator does not have to guess it.
 */
function searchWords(language, items, glossary)
{
  const search = glossary.languages[language]?.search ?? {};
  const pages = [...new Set(items.map(searchedPage).filter((page) => page !== null && search[page]))];

  if (pages.length === 0)
  {
    return [];
  }

  return [
    '',
    '## Words people search with',
    '',
    'What people in this language type into a search engine for these pages. Use them in the titles, descriptions and headings of the page, in the form people type them, where they read naturally - never at the cost of a natural sentence.',
    '',
    ...pages.map((page) => `- ${page}: ${search[page]}`),
  ];
}

/** What each kind of item asks of the translator. */
const SAID = {
  new: 'New.',
  missing: 'Missing in this language.',
  changed: 'The English changed.',
  stale: 'The English changed after this was translated, and the translation was left behind.',
  redo: 'Translated before: check it against the English, correct what does not match and keep what does.',
};

/** How long a request may get, so a translator reads it in one go: the Read tool shows 2000 lines, and some 25,000 tokens, at a time. */
const REQUEST_LINES = 1500;
const REQUEST_CHARACTERS = 45_000;

/**
 * The requests of one language: its register and fixed words, then its
 * sentences - in parts when there are many, each for a translator of its own.
 */
export function requests(language, items, glossary, register)
{
  const name = glossary.languages[language]?.name ?? language;
  const style = glossary.languages[language]?.style;
  const header = [`# Into ${name} (${language})`, '', `Register: ${register}`];

  if (style)
  {
    header.push(`Style: ${style}`);
  }

  header.push('', '## Fixed words', '');

  for (const term of glossary.terms)
  {
    const translation = term.keep ? 'stays in English' : term[language];

    if (translation)
    {
      header.push(`- ${term.en} → ${translation}${term.note ? ` (${term.note})` : ''}`);
    }
  }

  header.push(...searchWords(language, items, glossary));

  const blocks = items.map((item) =>
  {
    const lines = ['', `=== ${item.file} ${item.name}`, `On: ${pageOf(item.file, item.name)}. ${SAID[item.kind]}`];

    if (item.note)
    {
      lines.push(`Note: ${item.note}`);
    }

    if (item.before !== null)
    {
      lines.push('English before:', item.before, 'English now:', item.english);
    }
    else
    {
      lines.push('English:', item.english);
    }

    if (item.current !== null)
    {
      lines.push('Current translation:', item.current);
    }

    for (const neighbour of item.neighbours)
    {
      lines.push(`Beside it, ${neighbour.name}: ${neighbour.english} → ${neighbour.translated}`);
    }

    for (const label of item.labels ?? [])
    {
      lines.push(`On the screen, '${label.english}' is ${label.translated}`);
    }

    return lines.join('\n');
  });

  const parts = [[]];
  const empty = { lines: header.length, characters: header.join('\n').length };
  let length = { ...empty };

  for (const block of blocks)
  {
    const size = { lines: block.split('\n').length, characters: block.length };

    if (parts.at(-1).length > 0 && (length.lines + size.lines > REQUEST_LINES || length.characters + size.characters > REQUEST_CHARACTERS))
    {
      parts.push([]);
      length = { ...empty };
    }

    parts.at(-1).push(block);
    length = { lines: length.lines + size.lines, characters: length.characters + size.characters };
  }

  let first = 0;

  return parts.map((part, index) =>
  {
    const counted = parts.length > 1 ? `, part ${index + 1} of ${parts.length}` : '';
    const text = [...header, '', `## Sentences (${part.length}${counted})`, ...part, ''].join('\n');
    const covered = items.slice(first, first + part.length);
    first += part.length;
    return { text, items: covered };
  });
}
