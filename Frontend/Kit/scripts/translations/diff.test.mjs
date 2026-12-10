/*
 * What a language is asked for: what English added or changed since the base,
 * unless the branch translated it already; what English dropped is removed;
 * an array is walked while its length stays the same.
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import { formatPath, parseCatalog } from './catalog.mjs';
import { compare } from './diff.mjs';

const tree = (words) => (words === null ? undefined : parseCatalog(`export const words = ${words};`, 'catalog.tsx', null).roots.get('words'));

/** What a language needs: English now and at the base, the language now and at the base. */
function needs(english, before, target, targetBefore, options = {})
{
  const items = [];
  const removals = [];
  const context = { redo: [], force: false, stale: false, history: new Map(), ...options };

  compare(context, ['words'], tree(english), tree(before), tree(target), tree(targetBefore), items, removals);

  return [...items.map((item) => `${item.kind} ${formatPath(item.path)}`), ...removals.map((segments) => `remove ${formatPath(segments)}`)];
}

test('a sentence new in English is asked for where the language does not have it', () =>
{
  assert.deepEqual(needs("{ a: 'A', b: 'B' }", "{ a: 'A' }", "{ a: 'Ä' }", "{ a: 'Ä' }"), ['new words.b']);
  assert.deepEqual(needs("{ a: 'A', b: 'B' }", "{ a: 'A', b: 'B' }", "{ a: 'Ä' }", "{ a: 'Ä' }"), ['missing words.b'], 'one English had before is missing');
});

test('a changed sentence is asked for only where the language still says what it said', () =>
{
  assert.deepEqual(needs("{ a: 'A, changed' }", "{ a: 'A' }", "{ a: 'Ä' }", "{ a: 'Ä' }"), ['changed words.a']);
  assert.deepEqual(needs("{ a: 'A, changed' }", "{ a: 'A' }", "{ a: 'Ä, geändert' }", "{ a: 'Ä' }"), [], 'translated in this branch already');
  assert.deepEqual(needs("{ a: 'A, changed' }", "{ a: 'A' }", "{ a: 'Ä, geändert' }", "{ a: 'Ä' }", { force: true }), ['changed words.a'], 'unless forced');
  assert.deepEqual(needs("{ a: 'A' }", "{ a:\n  'A' }", "{ a: 'Ä' }", "{ a: 'Ä' }"), [], 'whitespace is no change');
});

test('what English no longer has is removed', () =>
{
  assert.deepEqual(needs("{ a: 'A' }", "{ a: 'A', gone: 'Gone' }", "{ a: 'Ä', gone: 'Weg' }", "{ a: 'Ä', gone: 'Weg' }"), ['remove words.gone']);
});

test('an array is walked while its length stays the same, and is one sentence once it changes', () =>
{
  assert.deepEqual(needs("{ list: ['One', 'Three'] }", "{ list: ['One', 'Two'] }", "{ list: ['Eins', 'Zwei'] }", "{ list: ['Eins', 'Zwei'] }"), ['changed words.list[1]']);
  assert.deepEqual(needs("{ list: ['One', 'Two', 'Three'] }", "{ list: ['One', 'Two'] }", "{ list: ['Eins', 'Zwei'] }", "{ list: ['Eins', 'Zwei'] }"), ['changed words.list']);
});

test('a sentence, or what is under a path, is asked to be checked again', () =>
{
  const same = "{ a: 'A', inner: { b: 'B' } }";
  const translated = "{ a: 'Ä', inner: { b: 'Bé' } }";

  assert.deepEqual(needs(same, same, translated, translated, { redo: ['words.inner'] }), ['redo words.inner.b']);
  assert.deepEqual(needs(same, same, translated, translated, { redo: ['words.in'] }), [], 'a prefix names a whole key');
});
