/*
 * What a translator is given: the register and fixed words of the language,
 * then each sentence with what it is asked for - in parts small enough to be
 * read in one go when there are many.
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import { requests } from './extract.mjs';

const GLOSSARY = {
  languages: { de: { name: 'German', style: 'Quotes „...“.' } },
  terms: [
    { en: 'draft', de: 'Entwurf', note: 'a change being tried' },
    { en: 'MCP', keep: true },
    { en: 'records', fr: 'enregistrements' },
  ],
};

const item = (name, english, more = {}) => ({
  file: 'kit/common.tsx',
  name,
  kind: 'new',
  english,
  before: null,
  current: null,
  note: null,
  neighbours: [],
  labels: [],
  ...more,
});

test('a request says the register and fixed words of the language, then each sentence', () =>
{
  const parts = requests('de', [
    item('common.copy', "'Copy'", { note: 'On the button beside a link.', neighbours: [{ name: 'common.copied', english: "'Copied'", translated: "'Kopiert'" }] }),
    item('common.close', "'Close window'", { kind: 'changed', before: "'Close'", current: "'Schließen'" }),
  ], GLOSSARY, 'formal - *Sie*');

  assert.equal(parts.length, 1);
  assert.equal(parts[0].text, `# Into German (de)

Register: formal - *Sie*
Style: Quotes „...“.

## Fixed words

- draft → Entwurf (a change being tried)
- MCP → stays in English

## Sentences (2)

=== kit/common.tsx common.copy
On: every page: the frame, the menu, the footer. New.
Note: On the button beside a link.
English:
'Copy'
Beside it, common.copied: 'Copied' → 'Kopiert'

=== kit/common.tsx common.close
On: every page: the frame, the menu, the footer. The English changed.
English before:
'Close'
English now:
'Close window'
Current translation:
'Schließen'
`);
});

test('many sentences are split into parts a translator reads in one go, each with the header', () =>
{
  const long = `'${'word '.repeat(400)}'`;
  const items = Array.from({ length: 30 }, (_, index) => item(`common.long${index}`, long));
  const parts = requests('de', items, GLOSSARY, 'formal');

  assert.equal(parts.length, 2);
  assert.ok(parts.every(({ text }) => text.startsWith('# Into German (de)') && text.length <= 45_000 + 1_000), 'each part has the header and stays near the limit');
  assert.match(parts[0].text, /## Sentences \(\d+, part 1 of 2\)/);
  assert.deepEqual(parts.flatMap((part) => part.items), items, 'every sentence is in exactly one part, in order');
});
