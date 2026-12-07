/*
 * The runner's configuration and the rules shared by its halves.
 *
 * Reads the runner's environment into one object (configFrom) - installations,
 * provider, concurrency, container limits, web fetch, search and defaults - so
 * every other module takes configuration as an argument rather than reading
 * process.env on load, and can be checked on its own.
 */

import { Installations, directOf } from './hosts.mjs';
import { providerFrom } from './provider.mjs';
import { sitesIn } from './sites.mjs';

/** A configuration the runner cannot start with; the message says what to fix. */
export class ConfigError extends Error {}

/*
 * How many jobs an installation may have waiting, builds and changes
 * together, before it is told to try again: a queue is a promise of a few
 * minutes, and a long one breaks it. Counted per installation, so a busy one
 * cannot fill the queue for the others.
 */
export const LONGEST_QUEUE = 12;

/**
 * The most a request may come to, in bytes: a message of 2000 characters and
 * the conversation before it, which the server cuts to 8000 more - three
 * bytes a character in Japanese or Korean - with room to spare.
 */
export const LONGEST_BODY = 256 * 1024;

/** The tool a build reads a page with, as the CLI names it. */
export const FETCH_TOOL = 'mcp__web__fetch';

/**
 * The tool a build hands the person a file with, served beside the fetch:
 * it keeps nothing, and the file is what the runner reads off the call.
 */
export const HAND_OVER_TOOL = 'mcp__web__hand_over';

/** The CLI's built-in web search tool, run at the API's server. */
export const SEARCH_TOOL = 'WebSearch';

/*
 * The files a message may come with, of a platform that hands them over:
 * the agent reads them through the platform's MCP (read_attachment), which
 * shows a picture as an image the model sees, a text as its text, and a PDF
 * or an office document as its text, a scanned page as its picture. A
 * platform from before 0.13 shows the documents as a file it cannot read, so
 * the agent can still put one into the app - upgrade the installation first.
 * The old binary formats (.doc, .xls, .ppt) are not read, so not taken.
 */
export const ATTACHMENTS = {
  types: [
    'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'text/*', 'application/json',
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.oasis.opendocument.text',
    'application/vnd.oasis.opendocument.spreadsheet',
    'application/vnd.oasis.opendocument.presentation'
  ],
  // a PDF with pictures in it is soon larger than a photo
  maxBytes: 10 * 1024 * 1024,
  maxCount: 5
};

/*
 * The tools the agent may use, and the tools it may not.
 *
 * The allowlist is the capability: everything the platform's MCP offers and
 * nothing else - but for the page fetch (FETCH_TOOL), which a job gets only
 * where its person named a site. Built-in tools are not even loaded (--tools
 * "" in docker.mjs), and the denylist names them all the same, because an
 * allowlist alone was measured not to be enough - with only the MCP tools
 * allowed, SendMessage and TaskCreate still ran, and a test agent used
 * SendMessage to talk to another Claude session on the same machine. Either
 * wall alone left only the platform's tools on 2.1.329; verify-tools.sh is
 * how you find out whether a new version has more.
 */
export const ALLOW = [
  'mcp__genhttp__platform_guide', 'mcp__genhttp__list_demos',
  'mcp__genhttp__create_lambda', 'mcp__genhttp__write_code', 'mcp__genhttp__change_code',
  'mcp__genhttp__check_code', 'mcp__genhttp__deploy', 'mcp__genhttp__read_lambda',
  'mcp__genhttp__read_logs', 'mcp__genhttp__upload_file', 'mcp__genhttp__list_files',
  'mcp__genhttp__delete_file',
  // it switches the database and secrets on, reads the database to see that
  // its migrations ran, and says which secrets the code reads; the values are
  // the owner's to enter, so it has no way to set or remove one
  'mcp__genhttp__enable_data', 'mcp__genhttp__read_database', 'mcp__genhttp__list_secrets',
  // it asks for the lambda to connect to other servers where the server has
  // to make a call; the operator decides, so asking is all it can do
  'mcp__genhttp__request_connectivity',
  // what the owner may do too, asked for: who visits, the code published,
  // the showcase, how the editor opens - and the files they attached
  'mcp__genhttp__analytics', 'mcp__genhttp__open_source', 'mcp__genhttp__showcase', 'mcp__genhttp__update_lambda',
  'mcp__genhttp__read_attachment'
];

/*
 * A change works on the lambda it was given and on no other, so it cannot
 * make one: a lambda created there would have an editor key that only the
 * model ever saw, which is a lambda nobody can find again. It works in a
 * feature, so it has the feature tools - which a build, making something
 * nobody uses yet, has no use for, and so does not get.
 */
export const CHANGE_ALLOW = [
  ...ALLOW.filter(tool => tool !== 'mcp__genhttp__create_lambda'),
  'mcp__genhttp__create_feature', 'mcp__genhttp__update_feature',
  'mcp__genhttp__merge_feature', 'mcp__genhttp__delete_feature'
  // nothing here sets a secret's value or a domain, or switches anything off
];

export const DENY = [
  'Bash', 'Read', 'Write', 'Edit', 'NotebookEdit', 'Glob', 'Grep',
  'WebFetch', 'WebSearch', 'Agent', 'Artifact', 'Monitor',
  'SendMessage', 'RemoteTrigger', 'PushNotification', 'ListAgents',
  'TaskCreate', 'TaskGet', 'TaskList', 'TaskOutput', 'TaskStop', 'TaskUpdate',
  'CronCreate', 'CronList', 'CronDelete', 'DesignSync',
  'EnterWorktree', 'ExitWorktree', 'EnterPlanMode', 'ExitPlanMode',
  'ScheduleWakeup', 'SendUserFile', 'AskUserQuestion', 'EndConversation',
  'Skill', 'ToolSearch', 'ReportFindings', 'Workflow', 'Task', 'SendFeedback'
];

/*
 * The languages the control center is written in, by the code the page sends.
 * Only used to tell the agent which language to fall back on: whatever the
 * request itself is written in comes first.
 */
export const LANGUAGES = {
  id: 'Indonesian', de: 'German', en: 'English', es: 'Spanish', fr: 'French',
  it: 'Italian', nl: 'Dutch', pl: 'Polish', pt: 'Brazilian Portuguese',
  'pt-pt': 'European Portuguese', tr: 'Turkish', ja: 'Japanese', ko: 'Korean'
};

export const clip = (s, n) => (s.length > n ? s.slice(0, n) + '…' : s);

/** Whether a job came from a platform of protocol 2. */
export const v2 = job => job.protocol === 2;

/**
 * A job without a clock: one its platform said is (unbounded, either
 * protocol), or - of protocol 2 - one it gave no time (timeout 0). Such a job
 * runs in a lane of its own.
 */
export const unbounded = job => job.unbounded === true || (v2(job) && job.timeout === 0);

/** Whether a job is held to a number of steps: protocol 2 says none with 0. */
export const counted = job => !(job.unbounded === true || (v2(job) && job.maxTurns === 0));

/*
 * A platform of protocol 2 lets a change create a lambda beside the one it was
 * handed - the owner then has its key from the platform, which knows what the
 * job created - and a build start features; both have what the other has.
 * Setting or deleting a secret stays the owner's.
 */
export const allowedOf = job => (v2(job)
  ? [...new Set([...ALLOW, ...CHANGE_ALLOW])]
  : job.kind === 'change' ? CHANGE_ALLOW : ALLOW);

/**
 * Parses the runner's configuration from an environment object.
 *
 * Throws HostsError, ProviderError or ConfigError where a setting is wrong, so
 * the runner stops at start rather than building against the wrong place.
 *
 * @param {Record<string, string | undefined>} env
 * @param {{ hosts?: Installations, provider?: ReturnType<typeof providerFrom> }} [options]
 */
export function configFrom(env, options = {}) {
  const hosts = options.hosts ?? new Installations(env);
  const provider = options.provider ?? providerFrom(env);

  /*
   * How many jobs on the clock run at once, of all installations together.
   * Each is a container of its own with the caps below, so the machine decides
   * it: AGENT_BUILD_MEMORY times this is what the builds may take at once.
   */
  const concurrency = Number.parseInt(env.AGENT_CONCURRENCY ?? '1', 10);

  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 64) {
    throw new ConfigError(`AGENT_CONCURRENCY is how many builds run at once, 1 to 64 - not ${env.AGENT_CONCURRENCY}`);
  }

  /*
   * The MCP server the proxy serves beside the platform's (fetch.mjs): the
   * page fetch, and handing a file over. AGENT_FETCH=false says the proxy
   * serves none, which leaves a build both without.
   */
  const fetchUrl = env.AGENT_FETCH === 'false' ? null : (env.AGENT_FETCH_URL || 'http://egress-proxy:3129/mcp');

  /*
   * Whose pages a build reads through it - the only way a build reaches a site
   * that is not Anthropic's, GET and HEAD to public addresses: any public site
   * (AGENT_WEB=any, the default), only the sites the person named
   * (AGENT_WEB=named, sites.mjs) or none (AGENT_WEB=off) - where a build still
   * hands files over.
   */
  const web = fetchUrl === null || env.AGENT_WEB === 'off'
    ? 'off'
    : env.AGENT_WEB === 'named' ? 'named' : 'any';

  /*
   * Whether the operator said whose pages: a platform from before says on its
   * pages that a build reads the sites a request names, so its jobs keep to
   * them unless the operator chose otherwise.
   */
  const webChosen = env.AGENT_WEB !== undefined && env.AGENT_WEB !== '';

  /*
   * A platform from before never searched, and its privacy statement says
   * nothing of it: its jobs search only where the operator set AGENT_SEARCH.
   */
  const searchChosen = env.AGENT_SEARCH !== undefined && env.AGENT_SEARCH !== '';

  /*
   * Whether a build searches the web, with the API's web search - a tool of
   * the CLI's own, which the lockdown otherwise leaves out, and which runs at
   * the API as a tool of its server: Anthropic's has one, and another API
   * likely has none, so it is on where the builds talk to Anthropic and
   * AGENT_SEARCH does not say false, and elsewhere only where it says true.
   */
  const search = env.AGENT_SEARCH !== 'false' && (provider.base === null || env.AGENT_SEARCH === 'true');

  /*
   * Which models a caller may ask for, by short name: an allowlist rather than
   * a passthrough, so visitors cannot pick arbitrary identifiers on the account.
   */
  const models = Object.fromEntries(Object.entries(provider.models).map(([name, model]) => [name, model.id]));

  /** What the pages call the models, where AGENT_MODELS says; for Anthropic's the platform knows. */
  const labels = Object.fromEntries(Object.entries(provider.models).filter(([, model]) => model.label).map(([name, model]) => [name, model.label]));

  return {
    port: Number(env.AGENT_PORT ?? 8401),
    hosts,
    shared: hosts.shared,
    provider,
    auth: provider.auth,
    models,
    labels,
    efforts: provider.efforts,
    effort: provider.effort,
    concurrency,
    maxTurns: Number(env.AGENT_MAX_TURNS ?? 60),
    timeout: Number(env.AGENT_TIMEOUT_SECONDS ?? 600) * 1000,
    fetchUrl,
    web,
    webChosen,
    search,
    searchChosen,
    cliVersion: env.AGENT_CLI_VERSION || undefined,
    noProxy: env.NO_PROXY,
    build: {
      image: env.AGENT_BUILD_IMAGE ?? 'genhttp-agent:latest',
      network: env.AGENT_BUILD_NETWORK ?? 'genhttp-build-net',
      memory: env.AGENT_BUILD_MEMORY ?? '2g',
      cpus: env.AGENT_BUILD_CPUS ?? '1.5',
      pids: env.AGENT_BUILD_PIDS ?? '256'
    },
    env
  };
}

/** The model a job runs on: the one it asked for, or the first. */
export const modelOf = (config, job) => config.provider.models[job.model] ?? config.provider.models[config.provider.model];

/** What a job may take: what its platform set, or what this runner gives a job. */
export const timeoutOf = (config, job) => (Number.isInteger(job.timeout) && job.timeout > 0 ? job.timeout * 1000 : config.timeout);

export const turnsOf = (config, job) => (Number.isInteger(job.maxTurns) && job.maxTurns > 0 ? job.maxTurns : config.maxTurns);

export const searchesFor = (config, job) => config.search && (v2(job) || config.searchChosen);

/**
 * The sites a job may read pages of: any, where the runner reads any - or
 * the ones its person named, in the request and in what they wrote before
 * in the same conversation, never in what the agent answered, which a page
 * it read could have put there.
 */
export const sitesOf = (config, job) => (config.web === 'off'
  ? []
  : config.web === 'any' && (v2(job) || config.webChosen)
    ? ['*']
    : sitesIn([job.prompt, ...(job.history ?? []).map(turn => turn.prompt)]));

/**
 * The MCP servers of a build, as the CLI reads them: the platform's is the
 * MCP of the installation that asked, from the runner's configuration.
 */
export function mcpConfigOf(config, job, sites) {
  const servers = {
    genhttp: { type: 'http', url: job.host.mcp, ...(job.ticket ? { headers: { 'X-Lambda-Agent': job.ticket } } : {}) }
  };

  // the server beside the platform's: the page fetch, for the sites the job
  // may read, and - for a platform of protocol 2 - handing over a file
  if (sites.length > 0 || (config.fetchUrl && v2(job))) {
    servers.web = { type: 'http', url: config.fetchUrl, headers: { 'X-Fetch-Sites': sites.join(',') } };
  }

  return JSON.stringify({ mcpServers: servers });
}

/*
 * What the builds reach without the proxy: the runner's own list, the page
 * fetch - which is on the proxy's host, and would be asked for through the
 * proxy otherwise, and refused - and, where several installations share the
 * runner, their MCP endpoints (directOf) - those there are as a build starts.
 */
export const directFor = config => directOf(
  config.hosts.hosts,
  config.shared,
  [config.noProxy, config.fetchUrl ? new URL(config.fetchUrl).hostname : null]
);
