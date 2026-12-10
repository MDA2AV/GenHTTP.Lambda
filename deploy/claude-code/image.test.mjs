/*
 * The image holds every module of the runner and the proxy: the Dockerfile
 * copies each by name, and one it misses is found only when the container
 * starts and cannot import it.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('the Dockerfile copies every module into the image', () => {
  const here = new URL('.', import.meta.url);
  const dockerfile = readFileSync(new URL('Dockerfile', here), 'utf8');

  const copied = new Set([...dockerfile.matchAll(/^COPY\s+(?:--\S+\s+)*(\S+)\s+\/app\/\1\s*$/gm)].map(m => m[1]));

  const modules = readdirSync(here).filter(name => name.endsWith('.mjs') && !name.endsWith('.test.mjs'));

  assert.ok(modules.length > 10, 'the modules are found');
  assert.deepEqual(modules.filter(name => !copied.has(name)), [], 'every module is copied by name');
});
