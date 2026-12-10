/*
 * What the builds run on - whose API, with which credential, on which models
 * and at what cost - read from the environment, without starting anything.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { providerFrom, buildEnvOf, costOf, retryOf, ProviderError, EFFORTS } from './provider.mjs';

const refused = (env, message) => assert.throws(() => providerFrom(env), e => e instanceof ProviderError && message.test(e.message));

/** A provider of other models, as an operator would name one. */
const OTHER = {
  ANTHROPIC_BASE_URL: 'https://models.example.com/',
  ANTHROPIC_AUTH_TOKEN: ' token \n',
  AGENT_PROVIDER: 'Example AI',
  AGENT_MODELS: JSON.stringify({
    big: { id: 'example/big-1', label: 'Big 1', prices: { input: 0.6, cached: 0.15, output: 2.4 } },
    tiny: 'example/tiny-1',
    small: { id: 'example/small-1', context: 262144, pictures: false, prices: { input: 0.1, output: 0.4 } }
  })
};

test('without anything said, the builds run at Anthropic on its four models, as they always did', () => {
  const provider = providerFrom({ CLAUDE_CODE_OAUTH_TOKEN: 'subscription-token' });

  assert.equal(provider.name, 'Anthropic');
  assert.equal(provider.host, 'api.anthropic.com');
  assert.equal(provider.base, null);
  assert.equal(provider.auth, 'subscription');
  assert.deepEqual(Object.fromEntries(Object.entries(provider.models).map(([name, model]) => [name, model.id])),
    { opus: 'claude-opus-5-5', sonnet: 'claude-sonnet-5-5', haiku: 'claude-haiku-5-5', fable: 'claude-fable-5-2' });
  assert.equal(provider.model, 'opus');
  assert.deepEqual(provider.efforts, EFFORTS);
  assert.equal(provider.effort, 'high');
  assert.deepEqual(provider.warnings, []);

  assert.equal(providerFrom({ AGENT_MODEL: 'claude-opus-5-6' }).models.opus.id, 'claude-opus-5-6', 'AGENT_MODEL is still Opus\'s');
});

test('at Anthropic the subscription\'s token wins over an API key, and a token for another API is not used', () => {
  const both = providerFrom({ CLAUDE_CODE_OAUTH_TOKEN: 'a', ANTHROPIC_API_KEY: 'b', ANTHROPIC_AUTH_TOKEN: 'c' });

  assert.equal(both.auth, 'subscription');
  assert.deepEqual(both.credential, { name: 'CLAUDE_CODE_OAUTH_TOKEN', value: 'a' });
  assert.ok(both.warnings.some(w => /Both CLAUDE_CODE_OAUTH_TOKEN and ANTHROPIC_API_KEY/.test(w)));
  assert.ok(both.warnings.some(w => /ANTHROPIC_AUTH_TOKEN is for an API that ANTHROPIC_BASE_URL names/.test(w)));

  assert.equal(providerFrom({ ANTHROPIC_API_KEY: 'b' }).auth, 'api-key');
  assert.ok(providerFrom({}).warnings.some(w => /no build can sign in/.test(w)));
});

test('at another API only its token is used, and Anthropic\'s credentials never go there', () => {
  const provider = providerFrom({ ...OTHER, CLAUDE_CODE_OAUTH_TOKEN: 'a', ANTHROPIC_API_KEY: 'b' });

  assert.equal(provider.name, 'Example AI');
  assert.equal(provider.host, 'models.example.com');
  assert.equal(provider.auth, 'token');
  assert.deepEqual(provider.credential, { name: 'ANTHROPIC_AUTH_TOKEN', value: 'token' }, 'trimmed, as an .env file leaves it');
  assert.ok(provider.warnings.some(w => /CLAUDE_CODE_OAUTH_TOKEN and ANTHROPIC_API_KEY are Anthropic's, and not sent to models\.example\.com/.test(w)));

  const vars = buildEnvOf(provider, 'big', {});

  assert.equal(vars.ANTHROPIC_AUTH_TOKEN, 'token');
  assert.equal(vars.CLAUDE_CODE_OAUTH_TOKEN, '');
  assert.equal(vars.ANTHROPIC_API_KEY, '');

  const without = providerFrom({ ...OTHER, ANTHROPIC_AUTH_TOKEN: '', ANTHROPIC_API_KEY: 'b' });

  assert.equal(without.auth, null, 'an API key of Anthropic\'s does not stand in for the token');
  assert.equal(buildEnvOf(without, 'big', {}).ANTHROPIC_API_KEY, '');
  assert.ok(without.warnings.some(w => /ANTHROPIC_AUTH_TOKEN is not set, so no build can sign in there/.test(w)));

  assert.equal(providerFrom({ ANTHROPIC_BASE_URL: 'https://models.example.com', ANTHROPIC_AUTH_TOKEN: 't' }).name, 'models.example.com',
    'named by its host where the operator gave no name');
});

test('the operator\'s models are offered in their order, the first by default, with what each says of itself', () => {
  const provider = providerFrom(OTHER);

  assert.deepEqual(Object.keys(provider.models), ['big', 'tiny', 'small']);
  assert.equal(provider.model, 'big');
  assert.deepEqual(provider.models.big, { id: 'example/big-1', label: 'Big 1', prices: { input: 0.6, cached: 0.15, output: 2.4 } });
  assert.deepEqual(provider.models.tiny, { id: 'example/tiny-1' });
  assert.deepEqual(provider.models.small, { id: 'example/small-1', context: 262144, pictures: false, prices: { input: 0.1, cached: 0.1, output: 0.4 } },
    'the cached price is the input price where none is named');

  const ignored = providerFrom({ ...OTHER, AGENT_MODEL: 'claude-opus-5-5' });

  assert.ok(ignored.warnings.some(w => /AGENT_MODELS names the models, so AGENT_MODEL is not read/.test(w)));
  assert.ok(providerFrom({ ANTHROPIC_BASE_URL: 'https://models.example.com', ANTHROPIC_AUTH_TOKEN: 't' }).warnings
    .some(w => /AGENT_MODELS does not name its models/.test(w)));
});

test('a catalog that is wrong is refused, saying what to fix', () => {
  refused({ AGENT_MODELS: 'big' }, /not JSON/);
  refused({ AGENT_MODELS: '[]' }, /an object of models by short name/);
  refused({ AGENT_MODELS: '{}' }, /an object of models by short name/);
  refused({ AGENT_MODELS: '{"Big Model": "x"}' }, /no short name/);
  refused({ AGENT_MODELS: '{"big": 5}' }, /the identifier of a model/);
  refused({ AGENT_MODELS: '{"big": {"label": "Big"}}' }, /names no identifier/);
  refused({ AGENT_MODELS: '{"big": {"id": "x", "effort": "max"}}' }, /says effort, which is none of/);
  refused({ AGENT_MODELS: '{"big": {"id": "x", "context": "1M"}}' }, /window in tokens/);
  refused({ AGENT_MODELS: '{"big": {"id": "x", "pictures": "no"}}' }, /true or false/);
  refused({ AGENT_MODELS: '{"big": {"id": "x", "prices": {"input": 1}}}' }, /what a million tokens cost/);
  refused({ AGENT_MODELS: '{"big": {"id": "x", "prices": {"input": 1, "output": 2, "write": 3}}}' }, /what a million tokens cost/);
  refused({ ANTHROPIC_BASE_URL: 'inference.example.com' }, /no address/);
  refused({ ANTHROPIC_BASE_URL: 'ftp://inference.example.com' }, /HTTP or HTTPS/);
  refused({ AGENT_CURRENCY: 'Euro' }, /three letters/);
});

test('the efforts are those the operator names, in the CLI\'s order, and what a job runs at is one of them', () => {
  assert.deepEqual(providerFrom({ AGENT_EFFORTS: 'max, low,high' }).efforts, ['low', 'high', 'max']);
  assert.equal(providerFrom({ AGENT_EFFORTS: 'low,high,max' }).effort, 'high');
  assert.equal(providerFrom({ AGENT_EFFORTS: 'low,max' }).effort, 'low', 'the first, where high is not offered');
  assert.equal(providerFrom({ AGENT_EFFORTS: 'low,max', AGENT_EFFORT: 'max' }).effort, 'max');
  assert.equal(providerFrom({ AGENT_EFFORT: 'extreme' }).effort, 'high');

  refused({ AGENT_EFFORTS: 'low,none' }, /AGENT_EFFORTS names efforts the CLI takes/);
  refused({ AGENT_EFFORTS: ',' }, /AGENT_EFFORTS/);
});

test('a build gets every slot of the CLI on its model, its window, and the CLI\'s settings - the operator\'s winning', () => {
  const env = { ...OTHER, CLAUDE_CODE_MAX_RETRIES: '3', ANTHROPIC_SMALL_FAST_MODEL: 'example/tiny-1', HTTPS_PROXY: 'http://elsewhere:3128', AGENT_TOKEN: 'x' };
  const provider = providerFrom(env);

  assert.deepEqual(provider.settings, ['ANTHROPIC_SMALL_FAST_MODEL', 'CLAUDE_CODE_MAX_RETRIES'], 'the CLI\'s own only, and no credential');

  const vars = buildEnvOf(provider, 'small', env);

  assert.deepEqual(vars, {
    CLAUDE_CODE_OAUTH_TOKEN: '',
    ANTHROPIC_API_KEY: '',
    ANTHROPIC_AUTH_TOKEN: 'token',
    ANTHROPIC_BASE_URL: 'https://models.example.com',
    ANTHROPIC_DEFAULT_OPUS_MODEL: 'example/small-1',
    ANTHROPIC_DEFAULT_SONNET_MODEL: 'example/small-1',
    ANTHROPIC_DEFAULT_HAIKU_MODEL: 'example/small-1',
    ANTHROPIC_DEFAULT_FABLE_MODEL: 'example/small-1',
    ANTHROPIC_SMALL_FAST_MODEL: 'example/tiny-1',
    CLAUDE_CODE_SUBAGENT_MODEL: 'example/small-1',
    CLAUDE_CODE_MAX_CONTEXT_TOKENS: '262144',
    CLAUDE_CODE_MAX_RETRIES: '3'
  });

  assert.equal(buildEnvOf(provider, 'gone', env).ANTHROPIC_DEFAULT_OPUS_MODEL, 'example/big-1', 'a model it does not know runs on the first');

  // at Anthropic the CLI's slots are its own, as they always were
  const anthropic = providerFrom({ ANTHROPIC_API_KEY: 'b' });

  assert.deepEqual(buildEnvOf(anthropic, 'sonnet', {}), { CLAUDE_CODE_OAUTH_TOKEN: '', ANTHROPIC_API_KEY: 'b', ANTHROPIC_AUTH_TOKEN: '' });
});

test('a run costs what the operator\'s prices say, what the CLI says where it knows, and nothing where it guesses', () => {
  const provider = providerFrom({ ...OTHER, AGENT_CURRENCY: 'eur' });

  const usage = (id, extra = {}) => ({ [id]: { inputTokens: 1000, cacheCreationInputTokens: 0, cacheReadInputTokens: 2000, outputTokens: 500, costBasis: 'unknown', ...extra } });

  // (1000 * 0.6 + 2000 * 0.15 + 500 * 2.4) per million
  assert.deepEqual(costOf({ modelUsage: usage('example/big-1'), total_cost_usd: 9 }, provider), { cost: 0.0021, currency: 'EUR' });
  assert.deepEqual(costOf({ modelUsage: { ...usage('example/big-1'), ...usage('example/small-1') } }, provider), { cost: 0.0026, currency: 'EUR' });

  assert.deepEqual(costOf({ modelUsage: usage('example/tiny-1'), total_cost_usd: 9 }, provider), {}, 'a guess is no cost');
  assert.deepEqual(costOf({ modelUsage: { ...usage('example/big-1'), ...usage('example/tiny-1') } }, provider), {}, 'nor is a part of one');

  const anthropic = providerFrom({});

  assert.deepEqual(costOf({ modelUsage: { 'claude-opus-5-5': { inputTokens: 1 } }, total_cost_usd: 0.25 }, anthropic), { cost: 0.25, currency: 'USD' });
  assert.deepEqual(costOf({ total_cost_usd: 0.25 }, anthropic), { cost: 0.25, currency: 'USD' }, 'a CLI from before said no more');
});

test('a retry of the CLI\'s is a run waiting, but a refused credential is the end of it', () => {
  const now = Date.parse('2026-12-02T10:00:00Z');

  assert.deepEqual(retryOf({ error_status: 429, error: 'rate_limit', attempt: 2, max_retries: 4, retry_delay_ms: 2500 }, now),
    { reason: 'rate-limited', until: '2026-12-02T10:00:02.500Z', detail: 'rate_limit (429), attempt 2 of 4' });
  assert.equal(retryOf({ error_status: 529, error: 'overloaded' }, now).reason, 'overloaded');
  assert.equal(retryOf({ error_status: 504, error: 'unknown', retry_delay_ms: 0 }, now).reason, 'other');
  assert.equal(retryOf({ error_status: 504 }, now).until, undefined);

  assert.deepEqual(retryOf({ error_status: 401, error: 'authentication_failed' }), { refused: true, status: 401 });
  assert.deepEqual(retryOf({ error_status: 403, error: 'permission_error' }), { refused: true, status: 403 });
});
