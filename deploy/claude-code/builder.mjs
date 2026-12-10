/*
 * The build agent's front door - CLI entrypoint.
 *
 * Reads configuration from the environment, loads the project guide for build
 * containers, and starts the runner HTTP server. The modules beside it hold
 * the configuration (config.mjs), prompts (prompts.mjs), stream parser
 * (stream.mjs), run settlement (settle.mjs), container runner (docker.mjs)
 * and HTTP/job orchestration (server.mjs).
 */

import { readFile } from 'node:fs/promises';

import { ConfigError, configFrom } from './config.mjs';
import { HostsError } from './hosts.mjs';
import { ProviderError } from './provider.mjs';
import { createRunner, createRunnerServer, startupMessage } from './server.mjs';

let config;

try {
  config = configFrom(process.env);
} catch (e) {
  if (!(e instanceof HostsError || e instanceof ProviderError || e instanceof ConfigError)) throw e;

  console.error(`The build agent cannot start: ${e.message}`);
  process.exit(1);
}

// read once; written into each job's working directory so the CLI takes it
// as project context
const guide = await readFile('/app/AGENTS.md', 'utf8').catch(() => '');

const runner = createRunner(config, { guide });
const server = createRunnerServer(runner);

server.listen(config.port, () => {
  console.log(startupMessage(config));

  // read from AGENT_HOSTS instead, so a value left over here changes nothing
  if (config.hosts.ignored.length > 0) {
    console.warn(`AGENT_HOSTS names the installations, so ${config.hosts.ignored.join(', ')} ${config.hosts.ignored.length === 1 ? 'is' : 'are'} not read: `
      + 'put each installation\'s token, MCP and origin into AGENT_HOSTS');
  }

  // a build that could not sign in, or would sign in with what the operator
  // did not mean, is said once here rather than found out from the first
  // person who asks for something
  for (const warning of config.provider.warnings) console.warn(warning);
});
