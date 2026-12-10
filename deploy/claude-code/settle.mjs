/*
 * Turning the facts collected during a run into its final state, result,
 * protocol 2 ending and closing message.
 *
 * Pure over the job and the collected facts, so every outcome (declined,
 * asked, sign-in-failed, timed-out, out-of-steps, cancelled, build without
 * code, change question/setting/feature/merge) can be tested directly.
 */

import { clip, unbounded, v2 } from './config.mjs';
import { asked, declined } from './prompts.mjs';

/**
 * Settles a finished run onto the job: trims duplicate closing/failure say
 * steps, classifies the ending for protocol 2, and populates state and result
 * for protocol 1 callers.
 */
export function settleRun(job, outcome) {
  const {
    created,
    deployed,
    wrote,
    saved,
    online,
    compiles,
    feature,
    started,
    settings,
    summary,
    stderr,
    concluded,
    ending,
    failure,
    refusedWith,
    code,
    killed,
    expired
  } = outcome;

  const free = unbounded(job);

  // the closing note is the result's summary; shown again as the last step
  // it would be said twice
  const last = job.steps[job.steps.length - 1];
  const closing = concluded ? outcome.closing : '';

  if (last?.kind === 'say' && closing && closing.includes(last.text.replace(/…$/, ''))) job.steps.pop();

  // the CLI writes an error as a message too, which is no line of the agent's
  const said = job.steps[job.steps.length - 1];

  if (failure && said?.kind === 'say' && failure.includes(said.text.replace(/…$/, ''))) job.steps.pop();

  /*
   * Why it wrote nothing matters. A build that cannot sign in dies in a
   * second or two having done nothing at all, and telling that person to
   * "try asking for something smaller" blames their prompt for this server's
   * expired credentials - which is what it did, to everybody who used the
   * page, for the twelve hours the token was stale.
   */
  // read from what the CLI said went wrong, never from the agent's words: an
  // answer about how an app's visitors log in is no failed sign-in
  const unauthorised = refusedWith !== null || ((!concluded || Boolean(failure))
    && /authenticat|oauth|401|revoked|invalid api key|credit balance/i.test(`${failure} ${stderr}`));

  // said in the closing note, which only a run that concluded has
  const refusal = declined(closing);

  // a question back, which only a job of protocol 2 is told it may ask
  const question = v2(job) ? asked(closing) : null;

  // how it ended, as a platform of protocol 2 is told - what came of it
  // is that platform's to read from its own records
  job.ending = job.cancelled ? 'cancelled'
    : refusal ? 'declined'
      : question ? 'asked'
        : unauthorised && !wrote ? 'sign-in-failed'
          : expired ? 'timed-out'
            : ending === 'error_max_turns' ? 'out-of-steps'
              : failure ? 'failed'
                : concluded ? 'completed' : 'failed';

  job.message = refusal ?? question ?? (concluded && closing ? clip(closing, 4000) : undefined);
  job.detail = failure ? clip(failure, 1000) : expired ? 'Its time was up.' : !concluded ? clip(stderr, 400) || undefined : undefined;

  if (job.kind === 'change') {
    // cut short by the clock, or by the number of steps it may take
    const cut = expired ? 'timeout' : ending === 'error_max_turns' ? 'turns' : undefined;

    settleChange(job, { wrote, saved, online, compiles, feature, started, settings, summary: refusal ?? closing, stderr, failure, unauthorised, cut, refusal });
    return;
  }

  settleBuild(job, { created, deployed, wrote, summary, stderr, failure, unauthorised, refusal, free, code, killed, expired });
}

/** How a fresh build ended, from what the tools answered. */
export function settleBuild(job, { created, deployed, wrote, summary, stderr, failure, unauthorised, refusal, free, code, killed, expired }) {
  /*
   * A request the agent would not build. Not a failure of the builder, and
   * not the visitor's fault in the way running out of time is: the sentence
   * is the agent's, in the language they asked in, and it is all they get.
   * A lambda it had already made before it saw what the request was stays
   * theirs, with its editor key, like any other.
   */
  if (refusal) {
    job.state = 'failed';
    job.result = {
      ok: false,
      declined: true,
      reason: 'declined',
      error: refusal,
      publicKey: created?.publicKey,
      privateKey: created?.privateKey
    };
    return;
  }

  /*
   * A fresh build that never wrote code is a failure however cheerfully it
   * ended. create_lambda seeds the starter template, so the address answers,
   * the deploy succeeds and everything looks right - and what is online is
   * "My Lambda / It works". That was reported as a success, with a link,
   * to somebody who had asked for a game.
   */
  if (!wrote) {
    job.state = 'failed';
    job.result = {
      ok: false,
      error: unauthorised
        ? 'The builder could not sign in, so nothing ran. That is this server’s credentials '
        + 'rather than anything about what you asked for.'
        : failure
          ? 'The builder stopped with an error before it wrote anything.'
          : 'It ran out of time before it wrote anything. Try asking for something smaller, or '
          + 'ask again - it gets further some runs than others.',
      detail: clip(failure || summary || stderr, 400),
      publicKey: created?.publicKey,
      privateKey: created?.privateKey
    };
    return;
  }

  if (!created?.publicKey) {
    job.state = 'failed';
    job.result = {
      ok: false,
      error: !free && (code === null || killed || expired)
        ? 'The build ran out of time.'
        : 'The build did not produce anything that could be put online.',
      detail: clip(summary || stderr, 600)
    };
    return;
  }

  job.state = 'done';
  job.result = {
    ok: true,
    // said plainly because it cannot be recovered: this key is the only way
    // back into what was just built
    keep: 'The editor link is the only way back in. There is no way to recover it.',
    deployed,
    publicKey: created.publicKey,
    privateKey: created.privateKey,
    // the old path still leads there, for a lambda whose address no answer
    // gave; both at the address people open the installation that asked at
    url: created.publicUrl ?? `${job.host.origin}/lambda/${created.publicKey}/`,
    editorUrl: `${job.host.origin}/editor/${created.privateKey}`,
    summary: clip(summary, 1200)
  };
}

/**
 * How a change ended, from what the tools said rather than what the model
 * said about them.
 *
 * The owner already has the lambda, so there are no links to hand over: what
 * matters is which version it made, whether that is the one online now, and -
 * when it is not - why; or which feature it left open to be tried. The words
 * are left to the control center, which says them in the owner's language;
 * the error strings here are for the log and for a client that has no words
 * of its own.
 */
export function settleChange(job, { wrote, saved, online, compiles, feature, started, settings, summary, stderr, failure, unauthorised, cut, refusal }) {
  const facts = {
    version: saved ?? undefined,
    online: online ?? undefined,
    deployed: online != null,
    compiles,
    before: job.before ?? undefined,
    feature: feature?.key,
    featureName: feature?.name,
    preview: feature ? feature.preview === true : undefined,
    settings: settings.length > 0 ? settings : undefined
  };

  // an earlier version put back online, or a setting changed, is something
  // done for the owner although no code was written
  const acted = wrote || online != null || settings.length > 0;

  if (job.cancelled) {
    job.state = 'cancelled';
    job.result = { ok: false, cancelled: true, ...facts };
    return;
  }

  if (unauthorised && !wrote) {
    job.state = 'failed';
    job.result = {
      ok: false,
      reason: 'unauthorised',
      error: 'The agent could not sign in, so nothing ran. That is this server’s credentials '
        + 'rather than anything about what you asked for.',
      detail: clip(summary || stderr, 400)
    };
    return;
  }

  if (!acted) {
    // an agent that looked and decided the change could not or should not be
    // made has done its job, and said why; one that was stopped has not. One
    // that declined the request outright has said why as well, and is told
    // apart so that the log and the page can tell it apart too. One that never
    // started a feature was asked a question, and answered it
    job.state = cut || !summary ? 'failed' : 'done';
    job.result = {
      ok: false,
      unchanged: true,
      answered: summary && !cut && !refusal && !started ? true : undefined,
      declined: refusal ? true : undefined,
      reason: refusal ? 'declined' : cut ?? (summary ? undefined : 'nothing'),
      error: cut === 'timeout'
        ? 'It ran out of time before it changed anything.'
        : cut === 'turns'
          ? 'It used up its steps before it changed anything.'
          : failure
            ? 'It stopped with an error before it changed anything.'
            : 'Nothing was changed.',
      summary: summary ? clip(summary, 1200) : undefined,
      detail: summary ? undefined : clip(failure || stderr, 400) || undefined
    };
    return;
  }

  job.state = 'done';
  job.result = {
    ok: true,
    ...facts,
    // a feature it started and wrote nothing into is no draft to try: what
    // it did was a setting, or putting an earlier version back
    ...(wrote ? {} : { feature: undefined, featureName: undefined, preview: undefined }),
    reason: cut,
    summary: summary ? clip(summary, 1200) : undefined
  };
}
