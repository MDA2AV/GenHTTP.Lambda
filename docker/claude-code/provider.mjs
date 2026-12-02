/*
 * What the builds run on: whose API the CLI talks to, what it signs in with
 * there, the models a job may ask for and what they cost, and the settings of
 * the CLI's own that every build is given.
 *
 * Anthropic, as the runner always built on - unless ANTHROPIC_BASE_URL names
 * another API that speaks Anthropic's Messages API: a provider of other
 * models, or a gateway. The CLI is the same either way, and so is this
 * image; what differs is configuration, and all of it is read here:
 *
 *   ANTHROPIC_BASE_URL     where the API is; Anthropic's without it
 *   AGENT_PROVIDER         who runs the models there, as the pages of the
 *                          installations name them where they say where what
 *                          people ask is sent; the address's host without it
 *   ANTHROPIC_AUTH_TOKEN   what the builds sign in there with, sent as a
 *                          bearer token - the only credential that goes to an
 *                          API ANTHROPIC_BASE_URL names
 *   AGENT_MODELS           the models a job may ask for, by short name, with
 *                          what the pages call them, the context window where
 *                          the CLI does not know it, whether they see pictures
 *                          and their prices (catalogOf)
 *   AGENT_EFFORTS          the efforts a job may ask for, of those the CLI
 *                          takes; AGENT_EFFORT what one runs at that names none
 *   AGENT_CURRENCY         what the prices of AGENT_MODELS are in
 *   CLAUDE_CODE_*,         the CLI's own settings: handed to every build as
 *   ANTHROPIC_*            they are, but for the credentials and the address,
 *                          which go in as chosen here (settings)
 *
 * The proxy decides what a build may reach: an API named here has to be on
 * its list as well (PROXY_ALLOW).
 *
 * Kept apart from builder.mjs, which starts a server as it is loaded, so that
 * the rules can be checked on their own (provider.test.mjs).
 */

/** A configuration the runner cannot start with; the message says what to fix. */
export class ProviderError extends Error {}

/** The efforts the CLI takes (--effort), in its order. */
export const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'];

/** Anthropic's API, where nothing names another. */
const ANTHROPIC = { name: 'Anthropic', host: 'api.anthropic.com' };

/**
 * The credentials the CLI signs in with, by what the runner calls each: a
 * token of a Claude subscription (claude setup-token), an API key billed by
 * the token, and a token another API takes as a bearer.
 */
const CREDENTIALS = { subscription: 'CLAUDE_CODE_OAUTH_TOKEN', 'api-key': 'ANTHROPIC_API_KEY', token: 'ANTHROPIC_AUTH_TOKEN' };

/**
 * What the runner decides itself, so the CLI's settings handed to every build
 * never carry it: the credentials and where they are sent.
 */
const DECIDED = new Set([...Object.values(CREDENTIALS), 'ANTHROPIC_BASE_URL']);

/**
 * The CLI's slots for a model besides the one a run is on: its aliases, the
 * small one it does chores with in the background, and its subagents. Another
 * API knows none of Anthropic's names, so where the models are the operator's
 * every slot runs on the run's own.
 */
const SLOTS = [
  'ANTHROPIC_DEFAULT_OPUS_MODEL', 'ANTHROPIC_DEFAULT_SONNET_MODEL', 'ANTHROPIC_DEFAULT_HAIKU_MODEL',
  'ANTHROPIC_DEFAULT_FABLE_MODEL', 'ANTHROPIC_SMALL_FAST_MODEL', 'CLAUDE_CODE_SUBAGENT_MODEL'
];

/** What the models of Anthropic's run as, named by AGENT_MODEL and the like - AGENT_MODEL is Opus's. */
const ANTHROPIC_MODELS = [
  ['opus', 'AGENT_MODEL', 'claude-opus-5-5'],
  ['sonnet', 'AGENT_SONNET_MODEL', 'claude-sonnet-5-5'],
  ['haiku', 'AGENT_HAIKU_MODEL', 'claude-haiku-5-5'],
  ['fable', 'AGENT_FABLE_MODEL', 'claude-fable-5-2']
];

/** A short name of a model: what a job asks for, and what a platform keeps with what the run wrote. */
const NAME = /^[a-z0-9][a-z0-9.-]{0,31}$/;

/** What a model of AGENT_MODELS may say. Anything else is a typo, and refused. */
const FIELDS = new Set(['id', 'label', 'context', 'pictures', 'prices']);

/** What its prices may say, per million tokens. */
const PRICES = new Set(['input', 'cached', 'output']);

const trimmed = value => (value ?? '').trim();

/**
 * What the builds run on, from the runner's environment.
 *
 * Throws ProviderError where it is wrong: a runner that guessed would send
 * what people ask, and a credential, somewhere the operator did not mean.
 *
 * @param {Record<string, string | undefined>} env the runner's environment
 */
export function providerFrom(env) {
  const base = trimmed(env.ANTHROPIC_BASE_URL);

  let host = ANTHROPIC.host;

  if (base) {
    let url;

    try {
      url = new URL(base);
    } catch {
      throw new ProviderError(`ANTHROPIC_BASE_URL is no address: ${base}`);
    }

    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new ProviderError(`ANTHROPIC_BASE_URL is an address of HTTP or HTTPS, not ${url.protocol}`);
    }

    host = url.hostname;
  }

  /*
   * Exactly one credential goes into a build, and the others are set empty
   * there rather than left to the CLI's own order of precedence (buildEnvOf).
   * Anthropic's own - the subscription's token, an API key - go to Anthropic
   * only: where ANTHROPIC_BASE_URL names another API, only the token for it
   * is sent there, so a key left in the environment is never handed to
   * somebody else. Where both of Anthropic's are set the subscription's wins.
   */
  const oauth = trimmed(env.CLAUDE_CODE_OAUTH_TOKEN);
  const key = trimmed(env.ANTHROPIC_API_KEY);
  const token = trimmed(env.ANTHROPIC_AUTH_TOKEN);

  const auth = base ? (token ? 'token' : null) : oauth ? 'subscription' : key ? 'api-key' : null;

  const models = catalogOf(env);
  const catalogued = trimmed(env.AGENT_MODELS) !== '';

  const efforts = effortsOf(env.AGENT_EFFORTS);
  const effort = efforts.includes(env.AGENT_EFFORT) ? env.AGENT_EFFORT : efforts.includes('high') ? 'high' : efforts[0];

  const currency = trimmed(env.AGENT_CURRENCY).toUpperCase() || 'USD';

  if (!/^[A-Z]{3}$/.test(currency)) {
    throw new ProviderError(`AGENT_CURRENCY is a code of three letters, such as EUR - not ${env.AGENT_CURRENCY}`);
  }

  // the CLI's own settings, every one the runner was given - so a setting it
  // grows is one line in a compose file, not a release of this image
  const settings = Object.keys(env)
    .filter(name => /^(CLAUDE_CODE_|ANTHROPIC_)/.test(name) && !DECIDED.has(name) && env[name] !== undefined)
    .sort();

  return {
    name: trimmed(env.AGENT_PROVIDER) || (base ? host : ANTHROPIC.name),
    host,
    // as the CLI appends its paths to it
    base: base ? base.replace(/\/+$/, '') : null,
    auth,
    credential: auth ? { name: CREDENTIALS[auth], value: { subscription: oauth, 'api-key': key, token }[auth] } : null,
    models,
    model: Object.keys(models)[0],
    catalogued,
    efforts,
    effort,
    currency,
    settings,
    warnings: warningsOf(env, { base, host, oauth, key, token, catalogued, models })
  };
}

/**
 * The models a job may ask for, by short name, in the order they are
 * offered - the first is what a job runs on that names none.
 *
 * Anthropic's four unless AGENT_MODELS names others: a JSON object of short
 * names, each the identifier the model runs as at the API, or an object of
 *
 *   id        that identifier
 *   label     what the pages call it; the short name without one
 *   context   its context window in tokens, where the CLI does not know the
 *             model and would assume another (CLAUDE_CODE_MAX_CONTEXT_TOKENS)
 *   pictures  false where it does not see pictures: a build is then told not
 *             to look at the ones people attached
 *   prices    what a million tokens cost, in AGENT_CURRENCY: input, cached
 *             (read from the cache; the input price without it), output
 *
 * @returns {Record<string, { id: string, label?: string, context?: number, pictures?: boolean, prices?: { input: number, cached: number, output: number } }>}
 */
export function catalogOf(env) {
  const text = trimmed(env.AGENT_MODELS);

  if (!text) {
    return Object.fromEntries(ANTHROPIC_MODELS.map(([name, variable, id]) => [name, { id: env[variable] ?? id }]));
  }

  let parsed;

  try {
    parsed = JSON.parse(text);
  } catch (e) {
    throw new ProviderError(`AGENT_MODELS is not JSON: ${e.message}`);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || Object.keys(parsed).length === 0) {
    throw new ProviderError('AGENT_MODELS is an object of models by short name, such as {"large": "example/large-2"}');
  }

  const models = {};

  for (const [name, entry] of Object.entries(parsed)) {
    if (!NAME.test(name)) {
      throw new ProviderError(`${JSON.stringify(name)} of AGENT_MODELS is no short name: lower case letters, digits, dots and hyphens, up to 32`);
    }

    const model = typeof entry === 'string' ? { id: entry } : entry;

    if (!model || typeof model !== 'object' || Array.isArray(model)) {
      throw new ProviderError(`${name} of AGENT_MODELS is the identifier of a model, or an object with it (id)`);
    }

    const unknown = Object.keys(model).filter(field => !FIELDS.has(field));

    if (unknown.length > 0) {
      throw new ProviderError(`${name} of AGENT_MODELS says ${unknown.join(', ')}, which is none of ${[...FIELDS].join(', ')}`);
    }

    if (typeof model.id !== 'string' || !model.id.trim()) {
      throw new ProviderError(`${name} of AGENT_MODELS names no identifier (id)`);
    }

    if (model.label !== undefined && (typeof model.label !== 'string' || !model.label.trim())) {
      throw new ProviderError(`the label of ${name} in AGENT_MODELS is a text`);
    }

    if (model.context !== undefined && !(Number.isInteger(model.context) && model.context >= 1000)) {
      throw new ProviderError(`the context of ${name} in AGENT_MODELS is its window in tokens`);
    }

    if (model.pictures !== undefined && typeof model.pictures !== 'boolean') {
      throw new ProviderError(`pictures of ${name} in AGENT_MODELS is true or false`);
    }

    models[name] = {
      id: model.id.trim(),
      ...(model.label ? { label: model.label.trim() } : {}),
      ...(model.context ? { context: model.context } : {}),
      ...(model.pictures === false ? { pictures: false } : {}),
      ...(model.prices !== undefined ? { prices: pricesOf(name, model.prices) } : {})
    };
  }

  return models;
}

function pricesOf(name, prices) {
  const fine = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;

  if (!prices || typeof prices !== 'object' || Object.keys(prices).some(field => !PRICES.has(field))
    || !fine(prices.input) || !fine(prices.output) || (prices.cached !== undefined && !fine(prices.cached))) {
    throw new ProviderError(`the prices of ${name} in AGENT_MODELS are what a million tokens cost: input, output and, where it differs, cached`);
  }

  return { input: prices.input, cached: prices.cached ?? prices.input, output: prices.output };
}

/** The efforts a job may ask for: those AGENT_EFFORTS names, in the CLI's order - every one without it. */
export function effortsOf(text) {
  if (!trimmed(text)) return [...EFFORTS];

  const named = text.split(',').map(effort => effort.trim()).filter(Boolean);
  const unknown = named.filter(effort => !EFFORTS.includes(effort));

  if (unknown.length > 0 || named.length === 0) {
    throw new ProviderError(`AGENT_EFFORTS names efforts the CLI takes, of ${EFFORTS.join(', ')} - not ${unknown.join(', ') || text}`);
  }

  return EFFORTS.filter(effort => named.includes(effort));
}

/** What is said once on startup, where the configuration works but likely not as meant. */
function warningsOf(env, { base, host, oauth, key, token, catalogued, models }) {
  const warnings = [];

  if (base) {
    if (!token) {
      warnings.push(`ANTHROPIC_BASE_URL names ${host}, but ANTHROPIC_AUTH_TOKEN is not set, so no build can sign in there`);
    }

    const anthropics = [oauth ? 'CLAUDE_CODE_OAUTH_TOKEN' : null, key ? 'ANTHROPIC_API_KEY' : null].filter(Boolean);

    if (anthropics.length > 0) {
      warnings.push(`${anthropics.join(' and ')} ${anthropics.length === 1 ? 'is' : 'are'} Anthropic's, and not sent to ${host}: `
        + 'builds sign in there with ANTHROPIC_AUTH_TOKEN only');
    }

    if (!catalogued) {
      warnings.push(`ANTHROPIC_BASE_URL names ${host}, but AGENT_MODELS does not name its models: builds ask it for `
        + `Anthropic's (${Object.values(models).map(m => m.id).join(', ')}), which it may not have`);
    }
  } else {
    if (!oauth && !key) {
      warnings.push('Neither CLAUDE_CODE_OAUTH_TOKEN nor ANTHROPIC_API_KEY is set, so no build can sign in: '
        + 'make a token of a Claude subscription with "claude setup-token", or give an API key');
    }

    if (oauth && key) {
      warnings.push('Both CLAUDE_CODE_OAUTH_TOKEN and ANTHROPIC_API_KEY are set: builds sign in with the subscription token, '
        + 'and the API key is not used - unset the token to build on the key');
    }

    if (token) {
      warnings.push('ANTHROPIC_AUTH_TOKEN is for an API that ANTHROPIC_BASE_URL names, and there is none: it is not used');
    }
  }

  const ignored = catalogued ? ANTHROPIC_MODELS.map(([, variable]) => variable).filter(variable => trimmed(env[variable])) : [];

  if (ignored.length > 0) {
    warnings.push(`AGENT_MODELS names the models, so ${ignored.join(', ')} ${ignored.length === 1 ? 'is' : 'are'} not read`);
  }

  return warnings;
}

/**
 * What a build is given besides its brief: the one credential, and the
 * others set empty; the address of the API; the model of the run in every
 * slot of the CLI's, where the models are the operator's; its context window;
 * and the CLI's settings the runner was given - by name, the values of which
 * the runner hands the docker CLI in its environment, never on its command
 * line, where every process on the machine could read a token.
 *
 * @returns {Record<string, string>} each variable and its value, empty for one set empty
 */
export function buildEnvOf(provider, name, env) {
  const model = provider.models[name] ?? provider.models[provider.model];
  const vars = {};

  for (const credential of Object.values(CREDENTIALS)) vars[credential] = '';

  if (provider.credential) vars[provider.credential.name] = provider.credential.value;

  if (provider.base) vars.ANTHROPIC_BASE_URL = provider.base;

  if (provider.catalogued) {
    for (const slot of SLOTS) vars[slot] = model.id;
  }

  if (model.context) vars.CLAUDE_CODE_MAX_CONTEXT_TOKENS = String(model.context);

  // what the operator set wins over what the runner chose for the model
  for (const setting of provider.settings) vars[setting] = env[setting];

  return vars;
}

/**
 * What a run cost, from what the CLI said at its end (the result's
 * modelUsage): by the prices of AGENT_MODELS where every model the run used
 * has some; by the CLI's own sum where it knows the prices, which it does
 * for Anthropic's models only - of another it guesses, and says so
 * (costBasis unknown); nothing otherwise.
 *
 * @returns {{ cost?: number, currency?: string }}
 */
export function costOf(result, provider) {
  const usage = result?.modelUsage && typeof result.modelUsage === 'object' ? Object.entries(result.modelUsage) : [];
  const count = value => (Number.isFinite(value) ? value : 0);

  const priced = usage.map(([id, used]) => [Object.values(provider.models).find(model => model.id === id)?.prices, used ?? {}]);

  if (priced.length > 0 && priced.every(([prices]) => prices)) {
    const cost = priced.reduce((sum, [prices, used]) => sum
      + (count(used.inputTokens) + count(used.cacheCreationInputTokens)) * prices.input
      + count(used.cacheReadInputTokens) * prices.cached
      + count(used.outputTokens) * prices.output, 0) / 1_000_000;

    return { cost: Math.round(cost * 1_000_000) / 1_000_000, currency: provider.currency };
  }

  if (Number.isFinite(result?.total_cost_usd) && !usage.some(([, used]) => used?.costBasis === 'unknown')) {
    return { cost: result.total_cost_usd, currency: 'USD' };
  }

  return {};
}

/**
 * What the CLI's retry of a call to the API (system/api_retry) means for the
 * run: it waits - the API is busy, or the run is over its rate - and says
 * until when; or, where the API refused the credential, it cannot go on at
 * all, which the CLI would otherwise try again for minutes before saying so.
 *
 * @returns {{ refused: true, status: number } | { reason: string, until?: string, detail: string }}
 */
export function retryOf(event, now = Date.now()) {
  const status = Number(event?.error_status);

  if (status === 401 || status === 403 || event?.error === 'authentication_failed') {
    return { refused: true, status: Number.isFinite(status) ? status : 401 };
  }

  const delay = Number(event?.retry_delay_ms);

  return {
    reason: status === 429 || event?.error === 'rate_limit' ? 'rate-limited'
      : status === 529 || event?.error === 'overloaded' ? 'overloaded' : 'other',
    until: Number.isFinite(delay) && delay > 0 ? new Date(now + delay).toISOString() : undefined,
    detail: `${event?.error ?? 'error'}${Number.isFinite(status) ? ` (${status})` : ''}`
      + (Number.isFinite(event?.attempt) ? `, attempt ${event.attempt}${Number.isFinite(event?.max_retries) ? ` of ${event.max_retries}` : ''}` : '')
  };
}
