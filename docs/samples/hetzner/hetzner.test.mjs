// The Hetzner sample's configuration, read as Docker Compose reads it and
// handed to the runner's own rules (deploy/claude-code/provider.mjs): what a
// build would run on, sign in with and cost - without the internet, without
// a token and without docker beyond `docker compose config`.
//
//   node --test docs/samples/hetzner/

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { providerFrom, buildEnvOf, costOf, retryOf } from '../../../deploy/claude-code/provider.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));

/** A stand-in: no real token is ever needed, and none may be committed. */
const TOKEN = 'not-a-real-hetzner-token';

/** The models Hetzner's Inference API lists for its Messages API. */
const AT_HETZNER = ['zai-org/GLM-5.3', 'zai-org/GLM-5.3-Flash', 'Aleph-Alpha/Kolibri-1'];

/** Why these are skipped: on Windows, and where compose is not installed (CI has it). */
let composeMissing = process.platform === 'win32' ? 'the .env is read from /dev/null, which Windows has not' : null;

/** The sample as Docker Compose makes it of the given .env values; null where compose is missing. */
function configOf(values) {
  try {
    const out = execFileSync('docker', ['compose', '--env-file', '/dev/null', 'config', '--format', 'json'], {
      cwd: HERE,
      env: { PATH: process.env.PATH, HOME: process.env.HOME, ...values },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return JSON.parse(out.toString());
  } catch (e) {
    if (e.code === 'ENOENT' || /is not a docker command|unknown command/i.test(String(e.stderr))) {
      composeMissing = 'docker compose is not installed';
      return null;
    }
    throw e;
  }
}

const config = composeMissing ? null : configOf({ HETZNER_INFERENCE_TOKEN: TOKEN, LAMBDA_AGENT_TOKEN: 'shared-secret' });
const agent = config?.services.agent.environment;

const ONLY_WITH_COMPOSE = { skip: composeMissing ?? false };

test('the builds run on Hetzner, signed in with its token only, on a model of its own', ONLY_WITH_COMPOSE, () => {
  const provider = providerFrom(agent);

  assert.equal(provider.name, 'Hetzner', 'the privacy statement names Hetzner');
  assert.equal(provider.host, 'inference.hetzner.com');
  assert.equal(provider.base, 'https://inference.hetzner.com', 'the address has no /v1: the CLI adds it');
  assert.equal(provider.auth, 'token', 'a bearer token, never an x-api-key');
  assert.deepEqual(provider.warnings, [], 'the runner starts without a word of warning');

  assert.deepEqual(Object.keys(provider.models), ['glm', 'glm-flash', 'kolibri']);
  assert.equal(provider.model, 'glm', 'GLM 5.3 is the default');
  for (const [name, model] of Object.entries(provider.models)) {
    assert.ok(AT_HETZNER.includes(model.id), `${name} runs as a model Hetzner has, not ${model.id}`);
    assert.ok(model.label, `${name} is offered by a label`);
    assert.ok(model.prices, `what a run on ${name} cost is said`);
  }
  assert.deepEqual(Object.entries(provider.models).filter(([, m]) => m.pictures !== false).map(([n]) => n), ['glm-flash'],
    'only GLM 5.3 Flash sees pictures');

  assert.deepEqual(provider.efforts, ['low', 'high', 'max'], 'the efforts all three take');
  assert.equal(provider.effort, 'high');
  assert.equal(provider.currency, 'EUR');
  assert.equal(agent.AGENT_SEARCH, 'false', 'no web search: a tool of Anthropic\'s server');

  for (const name of provider.models ? Object.keys(provider.models) : []) {
    const build = buildEnvOf(provider, name, agent);
    const id = provider.models[name].id;

    assert.equal(build.ANTHROPIC_AUTH_TOKEN, TOKEN, 'the build signs in with the token');
    assert.equal(build.ANTHROPIC_API_KEY, '', 'no Anthropic key goes to Hetzner');
    assert.equal(build.CLAUDE_CODE_OAUTH_TOKEN, '', 'no Claude subscription goes to Hetzner');
    assert.equal(build.ANTHROPIC_BASE_URL, 'https://inference.hetzner.com');

    for (const slot of ['ANTHROPIC_DEFAULT_OPUS_MODEL', 'ANTHROPIC_DEFAULT_SONNET_MODEL', 'ANTHROPIC_DEFAULT_HAIKU_MODEL',
      'ANTHROPIC_DEFAULT_FABLE_MODEL', 'ANTHROPIC_SMALL_FAST_MODEL', 'CLAUDE_CODE_SUBAGENT_MODEL']) {
      assert.equal(build[slot], id, `${slot} of a build on ${name} is ${id}: Hetzner knows no claude-* name`);
    }
    assert.equal(build.CLAUDE_CODE_MAX_CONTEXT_TOKENS, String(provider.models[name].context), `the window of ${name}`);

    assert.equal(build.CLAUDE_CODE_MODEL_CAPABILITIES, '-mid_conv_system,-mid_conv_tool_change,-context_management',
      'what Hetzner does not take is not sent');
    assert.equal(build.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC, '1', 'nothing goes to Anthropic');
    assert.equal(build.CLAUDE_CODE_MAX_RETRIES, '4');
  }
});

test('a build reaches Hetzner and nothing else, on networks of its own', ONLY_WITH_COMPOSE, () => {
  const proxy = config.services['egress-proxy'].environment;

  assert.equal(proxy.PROXY_ALLOW, 'inference.hetzner.com', 'the proxy tunnels to Hetzner\'s API only');
  assert.equal(agent.AGENT_BUILD_NETWORK, config.networks['build-net'].name, 'the builds join the network the proxy is on');
  assert.notEqual(config.networks['build-net'].name, 'genhttp-build-net', 'beside samples/community without sharing its builds\' network');
  assert.equal(agent.AGENT_BUILD_IMAGE, config.services.agent.image, 'the builds run the agent\'s own image');
  assert.equal(config.services['egress-proxy'].image, config.services.agent.image);
  assert.equal(config.services.lambda.environment.LAMBDA_AGENT_URL, 'http://agent:8401');
  assert.equal(config.services.lambda.environment.LAMBDA_AGENT_TOKEN, agent.AGENT_TOKEN, 'the server and the agent share their secret');
});

test('without a token the sample does not start, and none is committed', ONLY_WITH_COMPOSE, () => {
  assert.throws(() => configOf({ LAMBDA_AGENT_TOKEN: 'shared-secret' }), /HETZNER_INFERENCE_TOKEN/,
    'compose says which value is missing');

  const example = readFileSync(join(HERE, '.env.example'), 'utf8');
  assert.match(example, /^HETZNER_INFERENCE_TOKEN=$/m, '.env.example holds no token');
  assert.match(readFileSync(join(HERE, '..', '..', '..', '.gitignore'), 'utf8'), /^\.env$/m, 'a .env of one\'s own is never committed');
});

test('a run is priced in euros, waits while Hetzner is over its rate and ends where it refuses the token', ONLY_WITH_COMPOSE, () => {
  const provider = providerFrom(agent);

  // a million tokens read and a million written on GLM 5.3, half of the reading
  // cached: 0.5M at 0.63, 0.5M at 0.158 and 1M at 2.52 euros a million
  const result = {
    total_cost_usd: 99,
    modelUsage: {
      'zai-org/GLM-5.3': { inputTokens: 400_000, cacheCreationInputTokens: 100_000, cacheReadInputTokens: 500_000, outputTokens: 1_000_000, costBasis: 'unknown' },
    },
  };
  assert.deepEqual(costOf(result, provider), { cost: 2.914, currency: 'EUR' }, 'Hetzner\'s prices, never the CLI\'s guess');

  // as Claude Code says it tries again
  const now = Date.parse('2026-12-02T10:00:00Z');
  const limited = retryOf({ type: 'system', subtype: 'api_retry', attempt: 1, max_retries: 4, retry_delay_ms: 2000, error_status: 429, error: 'rate_limit' }, now);
  assert.deepEqual(limited, { reason: 'rate-limited', until: '2026-12-02T10:00:02.000Z', detail: 'rate_limit (429), attempt 1 of 4' });

  const busy = retryOf({ type: 'system', subtype: 'api_retry', attempt: 2, max_retries: 4, retry_delay_ms: 4000, error_status: 504, error: 'unknown' }, now);
  assert.equal(busy.reason, 'other', 'Hetzner\'s gateway timing out after five minutes is tried again');

  // Hetzner answers 401 alike for a wrong token and a model it does not know
  assert.deepEqual(retryOf({ type: 'system', subtype: 'api_retry', attempt: 1, max_retries: 4, retry_delay_ms: 550, error_status: 401, error: 'authentication_failed' }, now),
    { refused: true, status: 401 });
});
