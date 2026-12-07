/*
 * Starting and stopping the throwaway container a build runs in.
 *
 * One container per request, thrown away afterwards. Nothing a prompt does
 * survives it, nothing from the last job is in it, and the timeout is a
 * docker kill rather than a signal to a process that may or may not take it.
 *
 * It is deliberately not the runner's container. The runner holds the docker
 * socket, which is root on the machine to anything that can use it, so the
 * rule that keeps that honest is that nothing a model wrote ever runs in here.
 */

import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';

import {
  DENY,
  FETCH_TOOL,
  HAND_OVER_TOOL,
  SEARCH_TOOL,
  allowedOf,
  counted,
  directFor,
  mcpConfigOf,
  modelOf,
  searchesFor,
  sitesOf,
  timeoutOf,
  turnsOf,
  unbounded,
  v2
} from './config.mjs';
import { PURPOSE, briefOf } from './prompts.mjs';
import { buildEnvOf } from './provider.mjs';

/*
 * Written into the container rather than passed as arguments, so that neither
 * the brief nor the credential shows up in the host's process list - and a
 * change carries an editor key in its brief, which is a credential too. "-e
 * NAME" with no value tells docker to take it from our own environment. The
 * purpose (PURPOSE) goes the same way, only to keep it in one place.
 *
 * The configuration of its MCP servers goes the same way (mcpConfigOf): the
 * MCP endpoint is the one of the installation that asked for the job, and the
 * ticket that installation issued for the job goes into the agent's connection
 * to it as a header, sent with every call, so the server knows what the job
 * saves is the build agent's - and on which model and effort, which it
 * remembers itself and never takes from here. Never logged. Where the job may
 * read pages, the page fetch is the second server, with the sites it may read
 * in a header of its own: the agent has no tool that changes either.
 */
export const INSIDE = `set -e
printf '%s' "$AGENT_GUIDE" > /work/AGENTS.md
printf '%s' "$AGENT_MCP_CONFIG" > /work/mcp.json
exec claude -p "$AGENT_BRIEF" --append-system-prompt "$AGENT_PURPOSE" --mcp-config /work/mcp.json "$@"`;

/** Builds the claude CLI argument list for a job. */
export function buildArgsOf(config, job, sites) {
  const searches = searchesFor(config, job);
  const allowed = [
    ...allowedOf(job),
    ...(sites.length > 0 ? [FETCH_TOOL] : []),
    ...(v2(job) && config.fetchUrl ? [HAND_OVER_TOOL] : []),
    ...(searches ? [SEARCH_TOOL] : [])
  ];

  // the MCP server it is allowed to talk to, and the only one:
  // --strict-mcp-config means nothing from a settings file can add another
  return [
    '--model', modelOf(config, job).id,
    '--effort', job.effort ?? config.effort,
    '--strict-mcp-config',
    '--permission-mode', 'dontAsk',
    // left off entirely rather than set high: there is no value that means
    // "no limit", and a large one is still a limit somebody eventually hits
    ...(counted(job) ? ['--max-turns', String(turnsOf(config, job))] : []),
    '--output-format', 'stream-json',
    '--verbose',
    // no built-in tool at all - the files, the shell, the web - only the MCP
    // servers: the platform's, and the page fetch where the job may read pages;
    // Anthropic's web search unless the operator switched it off
    '--tools', searches ? SEARCH_TOOL : '',
    '--allowedTools', ...allowed,
    '--disallowedTools', ...DENY.filter(tool => !(searches && tool === SEARCH_TOOL))
  ];
}

/** Builds the `docker run` arguments and environment for a job. */
export function dockerCommandOf(config, job, { box, sites, brief, guide }) {
  const args = buildArgsOf(config, job, sites);

  /*
   * What it signs in with, and nothing else: the one credential provider.auth
   * chose, and the others set empty rather than left out, which is stronger
   * than not forwarding them - and the address of the API, the model in each
   * of the CLI's slots, the CLI's settings (provider.mjs). Named on the
   * command line, their values in the environment of the docker CLI: a token
   * on a command line is there for every process on the machine to read.
   */
  const vars = buildEnvOf(config.provider, job.model, config.env);

  /*
   * Everything it is allowed, spelled out. What is not here it does not have:
   * no capabilities, no privilege it can gain, a filesystem that is a tmpfs
   * and a network that reaches the MCP and the proxy - its tunnels to the
   * API, and its page fetch - and nothing else.
   */
  const dockerArgs = [
    'run', '--rm', '--name', box,
    '--network', config.build.network,
    '--memory', config.build.memory, '--cpus', config.build.cpus, '--pids-limit', config.build.pids,
    '--security-opt', 'no-new-privileges:true',
    '--cap-drop', 'ALL',
    '--tmpfs', '/work:rw,size=64m,mode=0700,uid=1002,gid=1002',
    '--workdir', '/work',
    '-e', 'AGENT_BRIEF', '-e', 'AGENT_PURPOSE', '-e', 'AGENT_GUIDE', '-e', 'AGENT_MCP_CONFIG', '-e', 'AGENT_JOB',
    ...Object.entries(vars).flatMap(([name, value]) => ['-e', value === '' ? `${name}=` : name]),
    '-e', 'HTTPS_PROXY', '-e', 'HTTP_PROXY', '-e', 'NO_PROXY',
    '--entrypoint', 'sh',
    config.build.image,
    '-c', INSIDE, 'build', ...args
  ];

  const env = {
    ...config.env,
    ...vars,
    AGENT_BRIEF: brief,
    AGENT_JOB: job.id,
    AGENT_PURPOSE: PURPOSE,
    AGENT_GUIDE: guide,
    AGENT_MCP_CONFIG: mcpConfigOf(config, job, sites),
    NO_PROXY: directFor(config)
  };

  return { args: dockerArgs, env };
}

/** Kills a named build container, ignoring errors when it is already gone. */
export function killContainer(box, spawnFn = spawn) {
  try {
    spawnFn('docker', ['kill', box], { stdio: 'ignore' }).on('error', () => {});
  } catch { /* ignore synchronous spawn failure when stopping a container */ }
}

/**
 * Runs a job's container, feeding stdout/stderr into the stream state and
 * settling cleanly even if spawning docker fails.
 */
export async function runContainer(config, job, { guide, stream, spawnFn = spawn }) {
  const sites = sitesOf(config, job);
  const brief = briefOf(config, job, sites);
  const free = unbounded(job);

  // named by the runner, not by an id a platform chose: installations that
  // share the runner must not be able to name another's container
  const box = `build-${randomUUID().replace(/-/g, '').slice(0, 24)}`;

  job.box = box;

  const { args, env } = dockerCommandOf(config, job, { box, sites, brief, guide });

  let child;

  try {
    child = spawnFn('docker', args, { env, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (error) {
    job.closed = true;
    return { code: null, killed: false, expired: false, spawnError: error };
  }

  // killing the client leaves the container running, so the timeout kills the
  // container and lets --rm take it away
  let expired = false;

  const killer = free ? null : setTimeout(() => {
    expired = true;
    killContainer(box, spawnFn);
  }, timeoutOf(config, job));

  // a job stopped while the container was still starting has nothing to kill
  // yet at the moment it is asked; asking again once it runs catches that
  if (job.cancelled) killContainer(box, spawnFn);

  child.stderr?.on('data', chunk => stream.pushStderr(chunk));
  child.stderr?.on('end', () => stream.flushStderr());
  child.stdout?.on('data', chunk => stream.pushStdout(chunk));
  child.stdout?.on('end', () => stream.flushStdout());

  try {
    const { code, spawnError } = await new Promise(resolve => {
      let finished = false;
      const done = outcome => {
        if (finished) return;
        finished = true;
        resolve(outcome);
      };

      // handle spawn failures (ENOENT, EAGAIN, etc.) without crashing the
      // runner process or leaving active jobs stranded
      child.on('error', error => done({ code: null, spawnError: error }));
      child.on('close', exitCode => done({ code: exitCode, spawnError: null }));
    });

    return { code, killed: Boolean(child.killed), expired, spawnError };
  } finally {
    job.closed = true;
    if (killer) clearTimeout(killer);
    // flush any trailing buffered bytes or final line without a newline
    stream.flushStdout();
    stream.flushStderr();
  }
}
