import assert from 'node:assert/strict';
import test from 'node:test';

import type { ChangeResult, ChangeState } from '@genhttp-lambda/kit/api';
// by path: Node runs this as it is, without the bundler's names for the kit
import { classifyChangeOutcome } from '../../../../../Kit/src/agent/outcome.ts';
import { finishedToast, type FinishedToast, type FinishedWords } from './finishedToast.ts';

/*
 * What the editor says when a change ends, a run at a time - each as the
 * platform's records describe one (AgentOutcome.ChangeResultAsync): a run
 * that acted is ok unless it declined, one that did not is unchanged, and it
 * answered where it completed, wrote nothing and said something. Node runs
 * it without a build (CI's "Test the kit").
 */

const words: FinishedWords = {
  online: (version) => `online ${version}`,
  saved: (version) => `saved ${version}`,
  feature: (name) => `draft ${name}`,
  featureBroken: (name) => `broken draft ${name}`,
  unchanged: 'unchanged',
  failed: 'failed',
  stopped: 'stopped',
  answered: 'answered',
  asked: 'asked',
};

const good = (text: string): FinishedToast => ({ text, tone: 'success' });
const bad = (text: string): FinishedToast => ({ text, tone: 'error' });

const cases: [string, ChangeState, ChangeResult | null, FinishedToast][] = [
  // the bug this was written for: an answer with a setting switched on for it was said as a failure
  ['a question answered, with a setting switched on for it', 'done',
    { ok: true, answered: true, settings: ['secrets'], summary: 'It can keep a key now.' }, good('answered')],
  ['a question answered, nothing switched on', 'done',
    { ok: false, unchanged: true, answered: true, summary: 'It keeps no records.' }, good('answered')],
  ['a question back after saving a version', 'done',
    { ok: true, version: 2, online: 2, asked: true, question: 'Which colour?' }, good('asked')],
  ['a version put online', 'done', { ok: true, version: 3, online: 3, compiles: true }, good('online 3')],
  ['a version saved that does not compile', 'done', { ok: true, version: 3, compiles: false }, bad('saved 3')],
  ['a draft that works', 'done', { ok: true, feature: 'k3y0fadraft', featureName: 'Dark mode', compiles: true }, good('draft Dark mode')],
  ['a draft that does not compile', 'done', { ok: true, feature: 'k3y0fadraft', compiles: false }, bad('broken draft k3y0fadr')],
  ['nothing changed', 'done', { ok: false, unchanged: true }, good('unchanged')],
  ['stopped by the owner after saving', 'cancelled', { ok: true, version: 4, reason: 'cancelled' }, good('stopped')],
  // what the Change section says too: it cannot tell whether the agent was done
  ['contact lost after a version went online', 'done', { ok: true, version: 2, online: 2, reason: 'lost' }, bad('failed')],
  ['out of time before it changed anything', 'failed', { ok: false, unchanged: true, reason: 'timeout' }, bad('failed')],
  ['nothing to read of how it ended', 'failed', null, bad('failed')],
];

for (const [name, state, result, expected] of cases) {
  test(name, () => {
    assert.deepEqual(finishedToast(classifyChangeOutcome({ state, result }), result, words), expected);
  });
}
