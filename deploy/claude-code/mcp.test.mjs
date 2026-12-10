/*
 * The door of the proxy's MCP server: what it answers when a call is too
 * large, broken off or fails behind it - and that it goes on answering.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { request } from 'node:http';

import { serveMcp } from './mcp.mjs';

const LARGEST = 1024;

/** A server whose answer fails for the method boom - with an address in what it says, as a fault might. */
async function serve() {
  const server = serveMcp({
    port: 0,
    largest: LARGEST,
    answer: async m => {
      if (m?.method === 'boom') throw new TypeError('Invalid URL https://example.org/?key=private');
      return m?.id === undefined ? null : { jsonrpc: '2.0', id: m.id, result: { method: m.method } };
    }
  });

  await new Promise(resolve => server.once('listening', resolve));

  return { server, port: server.address().port };
}

const call = async (port, body) => {
  const res = await fetch(`http://127.0.0.1:${port}/mcp`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
    signal: AbortSignal.timeout(5000)
  });

  return { status: res.status, body: res.status === 202 ? null : await res.json() };
};

/**
 * A post written as given: its headers, then the chunks, then its end - but
 * where it says a length it never sends, or is broken off. Answered within a
 * few seconds, or it fails: a server waiting for the rest of a call would
 * otherwise hold the test for good.
 */
const post = (port, { headers = {}, chunks = [], broken = false }) => new Promise((resolve, reject) => {
  const req = request({ host: '127.0.0.1', port, path: '/mcp', method: 'POST', headers, timeout: 5000 }, res => {
    let body = '';
    res.setEncoding('utf8');
    res.on('data', d => { body += d; });
    res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
  });

  req.on('timeout', () => req.destroy(new Error('no answer in time')));

  // a call broken off has no answer; once one is answered, what becomes of
  // its connection no longer matters
  req.on('error', e => (broken ? resolve(null) : reject(e)));
  req.flushHeaders();

  for (const chunk of chunks) req.write(chunk);

  if (broken) setTimeout(() => req.destroy(), 50);
  else if (!headers['content-length']) req.end();
});

test('a call that fails behind the door is answered with an error in its place, and the others are answered', { timeout: 10_000 }, async t => {
  const { server, port } = await serve();
  const log = t.mock.method(console, 'log', () => {});

  try {
    assert.deepEqual((await call(port, { jsonrpc: '2.0', id: 1, method: 'ping' })).body, { jsonrpc: '2.0', id: 1, result: { method: 'ping' } });

    const failed = await call(port, { jsonrpc: '2.0', id: 2, method: 'boom' });
    assert.equal(failed.status, 200, 'a JSON-RPC error, not a failed request');
    assert.equal(failed.body.id, 2);
    assert.equal(failed.body.error.code, -32603);

    const batch = await call(port, [
      { jsonrpc: '2.0', id: 3, method: 'boom' },
      { jsonrpc: '2.0', id: 4, method: 'tools/list' },
      { jsonrpc: '2.0', method: 'boom' }
    ]);

    assert.deepEqual(batch.body.map(a => [a.id, a.error?.code ?? a.result.method]), [[3, -32603], [4, 'tools/list']],
      'each message answered on its own, a notification that failed with nothing');

    assert.equal((await call(port, { jsonrpc: '2.0', method: 'boom' })).status, 202);

    const said = log.mock.calls.map(c => c.arguments.join(' ')).join('\n');
    assert.match(said, /failed a call: TypeError/);
    assert.doesNotMatch(said, /example\.org|private/, 'the log names the kind of error, never what it says');

    const garbled = await call(port, '{"jsonrpc":');
    assert.equal(garbled.status, 400);
    assert.equal(garbled.body.error.code, -32700);
  } finally {
    server.close();
  }
});

test('a call larger than may be is refused as too large, whether it says its size or not', { timeout: 10_000 }, async () => {
  const { server, port } = await serve();

  try {
    const said = await post(port, { headers: { 'content-type': 'application/json', 'content-length': String(LARGEST + 1) } });
    assert.equal(said.status, 413, 'refused before a byte is read');
    assert.equal(said.headers.connection, 'close');
    assert.equal(JSON.parse(said.body).error.code, -32600);

    const streamed = await post(port, { headers: { 'content-type': 'application/json' }, chunks: ['x'.repeat(600), 'x'.repeat(600), 'x'.repeat(600)] });
    assert.equal(streamed.status, 413, 'refused once it grew past the limit, not cut off');

    assert.equal((await call(port, { jsonrpc: '2.0', id: 1, method: 'ping' })).status, 200, 'and the server goes on');
  } finally {
    server.close();
  }
});

test('a call broken off is let go, and the server goes on', { timeout: 10_000 }, async () => {
  const { server, port } = await serve();

  try {
    await post(port, { headers: { 'content-type': 'application/json', 'content-length': '500' }, chunks: ['{"jsonrpc":"2.0",'], broken: true });
    await post(port, { headers: { 'content-type': 'application/json' }, chunks: ['{"jsonrpc":"2.0",'], broken: true });

    assert.equal((await call(port, { jsonrpc: '2.0', id: 1, method: 'ping' })).status, 200);
  } finally {
    server.close();
  }
});
