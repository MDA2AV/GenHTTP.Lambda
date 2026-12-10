/*
 * The tables read like catalogs and written back: the pages by route with
 * their pictures left alone, the link previews a language each, in objects
 * and arrays - each answer where English has it, in the order of English.
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import { formatPath, nodeAt, textOf, walkLeaves } from './catalog.mjs';
import { requests } from './extract.mjs';
import { typesetJson } from './transform.mjs';
import { parseTable, rewriteTable } from './tables.mjs';
import { validate } from './validate.mjs';

const PAGES = {
  '/build': {
    image: '/social/build.png',
    text: {
      en: { title: 'Build', description: 'Describe it.', image: '/social/build.png' },
      de: { title: 'Bauen', image: '/social/de/build.jpg' },
    },
  },
  '/terms': { text: { en: { title: 'Terms', description: 'Legal.' } } },
};

const CARDS = {
  en: {
    facts: ['Free', 'No account'],
    you: 'You',
    '/build': { title: ['From idea', 'to website.'], sub: 'Describe it.', count: 'signed' },
    '/ship': { title: ['Ship', 'it.'], sub: 'Tell your agent.' },
  },
  de: {
    facts: ['Kostenlos', 'Kein Konto'],
    '/build': { title: ['Von der Idee', 'zur Website.'], count: 'unterschrieben' },
    gone: 'Weg',
  },
};

const copy = (value) => structuredClone(value);
const set = (path, value) => ({ action: 'set', name: formatPath(path), path, text: JSON.stringify(value) });
const remove = (path) => ({ action: 'remove', name: formatPath(path), path });
const report = () => ({ applied: 0, removed: 0, refused: [] });

test('a table of pages is read by route, without the pictures', () =>
{
  const english = parseTable('cloud/pages.json', JSON.stringify(PAGES), 'en');
  const german = parseTable('cloud/pages.json', JSON.stringify(PAGES), 'de');

  assert.deepEqual([...walkLeaves(english.roots)].map(([segments]) => formatPath(segments)), ['/build', '/build.title', '/build.description', '/terms', '/terms.title', '/terms.description']);
  assert.equal(textOf(nodeAt(english.roots, ['/build'])), '{\n  "title": "Build",\n  "description": "Describe it."\n}');
  assert.deepEqual([...german.roots.keys()], ['/build'], 'a language without a page has no root for it');
  assert.deepEqual([...parseTable('cloud/pages.json', JSON.stringify(PAGES), 'fr').roots.keys()], [], 'nor any for a language it has no words of');
});

test('the link previews are read a language each, objects and arrays as in a catalog, each word with its note', () =>
{
  const { roots } = parseTable('brand/cards.json', JSON.stringify(CARDS), 'en');

  assert.deepEqual([...walkLeaves(roots)].map(([segments, node]) => `${formatPath(segments)} ${node.kind}`), [
    'facts array',
    'facts[0] leaf',
    'facts[1] leaf',
    'you leaf',
    '/build object',
    '/build.title array',
    '/build.title[0] leaf',
    '/build.title[1] leaf',
    '/build.sub leaf',
    '/build.count leaf',
    '/ship object',
    '/ship.title array',
    '/ship.title[0] leaf',
    '/ship.title[1] leaf',
    '/ship.sub leaf',
  ]);

  assert.equal(textOf(nodeAt(roots, ['/build', 'title', 1])), '"to website."');
  assert.match(nodeAt(roots, ['/build', 'count']).comment, /\{n\} places it/, 'JSON has no doc comments: the table has notes');
  assert.equal(parseTable('brand/cards.json', JSON.stringify(CARDS), 'ko'), null, 'a language the table does not have');
});

test('answers go where English has them, and what English dropped is removed', () =>
{
  const table = copy(CARDS);
  const counted = report();

  rewriteTable(table, 'languages', 'de', [
    set(['you'], 'Sie'),
    set(['/build', 'sub'], 'Beschreiben Sie es.'),
    set(['/build', 'title', 0], 'Von der Idee,'),
    set(['/ship'], { title: ['Liefern', 'Sie es.'], sub: 'Sagen Sie es Ihrem Agenten.' }),
    remove(['gone']),
  ], counted);

  assert.deepEqual(counted, { applied: 4, removed: 1, refused: [] });
  assert.equal(JSON.stringify(table.de), JSON.stringify({
    facts: ['Kostenlos', 'Kein Konto'],
    you: 'Sie',
    '/build': { title: ['Von der Idee,', 'zur Website.'], sub: 'Beschreiben Sie es.', count: 'unterschrieben' },
    '/ship': { title: ['Liefern', 'Sie es.'], sub: 'Sagen Sie es Ihrem Agenten.' },
  }), 'in the order of English, keys and all');
  assert.deepEqual(table.en, CARDS.en, 'English is not touched');
});

test('a language the table does not have yet is added, and an answer with nowhere to go refused', () =>
{
  const table = copy(CARDS);
  const counted = report();

  rewriteTable(table, 'languages', 'ko', [set(['you'], '나'), set(['/ship', 'sub'], '에이전트에게')], counted);

  assert.deepEqual(table.ko, { you: '나' });
  assert.deepEqual(counted.refused, ['/ship.sub: there is no object to put it in']);
});

test('a page keeps its picture, and the words of a language read in the order of English', () =>
{
  const table = copy(PAGES);
  const counted = report();

  rewriteTable(table, 'pages', 'de', [set(['/build', 'description'], 'Beschreiben Sie es.'), set(['/terms'], { title: 'AGB', description: 'Rechtliches.' })], counted);

  assert.equal(JSON.stringify(table['/build'].text.de), JSON.stringify({ title: 'Bauen', description: 'Beschreiben Sie es.', image: '/social/de/build.jpg' }));
  assert.deepEqual(table['/terms'].text.de, { title: 'AGB', description: 'Rechtliches.' });
  assert.deepEqual(table['/build'].text.en, PAGES['/build'].text.en);
  assert.equal(counted.applied, 2);
});

test('an answer for the link previews keeps the shape of its English', () =>
{
  const item = (path, english) => ({ file: 'brand/cards.json', name: formatPath(path), english: JSON.stringify(english, null, 2) });
  const texts = (problems) => problems.map((problem) => problem.text);

  assert.deepEqual(validate(item(['/build'], { title: ['A', 'B'], sub: 'C' }), '{ "title": ["Ä", "B"], "sub": "Ç" }'), []);
  assert.deepEqual(texts(validate(item(['/build', 'title'], ['A', 'B']), '["Ä"]')), ['has 1 entries where English has 2']);
  assert.deepEqual(texts(validate(item(['/build'], { title: ['A', 'B'], sub: 'C' }), '{ "title": ["Ä", "B"], "sub": 3 }')), ['sub: is not a JSON string']);
  assert.deepEqual(texts(validate(item(['/build'], { title: ['A', 'B'] }), '"A B"')), ['is a sentence where English has an object']);
  assert.deepEqual(texts(validate(item(['/', 'count'], '{n} voting'), '"abstimmend"')), ['lost the placeholders {n}']);
});

test('French typography reaches the strings of a table at any depth', () =>
{
  assert.equal(typesetJson('{"title":["Quoi ?","Ici !"],"sub":"Oui : non"}', { nbspBefore: '?!:' }), '{"title":["Quoi ?","Ici !"],"sub":"Oui : non"}');
});

test('a translator is told which link preview a word is on, and that /build is formal in Italian and Spanish', () =>
{
  const item = (name) => ({ file: 'brand/cards.json', name, kind: 'new', english: '"x"', before: null, current: null, note: null, neighbours: [], labels: [] });
  const [{ text }] = requests('it', [item('/build.sub'), item('/ship.sub'), item('facts[0]')], { languages: {}, terms: [] }, 'informal');

  assert.match(text, /=== brand\/cards\.json \/build\.sub\nOn: the link preview of \/build, formal in Italian and Spanish as \/build itself - the picture a chat/);
  assert.match(text, /=== brand\/cards\.json \/ship\.sub\nOn: the link preview of \/ship - the picture/);
  assert.match(text, /=== brand\/cards\.json facts\[0\]\nOn: every link preview - the picture/);
});
