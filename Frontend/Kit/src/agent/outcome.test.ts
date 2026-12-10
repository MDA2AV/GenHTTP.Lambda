import assert from 'node:assert/strict';
import test from 'node:test';

import type { ChangeResult } from '../api';
import { classifyChangeOutcome, type ChangeOutcome, type ChangeRun } from './outcome.ts';

/*
 * How a change is classified, a run at a time - each as the platform's
 * records describe one (AgentOutcome.ChangeResultAsync): a run that acted is
 * ok unless it declined, one that did not is unchanged, and a feature or a
 * version is there only where it wrote. Node runs it as it is, without a
 * build (CI's "Test the kit").
 */

const done = (result: ChangeResult, deploy?: boolean): ChangeRun => ({ state: 'done', deploy, result });
const failed = (result: ChangeResult): ChangeRun => ({ state: 'failed', result });

const cases: [string, ChangeRun, ChangeOutcome][] = [
  ['stopped by the owner, whatever it saved', { state: 'cancelled', result: { ok: true, version: 4, reason: 'cancelled' } }, { kind: 'stopped', cut: null }],
  ['stopped before anything was said', { state: 'cancelled' }, { kind: 'stopped', cut: null }],
  ['ended without a result', { state: 'failed', result: null }, { kind: 'failed', cut: null }],
  ['could not sign in', failed({ ok: false, unchanged: true, reason: 'unauthorised', error: 'e' }), { kind: 'unauthorised', cut: null }],
  ['never said how it ended', failed({ ok: true, version: 3, reason: 'lost' }), { kind: 'lost', cut: null }],
  ['asks something first', done({ ok: false, unchanged: true, asked: true, question: 'Which colour?', summary: 'Which colour?' }), { kind: 'asked', cut: null }],
  ['asks after saving a draft', done({ ok: true, feature: 'f1', asked: true, question: 'Which colour?', summary: 'Which colour?' }), { kind: 'asked', cut: null }],
  ['says it asks, but has no question', done({ ok: true, feature: 'f1', asked: true }), { kind: 'draft', cut: null }],

  ['left a draft that works', done({ ok: true, feature: 'f1', featureName: 'Dark mode', compiles: true, preview: true }, false), { kind: 'draft', cut: null }],
  ['left a draft that does not compile', done({ ok: true, feature: 'f1', compiles: false }, true), { kind: 'draftBroken', cut: null }],
  ['left a draft, out of time', failed({ ok: true, feature: 'f1', reason: 'timeout' }), { kind: 'draft', cut: 'timeout' }],
  ['put an earlier version back', done({ ok: true, online: 2, deployed: true }), { kind: 'earlier', cut: null }],

  ['saved and put online', done({ ok: true, version: 5, online: 5, compiles: true }, true), { kind: 'online', cut: null }],
  ['saved and put online, out of steps', failed({ ok: true, version: 5, online: 5, reason: 'turns' }), { kind: 'online', cut: 'turns' }],
  ['saved a version that does not compile', done({ ok: true, version: 5, compiles: false }, true), { kind: 'broken', cut: null }],
  ['saved, as asked, without putting it online', done({ ok: true, version: 5, compiles: true }, false), { kind: 'ready', cut: null }],
  ['saved, but not online as asked', done({ ok: true, version: 5, compiles: true }, true), { kind: 'saved', cut: null }],
  ['saved, nobody knows what was asked', done({ ok: true, version: 5, compiles: true }), { kind: 'saved', cut: null }],
  ['saved, broke off with an error', failed({ ok: true, version: 5, reason: 'failed' }), { kind: 'saved', cut: 'failed' }],

  ['answered a question', done({ ok: false, unchanged: true, answered: true, summary: 'It is.' }), { kind: 'answered', cut: null }],
  ['changed a setting', done({ ok: true, answered: true, settings: ['analytics'], summary: 'Done.' }), { kind: 'answered', cut: null }],
  ['acted, saved nothing, said nothing more', done({ ok: true, settings: ['discarded'], summary: 'Discarded.' }), { kind: 'answered', cut: null }],
  ['declined', done({ ok: false, unchanged: true, declined: true, reason: 'declined', summary: 'No.', error: 'No.' }), { kind: 'declined', cut: null }],

  ['acted, saved nothing, then ran out of time', failed({ ok: true, settings: ['database'], reason: 'timeout' }), { kind: 'cutShort', cut: 'timeout' }],
  ['acted, saved nothing, then broke off', failed({ ok: true, settings: ['database'], reason: 'failed' }), { kind: 'cutShort', cut: 'failed' }],
  ['ran out of time before changing anything', failed({ ok: false, unchanged: true, reason: 'timeout', error: 'e' }), { kind: 'ranOut', cut: 'timeout' }],
  ['ran out of steps before changing anything', failed({ ok: false, unchanged: true, reason: 'turns', error: 'e' }), { kind: 'ranOut', cut: 'turns' }],
  ['broke off before changing anything', failed({ ok: false, unchanged: true, reason: 'failed', error: 'e' }), { kind: 'brokeOff', cut: 'failed' }],
  ['changed nothing and said why', done({ ok: false, unchanged: true, summary: 'All fine as it is.' }), { kind: 'unchanged', cut: null }],
  ['changed nothing and said nothing', done({ ok: false, unchanged: true, reason: 'nothing', error: 'e' }), { kind: 'unchanged', cut: null }],
  ['nothing came of it, for another reason', failed({ ok: false, error: 'Broken.' }), { kind: 'error', cut: null }],
];

for (const [name, run, expected] of cases) {
  test(name, () => {
    assert.deepEqual(classifyChangeOutcome(run), expected);
  });
}
