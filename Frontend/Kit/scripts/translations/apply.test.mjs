/*
 * The answers put into a catalog: read from the translator's file, each set
 * where it is, added beside where English has it, and what English dropped
 * removed with its comment - the rest of the file as it was written.
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import { readAnswer, rewriteCatalog } from './apply.mjs';
import { parseCatalog } from './catalog.mjs';

const ENGLISH = `export const words = {
  first: 'First',
  /** Between the two. */
  second: 'Second',
  third: (count: number) => \`\${count} third\`,
  nested: {
    inner: 'Inner',
  },
  fourth:
    'Fourth',
};
`;

const GERMAN = `import type { Messages } from '../en';

export const words: Messages['words'] = {
  first: 'Erstes',
  third: (count) => \`\${count} drittes\`,
  nested: {},
  /** What English dropped. */
  gone: 'Weg',
};
`;

const english = parseCatalog(ENGLISH, '/catalog/en/words.tsx', null);

const set = (path, text) => ({ action: 'set', name: path.join('.'), path, text });
const remove = (path) => ({ action: 'remove', name: path.join('.'), path });

test('answers are set, added beside their English neighbours, and what English dropped is removed', () =>
{
  const report = { applied: 0, removed: 0, refused: [] };

  const items = [
    set(['words', 'first'], "'Erstes, neu'"),
    set(['words', 'second'], "'Zweites'"),
    set(['words', 'third'], '(count) =>\n  `${count} drittes`'),
    set(['words', 'nested', 'inner'], "'Innen'"),
    set(['words', 'fourth'], "'Viertes'"),
    remove(['words', 'gone']),
  ];

  assert.equal(
    rewriteCatalog(GERMAN, '/catalog/de/words.tsx', english, items, report),
    `import type { Messages } from '../en';

export const words: Messages['words'] = {
  first: 'Erstes, neu',
  second: 'Zweites',
  third: (count) =>
    \`\${count} drittes\`,
  nested: {
    inner: 'Innen',
  },
  fourth:
    'Viertes',
};
`,
  );

  assert.deepEqual(report, { applied: 5, removed: 1, refused: [] });
});

test('a sentence with no object to go into is refused, and the file left as it was', () =>
{
  const report = { applied: 0, removed: 0, refused: [] };
  const text = rewriteCatalog("export const words = {};\n", '/catalog/de/words.tsx', english, [set(['words', 'nested', 'inner'], "'Innen'")], report);

  assert.equal(text, "export const words = {};\n");
  assert.deepEqual(report.refused, ['words.nested.inner: there is no object to put it in']);
});

test('an answer is read block by block, each expression without the blank lines around it', () =>
{
  const answers = readAnswer("=== kit/common.tsx common.a\n'A'\n\n=== cloud/pages.json /build\n{\n  \"title\": \"T\"\n}\n\n");

  assert.deepEqual([...answers], [
    ['kit/common.tsx common.a', "'A'"],
    ['cloud/pages.json /build', '{\n  "title": "T"\n}'],
  ]);
});
