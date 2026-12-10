/*
 * Whether a translation kept what is not words: a lost parameter or link
 * breaks the page and is refused, lost markup is only looked at, and the
 * shape of objects, arrays and the tables' placeholders has to stay.
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import { validate } from './validate.mjs';

const item = (english) => ({ file: 'kit/common.tsx', name: 'common.sentence', english });
const table = (english) => ({ file: 'cloud/pages.json', name: '/build.title', english });
const texts = (problems) => problems.map((problem) => `${problem.severe ? 'severe' : 'mild'}: ${problem.text}`);

test('a translation of the same shape has no problems', () =>
{
  assert.deepEqual(validate(item('(count: number) => `${count} apps`'), '(count) => `${count} Apps`'), []);
  assert.deepEqual(validate(item("{ title: 'Title', list: ['One', 'Two'] }"), "{ title: 'Titel', list: ['Eins', 'Zwei'] }"), []);
});

test('what breaks the page is refused', () =>
{
  assert.deepEqual(texts(validate(item('(count: number) => `${count} apps`'), "() => 'Apps'")), ['severe: does not use the parameters #0']);
  assert.deepEqual(texts(validate(item("(k: Kit) => <a href=\"/docs\">{k.b('Docs')}</a>"), "(k) => <a href=\"/doku\">{k.b('Doku')}</a>")), [
    'severe: lost the links to /docs',
    'mild: links to what English does not: /doku',
  ]);
  assert.deepEqual(texts(validate(item("() => 'x'"), '(a) => a')), ['severe: takes 1 parameters, English 0', 'mild: uses parameters English does not use: #0']);
  assert.deepEqual(validate(item("() => 'x'"), "(a, b) => 'x'"), [], 'parameters nothing uses are taken off before');
  assert.deepEqual(texts(validate(item("'open'"), "'offen")), ['severe: does not parse: Unterminated string literal.']);
});

test('lost markup and other code are for a person to look at', () =>
{
  assert.deepEqual(texts(validate(item("(k: Kit) => <>Press {k.code('Ctrl-S')}</>"), "(k) => <>Drücken Sie {k.code('Strg+S')}</>")), [
    'mild: shows other code than English instead of Ctrl-S',
  ]);
  assert.deepEqual(texts(validate(item("(k: Kit) => <>Open {k.b('Versions')}</>"), "(k) => <>Öffnen Sie {k}</>")), [
    'mild: no longer marks up with #0.b()',
  ]);
});

test('objects keep their keys and arrays their length, each sentence checked on its own', () =>
{
  assert.deepEqual(texts(validate(item("{ a: 'A', b: 'B' }"), "{ a: 'A', c: 'C' }")), ['severe: lacks b', 'severe: has c, which English does not']);
  assert.deepEqual(texts(validate(item("['One', 'Two']"), "['Eins']")), ['severe: has 1 entries where English has 2']);
  assert.deepEqual(texts(validate(item("{ inner: { count: (n: number) => `${n}` } }"), "{ inner: { count: () => 'n' } }")), [
    'severe: inner.count: does not use the parameters #0',
  ]);
});

test('a sentence of a table keeps its placeholders', () =>
{
  assert.deepEqual(validate(table('"Apps built with {platform}"'), '"Mit {platform} erstellte Apps"'), []);
  assert.deepEqual(texts(validate(table('"Apps built with {platform}"'), '"Erstellte Apps"')), ['severe: lost the placeholders {platform}']);
  assert.deepEqual(texts(validate(table('"Title"'), 'Titel')), ['severe: is not JSON']);
});
