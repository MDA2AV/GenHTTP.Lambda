// The steering: CLAUDE.md, which every agent reads before anything else, and
// a file per area in docs/steering/, read before touching that area. CLAUDE.md
// grew by a few KB with every feature until it was halved, and grew back; the
// budgets make room a decision of the change that needs it - moving detail into
// an area's file or the reference - and the index makes sure an area is found.
// Run with: node --test docs/steering.test.mjs

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const REPOSITORY = path.resolve(import.meta.dirname, '..');
const MAIN = path.join(REPOSITORY, 'CLAUDE.md');
const AREAS = path.join(REPOSITORY, 'docs', 'steering');

/** Bytes, as the context an agent reads them into counts them roughly. */
const MAIN_BUDGET = 40_000;
const AREA_BUDGET = 12_000;

const areas = () => fs.readdirSync(AREAS).filter((name) => name.endsWith('.md')).sort();
const read = (file) => fs.readFileSync(file, 'utf8');

/** The text of a level-two section, up to the next one. */
function section(text, title)
{
  const start = text.indexOf(`\n## ${title}\n`);
  assert.notEqual(start, -1, `CLAUDE.md has a section "${title}"`);
  const end = text.indexOf('\n## ', start + 1);
  return text.slice(start, end === -1 ? undefined : end);
}

test('CLAUDE.md stays within its budget', () =>
{
  const size = fs.statSync(MAIN).size;
  assert.ok(size <= MAIN_BUDGET, `CLAUDE.md is ${size} bytes, over ${MAIN_BUDGET}: move detail into an area's file or the reference`);
});

test("every area's file stays within its budget", () =>
{
  for (const name of areas())
  {
    const size = fs.statSync(path.join(AREAS, name)).size;
    assert.ok(size <= AREA_BUDGET, `docs/steering/${name} is ${size} bytes, over ${AREA_BUDGET}: split the area`);
  }
});

test('every area is listed under The areas, and every line there is an area', () =>
{
  const listed = [...section(read(MAIN), 'The areas').matchAll(/\]\(docs\/steering\/([^)#]+)\)/g)].map((match) => match[1]);

  assert.deepEqual([...new Set(listed)].sort(), areas());
});

test('every area says when it is read', () =>
{
  for (const name of areas())
  {
    const [title, , opening] = read(path.join(AREAS, name)).split('\n');
    assert.match(title, /^# \S/, `docs/steering/${name} opens with its title`);
    assert.match(opening, /^Read whole before /, `docs/steering/${name} says what leads to it`);
  }
});

test('every link between the steering files leads somewhere', () =>
{
  for (const file of [MAIN, ...areas().map((name) => path.join(AREAS, name))])
  {
    for (const [, target] of read(file).matchAll(/\]\(([^)\s]+)\)/g))
    {
      if (/^[a-z]+:/.test(target) || target.startsWith('#'))
      {
        continue;
      }

      const resolved = path.resolve(path.dirname(file), target.split('#')[0]);
      assert.ok(fs.existsSync(resolved), `${path.relative(REPOSITORY, file)} links to ${target}, which is not there`);
    }
  }
});
