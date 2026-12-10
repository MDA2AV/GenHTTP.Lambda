/*
 * The runner's job lifecycle and HTTP server.
 *
 * Keeps the job store, lanes, event streaming and HTTP routes behind factories
 * (createRunner, createRunnerServer) rather than top-level state, so request
 * handling, body reading, keepalive cleanup and spawn failures can be tested
 * without starting a subprocess.
 */

import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';

import {
  ATTACHMENTS,
  LANGUAGES,
  LONGEST_BODY,
  LONGEST_QUEUE,
  clip,
  timeoutOf,
  unbounded
} from './config.mjs';
import { Lane } from './lanes.mjs';
import { createStreamState } from './stream.mjs';
import { settleRun } from './settle.mjs';
import { killContainer, runContainer } from './docker.mjs';

/**
 * The conversation a change was sent with, as the brief takes it: turns with
 * something asked, the newest last, each clipped. The server has cut it to
 * size already; this holds whatever else might call.
 */
export function historyOf(history) {
  if (!Array.isArray(history)) return undefined;

  const turns = history
    .filter(turn => turn && typeof turn.prompt === 'string' && turn.prompt.trim())
    .slice(-8)
    .map(turn => ({
      prompt: clip(turn.prompt.trim(), 600),
      reply: typeof turn.reply === 'string' && turn.reply.trim() ? clip(turn.reply.trim(), 1000) : undefined
    }));

  return turns.length > 0 ? turns : undefined;
}

/** The files a message came with, as the brief lists them. */
export function attachmentsOf(list) {
  if (!Array.isArray(list)) return undefined;

  const files = list
    .filter(f => f && /^[0-9a-f]{32}$/.test(String(f.id ?? '')))
    .slice(0, 30)
    .map(f => ({
      id: f.id,
      name: clip(String(f.name ?? 'file').replace(/[\r\n]/g, ' '), 120),
      type: clip(String(f.type ?? 'application/octet-stream'), 100),
      size: Number.isInteger(f.size) ? f.size : 0,
      earlier: f.earlier === true
    }));

  return files.length > 0 ? files : undefined;
}

/** What a run carries on from, as the brief says it. */
export function continuesOf(continues) {
  if (!continues || !['answer', 'unblocked', 'retry'].includes(continues.kind)) return undefined;

  return {
    kind: continues.kind,
    asked: typeof continues.asked === 'string' ? clip(continues.asked, 2000) : '',
    question: typeof continues.question === 'string' ? clip(continues.question, 1000) : undefined,
    done: typeof continues.done === 'string' ? clip(continues.done, 1000) : undefined
  };
}

/**
 * The body of a request, as JSON, or nothing if it was too large, not JSON,
 * or the client disconnected before the body finished. Collected as bytes and
 * decoded once, since a character may be split between two chunks.
 */
export const readBody = (req, limit = LONGEST_BODY) => new Promise(resolve => {
  const chunks = [];
  let size = 0;
  let settled = false;

  const done = value => {
    if (settled) return;
    settled = true;
    resolve(value);
  };

  req.on('data', d => {
    if (settled) return;

    size += d.length;

    if (size > limit) {
      req.destroy();
      done(null);
      return;
    }

    chunks.push(d);
  });

  req.on('end', () => {
    if (settled) return;

    try { done(JSON.parse(Buffer.concat(chunks).toString('utf8'))); } catch { done(null); }
  });

  req.on('error', () => done(null));
  req.on('aborted', () => done(null));
  req.on('close', () => {
    if (!req.complete) done(null);
  });
});

const send = (res, status, body) => {
  if (res.writableEnded || res.destroyed) return;

  const payload = JSON.stringify(body);

  res.writeHead(status, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(payload) });
  res.end(payload);
};

/** Formats the runner's startup log line. */
export function startupMessage(config) {
  const signing = { subscription: 'a subscription token', 'api-key': 'an API key', token: 'a token' }[config.auth] ?? 'nothing';

  // the installations by name and MCP, never by token
  const building = config.shared
    ? `for ${config.hosts.hosts.length} installations (${config.hosts.hosts.map(h => `${h.name} at ${h.mcp}`).join(', ')})`
    : `mcp ${config.hosts.hosts[0].mcp}`;

  return `build agent listening on ${config.port}, signing in to ${config.provider.host} with ${signing}, models ${Object.values(config.models).join(', ')}, ${building}, `
    + `${config.concurrency} at once, `
    + (config.web !== 'off' ? `reading ${config.web === 'any' ? 'any public site' : 'the sites a request names'} through ${config.fetchUrl}` : 'reading no web pages')
    + (config.fetchUrl ? ', handing files over' : '')
    + (config.search ? ', searching the web' : '');
}

/**
 * Creates the runner state and job orchestration for a given configuration.
 *
 * @param {ReturnType<import('./config.mjs').configFrom>} config
 * @param {{ guide?: string, spawnFn?: typeof spawn, log?: (msg: string) => void, warn?: (msg: string) => void, retentionMs?: number }} [options]
 */
export function createRunner(config, options = {}) {
  const guide = options.guide ?? '';
  const spawnFn = options.spawnFn ?? spawn;
  const log = options.log ?? console.log;
  const warn = options.warn ?? console.warn;
  const retentionMs = options.retentionMs ?? 60 * 60 * 1000;

  const jobs = new Map();

  /*
   * The newest job of each lambda, by the tag the server files it under.
   *
   * The server keeps nothing about a change itself: it asks here, by lambda,
   * whenever the control center asks it. So a change survives the server being
   * redeployed under it, which happens more often than a change takes.
   *
   * The tag is the lambda's number in its installation's records, which two
   * installations sharing the runner both have: filed under the installation
   * too (lambdaTag), the owner of one lambda 12 never sees, waits for or stops
   * the change of another.
   */
  const latest = new Map();

  const lambdaTag = (host, lambda) => `${host.name}/${lambda}`;

  /*
   * Two lanes (lanes.mjs): the jobs on the clock, AGENT_CONCURRENCY at once,
   * and the unbounded ones, one per installation at once. Builds and changes
   * share both.
   *
   * Which job is unbounded, the server says (unbounded): it is the one that
   * checked the password, for whichever model its operator put behind it. A job
   * that does not say so runs on the clock, whatever model it asked for.
   */
  const lanes = {
    quick: new Lane(config.concurrency),
    long: new Lane(Infinity, 1)
  };

  const laneOf = job => (unbounded(job) ? lanes.long : lanes.quick);
  const active = job => job.state === 'queued' || job.state === 'running';

  /** Takes over what AGENT_HOSTS_FILE says now, and says what that changed. */
  function follow() {
    const change = config.hosts.refresh();

    if (!change) return;

    if (change.problem) {
      warn(`The installations stay as they were: ${change.problem}`);
      return;
    }

    // by name, never by token
    const what = [
      change.added.length > 0 ? `added ${change.added.join(', ')}` : null,
      change.removed.length > 0 ? `removed ${change.removed.join(', ')}` : null
    ].filter(Boolean).join(', ');

    log(`building for ${config.hosts.hosts.length} installations now${what ? ` - ${what}` : ''}`);
  }

  /**
   * A step for the build page and the control center, which draw these in the
   * visitor's or the owner's language: what kind of thing happened, the facts of
   * it, and - once the tool has answered - how it went.
   */
  function step(job, entry) {
    const at = Math.max(0, Math.round((Date.now() - (job.started ?? job.created)) / 1000));
    const made = { at, ...entry };

    job.steps.push(made);

    // a long unbounded job keeps its most recent steps, which are the ones
    // anybody is still reading
    if (job.steps.length > 200) job.steps.shift();

    return made;
  }

  /**
   * An event of a job, as a platform of protocol 2 follows it: numbered in
   * the order it happened, kept with the job and handed to whoever follows it
   * now. The oldest go once there are many - a platform follows as it
   * happens, and asks again only from where it got to.
   */
  function emit(job, type, fields = {}) {
    const happened = { seq: ++job.sequence, at: new Date().toISOString(), type, ...fields };

    job.events.push(happened);

    // past a while of a long run, the oldest lines and activities go first: a
    // platform asking again from where it got to loses a line rather than a
    // file handed back or how the run ended
    if (job.events.length > 500) {
      const spare = job.events.findIndex(e => e.type === 'said' || e.type === 'activity');

      job.events.splice(spare >= 0 ? spare : 0, 1);
    }

    for (const listener of [...job.listeners]) listener(happened);
  }

  /** How a job ended, as the last of its events. */
  function ended(job) {
    // the message is the agent's own closing words only; what the runner says
    // went wrong is detail, in its English, and never shown as the agent's
    emit(job, 'ended', {
      ending: job.ending ?? (job.state === 'cancelled' ? 'cancelled' : job.state === 'done' ? 'completed' : 'failed'),
      message: job.message ?? undefined,
      detail: job.detail || job.result?.detail || job.result?.error || undefined
    });
  }

  /**
   * One line per finished job.
   *
   * The editor key of a change is never in it: it is the one thing standing
   * between anybody reading this log and the ability to change what the job
   * worked on.
   */
  function record(job) {
    const seconds = Math.round(((job.finished ?? Date.now()) - (job.started ?? job.created)) / 1000);
    const r = job.result ?? {};

    log(JSON.stringify({
      at: new Date().toISOString(),
      id: job.id.slice(0, 8),
      // which installation asked, where there are several to tell apart
      host: config.shared ? job.host.name : undefined,
      kind: job.kind,
      model: job.model || config.provider.model,
      effort: job.effort ?? config.effort,
      unbounded: unbounded(job) || undefined,
      lambda: job.lambda,
      seconds,
      state: job.state,
      wrote: r.ok === true || undefined,
      deployed: r.deployed,
      declined: r.declined,
      answered: r.answered,
      settings: r.settings,
      // the conversation it was sent with is not logged: the server logged
      // each message as it was asked
      turns: job.history?.length,
      version: r.version,
      feature: r.feature ? true : undefined,
      key: job.kind === 'build' ? r.publicKey : undefined,
      error: r.error,
      // what went wrong in the agent system's words - an API's refusal, its
      // limit - so the operator's log says it without the panel
      detail: r.ok === false && r.detail ? clip(String(r.detail), 500) : undefined,
      prompt: clip(job.prompt, 300)
    }));
  }

  async function run(job) {
    job.state = 'running';
    job.started = Date.now();

    emit(job, 'started');

    const stream = createStreamState(config, job, {
      onStep: entry => step(job, entry),
      onEmit: (type, fields) => emit(job, type, fields),
      onRefused: () => { if (job.box) killContainer(job.box, spawnFn); }
    });

    const { code, killed, expired, spawnError } = await runContainer(config, job, { guide, stream, spawnFn });

    // a run that was cut short ends without the CLI's sum: what its messages
    // said they took is what it spent, as far as is known
    if (!job.spent.said && job.spent.input + job.spent.output > 0) {
      emit(job, 'spent', { inputTokens: job.spent.input || undefined, outputTokens: job.spent.output || undefined });
    }

    const snapshot = stream.snapshot();

    if (spawnError && !snapshot.failure) {
      snapshot.failure = `Failed to start build container: ${spawnError.message ?? spawnError}`;
    }

    settleRun(job, { ...snapshot, code, killed, expired });
  }

  /** Runs a job that has its place in the lane, and gives the place back. */
  async function work(lane, job) {
    if (job.state === 'queued') {
      try {
        await run(job);
      } catch (e) {
        job.state = 'failed';
        job.result = { ok: false, error: String(e?.message ?? e) };
      }

      job.finished = Date.now();
      record(job);
      ended(job);
    }

    lane.done(job);

    setImmediate(() => pump(lane));
  }

  /** Starts whatever the lane has room for. */
  function pump(lane) {
    let job;

    while ((job = lane.take()) !== null) {
      work(lane, job);
    }
  }

  function enqueue(order) {
    // a platform of protocol 2 names the run itself, unique wherever it travels
    const id = /^[0-9a-f-]{36}$/.test(order.run ?? '') && !jobs.has(order.run) ? order.run : randomUUID();

    const job = {
      id,
      host: order.host,
      protocol: order.protocol,
      view: order.view,
      installation: order.installation,
      installationName: order.installationName,
      attachments: order.attachments,
      continues: order.continues,
      timeout: order.timeout,
      maxTurns: order.maxTurns,
      events: [],
      listeners: new Set(),
      sequence: 0,
      spent: { input: 0, output: 0, said: false },
      kind: order.key ? 'change' : 'build',
      state: 'queued',
      prompt: order.prompt,
      model: order.model,
      effort: order.effort,
      unbounded: order.unbounded,
      key: order.key,
      lambda: order.lambda,
      deploy: order.deploy,
      language: order.language,
      before: order.before,
      feature: order.feature,
      history: order.history,
      ticket: order.ticket,
      steps: [],
      created: Date.now(),
      result: null
    };

    jobs.set(id, job);

    const tag = job.lambda ? lambdaTag(job.host, job.lambda) : null;

    if (tag) latest.set(tag, id);

    const lane = laneOf(job);

    lane.add(job);

    emit(job, 'queued', { position: Math.max(1, lane.placeOf(job)) });

    setImmediate(() => pump(lane));

    // an hour is long enough for somebody to come back to a tab
    setTimeout(() => {
      jobs.delete(id);
      if (tag && latest.get(tag) === id) latest.delete(tag);
    }, retentionMs).unref?.();

    return job;
  }

  /**
   * Stops a job: takes it off the queue if it has not started, kills its
   * container if it has. What it saved before that stays saved - in its
   * feature, or as a version, which are only ever added - so stopping is
   * always safe.
   */
  function cancel(job) {
    if (job.state === 'queued') {
      laneOf(job).remove(job);

      job.state = 'cancelled';
      job.finished = Date.now();
      job.result = { ok: false, cancelled: true, deployed: false };
      job.ending = 'cancelled';

      record(job);
      ended(job);
      return;
    }

    if (job.state === 'running') {
      job.cancelled = true;

      // a container still being made is not there to kill yet: asked again
      // until the process that runs it has ended
      const kill = () => {
        if (job.closed || !job.box) return;

        killContainer(job.box, spawnFn);

        setTimeout(kill, 2000).unref?.();
      };

      kill();
    }
  }

  /** How a job is getting on, as both pages read it. */
  function progress(job) {
    const lane = laneOf(job);
    const from = job.started ?? job.created;
    const until = job.finished ?? Date.now();

    return {
      id: job.id,
      kind: job.kind,
      state: job.state,
      steps: job.steps,
      result: job.result,
      waiting: lane.placeOf(job),
      // how long it has been running, measured here, so a browser with its
      // clock wrong still counts the right number of seconds
      seconds: job.started ? Math.max(0, Math.round((until - from) / 1000)) : 0,
      limit: unbounded(job) ? null : Math.round(timeoutOf(config, job) / 1000),
      // what a change was asked for is only ever read back by whoever holds
      // the key it was started with; a build's page still has it in its box
      ...(job.kind === 'change'
        ? { prompt: job.prompt, deploy: job.deploy, model: job.model || config.provider.model, effort: job.effort ?? config.effort, before: job.before ?? null, feature: job.feature ?? null }
        : {})
    };
  }

  /** Health payload for one installation. */
  function healthFor(host) {
    // for the panel: what the builds sign in with - the kind, never the
    // credential - which identifier each model runs as, whether a build may
    // read the pages of the sites its request names, and the jobs of the
    // installation asking; where others share the runner, how many there
    // are and how many jobs run at once - never what theirs are doing
    return {
      ok: true,
      auth: config.auth,
      // who runs the models and where: what the pages of the installation say
      // what people ask is sent to - and what they call the models, where the
      // operator named them
      provider: { name: config.provider.name, host: config.provider.host },
      models: config.models,
      labels: Object.keys(config.labels).length > 0 ? config.labels : undefined,
      efforts: config.efforts,
      fetch: config.web !== 'off',
      cli: config.cliVersion,
      // what a platform of protocol 2 reads: the runner speaks it, and
      // what a run gets where the platform sets nothing
      protocol: 2,
      web: config.web,
      search: config.search,
      timeout: Math.round(config.timeout / 1000),
      maxTurns: config.maxTurns,
      attachments: ATTACHMENTS,
      files: config.fetchUrl !== null,
      asks: true,
      quick: { running: lanes.quick.runningOf(host), queued: lanes.quick.waitingOf(host) },
      long: { running: lanes.long.runningOf(host), queued: lanes.long.waitingOf(host) },
      concurrency: config.concurrency,
      installations: config.shared ? config.hosts.hosts.length : undefined
    };
  }

  return {
    config,
    jobs,
    latest,
    lanes,
    lambdaTag,
    laneOf,
    active,
    follow,
    enqueue,
    cancel,
    progress,
    healthFor,
    emit,
    ended
  };
}

/**
 * Creates the HTTP server for a runner without binding it to a port yet.
 *
 * @param {ReturnType<typeof createRunner>} runner
 * @param {{ keepaliveMs?: number }} [options]
 */
export function createRunnerServer(runner, options = {}) {
  const { config, jobs, latest, lanes, lambdaTag, laneOf, active } = runner;
  const keepaliveMs = options.keepaliveMs ?? 20_000;

  return createServer(async (req, res) => {
    // only the lambda servers can reach this network, but a shared secret costs
    // nothing and means a mistake in the network definition is not an open door -
    // and where several installations share the runner, it is what says which
    // of them is asking
    runner.follow();

    const host = config.hosts.find(req.headers['x-agent-token']);

    if (!host) {
      return send(res, 403, { error: 'no' });
    }

    const url = new URL(req.url ?? '/', 'http://agent');

    if (req.method === 'GET' && url.pathname === '/health') {
      return send(res, 200, runner.healthFor(host));
    }

    if (req.method === 'POST' && url.pathname === '/build') {
      const body = await readBody(req) ?? {};

      if (res.writableEnded || res.destroyed) return;

      const prompt = String(body.prompt ?? '').trim();

      if (prompt.length < 3) return send(res, 400, { error: 'Say what you want built.' });

      if (lanes.quick.waitingOf(host) + lanes.long.waitingOf(host) > LONGEST_QUEUE) {
        return send(res, 503, { error: 'Too many builds waiting. Try again shortly.' });
      }

      const model = String(body.model ?? '').trim();

      if (model && !Object.hasOwn(config.models, model)) {
        return send(res, 400, { error: 'There is no such model here.' });
      }

      const effort = String(body.effort ?? '').trim();

      if (effort && !config.efforts.includes(effort)) {
        return send(res, 400, { error: 'There is no such effort here.' });
      }

      // a key makes it a change of the lambda it opens, filed under the tag the
      // server gave it so the server can ask after it by lambda later
      const key = String(body.key ?? '').trim();
      const lambda = String(body.lambda ?? '').trim();

      if (key && !/^[a-z0-9-]{8,64}$/.test(key)) {
        return send(res, 400, { error: 'That does not look like an editor key.' });
      }

      if (key && !/^[0-9]{1,18}$/.test(lambda)) {
        return send(res, 400, { error: 'A change needs the lambda it belongs to.' });
      }

      // the feature a change goes on with; only a change has one
      const feature = String(body.feature ?? '').trim();

      if (feature && (!key || !/^[0-9a-f]{32}$/.test(feature))) {
        return send(res, 400, { error: 'That does not look like a feature.' });
      }

      if (key) {
        const running = jobs.get(latest.get(lambdaTag(host, lambda)));

        // two agents writing the same files at once would each undo the other
        if (running && active(running)) {
          return send(res, 409, { error: 'A change of this lambda is already under way.', id: running.id });
        }
      }

      const job = runner.enqueue({
        host,
        prompt: clip(prompt, 2000),
        model,
        effort: effort || undefined,
        // the server checked the password for it; nothing else runs unbounded
        unbounded: body.unbounded === true,
        key: key || undefined,
        lambda: key ? lambda : undefined,
        deploy: body.deploy !== false,
        language: Object.hasOwn(LANGUAGES, body.language) ? body.language : undefined,
        before: Number.isInteger(body.before) ? body.before : undefined,
        feature: feature || undefined,
        history: key || body.protocol === 2 ? historyOf(body.history) : undefined,
        protocol: body.protocol === 2 ? 2 : undefined,
        run: typeof body.run === 'string' ? body.run : undefined,
        view: body.view === 'simple' || body.view === 'full' ? body.view : undefined,
        installation: ['public', 'home', 'enterprise'].includes(body.installation) ? body.installation : undefined,
        installationName: typeof body.installationName === 'string' ? clip(body.installationName.trim(), 80) : undefined,
        attachments: attachmentsOf(body.attachments),
        continues: continuesOf(body.continues),
        // 0 is none at all; left out, what this runner gives a job
        timeout: Number.isInteger(body.timeout) && body.timeout >= 0 ? Math.min(body.timeout, 7 * 24 * 3600) : undefined,
        maxTurns: Number.isInteger(body.maxTurns) && body.maxTurns >= 0 ? Math.min(body.maxTurns, 100000) : undefined,
        // the server's own, random: anything else is left out rather than
        // written into the agent's configuration
        ticket: /^[0-9a-f]{32}$/.test(String(body.ticket ?? '')) ? body.ticket : undefined
      });

      return send(res, 202, { id: job.id, queued: laneOf(job).placeOf(job), ...(key ? runner.progress(job) : {}) });
    }

    // the newest job of a lambda, which is how the control center finds a
    // change it did not start in this tab
    const byLambda = /^\/lambda\/([0-9]{1,18})$/.exec(url.pathname);

    if (byLambda && req.method === 'GET') {
      const job = jobs.get(latest.get(lambdaTag(host, byLambda[1])));

      return job ? send(res, 200, runner.progress(job)) : send(res, 404, { error: 'Nothing has been asked of this lambda lately.' });
    }

    // what happens in a job, as it happens, for a platform of protocol 2:
    // one event a line, from the position it asks after, until the job ended
    const following = /^\/build\/([0-9a-f-]{36})\/events$/.exec(url.pathname);

    if (following && req.method === 'GET') {
      const found = jobs.get(following[1]);

      if (!found || found.host !== host) return send(res, 404, { error: 'No such build.' });

      const after = Number.parseInt(url.searchParams.get('after') ?? '0', 10) || 0;

      res.writeHead(200, { 'content-type': 'application/x-ndjson', 'cache-control': 'no-store' });

      let over = false;
      let alive = null;

      const cleanup = () => {
        over = true;

        if (alive !== null) {
          clearInterval(alive);
          alive = null;
        }

        found.listeners.delete(write);
      };

      const write = happened => {
        if (over || res.writableEnded || res.destroyed) {
          cleanup();
          return;
        }

        if (happened.seq > after) res.write(`${JSON.stringify(happened)}\n`);

        if (happened.type === 'ended') {
          cleanup();
          res.end();
        }
      };

      res.on('error', cleanup);
      res.on('close', cleanup);

      for (const happened of found.events) write(happened);

      if (over) return;

      found.listeners.add(write);

      // an empty line now and then keeps whatever is in between from closing it
      alive = setInterval(() => {
        if (over || res.writableEnded || res.destroyed) {
          cleanup();
          return;
        }

        res.write('\n');
      }, keepaliveMs);

      alive.unref?.();

      return;
    }

    // a job is answered for and stopped only for the installation that asked
    // for it: to any other, there is no such job
    const match = /^\/build\/([0-9a-f-]{36})$/.exec(url.pathname);
    const found = match ? jobs.get(match[1]) : undefined;
    const job = found?.host === host ? found : undefined;

    if (match && req.method === 'GET') {
      if (!job) return send(res, 404, { error: 'No such build.' });

      return send(res, 200, runner.progress(job));
    }

    if (match && req.method === 'DELETE') {
      // the lambda is checked here as well as by the server, so a job can only
      // be stopped by whoever could have started it
      // a run of protocol 2 is named by an id only its platform knows; one from
      // before by the tag of its lambda as well
      if (!job || (job.protocol !== 2 && (job.lambda ?? '') !== (url.searchParams.get('lambda') ?? ''))) {
        return send(res, 404, { error: 'No such build.' });
      }

      runner.cancel(job);

      return send(res, 200, runner.progress(job));
    }

    return send(res, 404, { error: 'No such thing.' });
  });
}
