import { classifyChangeOutcome, type Verdict } from '@genhttp-lambda/kit/agent/outcome';
import type { ChangeJob } from '@genhttp-lambda/kit/api';
import type { Words } from './words';

/**
 * What a finished change comes to, in a line and a note: the kind the kit
 * reads off the facts the agent collected from the tools (agent/outcome) -
 * which version was saved, which went online, whether it compiles - in this
 * section's words, which name the versions and the draft.
 *
 * active is the version online now; feature the name of the draft the change
 * was left in, where it left one.
 */
export function verdict(job: ChangeJob, active: number | undefined, feature: string | null, said: Words): Verdict {
  const { kind, cut } = classifyChangeOutcome(job);
  const words = said.results;
  const result = job.result;
  const version = result?.version ?? 0;

  // cut short after it had saved something: what is there is as far as it got
  const cutNotes = cut === 'timeout' ? [words.timedOut] : cut === 'turns' ? [words.usedUp] : cut === 'failed' ? [words.brokeOff] : [];

  // asked to put it online, and left in a draft all the same
  const merged = job.deploy ? [words.notMerged] : [];
  const still = active != null ? words.stillOnline(active) : words.nothingOnline;

  const unchanged: Verdict = { tone: 'quiet', headline: words.unchanged, notes: result?.summary ? [] : [words.nothing] };
  const failed: Verdict = { tone: 'bad', headline: words.failed, notes: result?.error ? [result.error] : [] };

  switch (kind) {
    case 'stopped':
      return {
        tone: 'quiet',
        headline: words.stopped,
        notes: result?.version != null ? [words.stoppedSaved(result.version)] : feature != null ? [words.stoppedFeature(feature)] : [],
      };
    case 'failed':
      return { tone: 'bad', headline: words.failed, notes: [] };
    case 'unauthorised':
      return { tone: 'bad', headline: words.failed, notes: [words.unauthorised] };
    case 'lost':
      return { tone: 'bad', headline: words.failed, notes: [words.lost] };
    case 'asked':
      return { tone: 'answer', headline: words.asked, notes: [words.answerBelow] };
    case 'draft':
      return { tone: 'ready', headline: words.feature(feature ?? ''), notes: [result?.preview ? words.tryIt : words.previewOffline, ...merged, ...cutNotes] };
    case 'draftBroken':
      return { tone: 'warn', headline: words.featureBroken(feature ?? ''), notes: [words.previewStill, ...merged, ...cutNotes] };
    case 'earlier':
    case 'online':
      return { tone: 'good', headline: words.online(result?.online ?? 0), notes: cutNotes };
    case 'broken':
      return { tone: 'warn', headline: words.broken(version), notes: [still, ...cutNotes] };
    case 'ready':
      return { tone: 'ready', headline: words.ready(version), notes: [...(result?.compiles ? [words.readyNote] : []), ...cutNotes] };
    case 'saved':
      return { tone: 'warn', headline: words.saved(version), notes: [words.notOnline, still, ...cutNotes] };
    case 'answered':
      return { tone: 'answer', headline: null, notes: [] };
    case 'cutShort':
      return { tone: 'warn', headline: cutNotes[0], notes: [] };
    case 'ranOut':
      return { tone: 'warn', headline: words.unchanged, notes: [cut === 'timeout' ? words.timeout : words.turns] };
    // a refusal, or an error before it saved anything, is said as what the
    // records say came of it: nothing, as a rule
    case 'declined':
    case 'brokeOff':
      return result?.unchanged ? unchanged : failed;
    case 'unchanged':
      return unchanged;
    case 'error':
      return failed;
  }
}
