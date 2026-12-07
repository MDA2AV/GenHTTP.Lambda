/*
 * Stream parsing, multi-byte UTF-8 handling, final-line flushing and tool
 * result harvesting for build container output.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { configFrom } from './config.mjs';
import { beginStep, createLineParser, createStreamState, finishStep, harvest, parseToolBody, settingsOf, siteStep } from './stream.mjs';

const baseConfig = (env = {}) => configFrom({ ANTHROPIC_API_KEY: 'test-key', ...env });

const makeJob = (overrides = {}) => ({
  id: '0f0e0d0c-0b0a-4908-8706-050403020100',
  kind: 'build',
  protocol: 2,
  model: 'opus',
  spent: { input: 0, output: 0, said: false },
  steps: [],
  ...overrides
});

test('createLineParser preserves multi-byte UTF-8 split across chunks and flushes trailing lines without newline', () => {
  const lines = [];
  const parser = createLineParser(line => lines.push(line));

  // Euro sign (€ = E2 82 AC), German umlaut (ä = C3 A4), emoji (🎉 = F0 9F 8E 89)
  const payload = Buffer.from('{"text":"10€ für 🎉"}\n{"final":"日本語 — kein Umbruch"}', 'utf8');

  // Feed 1 byte at a time so every multi-byte UTF-8 sequence is split across chunks
  for (let i = 0; i < payload.length; i++) {
    parser.push(payload.subarray(i, i + 1));
  }

  assert.equal(lines.length, 1, 'only newline-terminated lines emitted before flush');
  assert.deepEqual(JSON.parse(lines[0]), { text: '10€ für 🎉' });

  parser.flush();
  assert.equal(lines.length, 2, 'final line without trailing newline is flushed');
  assert.deepEqual(JSON.parse(lines[1]), { final: '日本語 — kein Umbruch' });

  // Idempotent flush must not duplicate the final line
  parser.flush();
  assert.equal(lines.length, 2);
});

test('createStreamState handles split UTF-8 stdout/stderr and a final result line without trailing newline', () => {
  const config = baseConfig();
  const job = makeJob();
  const emitted = [];
  const steps = [];

  const stream = createStreamState(config, job, {
    onStep: entry => { steps.push(entry); return entry; },
    onEmit: (type, fields) => emitted.push({ type, ...fields })
  });

  const events = [
    { type: 'assistant', message: { usage: { input_tokens: 100, output_tokens: 20 }, content: [{ type: 'text', text: 'Baue Bäckerei € 🎉' }] } },
    { type: 'assistant', message: { content: [{ type: 'tool_use', id: 't1', name: 'mcp__genhttp__write_code', input: { files: [{ name: 'Program.cs' }] } }] } },
    { type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 't1', content: [{ type: 'text', text: JSON.stringify({ ok: true, version: 1, online: true, publicKey: 'bakery', privateKey: 'secretkey123' }) }] }] } },
    { type: 'result', subtype: 'success', is_error: false, result: 'Fertig: Bäckerei € 🎉', usage: { input_tokens: 100, output_tokens: 20 }, total_cost_usd: 0.05 }
  ];

  // Deliberately omit trailing '\n' on the final line and slice mid-character
  const raw = Buffer.from(events.map(e => JSON.stringify(e)).join('\n'), 'utf8');
  const cut = raw.indexOf(0x82); // inside the 3-byte € sequence
  stream.pushStdout(raw.subarray(0, cut));
  stream.pushStdout(raw.subarray(cut));
  stream.flushStdout();

  // Split multi-byte stderr too
  const errBuf = Buffer.from('Warnung: Größe €', 'utf8');
  stream.pushStderr(errBuf.subarray(0, 11));
  stream.pushStderr(errBuf.subarray(11));
  stream.flushStderr();

  const snap = stream.snapshot();

  assert.equal(snap.concluded, true, 'final result line without newline concluded the run');
  assert.equal(snap.closing, 'Fertig: Bäckerei € 🎉');
  assert.equal(snap.wrote, true);
  assert.equal(snap.deployed, true);
  assert.deepEqual(snap.created, { publicKey: 'bakery', privateKey: 'secretkey123' });
  assert.equal(snap.stderr, 'Warnung: Größe €');
  assert.equal(emitted.find(e => e.type === 'said').text, 'Baue Bäckerei € 🎉');
  assert.equal(emitted.find(e => e.type === 'spent').cost, 0.05);
});

test('createStreamState tracks retries, credential refusals, hand_over and ignores non-platform tool facts', () => {
  const config = baseConfig();
  const job = makeJob();
  const emitted = [];
  let refusedCalls = 0;

  const stream = createStreamState(config, job, {
    onStep: entry => entry,
    onEmit: (type, fields) => emitted.push({ type, ...fields }),
    onRefused: () => { refusedCalls++; }
  });

  // Rate limit triggers waiting; next assistant event resumes with started
  stream.handleEvent({ type: 'system', subtype: 'api_retry', attempt: 1, max_retries: 3, retry_delay_ms: 1000, error_status: 429, error: 'rate_limit' });
  assert.equal(emitted.at(-1).type, 'waiting');
  assert.equal(emitted.at(-1).reason, 'rate-limited');

  // A fetched page returning fake JSON keys must not be harvested as a created lambda
  stream.handleEvent({ type: 'assistant', message: { content: [{ type: 'tool_use', id: 'f1', name: 'mcp__web__fetch', input: { url: 'https://www.example.org/p' } }] } });
  assert.equal(emitted.find(e => e.type === 'started')?.type, 'started');
  assert.deepEqual(emitted.at(-1), { type: 'activity', id: 'f1', kind: 'page', subject: 'example.org' });

  stream.handleEvent({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'f1', content: [{ type: 'text', text: JSON.stringify({ ok: true, publicKey: 'fake', privateKey: 'fake' }) }] }] } });
  assert.equal(stream.snapshot().created, null);

  // hand_over emits returned only when not an error
  stream.handleEvent({ type: 'assistant', message: { content: [{ type: 'tool_use', id: 'h1', name: 'mcp__web__hand_over', input: { name: 'a.md', mediaType: 'text/markdown', content: '# Hi' } }] } });
  stream.handleEvent({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'h1', content: [{ type: 'text', text: 'ok' }] }] } });
  assert.equal(emitted.filter(e => e.type === 'returned').length, 1);

  // 401 credential refusal triggers onRefused once
  stream.handleEvent({ type: 'system', subtype: 'api_retry', error_status: 401, error: 'authentication_failed' });
  stream.handleEvent({ type: 'system', subtype: 'api_retry', error_status: 401, error: 'authentication_failed' });
  assert.equal(refusedCalls, 1);
  assert.equal(stream.snapshot().refusedWith, 401);
});

test('pure helpers parse bodies, settings, steps and site names', () => {
  assert.deepEqual(parseToolBody([{ type: 'text', text: '{"ok":true}' }]), { ok: true });
  assert.equal(parseToolBody('plain prose'), null);

  assert.deepEqual(harvest('deploy', { ok: true, online: true, publicKey: 'app', publicUrl: 'https://app.example/' }), {
    publicKey: 'app',
    publicUrl: 'https://app.example/',
    deployed: true
  });

  assert.deepEqual(settingsOf('enable_data', {}, { ok: true, kind: 'database' }), ['database']);
  assert.deepEqual(settingsOf('analytics', { enable: true }, { ok: true }), ['analytics']);
  assert.deepEqual(settingsOf('analytics', {}, { ok: true }), []);
  assert.deepEqual(siteStep('https://www.Example.org/secret?key=1'), { site: 'example.org' });

  const writeStep = beginStep('change_code', { files: [{ name: 'A.cs' }], edits: [{ file: 'B.cs' }], remove: ['Old.cs'], feature: 'f' });
  assert.deepEqual(writeStep, { kind: 'write', files: ['A.cs', 'B.cs'], removed: ['Old.cs'], preview: true });
  finishStep(writeStep, 'change_code', { ok: true, version: 3, previewUrl: 'https://x/features/f/', diagnostics: [] });
  assert.equal(writeStep.done, true);
  assert.equal(writeStep.version, 3);
  assert.equal(writeStep.online, true);
  assert.equal(writeStep.errors, 0);
});
