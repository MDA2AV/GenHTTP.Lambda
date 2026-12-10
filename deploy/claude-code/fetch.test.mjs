/*
 * The page fetch as a build meets it: the tools it is offered, and what a
 * call to them is answered with - checked without the internet.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { serveFetch, forTests } from './fetch.mjs';

test('the server speaks MCP and refuses what is not a named public site', async () => {
  const server = serveFetch(0);
  await new Promise(resolve => server.once('listening', resolve));

  const { port } = server.address();

  const call = async (body, sites = '127.0.0.1') => {
    const res = await fetch(`http://127.0.0.1:${port}/mcp`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'x-fetch-sites': sites },
      body: JSON.stringify(body)
    });

    return { status: res.status, body: res.status === 202 ? null : await res.json() };
  };

  try {
    const init = await call({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } });
    assert.equal(init.body.result.protocolVersion, '2025-06-18');
    assert.deepEqual(init.body.result.capabilities, { tools: {} });

    assert.equal((await call({ jsonrpc: '2.0', method: 'notifications/initialized' })).status, 202);

    const list = await call({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
    assert.deepEqual(list.body.result.tools.map(t => t.name), ['fetch', 'hand_over']);
    assert.equal(list.body.result.tools[0].annotations.readOnlyHint, true);

    // a build that may read no site has nothing to fetch with, but may hand a file over
    const none = await call({ jsonrpc: '2.0', id: 9, method: 'tools/list' }, '');
    assert.deepEqual(none.body.result.tools.map(t => t.name), ['hand_over']);

    const handed = await call({ jsonrpc: '2.0', id: 10, method: 'tools/call', params: { name: 'hand_over', arguments: { name: 'notes.md', mediaType: 'text/markdown', content: '# Hi' } } });
    assert.match(handed.body.result.content[0].text, /Handed notes.md over/, 'kept nowhere here: the runner reads it off the call');

    // where the runner reads any public site, any name is one - and its address is checked all the same
    const any = await call({ jsonrpc: '2.0', id: 11, method: 'tools/call', params: { name: 'fetch', arguments: { url: 'http://127.0.0.1/' } } }, '*');
    assert.match(any.body.result.content[0].text, /not a public address/);
    assert.match((await call({ jsonrpc: '2.0', id: 12, method: 'tools/list' }, '*')).body.result.tools[0].description, /any public site/);

    const inside = await call({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'fetch', arguments: { url: `http://127.0.0.1:${port}/mcp` } } });
    assert.equal(inside.body.result.isError, true);
    assert.match(inside.body.result.content[0].text, /standard ports/);

    const local = await call({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'fetch', arguments: { url: 'http://127.0.0.1/' } } });
    assert.equal(local.body.result.isError, true);
    assert.match(local.body.result.content[0].text, /not a public address/);

    const elsewhere = await call({ jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'fetch', arguments: { url: 'https://evil.example/?k=1' } } });
    assert.match(elsewhere.body.result.content[0].text, /not one of the sites/);

    const browser = await fetch(`http://127.0.0.1:${port}/mcp`, { method: 'POST', headers: { origin: 'https://evil.example' }, body: '{}' });
    assert.equal(browser.status, 403);

    assert.equal((await fetch(`http://127.0.0.1:${port}/mcp`)).status, 405);
  } finally {
    server.close();
  }
});

test('the fetch tool description composes named and any scopes without contradiction', () => {
  const { describe } = forTests;

  const named = describe(['example.com']).description;
  const any = describe(['*']).description;

  assert.match(named, /^Reads a page of one of the sites the request names:/);
  assert.match(named, /Only those sites are read, at public addresses/);
  assert.match(named, /HTML comes back as readable text/);

  assert.match(any, /^Reads a page of any public site:/);
  assert.match(any, /Only public addresses are read; any other is refused/);
  assert.doesNotMatch(any, /sites the request names|Only those sites/);
  assert.match(any, /HTML comes back as readable text/);
});
