/*
 * Reading what the build container prints: line framing, UTF-8 decoding,
 * stream-json event handling, tool result harvesting and step tracking.
 *
 * Kept free of docker and HTTP so multi-byte splits, trailing lines without
 * a newline, tool results and retry handling can be tested directly.
 */

import { StringDecoder } from 'node:string_decoder';

import { FETCH_TOOL, HAND_OVER_TOOL, SEARCH_TOOL, allowedOf, clip, modelOf } from './config.mjs';
import { costOf, retryOf } from './provider.mjs';
import { handedOver } from './prompts.mjs';

/**
 * Decodes UTF-8 chunks incrementally and delivers each non-empty trimmed line.
 *
 * Uses StringDecoder so multi-byte characters split across chunk boundaries
 * stay intact, and flushes any final line that arrived without a trailing
 * newline when the stream ends.
 *
 * @param {(line: string) => void} onLine
 */
export function createLineParser(onLine) {
  const decoder = new StringDecoder('utf8');
  let buffer = '';

  function push(chunk) {
    buffer += typeof chunk === 'string' ? chunk : decoder.write(chunk);

    let cut;

    while ((cut = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, cut).trim();
      buffer = buffer.slice(cut + 1);

      if (line !== '') onLine(line);
    }
  }

  function flush() {
    buffer += decoder.end();

    const line = buffer.trim();
    buffer = '';

    if (line !== '') onLine(line);
  }

  return { push, flush };
}

/** What kind of activity a tool of the agent's own is, as the contract names it. */
export const activityOf = name => (name === FETCH_TOOL ? 'page' : name === SEARCH_TOOL ? 'search' : 'other');

/** A tool's answer as the object it is, or nothing where it answered in prose. */
export function parseToolBody(content) {
  const texts = Array.isArray(content)
    ? content.filter(c => c.type === 'text').map(c => c.text)
    : [String(content ?? '')];

  for (const text of texts) {
    try {
      const body = JSON.parse(text);
      if (body && typeof body === 'object') return body;
    } catch { /* a refusal from the CLI itself is prose */ }
  }

  return null;
}

/**
 * A refusal of the platform's - a key nobody has, a name that is taken, an
 * argument that does not fit - which says why in a sentence rather than in an
 * object, as the answer of a step that went wrong.
 */
export function refusedToolBody(content) {
  const text = (Array.isArray(content) ? content.filter(c => c.type === 'text').map(c => c.text) : [String(content ?? '')])
    .join(' ')
    .trim();

  return text ? { ok: false, problem: text } : null;
}

/*
 * Whether a tool's answer says a version went online. online: true says it,
 * in the answers of a deploy and of a save or a merge with deploy: true -
 * only those, because read_lambda and read_logs say online about the lambda
 * as it is. onlineUntil was read as the signal before, and a lambda in
 * production has none, its tier keeping it online: its changes went online
 * and the page said they had not. It still counts, for a server from before online.
 */
const DEPLOYING = ['write_code', 'change_code', 'deploy', 'merge_feature'];

export const wentOnline = (tool, body) =>
  DEPLOYING.includes(tool) && body?.ok === true && (body.online === true || body.onlineUntil !== undefined);

/** Pulls the facts out of a tool result. */
export function harvest(tool, body) {
  if (!body) return null;

  const found = {};

  if (body.publicKey) found.publicKey = body.publicKey;
  if (body.privateKey) found.privateKey = body.privateKey;

  // where the lambda answers, as the platform says it - a subdomain of its
  // hosting domain, which the runner cannot work out from its own origin
  if (typeof body.publicUrl === 'string') found.publicUrl = body.publicUrl;

  /*
   * Asked of the deploy's answer, not of anything mentioning deployed: that
   * also matched read_lambda, and testing publicKey first - as this did -
   * meant the deploy was never examined at all, because its answer carries
   * a public key too. The change went online and the page said it had not.
   */
  if (wentOnline(tool, body)) found.deployed = true;

  return Object.keys(found).length > 0 ? found : null;
}

/**
 * The settings a tool's answer says were changed for the owner: a kind of
 * data switched on, visits counted, the code published, a request to connect
 * to other servers, a draft discarded. Read off the answers, as everything
 * else a change reports is; reading analytics or the source changes nothing.
 */
export function settingsOf(tool, input, body) {
  if (!body || body.ok !== true) return [];

  switch (tool) {
    case 'enable_data':
      return ['database', 'secrets', 'workspace'].includes(body.kind) ? [body.kind] : [];
    case 'analytics':
      return input?.enable === true ? ['analytics'] : [];
    case 'open_source':
      return body.published === true && (input?.license != null || input?.author != null) ? ['source'] : [];
    case 'request_connectivity':
      return input?.withdraw === true ? [] : ['connectivity'];
    case 'delete_feature':
      return body.deleted ? ['discarded'] : [];
    default:
      return [];
  }
}

export const errorsIn = diagnostics => diagnostics.filter(d => /error/i.test(String(d?.severity ?? ''))).length;

const names = list => (Array.isArray(list) ? list.map(f => String(f?.name ?? f ?? '')).filter(Boolean) : []);

/**
 * The site of an address the agent read, for its step: as people write it,
 * without www. - which is also what fits on a phone, where the line is cut.
 */
export function siteStep(address) {
  try {
    return { site: clip(new URL(String(address)).hostname.replace(/^www\./, ''), 253) };
  } catch {
    return {};
  }
}

/** What a tool call is about to do, as a step. */
export function beginStep(tool, input) {
  // the tools that work on the lambda or on one of its features say which
  const preview = typeof input?.feature === 'string' && input.feature !== '' ? { preview: true } : {};

  switch (tool) {
    case 'platform_guide': return { kind: 'guide' };
    case 'list_demos': return { kind: 'demos' };
    case 'read_lambda':
      return input?.file ? { kind: 'read', files: [String(input.file)], ...preview } : { kind: 'read', ...preview };
    case 'read_logs': return { kind: 'logs', ...preview };
    case 'create_lambda': return { kind: 'create' };
    case 'write_code': return { kind: 'write', files: names(input?.files), whole: true, ...preview };
    case 'change_code': {
      const files = new Set([
        ...names(input?.files),
        ...(Array.isArray(input?.edits) ? input.edits.map(e => String(e?.file ?? '')).filter(Boolean) : [])
      ]);
      const removed = Array.isArray(input?.remove) ? input.remove.map(String) : [];

      return { kind: 'write', files: [...files], ...(removed.length ? { removed } : {}), ...preview };
    }
    case 'check_code': return { kind: 'check' };
    case 'deploy':
      return Number.isInteger(input?.version) && !preview.preview
        ? { kind: 'deploy', version: input.version }
        : { kind: 'deploy', ...preview };
    case 'create_feature':
      return { kind: 'feature', ...(input?.name ? { feature: clip(String(input.name), 80) } : {}), preview: true };
    case 'update_feature':
      return Number.isInteger(input?.base) ? { kind: 'update', version: input.base, preview: true } : { kind: 'update', preview: true };
    case 'merge_feature': return { kind: 'merge', preview: true };
    case 'delete_feature': return { kind: 'discard', preview: true };
    case 'upload_file': return { kind: 'upload', path: String(input?.path ?? ''), ...preview };
    case 'delete_file': return { kind: 'delete', path: String(input?.path ?? ''), ...preview };
    case 'list_files': return { kind: 'list', ...preview };
    // which kind of data it switched on is what the pages name: records, keys
    // and passwords, or files
    case 'enable_data': return { kind: 'data', ...(input?.kind ? { data: clip(String(input.kind), 20) } : {}) };
    case 'read_database': return { kind: 'records', ...preview };
    case 'list_secrets': return { kind: 'secrets', ...preview };
    case 'request_connectivity': return { kind: 'connectivity' };
    // who visits it, and - asked for - counting them from now on
    case 'analytics': return { kind: 'analytics' };
    case 'open_source': return { kind: 'source' };
    // which site it read, never the address: a path or a query may hold
    // anything, and the site is what the person named
    case FETCH_TOOL: return { kind: 'web', ...siteStep(input?.url) };
    default: return { kind: 'other', tool };
  }
}

/** How a tool call went, written onto its step once the tool has answered. */
export function finishStep(entry, tool, body) {
  entry.done = true;

  if (!body) return;

  if (body.ok === false && body.problem && !Array.isArray(body.diagnostics)) {
    entry.problem = clip(String(body.problem), 300);
    return;
  }

  // which feature it was, by the name the owner knows it by
  if (body.feature && typeof body.feature === 'object' && body.feature.name) {
    entry.feature = clip(String(body.feature.name), 80);
  }

  switch (tool) {
    case 'write_code':
    case 'change_code':
    case 'deploy':
    case 'merge_feature':
      if (Number.isInteger(body.version)) entry.version = body.version;

      // a version went online, or a feature's preview did
      if (wentOnline(tool, body) || (body.ok === true && body.previewUrl !== undefined)) entry.online = true;

      if (Array.isArray(body.diagnostics)) {
        entry.errors = errorsIn(body.diagnostics);
        if (body.ok === false) entry.online = false;
      }
      break;

    case 'create_feature':
      if (Number.isInteger(body.feature?.base)) entry.version = body.feature.base;
      break;

    case 'check_code':
      entry.errors = errorsIn(body.diagnostics ?? []);
      break;

    case 'read_lambda':
      if (Number.isInteger(body.version)) entry.version = body.version;
      break;

    case 'read_logs':
      if (Array.isArray(body.lines)) {
        entry.problems = body.lines.filter(l => /error|critical/i.test(String(l?.level ?? ''))).length;
      }
      break;
  }
}

/**
 * Stateful parser for one build container's stdout (stream-json) and stderr.
 *
 * Collects the facts of the run from tool answers and CLI result lines, while
 * reporting steps, protocol 2 events and credential refusals through hooks.
 */
export function createStreamState(config, job, hooks = {}) {
  const onStep = hooks.onStep ?? (() => ({}));
  const onEmit = hooks.onEmit ?? (() => {});
  const onRefused = hooks.onRefused ?? (() => {});

  // a change already knows its own lambda, and nothing in the run announces
  // one: create_lambda is not even on its list
  let created = null;
  let deployed = false;
  let wrote = false;

  // what a change has done, from the answers of the tools rather than from
  // what the model says it did: the newest version it saved, the version it
  // put online, and whether the last thing compiled said it compiles
  let saved = null;
  let online = null;
  let compiles;

  // the feature it works in, as the tools last described it - its key, its
  // name and whether its preview is online - until merging or deleting it
  // ends it
  let feature = job.feature ? { key: job.feature } : null;

  // whether it started a feature of its own: a run that started none and
  // saved nothing answered a question, or changed a setting
  let started = false;

  // the settings it changed for the owner, from the answers of the tools -
  // what it switched on, and whether it published the code
  const settings = new Set();

  // which call each result belongs to. Without it a result is just an object,
  // and two tools that answer with the same field are indistinguishable
  const calls = new Map();
  let summary = '';
  let stderr = '';

  // what it said after its last tool call, which is the closing note - but
  // only once the run has concluded: the last thing said by a run the clock
  // stopped halfway is "now fixing the error", which is no summary of anything
  let closing = '';
  let concluded = false;

  // how the CLI said the run ended: error_max_turns is a run that used up its
  // steps, which is worth telling apart from one that simply failed
  let ending = '';

  // what the CLI said where the run ended in an error - the API refused the
  // model, a limit was reached - which is the CLI's words, not the agent's
  let failure = '';

  // whether it waits for the API, which the platform was told; and the status
  // the API refused the credential with, which ends the run at once
  let held = false;
  let refusedWith = null;

  const stderrDecoder = new StringDecoder('utf8');

  function handleEvent(event) {
    /*
     * The CLI trying a call to the API again: the run waits - the API is
     * busy, or the run is over its rate - which the platform is told, and
     * goes on with the next message, which it is told as well. A credential
     * the API refused is refused on every try, which the CLI goes on making
     * for minutes before it says so: the run is ended at once instead.
     */
    if (event.type === 'system' && event.subtype === 'api_retry') {
      const retry = retryOf(event);

      if (!retry.refused) {
        held = true;
        onEmit('waiting', { reason: retry.reason, until: retry.until, detail: retry.detail });
      } else if (refusedWith === null) {
        refusedWith = retry.status;
        failure = config.provider.base
          ? `API Error: ${retry.status} - ${config.provider.name} refused the credential, or does not know the model ${modelOf(config, job).id}`
          : `API Error: ${retry.status} - the credential was refused`;

        onRefused();
      }

      return;
    }

    if (held && (event.type === 'assistant' || event.type === 'user')) {
      held = false;
      onEmit('started');
    }

    // what the agent is doing, in words a visitor can follow - not what the
    // CLI writes as a message of its own when something fails (<synthetic>)
    if (event.type === 'assistant' && event.message?.model !== '<synthetic>') {
      // what it spent so far, so a run cut short still says
      const usage = event.message?.usage;

      if (usage) {
        job.spent.input += [usage.input_tokens, usage.cache_read_input_tokens, usage.cache_creation_input_tokens]
          .filter(Number.isInteger).reduce((a, b) => a + b, 0);
        job.spent.output += Number.isInteger(usage.output_tokens) ? usage.output_tokens : 0;
      }

      for (const part of event.message?.content ?? []) {
        if (part.type === 'tool_use') {
          const name = String(part.name ?? '');
          const tool = name.replace('mcp__genhttp__', '');

          // only a tool the run may call reaches the platform, so only its
          // errors are the platform's refusals; the CLI turns away any other
          // in words of its own, which are no step's problem
          const platform = allowedOf(job).includes(name);

          calls.set(part.id, { tool, platform, input: part.input, step: onStep(beginStep(tool, part.input)) });
          closing = '';

          // what the platform does not see, a platform of protocol 2 is told:
          // reading a page or searching - by the runner's own words, never a
          // name the model wrote - and the files it hands over (a file once
          // the call took it: a refused one is not handed over)
          if (name === FETCH_TOOL || name === SEARCH_TOOL) {
            onEmit('activity', { id: part.id, kind: activityOf(name), subject: name === FETCH_TOOL ? siteStep(part.input?.url).site : undefined });
          }
        }

        if (part.type === 'text' && part.text.trim()) {
          summary = part.text.trim();
          closing = closing ? `${closing}\n\n${summary}` : summary;

          // what it says between tools is said to the owner, so it is kept
          // as a step of its own - clipped, since a model asked for one line
          // occasionally writes ten
          onStep({ kind: 'say', text: clip(summary, 400) });

          onEmit('said', { text: clip(summary, 400) });
        }
      }
    }

    // the keys come out of the tool result rather than out of the prose,
    // because the prose is a language model and the result is a fact
    if (event.type === 'user') {
      for (const part of event.message?.content ?? []) {
        if (part.type !== 'tool_result') continue;

        const call = calls.get(part.tool_use_id);
        const from = call?.tool;

        if (call && !call.platform && call.tool === HAND_OVER_TOOL && part.is_error !== true && !call.handed) {
          const file = handedOver(call.input);

          call.handed = true;

          if (file) onEmit('returned', file);
        } else if (call && (call.tool === FETCH_TOOL || call.tool === SEARCH_TOOL)) {
          onEmit('activity', {
            id: part.tool_use_id,
            kind: activityOf(call.tool),
            done: true,
            failed: part.is_error === true || undefined,
            subject: call.tool === FETCH_TOOL ? siteStep(call.input?.url).site : undefined
          });
        }

        // a page is whatever its site sent - JSON with a version or a feature
        // in it as easily as anything else - so nothing of it is read as a
        // fact of the run, and no error of it is the platform's
        if (!call?.platform) {
          if (call) finishStep(call.step, from, null);
          continue;
        }

        const body = parseToolBody(part.content) ?? (call?.platform && part.is_error ? refusedToolBody(part.content) : null);

        if (call) finishStep(call.step, from, body);

        // code having been written is the difference between an application
        // and an empty address. Nothing else in the run proves it: creating
        // a lambda seeds a starter template, and deploying that answers
        // exactly like deploying something real.
        // a save that did not go online is still a save: it names the version
        // it made, or the feature it went into
        if ((from === 'write_code' || from === 'change_code')
            && (body?.ok === true || Number.isInteger(body?.version) || (body?.feature && typeof body.feature === 'object'))) wrote = true;

        if ((from === 'write_code' || from === 'change_code') && Number.isInteger(body?.version)) {
          // a failed deploy after a save still names the version it saved
          saved = Math.max(saved ?? 0, body.version);
        }

        // a merge saves a version too, and says so only when it happened
        if (from === 'merge_feature' && body?.merged === true && Number.isInteger(body.version)) {
          wrote = true;
          saved = Math.max(saved ?? 0, body.version);
        }

        if (['write_code', 'change_code', 'deploy', 'check_code', 'merge_feature'].includes(from)) {
          if (Array.isArray(body?.diagnostics)) compiles = errorsIn(body.diagnostics) === 0;
          // previewUrl at the top is the answer of a preview that went online
          else if (wentOnline(from, body) || (body?.ok === true && body.previewUrl !== undefined)) compiles = true;
        }

        const described = body?.feature && typeof body.feature === 'object' ? body.feature : null;

        if (described?.feature) {
          feature = {
            key: described.feature,
            name: described.name ?? (feature?.key === described.feature ? feature.name : undefined),
            preview: described.previewOnline === true
          };
        }

        if (from === 'create_feature' && described?.feature) started = true;

        for (const changed of settingsOf(from, call?.input, body)) settings.add(changed);

        if (from === 'merge_feature' && body?.merged === true) feature = null;
        if (from === 'delete_feature' && body?.ok === true && body.deleted === feature?.key) feature = null;

        if (wentOnline(from, body) && Number.isInteger(body.version)) {
          online = body.version;
        }

        const found = harvest(from, body);

        // merged field by field rather than spread: a later tool answers
        // with the public key and no private one, and spreading that over
        // the first answer replaces the editor key with undefined - which
        // is the one thing the visitor cannot get back afterwards
        if (found?.publicKey) {
          created ??= {};
          if (found.publicKey) created.publicKey = found.publicKey;
          if (found.privateKey) created.privateKey = found.privateKey;
          if (found.publicUrl) created.publicUrl = found.publicUrl;
        }

        if (found?.deployed) deployed = true;
      }
    }

    if (event.type === 'result') {
      ending = String(event.subtype ?? '');

      // what it spent, where the CLI says - kept by the platform for its operator
      const usage = event.usage ?? {};
      const read = [usage.input_tokens, usage.cache_read_input_tokens, usage.cache_creation_input_tokens].filter(Number.isInteger).reduce((a, b) => a + b, 0);

      if (read > 0 || Number.isFinite(event.total_cost_usd)) {
        job.spent.said = true;

        // by the prices of the operator's models, or the CLI's sum where it
        // knows the prices - of a model it does not know it guesses
        const { cost, currency } = costOf(event, config.provider);

        onEmit('spent', {
          inputTokens: read || undefined,
          outputTokens: Number.isInteger(usage.output_tokens) ? usage.output_tokens : undefined,
          cost,
          currency
        });
      }

      /*
       * A run that ended in an error says so as a "success" with is_error,
       * and its result is the error - which, taken for the closing note,
       * came back as the agent's answer to a question, or as a build that
       * merely ran out of time. Now that people choose the model, one the
       * credential cannot run is the likeliest way there.
       */
      if (event.subtype === 'success' && event.is_error !== true) {
        concluded = true;
        if (typeof event.result === 'string' && event.result.trim()) closing = event.result.trim();
      } else {
        const said = String(event.result ?? '').trim();

        // one that used up its steps is told apart by its subtype instead
        if (event.is_error === true && event.subtype !== 'error_max_turns' && said) failure = said;
        if (!summary) summary = said;
      }
    }
  }

  const lines = createLineParser(line => {
    let event;
    try { event = JSON.parse(line); } catch { return; }

    handleEvent(event);
  });

  return {
    pushStdout: chunk => lines.push(chunk),
    flushStdout: () => lines.flush(),
    pushStderr: chunk => {
      const text = typeof chunk === 'string' ? chunk : stderrDecoder.write(chunk);
      if (text) stderr = clip(stderr + text, 4000);
    },
    flushStderr: () => {
      const tail = stderrDecoder.end();
      if (tail) stderr = clip(stderr + tail, 4000);
    },
    handleEvent,
    snapshot: () => ({
      created,
      deployed,
      wrote,
      saved,
      online,
      compiles,
      feature,
      started,
      settings: [...settings],
      summary,
      stderr,
      closing,
      concluded,
      ending,
      failure,
      refusedWith
    })
  };
}
