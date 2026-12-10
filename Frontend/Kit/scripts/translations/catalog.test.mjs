/*
 * A catalog file read into a tree: its exported objects, the doc comments
 * that tell a translator where a sentence appears, a name followed to the
 * object it stands for, and the names the requests give a sentence.
 */

import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';

import { formatPath, nodeAt, parseCatalog, textOf, walkLeaves } from './catalog.mjs';

const ENGLISH = `import type { ReactNode } from 'react';

export const frame = {
  title: 'Title',
  /** Under the title, on every page. */
  intro:
    'An introduction.',
  counted: (total: number) =>
    total === 1
      ? 'one'
      : \`\${total} of them\`,
  list: ['One', 'Two'],
};

const hidden = { never: 'read' };
`;

test('the exported objects of a catalog are its roots, each sentence a leaf', () =>
{
  const { roots } = parseCatalog(ENGLISH, '/catalog/en/frame.tsx', null);

  assert.deepEqual([...roots.keys()], ['frame'], 'only what is exported is a root');
  assert.deepEqual([...walkLeaves(roots)].map(([segments, node]) => `${formatPath(segments)} ${node.kind}`), [
    'frame object',
    'frame.title leaf',
    'frame.intro leaf',
    'frame.counted leaf',
    'frame.list array',
    'frame.list[0] leaf',
    'frame.list[1] leaf',
  ]);
});

test('a sentence keeps its doc comment and its text, moved left as a whole', () =>
{
  const { roots } = parseCatalog(ENGLISH, '/catalog/en/frame.tsx', null);

  assert.equal(nodeAt(roots, ['frame', 'intro']).comment, 'Under the title, on every page.');
  assert.equal(nodeAt(roots, ['frame', 'title']).comment, null);
  assert.equal(textOf(nodeAt(roots, ['frame', 'counted'])), '(total: number) =>\n  total === 1\n    ? \'one\'\n    : `${total} of them`');
});

test('a property that only names an object is followed to it, in the file it is imported from', () =>
{
  const files = {
    [path.resolve('/catalog/en/words.ts')]: "export const SHARED = { ok: 'OK', cancel: 'Cancel' };\n",
  };

  const read = (file) => files[file] ?? null;
  const { roots } = parseCatalog("import { SHARED } from './words';\n\nexport const shared = { words: SHARED };\n", path.resolve('/catalog/en/shared.tsx'), read);

  assert.equal(textOf(nodeAt(roots, ['shared', 'words', 'cancel'])), "'Cancel'");
});

test('a sentence is named as the requests and answers name it', () =>
{
  assert.equal(formatPath(['frame', 'list', 1]), 'frame.list[1]');
  assert.equal(formatPath(['/build', 'title']), '/build.title');
  assert.equal(formatPath(['labels', 'two words']), 'labels["two words"]');
});
