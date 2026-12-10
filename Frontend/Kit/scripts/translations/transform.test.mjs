/*
 * An answer made into what a catalog holds: the types off, the parameters a
 * translation no longer uses tidied the way the catalogs have them, and the
 * typography of a language applied to its words but never to code.
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import { typeset, typesetJson, withoutTypes } from './transform.mjs';

const FRENCH = { nbspBefore: '?!:;»', nbspAfter: '«' };

test('the types of an answer are taken off, as the other languages have no use for them', () =>
{
  assert.equal(withoutTypes('(count: number, name?: string): string => `${count} ${name}`').text, '(count, name?) => `${count} ${name}`');
  assert.equal(withoutTypes("(tab: (text: string) => ReactNode) => <>Open {tab('Showcase')}</>").text, "(tab) => <>Open {tab('Showcase')}</>");
  assert.equal(withoutTypes("['a', 'b'] as const").text, "['a', 'b'] as const", 'as const stays, it is not a type that names anything');
  assert.equal(withoutTypes("('x' as string)").text, "('x')");
});

test('parameters a translation does not use are dropped at the end and named with an underscore before', () =>
{
  assert.equal(withoutTypes("(count: number, name: string) => 'none'").text, "() => 'none'");
  assert.equal(withoutTypes('(count: number, name: string) => name').text, '(_count, name) => name');
  assert.equal(withoutTypes('{ one: (a) => `x`, two: [(b, c) => c] }').text, '{ one: () => `x`, two: [(_b, c) => c] }', 'inside objects and arrays too');
});

test('an answer that is not an expression says why', () =>
{
  assert.match(withoutTypes("'open").error, /Unterminated string literal/);
});

test('French gets its non-breaking spaces in words, never in code', () =>
{
  const text = typeset("(k) => <>Ready : open {k.code('a : b')} or « this » !</>", FRENCH);
  assert.equal(text, "(k) => <>Ready : open {k.code('a : b')} or « this » !</>");
  assert.equal(typeset("'Pourquoi ?'", FRENCH), "'Pourquoi ?'");
  assert.equal(typeset("'Why ?'", undefined), "'Why ?'", 'a language without rules is left as it is');
});

test('the strings of a table get the same typography', () =>
{
  assert.equal(typesetJson('"Pourquoi ?"', FRENCH), '"Pourquoi ?"');
  assert.equal(typesetJson('{"title":"Titre : un","description":"Quoi ?"}', FRENCH), '{"title":"Titre : un","description":"Quoi ?"}');
});
