import type { ChangeOutcome } from '@genhttp-lambda/kit/agent/outcome';
import type { ChangeResult } from '@genhttp-lambda/kit/api';

/** The words a change that ended is said in: the Change section's toast, and its draft that does not work yet. */
export interface FinishedWords {
  online: (version: number) => string;
  saved: (version: number) => string;
  feature: (name: string) => string;
  featureBroken: (name: string) => string;
  unchanged: string;
  failed: string;
  stopped: string;
  answered: string;
  asked: string;
}

/** What the toast says when a change this page watched ends, and whether in red. */
export interface FinishedToast {
  text: string;
  tone: 'success' | 'error';
}

/**
 * The line said once when a change ends, wherever the owner is in the
 * editor: the kind the kit reads off the run's records
 * (`classifyChangeOutcome`), in a sentence short enough for a toast - the
 * Change section says the rest.
 *
 * Read off the same kinds as the section's verdict, so the two never
 * disagree on what a run came to: a question answered, perhaps with a
 * setting switched on for it, is an answer here as it is there - not a
 * change that could not be completed.
 *
 * It takes the kind rather than the run, and imports nothing but types, so
 * Node runs it and its test as they are (finishedToast.test.ts).
 */
export function finishedToast({ kind }: ChangeOutcome, result: ChangeResult | null | undefined, words: FinishedWords): FinishedToast {

  const good = (text: string): FinishedToast => ({ text, tone: 'success' });
  const bad = (text: string): FinishedToast => ({ text, tone: 'error' });

  // the name it was given, or - never said - the start of its key
  const draft = result?.featureName ?? result?.feature?.slice(0, 8) ?? '';

  switch (kind) {
    case 'stopped':
      return good(words.stopped);
    case 'asked':
      return good(words.asked);
    case 'answered':
      return good(words.answered);
    case 'draft':
      return good(words.feature(draft));
    case 'draftBroken':
      return bad(words.featureBroken(draft));
    case 'earlier':
    case 'online':
      return good(words.online(result?.online ?? 0));
    case 'broken':
      return bad(words.saved(result?.version ?? 0));
    case 'ready':
    case 'saved':
      return good(words.saved(result?.version ?? 0));
    case 'unchanged':
      return good(words.unchanged);
    // a refusal is said as what the records say came of it, as the section does
    case 'declined':
      return result?.unchanged ? good(words.unchanged) : bad(words.failed);
    case 'failed':
    case 'unauthorised':
    case 'lost':
    case 'cutShort':
    case 'ranOut':
    case 'brokeOff':
    case 'error':
      return bad(words.failed);
  }
}
