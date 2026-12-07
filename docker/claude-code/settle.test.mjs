/*
 * Post-run settlement rules for fresh builds and changes across both protocols.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { settleRun } from './settle.mjs';

const baseJob = (overrides = {}) => ({
  id: '0f0e0d0c-0b0a-4908-8706-050403020100',
  host: { name: 'default', origin: 'https://example.com' },
  kind: 'build',
  protocol: 2,
  steps: [],
  ...overrides
});

const baseOutcome = (overrides = {}) => ({
  created: null,
  deployed: false,
  wrote: false,
  saved: null,
  online: null,
  compiles: undefined,
  feature: null,
  started: false,
  settings: [],
  summary: '',
  stderr: '',
  closing: '',
  concluded: true,
  ending: 'success',
  failure: '',
  refusedWith: null,
  code: 0,
  killed: false,
  expired: false,
  ...overrides
});

test('settleRun trims duplicate closing say step and completes a successful build', () => {
  const job = baseJob({
    steps: [{ kind: 'write' }, { kind: 'say', text: 'Built your app.' }]
  });

  settleRun(job, baseOutcome({
    wrote: true,
    deployed: true,
    created: { publicKey: 'demo', privateKey: 'priv1234', publicUrl: 'https://demo.example/' },
    summary: 'Built your app.',
    closing: 'Built your app.'
  }));

  assert.equal(job.state, 'done');
  assert.equal(job.ending, 'completed');
  assert.equal(job.message, 'Built your app.');
  assert.equal(job.steps.length, 1, 'duplicate closing say step removed');
  assert.equal(job.result.ok, true);
  assert.equal(job.result.url, 'https://demo.example/');
  assert.equal(job.result.editorUrl, 'https://example.com/editor/priv1234');
});

test('settleRun classifies declined, asked, sign-in-failed, timed-out and out-of-steps runs', () => {
  const declinedJob = baseJob();
  settleRun(declinedJob, baseOutcome({ closing: 'DECLINED: Not an application.' }));
  assert.equal(declinedJob.ending, 'declined');
  assert.equal(declinedJob.message, 'Not an application.');
  assert.equal(declinedJob.result.declined, true);

  const askedJob = baseJob();
  settleRun(askedJob, baseOutcome({ closing: 'Started.\nQUESTION: Which color?' }));
  assert.equal(askedJob.ending, 'asked');
  assert.equal(askedJob.message, 'Which color?');

  const authJob = baseJob();
  settleRun(authJob, baseOutcome({ concluded: false, refusedWith: 401, failure: 'API Error: 401 - refused' }));
  assert.equal(authJob.ending, 'sign-in-failed');
  assert.match(authJob.result.error, /could not sign in/);

  const timedOutJob = baseJob();
  settleRun(timedOutJob, baseOutcome({ concluded: false, expired: true }));
  assert.equal(timedOutJob.ending, 'timed-out');
  assert.equal(timedOutJob.detail, 'Its time was up.');

  const turnsJob = baseJob();
  settleRun(turnsJob, baseOutcome({ concluded: false, ending: 'error_max_turns' }));
  assert.equal(turnsJob.ending, 'out-of-steps');
});

test('settleRun settles change outcomes: question answered, setting changed, cancelled and failed', () => {
  const questionJob = baseJob({ kind: 'change' });
  settleRun(questionJob, baseOutcome({ closing: 'You had 42 visitors this week.' }));
  assert.equal(questionJob.state, 'done');
  assert.equal(questionJob.result.unchanged, true);
  assert.equal(questionJob.result.answered, true);

  const settingJob = baseJob({ kind: 'change' });
  settleRun(settingJob, baseOutcome({ settings: ['analytics'], feature: { key: 'unused', name: 'x' }, closing: 'Analytics enabled.' }));
  assert.equal(settingJob.state, 'done');
  assert.equal(settingJob.result.ok, true);
  assert.deepEqual(settingJob.result.settings, ['analytics']);
  assert.equal(settingJob.result.feature, undefined, 'feature omitted when nothing was written into it');

  const cancelledJob = baseJob({ kind: 'change', cancelled: true });
  settleRun(cancelledJob, baseOutcome({ concluded: false, wrote: true, feature: { key: 'feat1', name: 'Draft', preview: true } }));
  assert.equal(cancelledJob.state, 'cancelled');
  assert.equal(cancelledJob.ending, 'cancelled');
  assert.equal(cancelledJob.result.cancelled, true);
  assert.equal(cancelledJob.result.feature, 'feat1');

  const spawnFailJob = baseJob({ kind: 'change' });
  settleRun(spawnFailJob, baseOutcome({ concluded: false, failure: 'Failed to start build container: spawn docker ENOENT' }));
  assert.equal(spawnFailJob.state, 'failed');
  assert.equal(spawnFailJob.ending, 'failed');
  assert.match(spawnFailJob.detail, /ENOENT/);
  assert.match(spawnFailJob.result.detail, /ENOENT/);
});
