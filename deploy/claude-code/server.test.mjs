/*
 * Config validation, docker spawn error resilience, body reader disconnects
 * and /events keepalive timer cleanup.
 *
 * Runs everywhere (including Windows) without docker or loopback sockets by
 * injecting fake child processes and streams directly into the modules.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { setTimeout as delay } from 'node:timers/promises';

import { ConfigError, configFrom, mcpConfigOf, sitesOf } from './config.mjs';
import { dockerCommandOf, runContainer } from './docker.mjs';
import { createStreamState } from './stream.mjs';
import { createRunner, createRunnerServer, readBody, startupMessage } from './server.mjs';

const baseConfig = (env = {}) => configFrom({
  AGENT_TOKEN: 'test-token',
  AGENT_MCP_URL: 'http://lambda:8080/mcp',
  AGENT_PUBLIC_ORIGIN: 'https://example.com',
  ANTHROPIC_API_KEY: 'test-api-key',
  ...env
});

/** Creates a fake ChildProcess EventEmitter with readable stdout and stderr streams. */
function fakeChild() {
  const child = new EventEmitter();
  child.stdout = new PassThrough();
  child.stderr = new PassThrough();
  child.killed = false;
  return child;
}

/** Creates a minimal fake HTTP response object to exercise the server listener in-process. */
function fakeResponse() {
  const res = new EventEmitter();
  res.statusCode = null;
  res.headers = null;
  res.chunks = [];
  res.writableEnded = false;
  res.destroyed = false;
  res.writeHead = (status, headers) => {
    res.statusCode = status;
    res.headers = headers;
  };
  res.write = chunk => {
    if (res.writableEnded || res.destroyed) throw new Error('ERR_STREAM_WRITE_AFTER_END');
    res.chunks.push(String(chunk));
    return true;
  };
  res.end = chunk => {
    if (chunk !== undefined) res.chunks.push(String(chunk));
    res.writableEnded = true;
  };
  return res;
}

test('configFrom validates concurrency and computes sites and MCP configuration', () => {
  assert.throws(() => baseConfig({ AGENT_CONCURRENCY: '0' }), ConfigError);
  assert.throws(() => baseConfig({ AGENT_CONCURRENCY: '65' }), ConfigError);
  assert.throws(() => baseConfig({ AGENT_CONCURRENCY: 'lots' }), ConfigError);

  const config = baseConfig({ AGENT_WEB: 'named', AGENT_FETCH_URL: 'http://proxy:3129/mcp' });
  const job = { host: config.hosts.hosts[0], protocol: 2, prompt: 'copy example.org', ticket: '0'.repeat(32) };

  assert.deepEqual(sitesOf(config, job), ['example.org']);

  const mcp = JSON.parse(mcpConfigOf(config, job, ['example.org']));
  assert.equal(mcp.mcpServers.genhttp.headers['X-Lambda-Agent'], '0'.repeat(32));
  assert.equal(mcp.mcpServers.web.headers['X-Fetch-Sites'], 'example.org');
  assert.match(startupMessage(config), /build agent listening on 8401/);
});

test('dockerCommandOf keeps credentials in env rather than CLI args', () => {
  const config = baseConfig();
  const job = { id: 'job-1', host: config.hosts.hosts[0], kind: 'build', protocol: 2, prompt: 'hi' };

  const { args, env } = dockerCommandOf(config, job, { box: 'build-abc', sites: [], brief: 'brief', guide: 'guide' });

  assert.ok(!args.some(a => a.includes('test-api-key')), 'credential never appears on command line');
  assert.equal(env.ANTHROPIC_API_KEY, 'test-api-key');
  assert.equal(env.CLAUDE_CODE_OAUTH_TOKEN, '');
  assert.equal(env.AGENT_BRIEF, 'brief');
});

test('runContainer handles spawn error events without crashing and fails the run cleanly', async () => {
  const config = baseConfig();
  const logs = [];

  let callCount = 0;
  const spawnFn = () => {
    callCount++;
    const child = fakeChild();

    if (callCount === 1) {
      queueMicrotask(() => child.emit('error', Object.assign(new Error('spawn docker ENOENT'), { code: 'ENOENT' })));
    } else {
      // Second job succeeds after the first failed to spawn, proving the runner stayed alive and freed the lane
      queueMicrotask(() => {
        child.stdout.end(JSON.stringify({
          type: 'assistant',
          message: { content: [{ type: 'tool_use', id: 't1', name: 'mcp__genhttp__write_code', input: { files: [] } }] }
        }) + '\n' + JSON.stringify({
          type: 'user',
          message: { content: [{ type: 'tool_result', tool_use_id: 't1', content: [{ type: 'text', text: JSON.stringify({ ok: true, version: 1, online: true, publicKey: 'app', privateKey: 'priv1234' }) }] }] }
        }) + '\n' + JSON.stringify({
          type: 'result', subtype: 'success', is_error: false, result: 'Done!'
        })); // no trailing newline on purpose
        child.emit('close', 0);
      });
    }

    return child;
  };

  const runner = createRunner(config, { spawnFn, log: line => logs.push(line) });
  const host = config.hosts.hosts[0];

  const failed = runner.enqueue({ host, prompt: 'first build', protocol: 2, deploy: true });
  await new Promise(resolve => {
    if (failed.events.some(e => e.type === 'ended')) return resolve();
    failed.listeners.add(e => { if (e.type === 'ended') resolve(); });
  });

  assert.equal(failed.state, 'failed');
  assert.equal(failed.ending, 'failed');
  assert.match(failed.detail, /spawn docker ENOENT/);
  assert.equal(failed.closed, true);

  const succeeded = runner.enqueue({ host, prompt: 'second build', protocol: 2, deploy: true });
  await new Promise(resolve => {
    if (succeeded.events.some(e => e.type === 'ended')) return resolve();
    succeeded.listeners.add(e => { if (e.type === 'ended') resolve(); });
  });

  assert.equal(succeeded.state, 'done');
  assert.equal(succeeded.ending, 'completed');
  assert.equal(succeeded.message, 'Done!');
  assert.equal(runner.lanes.quick.busy, 0);
});

test('runContainer flushes split UTF-8 and trailing line on stream end', async () => {
  const config = baseConfig();
  const job = { id: 'j1', host: config.hosts.hosts[0], kind: 'build', protocol: 2, prompt: 'hi', spent: { input: 0, output: 0, said: false }, steps: [] };
  const stream = createStreamState(config, job);

  const spawnFn = () => {
    const child = fakeChild();
    queueMicrotask(() => {
      const buf = Buffer.from(JSON.stringify({ type: 'result', subtype: 'success', is_error: false, result: 'Grüße € 🎉' }), 'utf8');
      const mid = buf.indexOf(0x82);
      child.stdout.write(buf.subarray(0, mid));
      child.stdout.end(buf.subarray(mid));
      child.stderr.end();
      child.emit('close', 0);
    });
    return child;
  };

  const outcome = await runContainer(config, job, { guide: '', stream, spawnFn });
  assert.equal(outcome.code, 0);
  assert.equal(outcome.spawnError, null);
  assert.equal(stream.snapshot().concluded, true);
  assert.equal(stream.snapshot().closing, 'Grüße € 🎉');
});

test('readBody settles cleanly on error, abort, premature close, size limit and multi-byte JSON', async () => {
  // Multi-byte UTF-8 split across chunks
  const okReq = new PassThrough();
  const okPromise = readBody(okReq);
  const jsonBuf = Buffer.from(JSON.stringify({ prompt: 'Bäckerei € 🎉' }), 'utf8');
  const mid = jsonBuf.indexOf(0x82);
  okReq.write(jsonBuf.subarray(0, mid));
  okReq.end(jsonBuf.subarray(mid));
  assert.deepEqual(await okPromise, { prompt: 'Bäckerei € 🎉' });

  // Client error mid-body settles with null instead of hanging
  const errReq = new EventEmitter();
  const errPromise = readBody(errReq);
  errReq.emit('data', Buffer.from('{"prompt":'));
  errReq.emit('error', new Error('ECONNRESET'));
  assert.equal(await errPromise, null);

  // Client abort settles with null
  const abortReq = new EventEmitter();
  const abortPromise = readBody(abortReq);
  abortReq.emit('aborted');
  assert.equal(await abortPromise, null);

  // Premature close without end settles with null
  const closeReq = new EventEmitter();
  closeReq.complete = false;
  const closePromise = readBody(closeReq);
  closeReq.emit('close');
  assert.equal(await closePromise, null);

  // Oversized body destroys request and settles with null
  let destroyed = false;
  const bigReq = new EventEmitter();
  bigReq.destroy = () => { destroyed = true; bigReq.emit('close'); };
  const bigPromise = readBody(bigReq, 10);
  bigReq.emit('data', Buffer.alloc(15, 'a'));
  assert.equal(await bigPromise, null);
  assert.equal(destroyed, true);
});

test('/events clears keepalive interval on ended and cleans up on response error', async () => {
  const config = baseConfig();
  const children = [];
  const runner = createRunner(config, {
    spawnFn: () => {
      const child = fakeChild();
      children.push(child);
      return child;
    },
    log: () => {}
  });
  const server = createRunnerServer(runner, { keepaliveMs: 15 });

  const host = config.hosts.hosts[0];
  const runId = '0f0e0d0c-0b0a-4908-8706-050403020199';
  const job = runner.enqueue({ host, prompt: 'a guest book', protocol: 2, run: runId });

  try {
    // Subscribe to /events via the server's request listener directly
    const req1 = new EventEmitter();
    req1.method = 'GET';
    req1.url = `/build/${runId}/events`;
    req1.headers = { 'x-agent-token': 'test-token' };
    const res1 = fakeResponse();

    server.emit('request', req1, res1);

    assert.equal(res1.statusCode, 200);
    assert.equal(job.listeners.size, 1);

    // Let a keepalive tick fire while the job is active
    await delay(25);
    assert.ok(res1.chunks.includes('\n'), 'keepalive newline written while open');

    // Now end the job: res1 must end, listener must be removed, and no further
    // keepalive writes may happen (which would throw ERR_STREAM_WRITE_AFTER_END)
    runner.ended(job);

    assert.equal(res1.writableEnded, true);
    assert.equal(job.listeners.size, 0, 'listener removed immediately on ended');

    // Wait several keepalive intervals to verify the timer was cleared
    await delay(50);

    // Second subscriber on a fresh job: verify res error cleans up without throwing
    const runId2 = '0f0e0d0c-0b0a-4908-8706-050403020198';
    const job2 = runner.enqueue({ host, prompt: 'another app', protocol: 2, run: runId2 });

    const req2 = new EventEmitter();
    req2.method = 'GET';
    req2.url = `/build/${runId2}/events`;
    req2.headers = { 'x-agent-token': 'test-token' };
    const res2 = fakeResponse();

    server.emit('request', req2, res2);
    assert.equal(job2.listeners.size, 1);

    // Emitting an error on res2 must not throw and must remove the listener and stop keepalives
    res2.destroyed = true;
    res2.emit('error', new Error('EPIPE'));
    assert.equal(job2.listeners.size, 0, 'listener removed on response error');

    await delay(50);

    // Cancel any queued job and close every spawned fake child so no timeout timer lingers
    runner.cancel(job2);
  } finally {
    for (const child of children) child.emit('close', 0);
  }
});
