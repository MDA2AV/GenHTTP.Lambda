/*
 * The runner as the lambda servers see it: started as it runs in its
 * container, with a stand-in for the docker CLI that plays a build instead of
 * starting one - so what is checked is where a job goes, who may see it and
 * how many run at once, not what a model does.
 *
 * The stand-in is a script called docker, first on the runner's PATH, so it
 * runs where a shell script runs: not on Windows, where these are skipped.
 * CI runs it with node --test 'docker/claude-code/*.test.mjs'.
 */

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, chmodSync, renameSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const skip = process.platform === 'win32' ? 'the stand-in for docker is a shell script' : false;

const HERE = dirname(fileURLToPath(import.meta.url));

const A = { name: 'team-a', token: 'a'.repeat(32), mcp: 'http://lambda-a:8080/mcp', origin: 'https://a.example.com' };
const B = { name: 'team-b', token: 'b'.repeat(32), mcp: 'http://lambda-b:8080/mcp', origin: 'https://b.example.com' };

/*
 * What the stand-in does with "docker run": writes down what the build was
 * given, waits while the brief says HOLD and no release file is there, and
 * answers as the CLI would for a build that saved and deployed a version - on
 * a lambda whose keys say which MCP endpoint the build was pointed at.
 */
const STAND_IN = `#!/usr/bin/env node
const { writeFileSync, existsSync } = require('node:fs');
const args = process.argv.slice(2);
// docker kill: the build it names ends as a killed one does (REFUSED below)
if (args[0] === 'kill') { writeFileSync(process.env.STAND_IN_DIR + '/killed-' + args[1], ''); process.exit(0); }
if (args[0] !== 'run') process.exit(0);
const box = args[args.indexOf('--name') + 1];
const config = JSON.parse(process.env.AGENT_MCP_CONFIG);
const mcp = new URL(config.mcpServers.genhttp.url);
const brief = process.env.AGENT_BRIEF;
const allowed = args.slice(args.indexOf('--allowedTools') + 1, args.indexOf('--disallowedTools'));
// what the build was given to sign in and to run on: each -e as the CLI in it
// would read it, but for the runner's own (AGENT_*)
const env = {};
args.forEach((arg, i) => {
  if (arg !== '-e') return;
  const named = args[i + 1];
  const eq = named.indexOf('=');
  const name = eq >= 0 ? named.slice(0, eq) : named;
  if (name.startsWith('AGENT_')) return;
  if (eq >= 0) env[name] = named.slice(eq + 1);
  else if (process.env[name] !== undefined) env[name] = process.env[name];
});
const model = args[args.indexOf('--model') + 1];
writeFileSync(process.env.STAND_IN_DIR + '/job-' + process.env.AGENT_JOB + '.json', JSON.stringify({ config, box, direct: process.env.NO_PROXY, brief, allowed, tools: args[args.indexOf('--tools') + 1], turns: args.includes('--max-turns') ? args[args.indexOf('--max-turns') + 1] : null, env, model, effort: args[args.indexOf('--effort') + 1], args }));
const say = event => process.stdout.write(JSON.stringify(event) + '\\n');
const at = mcp.hostname;
const answer = () => {
  // REFUSED: the API refuses the credential, and the CLI would try again for
  // minutes - until the build is killed
  if (brief.includes('REFUSED')) {
    say({ type: 'system', subtype: 'api_retry', attempt: 1, max_retries: 10, retry_delay_ms: 500, error_status: 401, error: 'authentication_failed' });
    const killed = () => (existsSync(process.env.STAND_IN_DIR + '/killed-' + box) ? process.exit(137) : setTimeout(killed, 20));
    return killed();
  }
  // RATELIMITED: the API is over its rate once, and the CLI tries again
  if (brief.includes('RATELIMITED')) {
    say({ type: 'system', subtype: 'api_retry', attempt: 1, max_retries: 2, retry_delay_ms: 1500, error_status: 429, error: 'rate_limit' });
  }
  // HANDME: a file handed over, once refused and then taken
  if (brief.includes('HANDME')) {
    say({ type: 'assistant', message: { content: [{ type: 'tool_use', id: 'h0', name: 'mcp__web__hand_over', input: { name: 'bad.md', mediaType: 'text/markdown', content: 'no' } }] } });
    say({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'h0', is_error: true, content: [{ type: 'text', text: 'refused' }] }] } });
    say({ type: 'assistant', message: { content: [{ type: 'tool_use', id: 'h1', name: 'mcp__web__hand_over', input: { name: 'notes.md', mediaType: 'text/markdown', content: '# Notes', description: 'What I found' } }] } });
    say({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'h1', content: [{ type: 'text', text: 'Handed notes.md over' }] }] } });
  }
  // README: a page read beyond the platform
  if (brief.includes('README')) {
    say({ type: 'assistant', message: { content: [{ type: 'tool_use', id: 'f1', name: 'mcp__web__fetch', input: { url: 'https://example.org/page' } }] } });
    say({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'f1', content: [{ type: 'text', text: 'GET https://example.org/page' }] }] } });
  }
  say({ type: 'assistant', message: { content: [{ type: 'tool_use', id: 't1', name: 'mcp__genhttp__write_code', input: { files: [] } }] } });
  say({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 't1', content: [{ type: 'text', text: JSON.stringify({
    ok: true, version: 1, online: true, publicKey: 'made-at-' + at, privateKey: 'key-of-' + at, publicUrl: 'https://' + at + '.example/'
  }) }] }] } });
  // ASKME: a run that ends with a question back
  const closing = brief.includes('ASKME') ? 'I built a first page.\\nQUESTION: Which colour should it have?' : 'Built at ' + at + '.';
  // of a model it does not know, the CLI's sum is a guess, and it says so
  say({ type: 'result', subtype: 'success', is_error: false, result: closing, usage: { input_tokens: 1000, cache_read_input_tokens: 200, output_tokens: 300 }, total_cost_usd: 0.25,
    modelUsage: { [model]: { inputTokens: 1000, cacheReadInputTokens: 200, outputTokens: 300, ...(model.startsWith('claude-') ? {} : { costBasis: 'unknown' }) } } });
};
const held = process.env.AGENT_BRIEF.includes('HOLD');
const wait = () => (!held || existsSync(process.env.STAND_IN_DIR + '/release') ? answer() : setTimeout(wait, 20));
wait();
`;

let folder;

before(() => {
  if (skip) return;

  folder = mkdtempSync(join(tmpdir(), 'runner-test-'));
  writeFileSync(join(folder, 'docker'), STAND_IN);
  chmodSync(join(folder, 'docker'), 0o755);
});

after(() => {
  if (folder) rmSync(folder, { recursive: true, force: true });
});

const freePort = () => new Promise(resolve => {
  const server = createServer().listen(0, () => {
    const { port } = server.address();
    server.close(() => resolve(port));
  });
});

/**
 * Starts the runner with the given environment, and resolves once it listens
 * - or with how it ended, where it would not start.
 */
async function start(env) {
  const port = await freePort();

  const child = spawn(process.execPath, [join(HERE, 'builder.mjs')], {
    env: {
      PATH: `${folder}:${process.env.PATH}`,
      AGENT_PORT: String(port),
      AGENT_FETCH: 'false',
      ANTHROPIC_API_KEY: 'not-a-real-key',
      STAND_IN_DIR: folder,
      ...env
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let output = '';

  child.stdout.on('data', d => { output += d; });
  child.stderr.on('data', d => { output += d; });

  const ended = new Promise(resolve => child.on('exit', code => resolve({ code, output })));

  while (!output.includes('listening on')) {
    const done = await Promise.race([ended, delay(20).then(() => null)]);

    if (done) return { ended: done };
  }

  const call = async (token, method, path, body) => {
    const response = await fetch(`http://127.0.0.1:${port}${path}`, {
      method,
      headers: { 'content-type': 'application/json', ...(token ? { 'x-agent-token': token } : {}) },
      body: body ? JSON.stringify(body) : undefined
    });

    return { status: response.status, body: await response.json() };
  };

  return { call, port, output: () => output, stop: () => child.kill() };
}

/** Asks after a job until it has ended. */
async function settled(call, token, id) {
  for (;;) {
    const { body } = await call(token, 'GET', `/build/${id}`);

    if (body.state !== 'queued' && body.state !== 'running') return body;

    await delay(20);
  }
}

/** What the stand-in was given for a job. */
const given = id => JSON.parse(readFileSync(join(folder, `job-${id}.json`), 'utf8'));

const shared = extra => start({ AGENT_HOSTS: JSON.stringify([A, B]), ...extra });

const ticket = '0123456789abcdef0123456789abcdef';

test('each installation\'s build is made at its own MCP and handed back with its own links', { skip }, async () => {
  const { call, stop } = await shared();

  try {
    const fromA = await call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket });
    const fromB = await call(B.token, 'POST', '/build', { prompt: 'a quiz' });

    assert.equal(fromA.status, 202);
    assert.equal(fromB.status, 202);

    const builtA = await settled(call, A.token, fromA.body.id);
    const builtB = await settled(call, B.token, fromB.body.id);

    assert.equal(builtA.state, 'done');
    assert.equal(builtA.result.publicKey, 'made-at-lambda-a');
    assert.equal(builtA.result.editorUrl, 'https://a.example.com/editor/key-of-lambda-a');

    assert.equal(builtB.result.publicKey, 'made-at-lambda-b');
    assert.equal(builtB.result.editorUrl, 'https://b.example.com/editor/key-of-lambda-b');

    // the ticket goes to the installation that issued it, and only with its job
    const configA = given(fromA.body.id).config.mcpServers.genhttp;

    assert.equal(configA.url, A.mcp);
    assert.equal(configA.headers['X-Lambda-Agent'], ticket);
    assert.equal(given(fromB.body.id).config.mcpServers.genhttp.headers, undefined);

    // reached on the build network, never asked for through the proxy
    assert.match(given(fromA.body.id).direct, /(^|,)lambda-a(,|$)/);
    assert.match(given(fromA.body.id).direct, /(^|,)lambda-b(,|$)/);
  } finally {
    stop();
  }
});

test('an installation sees, waits for and stops only its own jobs', { skip }, async () => {
  const { call, stop } = await shared();

  try {
    // lambda 12 of each installation is a different lambda
    const changeA = await call(A.token, 'POST', '/build', { prompt: 'HOLD make it blue', key: 'editorkeyofa', lambda: '12' });
    const changeB = await call(B.token, 'POST', '/build', { prompt: 'HOLD make it red', key: 'editorkeyofb', lambda: '12' });

    assert.equal(changeA.status, 202);
    assert.equal(changeB.status, 202, 'a change of another installation\'s lambda 12 is no change under way');

    assert.equal((await call(A.token, 'GET', '/lambda/12')).body.prompt, 'HOLD make it blue');
    assert.equal((await call(B.token, 'GET', '/lambda/12')).body.prompt, 'HOLD make it red');

    // the same installation's lambda is busy, as it always was
    assert.equal((await call(A.token, 'POST', '/build', { prompt: 'and green', key: 'editorkeyofa', lambda: '12' })).status, 409);

    // another installation does not find the job, by id or to stop it
    assert.equal((await call(B.token, 'GET', `/build/${changeA.body.id}`)).status, 404);
    assert.equal((await call(B.token, 'DELETE', `/build/${changeA.body.id}?lambda=12`)).status, 404);

    const stopped = await call(A.token, 'DELETE', `/build/${changeA.body.id}?lambda=12`);

    assert.equal(stopped.status, 200);

    writeFileSync(join(folder, 'release'), '');

    assert.equal((await settled(call, B.token, changeB.body.id)).state, 'done');
    assert.equal((await settled(call, A.token, changeA.body.id)).state, 'cancelled');
  } finally {
    rmSync(join(folder, 'release'), { force: true });
    stop();
  }
});

test('as many jobs run at once as AGENT_CONCURRENCY allows, and the health says whose', { skip }, async () => {
  const { call, stop } = await shared({ AGENT_CONCURRENCY: '2' });

  try {
    const first = await call(A.token, 'POST', '/build', { prompt: 'HOLD one' });
    const second = await call(B.token, 'POST', '/build', { prompt: 'HOLD two' });
    const third = await call(A.token, 'POST', '/build', { prompt: 'HOLD three' });

    // both places taken - one each - and the third waiting for one
    for (;;) {
      const states = await Promise.all([[A, first], [B, second]].map(async ([host, job]) => (await call(host.token, 'GET', `/build/${job.body.id}`)).body.state));

      if (states.every(state => state === 'running')) break;

      await delay(20);
    }

    assert.equal((await call(A.token, 'GET', `/build/${third.body.id}`)).body.state, 'queued');

    const healthA = (await call(A.token, 'GET', '/health')).body;
    const healthB = (await call(B.token, 'GET', '/health')).body;

    assert.deepEqual(healthA.quick, { running: 1, queued: 1 });
    assert.deepEqual(healthB.quick, { running: 1, queued: 0 });
    assert.equal(healthA.concurrency, 2);
    assert.equal(healthA.installations, 2);

    writeFileSync(join(folder, 'release'), '');

    assert.equal((await settled(call, A.token, third.body.id)).state, 'done');
  } finally {
    rmSync(join(folder, 'release'), { force: true });
    stop();
  }
});

test('a request without a known token is turned away', { skip }, async () => {
  const { call, stop } = await shared();

  try {
    assert.equal((await call(undefined, 'GET', '/health')).status, 403);
    assert.equal((await call('c'.repeat(32), 'POST', '/build', { prompt: 'a guest book' })).status, 403);
  } finally {
    stop();
  }
});

test('without AGENT_HOSTS the runner builds for the one installation as it always did', { skip }, async () => {
  const { call, stop } = await start({
    AGENT_TOKEN: 'secret',
    AGENT_MCP_URL: 'http://lambda:8080/mcp',
    AGENT_PUBLIC_ORIGIN: 'http://localhost:8080',
    NO_PROXY: 'lambda,localhost'
  });

  try {
    assert.equal((await call('wrong', 'GET', '/health')).status, 403);

    const health = (await call('secret', 'GET', '/health')).body;

    assert.equal(health.installations, undefined);
    assert.equal(health.concurrency, 1);

    const started = await call('secret', 'POST', '/build', { prompt: 'a guest book' });
    const built = await settled(call, 'secret', started.body.id);

    assert.equal(built.result.editorUrl, 'http://localhost:8080/editor/key-of-lambda');
    assert.equal(given(started.body.id).config.mcpServers.genhttp.url, 'http://lambda:8080/mcp');
    assert.equal(given(started.body.id).direct, 'lambda,localhost');
  } finally {
    stop();
  }
});

test('a runner whose installations are named wrongly does not start, and says why', { skip }, async () => {
  const { ended } = await start({ AGENT_HOSTS: JSON.stringify([A, { ...B, token: A.token }]) });

  assert.equal(ended?.code, 1);
  assert.match(ended.output, /same token/);

  const { ended: many } = await start({ AGENT_CONCURRENCY: 'lots' });

  assert.equal(many?.code, 1);
  assert.match(many.output, /AGENT_CONCURRENCY/);
});

test('an installation added to the file while the runner runs has its builds made at once', { skip }, async () => {
  const file = join(folder, 'hosts.json');

  writeFileSync(file, JSON.stringify([A]));

  const runner = await start({ AGENT_HOSTS_FILE: file, AGENT_CONCURRENCY: '2' });

  try {
    assert.equal((await runner.call(B.token, 'GET', '/health')).status, 403);

    // a build under way, which a restart would have ended
    const { body: held } = await runner.call(A.token, 'POST', '/build', { prompt: 'HOLD it', ticket });

    writeFileSync(`${file}.new`, JSON.stringify([A, B]));
    renameSync(`${file}.new`, file);

    const { status, body: started } = await runner.call(B.token, 'POST', '/build', { prompt: 'an app', ticket });

    assert.equal(status, 202);

    const built = await settled(runner.call, B.token, started.id);

    assert.equal(built.result.editorUrl, 'https://b.example.com/editor/key-of-lambda-b');
    assert.deepEqual(given(started.id).direct.split(',').sort(), ['lambda-a', 'lambda-b']);

    assert.match(runner.output(), /building for 2 installations now - added team-b/);

    // the file made wrong: those that are known stay known
    writeFileSync(file, 'nonsense');

    assert.equal((await runner.call(B.token, 'GET', '/health')).status, 200);
    assert.match(runner.output(), /The installations stay as they were: AGENT_HOSTS_FILE is not JSON/);

    writeFileSync(join(folder, 'release'), '');

    assert.equal((await settled(runner.call, A.token, held.id)).result.editorUrl, 'https://a.example.com/editor/key-of-lambda-a');
  } finally {
    rmSync(join(folder, 'release'), { force: true });
    runner.stop();
  }
});

/* ------------------------------------------------------------ protocol 2 */

/** The events of a job as a platform of protocol 2 follows them, until it ended. */
async function followed(port, token, id, after = 0) {
  const response = await fetch(`http://127.0.0.1:${port}/build/${id}/events?after=${after}`, { headers: { 'x-agent-token': token } });

  assert.equal(response.status, 200);

  const text = await response.text();

  return text.split('\n').filter(line => line.trim()).map(line => JSON.parse(line));
}

test('a platform of protocol 2 names the run and follows what happens in it as events', { skip }, async () => {
  const runner = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin });
  const { port } = runner;

  try {
    const run = '0f0e0d0c-0b0a-4908-8706-050403020100';

    const taken = await runner.call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket, protocol: 2, run, view: 'simple', timeout: 120, maxTurns: 7,
      attachments: [{ id: 'a'.repeat(32), name: 'logo.png', type: 'image/png', size: 2048 }] });

    assert.equal(taken.status, 202);
    assert.equal(taken.body.id, run, 'filed under the platform\'s own id');

    const events = await followed(port, A.token, run);

    assert.equal(events[0].type, 'queued');
    assert.ok(events.some(e => e.type === 'started'));

    const ended = events.at(-1);

    assert.equal(ended.type, 'ended');
    assert.equal(ended.ending, 'completed');
    assert.equal(ended.message, 'Built at lambda-a.');
    assert.ok(events.every((e, i) => i === 0 || e.seq > events[i - 1].seq), 'numbered in order');

    // asked again from a position, only what came after it
    assert.deepEqual((await followed(port, A.token, run, ended.seq - 1)).map(e => e.type), ['ended']);

    // what it spent, as the CLI said
    const spent = events.find(e => e.type === 'spent');
    assert.equal(spent.inputTokens, 1200);
    assert.equal(spent.outputTokens, 300);
    assert.equal(spent.cost, 0.25);

    // what the agent was told: the limits the platform set, the words of its
    // view, the file - and no server beside the platform's, where the proxy serves none
    const box = given(run);
    assert.equal(box.turns, '7');
    assert.match(box.brief, /You have about 2 minutes/, "the time the platform set");
    assert.match(box.brief, /say draft, and putting it online/);
    assert.match(box.brief, /logo\.png \(image\/png, 2 kB\): id a{32}/);
    assert.match(box.brief, /QUESTION:/, 'it may ask back');
    assert.equal(box.config.mcpServers.web, undefined);
    assert.ok(box.allowed.includes('mcp__genhttp__showcase'), 'what the owner may do, it may do when asked');
    assert.ok(!box.allowed.includes('mcp__genhttp__set_secret'), 'but never enter a key');

    // at Anthropic, as it always was: Opus, the one credential, the others empty
    assert.equal(box.model, 'claude-opus-5-5');
    const { NO_PROXY: _direct, HTTPS_PROXY: _tunnel, HTTP_PROXY: _plain, ...credentials } = box.env;
    assert.deepEqual(credentials, { CLAUDE_CODE_OAUTH_TOKEN: '', ANTHROPIC_API_KEY: 'not-a-real-key', ANTHROPIC_AUTH_TOKEN: '' });
    assert.equal(spent.currency, 'USD');

    const health = (await runner.call(A.token, 'GET', '/health')).body;
    assert.deepEqual(health.provider, { name: 'Anthropic', host: 'api.anthropic.com' });
    assert.equal(health.labels, undefined, 'the platform knows what Anthropic\'s are called');
  } finally {
    runner.stop();
  }
});

test('an older platform is answered as it always was', { skip }, async () => {
  const runner = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin });

  try {
    const taken = await runner.call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket, run: '0f0e0d0c-0b0a-4908-8706-050403020101' });

    const built = await settled(runner.call, A.token, taken.body.id);

    assert.equal(built.state, 'done');
    assert.equal(built.result.publicKey, 'made-at-lambda-a', 'with the result it reads');

    const health = await runner.call(A.token, 'GET', '/health');

    assert.equal(health.body.protocol, 2, 'and the protocol it may speak instead');
    assert.equal(health.body.fetch, false, 'still said the way it understands');
  } finally {
    runner.stop();
  }
});

test('a run of protocol 2 asks back, reads a page and hands a file over - the refused one not', { skip }, async () => {
  const runner = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin, AGENT_FETCH: 'true', AGENT_FETCH_URL: 'http://egress-proxy:3129/mcp' });

  try {
    const run = '0f0e0d0c-0b0a-4908-8706-050403020102';

    await runner.call(A.token, 'POST', '/build', { prompt: 'ASKME HANDME README a club page', ticket, protocol: 2, run, view: 'full' });

    const events = await followed(runner.port, A.token, run);
    const types = events.map(e => e.type);

    const returned = events.filter(e => e.type === 'returned');
    assert.equal(returned.length, 1, 'a file the call refused is not handed over');
    assert.equal(returned[0].name, 'notes.md');
    assert.equal(Buffer.from(returned[0].content, 'base64').toString('utf8'), '# Notes');
    assert.equal(returned[0].description, 'What I found');

    const read = events.filter(e => e.type === 'activity');
    assert.deepEqual(read.map(e => [e.kind, e.subject, e.done ?? false]), [['page', 'example.org', false], ['page', 'example.org', true]]);
    assert.ok(types.indexOf('activity') < types.indexOf('ended'));

    const ended = events.at(-1);
    assert.equal(ended.ending, 'asked');
    assert.equal(ended.message, 'Which colour should it have?');

    // any public site, by default; the fetch and the hand-over beside the platform's
    const box = given(run);
    assert.equal(box.config.mcpServers.web.headers['X-Fetch-Sites'], '*');
    assert.match(box.brief, /any public site with fetch/);
    assert.match(box.brief, /call hand_over/);
    assert.match(box.brief, /use the precise words/);
    assert.ok(box.allowed.includes('mcp__web__fetch') && box.allowed.includes('mcp__web__hand_over'));

    const health = await runner.call(A.token, 'GET', '/health');
    assert.equal(health.body.web, 'any');
    assert.equal(health.body.files, true);
  } finally {
    runner.stop();
  }
});

test('a run searches the web unless the operator switched it off, and one of an older platform only where it was set', { skip }, async () => {
  const searching = (box) => box.tools === 'WebSearch' && box.allowed.includes('WebSearch') && box.brief.includes('WebSearch');
  const plain = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin });

  try {
    const run = '0f0e0d0c-0b0a-4908-8706-050403020105';

    await plain.call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket, protocol: 2, run });
    await followed(plain.port, A.token, run);

    assert.ok(searching(given(run)), 'on by default');

    const older = await plain.call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket });
    await settled(plain.call, A.token, older.body.id);

    const box = given(older.body.id);

    assert.equal(box.tools, '', 'a platform from before never searched');
    assert.ok(!box.allowed.includes('WebSearch'));
  } finally {
    plain.stop();
  }

  const off = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin, AGENT_SEARCH: 'false' });

  try {
    const run = '0f0e0d0c-0b0a-4908-8706-050403020106';

    await off.call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket, protocol: 2, run });
    await followed(off.port, A.token, run);

    const box = given(run);

    assert.equal(box.tools, '', 'no built-in tool at all');
    assert.ok(!box.allowed.includes('WebSearch') && !box.brief.includes('WebSearch'));
  } finally {
    off.stop();
  }

  const on = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin, AGENT_SEARCH: 'true' });

  try {
    const older = await on.call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket });
    await settled(on.call, A.token, older.body.id);

    assert.ok(searching(given(older.body.id)), 'set by the operator, for whichever platform asks');
  } finally {
    on.stop();
  }
});

test('a runner that reads no page still hands files over, and one that reads the named sites only names them', { skip }, async () => {
  const off = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin, AGENT_FETCH: 'true', AGENT_WEB: 'off' });

  try {
    const run = '0f0e0d0c-0b0a-4908-8706-050403020103';

    await off.call(A.token, 'POST', '/build', { prompt: 'look at example.org and make it new', ticket, protocol: 2, run });
    await followed(off.port, A.token, run);

    const box = given(run);
    assert.equal(box.config.mcpServers.web.headers['X-Fetch-Sites'], '');
    assert.ok(!box.allowed.includes('mcp__web__fetch'));
    assert.ok(box.allowed.includes('mcp__web__hand_over'));
    assert.doesNotMatch(box.brief, /You can read the pages/);

    const health = await off.call(A.token, 'GET', '/health');
    assert.equal(health.body.web, 'off');
    assert.equal(health.body.fetch, false, 'an older platform reads no page here');
    assert.equal(health.body.files, true);
  } finally {
    off.stop();
  }

  const named = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin, AGENT_FETCH: 'true', AGENT_WEB: 'named' });

  try {
    const run = '0f0e0d0c-0b0a-4908-8706-050403020104';

    await named.call(A.token, 'POST', '/build', { prompt: 'look at example.org and make it new', ticket, protocol: 2, run });
    await followed(named.port, A.token, run);

    assert.equal(given(run).config.mcpServers.web.headers['X-Fetch-Sites'], 'example.org');
  } finally {
    named.stop();
  }
});

/* ------------------------------------------------- an API other than Anthropic's */

/** A provider of other models, as a runner would be configured for one. */
const OTHER = {
  ANTHROPIC_BASE_URL: 'https://models.example.com',
  ANTHROPIC_AUTH_TOKEN: 'token-of-the-provider',
  AGENT_PROVIDER: 'Example AI',
  AGENT_MODELS: JSON.stringify({
    big: { id: 'example/big-1', label: 'Big 1', prices: { input: 1, cached: 0.5, output: 4 } },
    small: { id: 'example/small-1', context: 131072, pictures: false }
  }),
  AGENT_EFFORTS: 'low,high',
  AGENT_CURRENCY: 'EUR',
  CLAUDE_CODE_MAX_RETRIES: '2'
};

/** The CLI's slots for a model besides the one it runs on. */
const SLOTS = ['ANTHROPIC_DEFAULT_OPUS_MODEL', 'ANTHROPIC_DEFAULT_SONNET_MODEL', 'ANTHROPIC_DEFAULT_HAIKU_MODEL',
  'ANTHROPIC_DEFAULT_FABLE_MODEL', 'ANTHROPIC_SMALL_FAST_MODEL', 'CLAUDE_CODE_SUBAGENT_MODEL'];

test('a runner on another API signs in there with its token only, and runs every slot of the CLI on the model asked for', { skip }, async () => {
  // Anthropic's key is in its environment as well (start), and must stay there
  const runner = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin, ...OTHER });

  try {
    const health = (await runner.call(A.token, 'GET', '/health')).body;

    assert.deepEqual(health.provider, { name: 'Example AI', host: 'models.example.com' }, 'who the pages say runs the models');
    assert.equal(health.auth, 'token');
    assert.deepEqual(health.models, { big: 'example/big-1', small: 'example/small-1' });
    assert.deepEqual(health.labels, { big: 'Big 1' });
    assert.deepEqual(health.efforts, ['low', 'high']);
    assert.equal(health.search, false, 'the web search is a tool of Anthropic\'s server');
    assert.match(runner.output(), /signing in to models\.example\.com with a token/);
    assert.match(runner.output(), /ANTHROPIC_API_KEY is Anthropic's, and not sent to models\.example\.com/);

    assert.equal((await runner.call(A.token, 'POST', '/build', { prompt: 'a guest book', model: 'opus' })).status, 400, 'a model it does not offer');
    assert.equal((await runner.call(A.token, 'POST', '/build', { prompt: 'a guest book', effort: 'max' })).status, 400, 'an effort it does not offer');

    // the first model, where the job names none
    const run = '0f0e0d0c-0b0a-4908-8706-050403020110';

    await runner.call(A.token, 'POST', '/build', { prompt: 'a guest book', ticket, protocol: 2, run });

    const events = await followed(runner.port, A.token, run);
    const box = given(run);

    assert.equal(events.at(-1).ending, 'completed');
    assert.equal(box.model, 'example/big-1');
    assert.equal(box.effort, 'high');
    assert.equal(box.env.ANTHROPIC_AUTH_TOKEN, 'token-of-the-provider');
    assert.equal(box.env.ANTHROPIC_API_KEY, '', 'Anthropic\'s key is set empty, never sent elsewhere');
    assert.equal(box.env.CLAUDE_CODE_OAUTH_TOKEN, '');
    assert.equal(box.env.ANTHROPIC_BASE_URL, 'https://models.example.com');
    assert.deepEqual(SLOTS.map(slot => box.env[slot]), SLOTS.map(() => 'example/big-1'), 'no slot asks the API for a model of Anthropic\'s');
    assert.equal(box.env.CLAUDE_CODE_MAX_RETRIES, '2', 'the CLI\'s settings go in as the runner was given them');
    assert.equal(box.env.CLAUDE_CODE_MAX_CONTEXT_TOKENS, undefined, 'a window only where the operator named one');
    assert.ok(!box.args.some(arg => arg.includes('token-of-the-provider')), 'no token on a command line');
    assert.ok(!box.brief.includes('WebSearch'));

    // by the operator's prices: 1000 tokens in at 1, 200 from the cache at 0.5, 300 out at 4 a million
    const spent = events.find(e => e.type === 'spent');

    assert.equal(spent.cost, 0.0023);
    assert.equal(spent.currency, 'EUR');

    // the small one: its window, and the pictures it cannot see left alone
    const small = '0f0e0d0c-0b0a-4908-8706-050403020111';

    await runner.call(A.token, 'POST', '/build', { prompt: 'a guest book with this logo', ticket, protocol: 2, run: small, model: 'small', effort: 'low',
      attachments: [{ id: 'a'.repeat(32), name: 'logo.png', type: 'image/png', size: 2048 }] });

    const smallEvents = await followed(runner.port, A.token, small);
    const smallBox = given(small);

    assert.equal(smallBox.model, 'example/small-1');
    assert.equal(smallBox.effort, 'low');
    assert.deepEqual(SLOTS.map(slot => smallBox.env[slot]), SLOTS.map(() => 'example/small-1'));
    assert.equal(smallBox.env.CLAUDE_CODE_MAX_CONTEXT_TOKENS, '131072');
    assert.match(smallBox.brief, /You do not see pictures: never read a picture they attached with\nread_attachment/);
    assert.doesNotMatch(box.brief, /You do not see pictures/, 'a model that sees them is told nothing');

    // no prices: the tokens, and no cost - the CLI's sum for a model it does not know is a guess
    const smallSpent = smallEvents.find(e => e.type === 'spent');

    assert.equal(smallSpent.inputTokens, 1200);
    assert.equal(smallSpent.cost, undefined);
  } finally {
    runner.stop();
  }
});

test('a run waits while the API is over its rate, and ends at once where the API refused the credential', { skip }, async () => {
  const runner = await start({ AGENT_TOKEN: A.token, AGENT_MCP_URL: A.mcp, AGENT_PUBLIC_ORIGIN: A.origin, ...OTHER });

  try {
    const run = '0f0e0d0c-0b0a-4908-8706-050403020112';

    await runner.call(A.token, 'POST', '/build', { prompt: 'RATELIMITED a guest book', ticket, protocol: 2, run });

    const events = await followed(runner.port, A.token, run);
    const types = events.map(e => e.type);
    const waiting = events.find(e => e.type === 'waiting');

    assert.equal(waiting?.reason, 'rate-limited', 'the platform is told why the run waits');
    assert.ok(Date.parse(waiting.until) > Date.parse(waiting.at), 'and until when');
    assert.equal(waiting.detail, 'rate_limit (429), attempt 1 of 2');
    assert.ok(types.lastIndexOf('started') > types.indexOf('waiting'), 'and that it goes on');
    assert.equal(events.at(-1).ending, 'completed');

    const refused = '0f0e0d0c-0b0a-4908-8706-050403020113';
    const began = Date.now();

    await runner.call(A.token, 'POST', '/build', { prompt: 'REFUSED a guest book', ticket, protocol: 2, run: refused });

    const ended = (await followed(runner.port, A.token, refused)).at(-1);

    assert.equal(ended.ending, 'sign-in-failed');
    assert.equal(ended.detail, 'API Error: 401 - Example AI refused the credential, or does not know the model example/big-1');
    assert.ok(Date.now() - began < 15000, 'without the minutes of the CLI\'s tries');
  } finally {
    runner.stop();
  }
});

test('a runner whose provider is configured wrongly does not start, and says why', { skip }, async () => {
  for (const [env, said] of [
    [{ AGENT_MODELS: 'large' }, /AGENT_MODELS is not JSON/],
    [{ AGENT_MODELS: '{"large": {"id": "example/large-2", "efforts": ["low"]}}' }, /says efforts/],
    [{ AGENT_EFFORTS: 'low,extreme' }, /AGENT_EFFORTS/],
    [{ ANTHROPIC_BASE_URL: 'inference' }, /ANTHROPIC_BASE_URL is no address/]
  ]) {
    const { ended } = await start(env);

    assert.equal(ended?.code, 1, `${JSON.stringify(env)} stops it`);
    assert.match(ended.output, said);
  }
});
