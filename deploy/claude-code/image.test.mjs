/*
 * The image holds every module of the runner and the proxy, and nothing else
 * of this folder: the Dockerfile copies each by name, and one it misses is
 * found only when the container starts and cannot import it.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

/** The files the Dockerfile copies into /app/, read as Docker reads them. */
function copiedIntoApp(dockerfile) {
  const instructions = dockerfile
    .split('\n')
    .filter(line => !line.trimStart().startsWith('#'))
    .join('\n')
    .replace(/\\\n/g, ' ')
    .split('\n')
    .map(line => line.trim().split(/\s+/));

  return new Set(instructions
    .filter(([keyword, ...args]) => keyword === 'COPY' && args.at(-1) === '/app/')
    .flatMap(([, ...args]) => args.slice(0, -1).filter(arg => !arg.startsWith('--'))));
}

test('the Dockerfile copies every module into the image, and no test', () => {
  const here = new URL('.', import.meta.url);
  const dockerfile = readFileSync(new URL('Dockerfile', here), 'utf8');

  const copied = copiedIntoApp(dockerfile);

  const files = readdirSync(here);
  const modules = files.filter(name => name.endsWith('.mjs') && !name.endsWith('.test.mjs'));

  assert.ok(modules.length > 10, 'the modules are found');
  assert.deepEqual(modules.filter(name => !copied.has(name)), [], 'every module is copied by name');
  assert.deepEqual([...copied].filter(name => !files.includes(name)), [], 'every file copied is there');
  assert.deepEqual([...copied].filter(name => name.endsWith('.test.mjs')), [], 'no test is copied');
});
