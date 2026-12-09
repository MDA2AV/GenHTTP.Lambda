import type { ChangeResult, ChangeState } from '../api';
import type { Tone } from '../components/AgentRun';

/*
 * How a change ended, read off the facts the platform recorded about the run
 * - which version it saved, which went online, whether it compiles - rather
 * than off what the model said, because a model says it deployed things it
 * never deployed.
 *
 * The workspace on /build and the editor's Change section both say it; they
 * classify a run here, once, and each says the kind in its own words and
 * tone: the editor names versions and drafts, the workspace says what
 * happened to the change. Only the types are imported, so the classifier
 * runs under `node --test` as it is (outcome.test.ts).
 */

/** What cut a run short: its time, its steps, or an error. */
export type CutShort = 'timeout' | 'turns' | 'failed';

/** What a change came to. */
export type OutcomeKind =
  /** The owner stopped it; what it had saved by then is kept. */
  | 'stopped'
  /** There is nothing to read of how it ended. */
  | 'failed'
  /** The agent could not sign in, so nothing ran. */
  | 'unauthorised'
  /** The agent never said how it ended. */
  | 'lost'
  /** It asks something first - its question is the answer for now, the next message the reply. */
  | 'asked'
  /** It left the change in a draft, which works. */
  | 'draft'
  /** It left the change in a draft, which does not compile. */
  | 'draftBroken'
  /** It put a version back online that was there before, saving nothing new. */
  | 'earlier'
  /** It saved a version and put it online. */
  | 'online'
  /** It saved a version that does not compile. */
  | 'broken'
  /** It saved a version, as asked to, without putting it online. */
  | 'ready'
  /** It saved a version, but did not put it online as it was asked to - or as nobody knows it was asked. */
  | 'saved'
  /** A question answered, or a setting changed: what the agent said is the whole answer. */
  | 'answered'
  /** It would not make the change; what it said is why. */
  | 'declined'
  /** Cut short after it had done something, though nothing was saved. */
  | 'cutShort'
  /** Out of time or steps before it changed anything. */
  | 'ranOut'
  /** An error before it changed anything. */
  | 'brokeOff'
  /** It ended having changed nothing. */
  | 'unchanged'
  /** Nothing came of it, for a reason only the platform's English says. */
  | 'error';

export interface ChangeOutcome {
  kind: OutcomeKind;
  /** What cut it short, wherever it was: said after the rest, or as all there is. */
  cut: CutShort | null;
}

/** How a page says an outcome: the line, its tone, and the notes under it. */
export interface Verdict {
  tone: Tone;
  /** Left out where what the agent said is all there is to say. */
  headline: string | null;
  notes: string[];
}

/** A run as both pages keep one: the editor's change, the workspace's turn - whose deploy nobody kept. */
export interface ChangeRun {
  state: ChangeState;
  /** Whether it was asked to put the change online, where that is known. */
  deploy?: boolean;
  result?: ChangeResult | null;
}

/**
 * What a finished change came to. A version saved but not online is called
 * ready only where the run is known to have been asked not to put it online.
 */
export function classifyChangeOutcome(run: ChangeRun): ChangeOutcome {
  const result = run.result;

  if (run.state === 'cancelled') {
    return { kind: 'stopped', cut: null };
  }

  if (!result) {
    return { kind: 'failed', cut: null };
  }

  if (result.reason === 'unauthorised' || result.reason === 'lost') {
    return { kind: result.reason, cut: null };
  }

  // a question back: what it asks is all there is to say, until it is
  // answered - and without one, what it did is
  if (result.asked && result.question) {
    return { kind: 'asked', cut: null };
  }

  const cut = result.reason === 'timeout' || result.reason === 'turns' || result.reason === 'failed' ? result.reason : null;
  const version = result.version ?? null;

  if (result.ok) {
    // left in a draft rather than put online: asked to, or not done by the end
    if (version == null && result.feature) {
      return { kind: result.compiles === false ? 'draftBroken' : 'draft', cut };
    }

    // an earlier version put back online, which saves nothing new
    if (version == null && result.online != null) {
      return { kind: 'earlier', cut };
    }

    if (version != null) {
      if (result.online != null) {
        return { kind: 'online', cut };
      }

      if (result.compiles === false) {
        return { kind: 'broken', cut };
      }

      return { kind: run.deploy === false ? 'ready' : 'saved', cut };
    }
  }

  // a question answered, or a setting changed - only where the records say
  // so, never on the agent's word that something was done
  if (result.answered || (result.ok && cut == null)) {
    return { kind: 'answered', cut: null };
  }

  if (result.declined) {
    return { kind: 'declined', cut: null };
  }

  if (result.ok) {
    return { kind: 'cutShort', cut };
  }

  // nothing came of it
  if (cut === 'timeout' || cut === 'turns') {
    return { kind: 'ranOut', cut };
  }

  if (cut === 'failed') {
    return { kind: 'brokeOff', cut };
  }

  return { kind: result.unchanged ? 'unchanged' : 'error', cut: null };
}
