/**
 * Typed access to /api/v1. Every call goes through `request`, which turns the
 * error shape of the server into an ApiError the pages can render.
 */

export interface Lambda {
  publicKey: string;
  privateKey: string;
  /** What it is for - Sandbox, Production, System or Demo - by its identifier; never shown as it is (see tierName). */
  tier: string;
  /** What its tier lets it have and how it is kept, as the installation set it. */
  tierPolicy: TierPolicy;
  created: string;
  modified: string;
  activeVersion?: number;
  latestVersion?: number;
  /**
   * Its own address below the hosting domain, named after its key - which sends
   * visitors on to its domain while it answers at one. See address.ts.
   */
  publicUrl: string;
  editorPath: string;
  /** When the live version went online; absent while nothing is deployed. */
  deployedAt?: string;
  /** When the deployment will be taken offline again; absent when its tier keeps it online. */
  deployedUntil?: string;
  /** When an untouched lambda is removed altogether; absent when its tier keeps it. */
  keptUntil?: string;
  /** The domain it is configured to answer at, whether or not its tier lets it. */
  domain?: string;
  /** Whether it actually answers at that domain right now. */
  domainServed: boolean;
  /** Where to link to it: its domain while that is served, its own address otherwise. See address.ts. */
  address: string;
  /** How its editor opens for somebody who has not chosen a view of their own: Full or Simple. See control/view.ts. */
  view: string;
  /** Where it is cloned with git and pushed to - holding the editor key, like editorPath. */
  gitPath: string;
  /**
   * Since when the operator has blocked it; absent while it is not. A blocked
   * lambda is offline and every change to it is refused, until the operator
   * lifts the block.
   */
  blocked?: string;
  /** Why the operator blocked it, in their words; absent while it is not, and when they gave no reason. */
  blockReason?: string;
  /** Whether its code may connect to other servers, and where the request for that stands. */
  connectivity: Connectivity;
}

/**
 * What a tier lets a lambda have and how it keeps it, as the installation set
 * it - with what the installation calls the tier, and the tier above.
 */
export interface TierPolicy {
  /** Sandbox, Production, System or Demo. */
  tier: string;
  /** What the installation calls the tier on its pages, shown as written in every language; absent for its own name. */
  label?: string | null;
  versionBytes: number;
  dataBytes: number;
  analyticsDays: number;
  /** Whether it connects to other servers while the operator decided nothing about the lambda. */
  connectivity: boolean;
  ownDomain: boolean;
  /** Whether it is taken offline once unused, and removed later; otherwise it is kept. */
  expiresWhenUnused: boolean;
  /** Whether it is the installation's own: never blocked, never in the showcase, not deleted with the editor key. */
  installation: boolean;
  /** The tier an app in it would be moved to for more; absent where there is none. */
  above?: string | null;
  aboveLabel?: string | null;
}

/**
 * Whether a lambda's code may connect to other servers - its connectivity: the
 * operator allowed it, or its tier does by default and the operator did not
 * decline it. Without it, code that connects does not compile.
 */
export interface Connectivity {
  allowed: boolean;
  /** Whether its tier allows it while nothing was decided about the lambda - production, usually. */
  included: boolean;
  /** Where the request stands; absent while nobody asked. */
  status?: ConnectivityStatus | null;
  /** Since when it stands so. */
  changed?: string | null;
  /** What the owner said it connects to, and why. */
  purpose?: string | null;
  /** What the operator said deciding it, which the owner reads. */
  note?: string | null;
}

export type ConnectivityStatus = 'Requested' | 'Allowed' | 'Declined';

/** The id of a refusal for want of connectivity, among what the compiler said. */
export const CONNECTIVITY_REFUSED = 'LAMBDA0003';

/** A lambda whose connectivity the operator decides, as the panel lists it. */
export interface ConnectivityEntry {
  publicKey: string;
  tier: string;
  activeVersion?: number | null;
  blocked?: string | null;
  connectivity: Connectivity;
  /** Whether the code online, or the newest, connects to other servers, as far as what is written tells. */
  connects: boolean;
}

export interface ConnectivityListing {
  /** Waiting for a decision, the longest waiting first. */
  requested: ConnectivityEntry[];
  /** Allowed by the operator, the most recently allowed first. */
  allowed: ConnectivityEntry[];
}

/**
 * The tiers there are, by purpose. Only an administrator moves a lambda
 * between them, and only the installation puts one among the demos.
 */
export const TIERS = ['Sandbox', 'Production', 'System', 'Demo'] as const;

/**
 * Whether a lambda is one of the installation's demos, which nobody can change.
 * The tier is the demo's identity rather than a policy: a demo is what the
 * seeder made one.
 */
export const isDemo = (tier: string) => tier === 'Demo';

/** The domain of a lambda, as its owner sees it. */
export interface DomainState {
  domain?: string;
  tier: string;
  /** Whether the tier includes a domain. */
  allowed: boolean;
  /** Whether requests to the domain reach the lambda now. */
  served: boolean;
  /** What the domain resolves to, as the server sees it. Absent without a domain. */
  dns?: { addresses: string[]; problem?: string };
  /**
   * Where the domain has to point: the name of the installation's address,
   * for a CNAME, and what it resolves to. Absent without a domain; no
   * addresses where the installation has none a domain could point to.
   */
  target?: { name?: string | null; addresses: string[] };
}

/** Which door something came through. */
export type Origin = 'template' | 'api' | 'agent' | 'git' | 'admin' | 'system';

export interface VersionInfo {
  version: number;
  created: string;
  /** What the user wanted from the version and why, in their words where possible. */
  specification?: string | null;
  /** What the version changed, in a line. */
  change?: string | null;
  origin?: Origin | null;
  /** Who wrote it, where the platform knows it: the agent of this installation, on a job it was given. */
  writer?: 'build-agent' | null;
  /** The model the agent ran on, by the name it was offered by: opus, sonnet, haiku, fable. */
  model?: string | null;
  /** The effort it ran at: low, medium, high, xhigh, max. */
  effort?: string | null;
  /** The value of each of the agent's options it ran on, by option - whatever options its integration has. */
  options?: Record<string, string> | null;
}

/** One stretch of time a version was online. */
export interface Activation {
  version: number;
  started: string;
  origin?: Origin | null;
  /** Absent while it is still online. */
  ended?: string | null;
  endedBy?: 'replaced' | 'stopped' | 'expired' | 'admin' | null;
  /** How long it was online, or has been so far. */
  seconds: number;
}

/** What was counted of a lambda's visits over some days, summed. */
export interface AnalyticsTotals {
  /** Every request answered - pages, the files they load, calls of an API. */
  hits: number;
  /** The requests that were somebody opening a page - people and programs alike. */
  views: number;
  /** Of the views, those of programs - crawlers, and whatever names no browser - rather than people. */
  botViews: number;
  /** Different visitors, each counted once a day. */
  visitors: number;
  failed: number;
  rejected: number;
  bytes: number;
  averageMillis: number;
}

/** One day of a lambda's visits, in UTC. */
export interface AnalyticsDay {
  /** yyyy-mm-dd */
  date: string;
  totals: AnalyticsTotals;
}

/** One value of what visits are counted by - a path, a host, a country code, a name. */
export interface AnalyticsValue {
  value: string;
  hits: number;
  views: number;
  /** Of the views, those programs opened rather than people. */
  botViews: number;
}

/** How a lambda's visitors reach it, as its owner is shown. */
export interface LambdaAnalytics {
  enabled: boolean;
  since: string | null;
  tier: string;
  /** How many days the answer covers, today included. */
  days: number;
  /** The most days the tier shows. */
  window: number;
  /** How many days are kept of every lambda. */
  kept: number;
  from: string;
  to: string;
  /** The first day anything was counted on - before `from` where more is kept than shown. */
  earliest: string | null;
  totals: AnalyticsTotals | null;
  /** The same number of days before, where the tier shows those too. */
  previous: AnalyticsTotals | null;
  daily: AnalyticsDay[] | null;
  pages: AnalyticsValue[] | null;
  referrers: AnalyticsValue[] | null;
  countries: AnalyticsValue[] | null;
  devices: AnalyticsValue[] | null;
  browsers: AnalyticsValue[] | null;
  systems: AnalyticsValue[] | null;
  crawlers: AnalyticsValue[] | null;
  /** When visits were last written down. */
  updated: string | null;
  intervalSeconds: number;
  /** The operators whose crawlers are confirmed by their published addresses; in `crawlers` their names stand for confirmed visits. */
  confirmedCrawlers: string[];
}

/** One interval of a lambda's traffic. */
export interface TrafficPoint {
  at: string;
  requests: number;
  /** Answered with a server error. */
  failed: number;
  /** Answered with a client error, not found included. */
  rejected: number;
  upgrades: number;
  averageMillis: number;
  bytes: number;
}

export interface LambdaTraffic {
  /** Absent for a lambda nobody has called since the server started. */
  totals?: LambdaActivity | null;
  /** The last hour by the minute, oldest first. */
  minutes: TrafficPoint[];
  /** The last day by the quarter hour, oldest first. */
  quarters: TrafficPoint[];
  statuses: { success: number; redirect: number; clientError: number; serverError: number };
  paths: { path: string; requests: number; failed: number; averageMillis: number }[];
  /** Where it was reached: the host - its own address, or its domain. Busiest first. */
  entrances: { domain?: string | null; requests: number }[];
  /** When counting started: the figures are held in memory and a restart begins them again. */
  since: string;
}

/** A line of a lambda's own log. Without the visitor's address, on purpose. */
export interface OwnerLogEntry {
  seq: number;
  at: string;
  level: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'critical';
  /** Requests, stdout, stderr, or the part of the server that spoke. */
  source: string;
  text: string;
  detail?: string | null;
  country?: string | null;
  agent?: string | null;
  repeats: number;
  /** The host the request was addressed to: the lambda's own address, or its domain. */
  domain?: string | null;
}

export interface OwnerLogPage {
  lines: OwnerLogEntry[];
  cursor: number;
  missed: number;
  /** Whether what the lambda prints is kept at all on this installation. */
  capturing: boolean;
  /** Whether the log can be read here; false where the installation sends it elsewhere, and the lines are always empty. */
  readable: boolean;
  /** Whether the log is held in memory: it reaches back minutes to hours, and is empty after a restart. */
  memory: boolean;
}

/** The dashboard in one answer. */
export interface LambdaSummary {
  lambda: Lambda;
  live?: VersionInfo | null;
  latest?: VersionInfo | null;
  versions: number;
  activation?: Activation | null;
  traffic: {
    hourRequests: number;
    hourFailed: number;
    dayRequests: number;
    dayFailed: number;
    dayRejected: number;
    averageMillis: number;
    upgrades: number;
    /** Requests per hour over the last day, oldest first. */
    hourly: number[];
    lastSeen?: string | null;
    since: string;
  };
  recentProblems: OwnerLogEntry[];
  storage: {
    version?: number | null;
    /** Every file of its code: the C# it is compiled from and whatever else it is kept with. */
    codeFiles: number;
    codeBytes: number;
    /** What it reads and serves while it runs. */
    resourceFiles: number;
    resourceBytes: number;
    workspaceFiles: number;
    workspaceBytes: number;
    servesResources: boolean;
    servesWorkspace: boolean;
    /** Whether the owner left the workspace switched on. */
    workspaceEnabled: boolean;
    /** Whether the code of that version uses the workspace at all, and so fails where it does once it is off. */
    usesWorkspace: boolean;
    /** Whether the lambda has secrets switched on. */
    secretsEnabled: boolean;
    /** How many secrets it keeps. */
    secrets: number;
    /** The secrets its code reads that have no value yet, and so fail. */
    missingSecrets?: string[] | null;
    /** Whether the lambda has its database switched on. */
    databaseEnabled: boolean;
    /** How many tables its database holds. */
    databaseTables: number;
    /** The room its database takes. */
    databaseBytes: number;
    /** Whether the code of that version connects to the database, and so fails where it does once it is off. */
    usesDatabase: boolean;
  };
  /** What the documentation of the version the storage is about says, and which of its pages it has. */
  documentation: DocumentationSummary;
  /** Whether the code of the version online, or of the newest, connects to other servers - which compiles only where connectivity is allowed. */
  connects: boolean;
  /** What this lambda may use in its tier. Nothing counts files, only what they come to. */
  limits: {
    /** How large a version may be: its code and its resources together. */
    buildBytes: number;
    /** The room its data may take: its database and its workspace together. */
    dataBytes: number;
    versions: number;
    deploymentLifetimeHours: number;
    retentionDays: number;
    /** How many features it may have open at once. */
    features: number;
  };
}

/** What a version says about itself, in docs/ and tests/ of its code. */
export interface DocumentationSummary {
  /** The first paragraph of its product page, as plain text: what the app is, in a sentence or two. */
  about?: string | null;
  product: boolean;
  decisions: boolean;
  tests: boolean;
  /** How many files the documentation and the tests come to. */
  files: number;
  /** What those weigh, which counts towards what a version may come to. */
  bytes: number;
}

/** Changes to some files: files added or replaced, names removed, passages replaced within a file. */
export interface FileChanges {
  files?: LambdaFile[];
  remove?: string[];
  edits?: { file: string; find: string; replace: string }[];
  change?: string | null;
  specification?: string | null;
}

/** A version just saved, and how putting it online went when that was asked for. */
export interface SavedVersion extends VersionInfo {
  deployment?: DeploymentResult | null;
}

export interface LambdaFile {
  name: string;
  code: string;

  /**
   * "base64" for a file that is not text, absent otherwise.
   *
   * Carried through the editor even though nothing here reads it, because
   * dropping it on the way back out would turn an image into a text file
   * full of the letters of its own encoding.
   */
  encoding?: string | null;
}

export interface VersionContent extends VersionInfo {
  /** Every file of the version, lambda.cs first. */
  files: LambdaFile[];
}

export interface Diagnostic {
  severity: string;
  id: string;
  message: string;
  line: number;
  column: number;
  /** Which file it is in; absent when it is about none of them. */
  file?: string;
}

export interface CompilationResult {
  success: boolean;
  diagnostics: Diagnostic[];
}

export interface DeploymentResult extends CompilationResult {
  lambda?: Lambda;
}

export interface Deployment {
  deployed: boolean;
  version?: number;
  deployedAt?: string;
  deployedUntil?: string;
}

export interface BuildResult {
  ok: boolean;
  url?: string;
  editorUrl?: string;
  publicKey?: string;
  privateKey?: string;
  summary?: string;
  error?: string;
  detail?: string;
  deployed?: boolean;
  /** The agent would not build it; error is what it said, in the language of the request. */
  declined?: boolean;
  /** The agent needs to know something first: question is what it asks, the next message the answer. */
  asked?: boolean | null;
  question?: string | null;
  /** What the app waits for, and whom - read off the platform's records. */
  waitsFor?: RunBlocker[] | null;
  /** What cut it short. */
  reason?: 'timeout' | 'turns' | 'unauthorised' | 'lost' | 'failed' | 'cancelled' | 'declined' | null;
}

/** A file that travelled with a run: one somebody attached, or one the agent handed back. */
export interface RunFile {
  /** What it is known by: api.attachments.url(id) reads it. */
  id: string;
  name: string;
  /** Its media type. */
  type: string;
  size: number;
  /** A line about it from the agent, for one it handed back. */
  description?: string | null;
}

/** What a run waits for while nobody works on it. */
export interface RunWait {
  reason: 'queue' | 'overloaded' | 'rate-limited' | 'preparing' | 'unreachable' | 'other';
  /** Its place in the queue, one being next. */
  position?: number | null;
  /** When it expects to go on, where that is known. */
  until?: string | null;
}

/** Something the app waits for after a run, and whom. */
export interface RunBlocker {
  who: 'operator' | 'owner';
  /** connectivity: a decision on connecting to other services; keys: keys and passwords to enter. */
  what: 'connectivity' | 'keys';
  names?: string[] | null;
}

/** How a build is getting on. */
export interface BuildProgress {
  state: string;
  steps: AgentStep[];
  result: BuildResult | null;
  waiting: number;
  seconds: number;
  limit?: number | null;
  id?: string | null;
  wait?: RunWait | null;
  options?: Record<string, string> | null;
  attachments?: RunFile[] | null;
  files?: RunFile[] | null;
}

/**
 * One thing the agent did while building or changing a lambda. Facts rather
 * than words, so /build and the control center say them in their own
 * language; only what the agent said itself (kind "say") is prose.
 */
export interface AgentStep {
  /** Seconds into the run. */
  at: number;
  /**
   * What it did. feature is starting one, update changing its notes or its
   * base, merge making it a version, discard deleting it; data is switching a
   * kind of data on, records reading the database, secrets listing them;
   * connectivity asking for the lambda to connect to other servers;
   * analytics reading who visits, or switching that on; source publishing the
   * code; web reading a page; search searching the web; attachment looking at
   * a file the person attached; showcase listing the app there; file handing a
   * file back. Kinds a later platform adds are drawn as other.
   */
  kind:
    | 'say' | 'guide' | 'demos' | 'read' | 'logs' | 'create' | 'write' | 'check' | 'deploy' | 'upload' | 'delete' | 'list'
    | 'feature' | 'update' | 'merge' | 'discard' | 'data' | 'records' | 'secrets' | 'connectivity' | 'analytics' | 'source'
    | 'web' | 'search' | 'attachment' | 'showcase' | 'file' | 'other';
  /** The kind of data switched on, for "data": database, secrets or workspace. */
  data?: string | null;
  /** The site a page was read of, for "web": its host name only. */
  site?: string | null;
  /** What the agent said, for "say". */
  text?: string | null;
  /** The tool, for "other". */
  tool?: string | null;
  /** The files written, or the one read. */
  files?: string[] | null;
  /** The files a write removed. */
  removed?: string[] | null;
  /** Whether a write replaced every file rather than some. */
  whole?: boolean | null;
  /** The workspace path of an upload or a removal. */
  path?: string | null;
  /** Whether the tool has answered. */
  done?: boolean | null;
  /** The version read, saved, merged into, put online, or made a feature's base. */
  version?: number | null;
  /** Whether a write or a deployment went online - at the preview address, for a feature. */
  online?: boolean | null;
  /** The name of the feature it was about, once a tool said it. */
  feature?: string | null;
  /** Whether it was about a feature rather than the lambda itself. */
  preview?: boolean | null;
  /** How many errors the compiler found. */
  errors?: number | null;
  /** How many errors the log held. */
  problems?: number | null;
  /** Why the platform refused the step, in its words. */
  problem?: string | null;
}

/** How a change ended, from what the tools answered. */
export interface ChangeResult {
  /** Whether it saved anything - into a feature, or as a version. */
  ok: boolean;
  /** The newest version it saved, merging included. */
  version?: number | null;
  /** The version it put online, if it put one there. */
  online?: number | null;
  deployed?: boolean | null;
  /** Whether the last version it compiled compiles, where that is known. */
  compiles?: boolean | null;
  /** The version online when it started. */
  before?: number | null;
  unchanged?: boolean | null;
  cancelled?: boolean | null;
  /** What cut it short, whether or not it had saved something by then. */
  reason?: 'unauthorised' | 'timeout' | 'turns' | 'nothing' | 'declined' | 'lost' | 'failed' | 'cancelled' | null;
  /** The agent would not make the change; summary is what it said. */
  declined?: boolean | null;
  /** It answered a question rather than change anything; summary is the answer. */
  answered?: boolean | null;
  /** The settings it changed: database, secrets or workspace switched on, analytics, source, connectivity, discarded. */
  settings?: string[] | null;
  /** What the agent said at the end, for the owner. */
  summary?: string | null;
  /** In English, for when there are no words of our own for it. */
  error?: string | null;
  detail?: string | null;
  /** The feature it left the change in, by its key, when it did not merge it. */
  feature?: string | null;
  featureName?: string | null;
  /** Whether that feature's preview is online, to be tried. */
  preview?: boolean | null;
  /** The agent needs to know something first: question is what it asks, the next message the answer. */
  asked?: boolean | null;
  question?: string | null;
  /** What the app waits for after it, and whom - read off the platform's records. */
  waitsFor?: RunBlocker[] | null;
  /** New apps it created beside this one, by public key. */
  created?: string[] | null;
  /** Those apps with their editor keys, which the platform hands to nobody but the owner who asked. */
  apps?: { publicKey: string; privateKey: string; url?: string | null; editorUrl?: string | null }[] | null;
}

export type ChangeState = 'queued' | 'running' | 'done' | 'failed' | 'cancelled';

/** A change asked of the agent, and how it is getting on. */
export interface ChangeJob {
  id: string;
  state: ChangeState;
  prompt: string;
  /** Whether it was asked to merge the change and put it online. */
  deploy: boolean;
  /** The model it is made on, by its name in the offer; absent where the agent has no option of that name. */
  model?: string | null;
  /** The effort it is made at; absent where the agent has no option of that name. */
  effort?: string | null;
  /** The value of each of the agent's options it is made on, by option. */
  options?: Record<string, string> | null;
  /** What it waits for while nobody works on it. */
  wait?: RunWait | null;
  /** The files it was asked with, and those the agent handed back so far. */
  attachments?: RunFile[] | null;
  files?: RunFile[] | null;
  /** The run it carries on from, where it does. */
  continues?: string | null;
  /** The feature it was asked to go on with; absent when it starts one of its own. */
  feature?: string | null;
  /** The version online when it was asked for. */
  before?: number | null;
  steps: AgentStep[];
  result?: ChangeResult | null;
  /** Its place in the queue; zero once it runs. */
  waiting: number;
  /** How long it has been running, counted by the agent. */
  seconds: number;
  /** How long it may run, in seconds; absent when there is no clock on it. */
  limit?: number | null;
}

/** What the Change section needs to draw itself. */
export interface AgentState {
  /** Whether this installation has an agent at all. */
  available: boolean;
  /** Builds and changes one address may ask for in a day. */
  perDay: number;
  left: number;
  /** The models and efforts a change may be asked for on. */
  offer: AgentOffer;
  /** The change under way, or the last one while the agent remembers it (an hour). */
  job?: ChangeJob | null;
}

/** One model the agent may be asked for, as the operator offers it. */
export interface OfferedModel {
  /** What it is asked for by: opus, sonnet, haiku or fable. */
  name: string;
  /** What to call it, with its version: Opus 5.5. */
  label: string;
  /** Whether it needs the installation's password - and, with it, runs without a clock. */
  password: boolean;
}

/** One option of the agent's - its model, say - with the values the operator offers. */
export interface OfferedOption {
  /** What it is asked for by, as the agent integration names it. */
  name: string;
  /** What to call it, as the integration does. */
  label: string;
  values: OfferedModel[];
  /** What a run takes where nobody chooses: offered to everybody. */
  default: string;
}

/** The files a message may come with. */
export interface AttachmentPolicy {
  /** Media types or ranges of them: image/png, image/*, text/*. */
  types: string[];
  maxBytes: number;
  maxCount: number;
}

/** What the agent may be asked for on, what a job starts on where nobody chooses, and what it does. */
export interface AgentOffer {
  /** Every option of the agent's, as its integration names them - the source of truth for choosing. */
  options?: OfferedOption[];
  /** The values of the option model, and its default, where there is one. */
  models: OfferedModel[];
  model?: string | null;
  /** The values of the option effort, the least first, and its default, where there is one. */
  efforts: string[];
  effort?: string | null;
  /** The files a message may come with; absent where the agent takes none. */
  attachments?: AttachmentPolicy | null;
  /** Whether the agent may hand files back. */
  returnsFiles?: boolean;
  /** Whose web pages it reads: none, the sites the person names, or any public one. */
  web?: 'none' | 'named' | 'any';
  searches?: boolean;
  /** Whether a run can be stopped. */
  cancels?: boolean;
  /** Whether a run may end with a question back. */
  asks?: boolean;
}

export interface ChangeRequest {
  /** What to do; may be left out where the message carries on from an earlier one. */
  prompt?: string;
  /** Merge it and put it online once it works, rather than leave it in its feature to be tried. */
  deploy: boolean;
  model?: string;
  effort?: string;
  password?: string;
  /** The language of the control center, for the agent to fall back on. */
  language?: string;
  /** The feature to go on with; left out, the agent starts a new one. */
  feature?: string;
  /** The conversation so far, oldest first, as the workspace keeps it - for the agent to understand the message by. */
  history?: { prompt: string; reply?: string | null }[];
  /** A value for each option of the agent's, by option; left out, its default. */
  options?: Record<string, string>;
  /** The files it comes with, by the id uploading each answered. */
  attachments?: string[];
  /** The words the owner reads the answer in. */
  view?: 'simple' | 'full';
  /** The earlier message this one carries on from: the one whose question it answers, or whose wait is over. */
  continues?: string;
}

/** What a build is asked with, besides what to build. */
export interface BuildChoice {
  model?: string;
  effort?: string;
  password?: string;
  options?: Record<string, string>;
  attachments?: string[];
  language?: string;
  /** The earlier build this one carries on from: the one whose question it answers, or one to try again. */
  continues?: string;
  history?: { prompt: string; reply?: string | null }[];
}

/** Whether a run has ended: anything but waiting or working. */
export const isOver = (state?: string | null) => state != null && state !== 'queued' && state !== 'running';

/**
 * Follows a run as the server pushes it - an event of the name given each
 * time it changes - until it has ended (over), then closes, before the
 * browser's own reconnecting would ask again. Where the stream cannot be had (the run is
 * not there any more, the server restarted) gone is told, and the caller
 * reads once to know which.
 */
export function followRun<T>(url: string, event: string, take: (progress: T) => void, over: (progress: T) => boolean, gone: () => void): () => void {
  if (typeof EventSource === 'undefined') {
    gone();
    return () => {};
  }

  const source = new EventSource(url);
  let closed = false;

  const close = () => {
    closed = true;
    source.close();
  };

  source.addEventListener(event, (message) => {
    if (closed) return;

    let progress: T;

    try {
      progress = JSON.parse((message as MessageEvent<string>).data) as T;
    } catch {
      return;
    }

    take(progress);

    if (over(progress)) {
      close();
    }
  });

  // a stream that fails before it starts - a 404, a 5xx - is closed for good
  // by the browser; one that broke on the way is picked up again by it
  source.onerror = () => {
    if (!closed && source.readyState === EventSource.CLOSED) {
      close();
      gone();
    }
  };

  return close;
}

/** Whether a change is still waiting or working. */
export const isActive = (job?: ChangeJob | null) => job?.state === 'queued' || job?.state === 'running';

/** Everything anybody may know about a public key. */
export interface KeyStatus {
  /** The key the way it would be stored. */
  publicKey: string;
  /** Whether it is a key a lambda could have at all. */
  valid: boolean;
  /** Whether a new lambda could be created with it. */
  available: boolean;
  /** Whether a lambda has it. */
  exists: boolean;
  /** Whether that lambda is online. */
  deployed: boolean;
  /** Why it cannot be claimed, if it cannot. */
  reason?: string;
}

export interface Completion {
  label: string;
  kind: string;
  detail: string;
  insert?: string;
}

/** Something a new lambda can be started from: a demo to copy, or nothing much. */
export interface Starter {
  id: string;
  /** What somebody would want to build, in their words. */
  title: string;
  description: string;
  /** Where the demo it copies runs, to look at first; left out for the empty lambda. */
  demo?: string | null;
}

export interface Platform {
  /** The terms of use creating a lambda accepts; none where the installation has none. */
  terms: string | null;
  /** Who runs the installation, as far as a page has to say so (see installation.ts). */
  operator: { contact: string | null; abuse: string | null; legal: boolean; start: string };
  starters: Starter[];
  /** How large a version of a new lambda may be, its code and its resources together. */
  buildBytes: number;
  /** How long a sandbox lambda may go unused before it is taken offline, and removed. */
  deploymentLifetimeHours: number;
  retentionDays: number;
  imports: string[];
  completions: Completion[];
  /** Whether the box on /build has an agent behind it, and on which models and efforts. */
  build: { available: boolean; perDay: number; offer: AgentOffer };
  /** Where a lambda answers, with {key} where its public key goes: https://{key}.genhttp.run/. See address.ts. */
  lambdaUrl: string;
  /** The tier a new lambda starts in. */
  defaultTier: TierPolicy;
  /** Every tier the operator assigns, as this installation set it. */
  tiers: TierPolicy[];
  /** How the installation presents itself on its pages (see brand.ts), and whether its operator may change that here. */
  brand: { name: string; logo?: string; changeable: boolean };
  /** Who the installation is for - cloud, home or enterprise - which the pages speak to (see profile.ts). */
  profile: string;
}

export interface TelemetrySample {
  taken: string;
  managedBytes: number;
  heapCommittedBytes: number;
  heapFragmentedBytes: number;
  workingSetBytes: number;
  privateBytes: number;
  residentBytes: number;
  anonymousBytes: number;
  jitBytes: number;
  assemblyBytes: number;
  otherFileBytes: number;
  swapBytes: number;
  gen0Collections: number;
  gen1Collections: number;
  gen2Collections: number;
  allocatedBytes: number;
  pausePercentage: number;
  cpuPercentage: number;
  threads: number;
  requests: number;
  failed: number;
  upgrades: number;
  inFlight: number;
  openSockets: number;
  averageMillis: number;
  openConnections: number;
  acceptedConnections: number;
  connections: number;
  fileDescriptors: number;
  socketDescriptors: number;
  ringDescriptors: number;
}

export interface Telemetry {
  server: {
    engine: string;
    version: string;
    runtime: string;
    platform: string;
    serverGarbageCollection: boolean;
    processors: number;
    started: string;
    uptimeSeconds: number;
    /** Whether the process serves other installations as well: what is read of it is zero then. */
    shared?: boolean;
  };
  traffic: { requests: number; failed: number; upgrades: number; openSockets: number };
  platform: { lambdas: number; deployed: number; versions: number };
  latest: TelemetrySample;
  intervalSeconds: number;
  samples: TelemetrySample[];
  events: EventHistory;
}

/** What has happened on the platform, counted by day. */
export interface EventHistory {
  /** yyyy-MM-dd, oldest first. */
  days: string[];
  series: { kind: string; counts: number[]; total: number }[];
}

export interface WorkspaceEntry {
  path: string;
  size: number;
  modified: string;
}

export interface WorkspaceListing {
  files: WorkspaceEntry[];
  folders: string[];
  /** The room the files and folders take, counted in blocks of 4 KB as the quota is. */
  usedBytes: number;
  quotaBytes: number;
  /** Whether the owner left the workspace switched on; off, it holds nothing. */
  enabled: boolean;
}

/**
 * One kind of data a lambda can keep. Data belongs to the lambda rather than
 * to a version: every version shares it, and deploying or rolling back leaves
 * it alone. The database, the workspace and the secrets so far; a kind that
 * comes later is listed the same way.
 */
export interface DataStore {
  /** Which kind: "database", the records the lambda keeps, "workspace", the files it reads and writes, or "secrets". */
  kind: string;
  enabled: boolean;
  /** Whether a lambda has it until its owner decides. */
  default: boolean;
  /** When the owner last switched it; absent while it is as it came. */
  changed?: string | null;
  /** What it holds: tables, for the database; files, for the workspace; values, for the secrets. */
  items: number;
  /** The room that takes, for a kind counted in room. */
  usedBytes: number;
  /**
   * How far it may grow, for a kind counted in room: the room of the
   * lambda's data, which the database and the workspace share, less what the
   * other takes.
   */
  quotaBytes: number;
  /** How many things it may hold, for a kind counted in things. */
  maxItems?: number | null;
}

/** One column of a table in a lambda's database. */
export interface DatabaseColumn {
  name: string;
  /** The type it was declared with, as written; SQLite does not insist on it. */
  type: string;
  notNull: boolean;
  primaryKey: boolean;
  default?: string | null;
}

/** One table or view of a lambda's database. */
export interface DatabaseTable {
  name: string;
  kind: 'table' | 'view';
  /** Absent where counting them took too long. */
  rows?: number | null;
  columns: DatabaseColumn[];
  /** Whether it is the history Evolve keeps of the migrations it applied, rather than records of the app. */
  migrations: boolean;
}

/** The database of a lambda, or of a draft's copy of it. */
export interface DatabaseInfo {
  enabled: boolean;
  usedBytes: number;
  quotaBytes: number;
  tables: DatabaseTable[];
  /** Whether the code connects to it. */
  used: boolean;
}

/**
 * A value in a row: a number, text or nothing - an integer beyond what a
 * JavaScript number holds exactly as text, a long text cut short with its
 * length, bytes by their length.
 */
export type DatabaseValue = null | number | string | { text: string; length: number } | { blob: number };

/** A page of the rows of a table. */
export interface DatabaseRows {
  table: string;
  columns: DatabaseColumn[];
  rows: DatabaseValue[][];
  total: number;
  offset: number;
  limit: number;
  /** The column they are sorted by; absent for the order they were written in. */
  order?: string | null;
  descending: boolean;
}

/** One secret, as anybody but the lambda sees it: never its value. */
export interface Secret {
  name: string;
  created: string;
  changed: string;
  /** Whether the code reads it by that name. */
  used: boolean;
}

/** The secrets of a lambda, or of a draft's copy of them. */
export interface SecretListing {
  enabled: boolean;
  secrets: Secret[];
  /** Every name the code reads. */
  used: string[];
  /** Names the code reads that have no value yet - and fails without. */
  missing: string[];
  /** Names the code asks about first, and does without. */
  optional: string[];
  limit: number;
}

/**
 * A change being worked on beside the lambda: it starts as a copy of a
 * version and of the lambda's data, can be tried at an address of its own,
 * and becomes the next version when it is merged.
 */
export interface Feature {
  /** What it is addressed by, and where its preview answers. */
  key: string;
  name: string;
  /** The branch it is in the lambda's git repository, kept when it is renamed. */
  branch: string;
  /** What the user wants from it and why. */
  specification?: string | null;
  /** What it changes, in a line - what the version it becomes will say. */
  change?: string | null;
  /** The version it is based on. */
  base: number;
  /** The newest version of the lambda. */
  newest?: number | null;
  /** Whether it can be merged: it is based on the newest version. */
  mergeable: boolean;
  origin?: Origin | null;
  created: string;
  modified: string;
  /** Whether its preview is online. */
  online: boolean;
  /** Whether its preview is online and serves what the feature holds now, rather than an earlier save. */
  current: boolean;
  /** When its preview last went online, while it is. */
  previewed?: string | null;
  /** Where its preview answers, online or not. */
  previewPath: string;
  /** How many times its files were saved, counting the ones it began with. */
  revision: number;
  /** Who wrote what it holds - its last save - where the platform knows it: the agent of this installation, on a job it was given. */
  writer?: 'build-agent' | null;
  /** The model the agent ran on, by the name it was offered by: opus, sonnet, haiku, fable. */
  model?: string | null;
  /** The effort it ran at: low, medium, high, xhigh, max. */
  effort?: string | null;
  /** The value of each of the agent's options it ran on, by option. */
  options?: Record<string, string> | null;
}

export interface FeatureContent {
  feature: Feature;
  /** Every file, lambda.cs first. */
  files: LambdaFile[];
}

export interface FeaturePreview {
  success: boolean;
  feature: Feature;
  diagnostics: Diagnostic[];
}

export interface FeatureSaved {
  feature: Feature;
  /** How putting the preview online went, when that was asked for. */
  preview?: FeaturePreview | null;
}

export interface FeatureMerge {
  merged: boolean;
  /** The version it became. */
  version?: VersionInfo | null;
  /** Why it was not merged, where its code does not compile. */
  diagnostics: Diagnostic[];
  /** How putting that version online went, when that was asked for. */
  deployment?: DeploymentResult | null;
}

export interface LambdaActivity {
  publicKey: string;
  requests: number;
  failed: number;
  upgrades: number;
  averageMillis: number;
  slowestMillis: number;
  bytesOut: number;
  firstSeen?: string;
  lastSeen?: string;
  /** Requests in the last hour, and of those the server errors. */
  hourRequests: number;
  hourFailed: number;
  /** Requests in the last day, and of those the server errors. */
  dayRequests: number;
  dayFailed: number;
}

export interface Activity {
  lambdas: LambdaActivity[];
  requests: number;
  upgrades: number;
}

export interface LambdaOverview {
  publicKey: string;
  /** The editor key. Served only to a request carrying the admin token. */
  privateKey: string;
  requests: number;
  failed: number;
  lastSeen?: string;
  tier: string;
  /** What the installation calls its tier; absent for its own name. */
  tierLabel?: string | null;
  created: string;
  modified: string;
  activeVersion?: number;
  latestVersion?: number;
  versions: number;
  deployedUntil?: string;
  keptUntil?: string;
  domain?: string;
  domainServed: boolean;
  /** Since when it is blocked; absent while it is not. */
  blocked?: string;
  /** Whether it may connect to other servers, and where its request stands. */
  connectivity?: Connectivity | null;
  /** Which of the platform's features it uses. */
  uses?: AdminLambdaUses | null;
  /** When it was last visited, as the platform writes it down - at most hourly. */
  visited?: string | null;
}

/** Which of the platform's features a lambda uses, as far as the platform's database tells. */
export interface AdminLambdaUses {
  database: boolean;
  /** Comes switched on: true unless its owner switched it off. */
  workspace: boolean;
  secrets: boolean;
  /** Since when its visits are counted; absent while they are not. */
  analyticsSince?: string | null;
  showcase: boolean;
  /** Its code is published at /source. */
  source: boolean;
  /** Features (drafts) open. */
  drafts: number;
  view: 'Full' | 'Simple';
}

/** One lambda in full, for the page the panel shows it on. */
export interface AdminLambdaDetail {
  lambda: Lambda;
  traffic: LambdaTraffic;
  versions: VersionInfo[];
  activations: Activation[];
  tiers: string[];
  /** Its block, while it has one. */
  block?: { since: string; reason?: string | null } | null;
  /** The addresses it was changed from lately, most recent first. */
  editorAddresses: EditorAddress[];
  /** The address the panel asks from, as a block would cover it; absent on one of the installation's own networks. */
  you?: string | null;
  /** Whether the code online, or the newest, connects to other servers, as far as what is written tells. */
  connects: boolean;
  /** The owner's overview of it, as the editor shows it. */
  summary?: LambdaSummary | null;
  uses?: AdminLambdaUses | null;
  /** Its entry in the showcase, while it has one. */
  showcase?: ShowcaseEntry | null;
  /** How its code is published, where its owner ever published it. */
  source?: SourceSettings | null;
  /** Its features (drafts), the most recently changed first. */
  features?: Feature[] | null;
  /** How busy it is on a typical day by the hour. */
  typicalDay?: TypicalDay | null;
  /** What the last optimization of its database did. */
  optimization?: OptimizationRecord | null;
}

/** The lambdas of the installation, counted - the demos apart and in nothing else. */
export interface AdminCensus {
  taken: string;
  total: number;
  demos: number;
  online: number;
  offline: number;
  blocked: number;
  /** By tier name: Sandbox, Production, System, Demo. */
  tiers: Record<string, number>;
  createdDay: number;
  createdWeek: number;
  createdMonth: number;
  activeMonth: number;
  /** Going offline, or removed, within seven days unless used. */
  goingOffline: number;
  removed: number;
  /** Either, each counted once: what the listing's expiring state lists. */
  expiring: number;
  uses: {
    database: number;
    workspace: number;
    secrets: number;
    analytics: number;
    showcase: number;
    source: number;
    domain: number;
    drafts: number;
    connects: number;
    requested: number;
  };
  simple: number;
  full: number;
  versions: number;
  /** Versions saved in the last thirty days, by origin. */
  saved: Record<string, number>;
  /** Of those, what the agent of this installation wrote, by model and by effort - every one, at zero where none. */
  agentModels: Record<string, number>;
  agentEfforts: Record<string, number>;
  /** The same by every value of every option of the agent's, by option. */
  agentOptions?: Record<string, Record<string, number>> | null;
}

/** How the agent was used over some days: runs and their time, by option - never what they were about. */
export interface AgentUsage {
  days: number;
  runs: number;
  builds: number;
  seconds: number;
  options: { option: string; values: { value: string; runs: number; seconds: number }[] }[];
}

/** The volume of the data directory. */
export interface AdminDisk {
  size: number;
  free: number;
}

/** The installation at a glance, for the operator's dashboards. */
export interface AdminOverview {
  lambdas: AdminCensus;
  attention: {
    connectivityWaiting: number;
    connectivityWaitingSince?: string | null;
    addressBlocks: number;
    youAreBlocked: boolean;
    usageReports: boolean;
    usageReportFailure?: string | null;
  };
  disk?: AdminDisk | null;
  newest: LambdaOverview[];
  /** Lambdas with server errors in the last hour, the most first. */
  failing: LambdaActivity[];
}

/** What one lambda takes of the room. */
export interface AdminLambdaStorage {
  publicKey: string;
  tier: string;
  dataBytes: number;
  allowedBytes: number;
  versionBytes: number;
  draftBytes: number;
  otherBytes: number;
  totalBytes: number;
}

/** The room the installation has, and what takes it. */
export interface AdminStorage {
  directory: string;
  disk?: AdminDisk | null;
  /** When the parts were measured; the walk runs hourly. */
  measured?: string | null;
  parts: { kind: string; bytes: number; files: number }[];
  lambdas: number;
  largest: AdminLambdaStorage[];
  /** Lambdas whose data is beyond their tier's allowance. */
  over: AdminLambdaStorage[];
}

/** What the listing of the lambdas is narrowed to and ordered by. */
export interface AdminQuery {
  search?: string;
  tier?: string;
  state?: string;
  /** Every one of these: database, workspace, secrets, analytics, showcase, source, domain, drafts, connects, requested. */
  uses?: string[];
  view?: string;
  /** Created in the last this many days. */
  created?: number;
  sort?: string;
  /** The installation's demos as well; they are left out unless this or the Demo tier asks for them. */
  demos?: boolean;
  page?: number;
}

/** An address a lambda was changed from with its editor key. */
export interface EditorAddress {
  address: string;
  /** What a block of it covers: the address, or the /64 of an IPv6 one. */
  range: string;
  firstSeen: string;
  lastSeen: string;
  /** Whether a block covers it now. */
  blocked: boolean;
}

/** An address the server refuses before anything else - apart from the panel. */
export interface AddressBlock {
  id: number;
  /** An IPv4 address, or the /64 of an IPv6 one. */
  address: string;
  reason?: string | null;
  /** The lambda it was blocked for, by the key it had then. */
  lambda?: string | null;
  created: string;
  expires: string;
  /** Requests it refused since the server came up. */
  refused: number;
  lastRefused?: string | null;
}

export interface AddressBlockListing {
  blocks: AddressBlock[];
  /** The address the panel asks from, as a block would cover it. */
  you?: string | null;
}

/** One line of what the server, or a lambda on it, has said. */
export interface LogEntry {
  /** Counts from one and never repeats; the cursor is built from these. */
  seq: number;
  at: string;
  level: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'critical';
  /** A logger category for the server, `stdout` or `stderr` for a lambda. */
  source: string;
  /** The lambda it belongs to, absent for the server itself. */
  lambda?: string;
  text: string;
  /** The stack trace, when there is one. */
  detail?: string;
  /** Where it came from. `<claimed> via <peer>` where a proxy said so. */
  client?: string;
  /** What the caller said it was. */
  agent?: string;
  /**
   * Two letter code of the registry the caller's range is allocated under.
   * Where the range is registered, which is not always where the caller is.
   */
  country?: string;
  /**
   * A town and a network, where a database has one — "Aveiro, PT · MEO". A
   * guess from measurement, not a fact from a registry.
   */
  place?: string;
  /** How many identical lines this one stands for; 1 is itself alone. */
  repeats: number;
  /** The host of a lambda the request was addressed to - its own address, or its domain; absent for the platform. */
  domain?: string;
}

/** One caller the log still holds something about. */
export interface LogCaller {
  client: string;
  place?: string;
  country?: string;
  agent?: string;
  /** Requests, counting a folded line by what it stands for. */
  lines: number;
  failed: number;
  first: string;
  last: string;
}

/** How the run before this one ended, when it did not end cleanly. */
export interface PreviousRun {
  started: string;
  lastSeen: string;
  minutes: number;
  /** Whether anything asked it to stop. */
  signalled: boolean;
  fault?: string;
  workingSet: number;
  requests: number;
  sockets: number;
}

export interface LogPage {
  lines: LogEntry[];
  /** Ask from here next time. */
  cursor: number;
  /** Lines dropped before this reader reached them. */
  missed: number;
  /** How many lines the log holds in memory; absent for a log kept elsewhere. */
  capacity?: number | null;
  written?: number | null;
  /** Whether what lambdas print is being kept at all. */
  capturing: boolean;
  /** Whether caller addresses are being recorded. */
  addresses: boolean;
  /** Absent when the run before this one stopped the way it meant to. */
  previous?: PreviousRun;
  /** Whether the log can be read here; false where it is sent elsewhere, and the lines are always empty. */
  readable: boolean;
  /** Whether the log lists its callers. */
  callers: boolean;
  /** What keeps the log: the name of the log integration. */
  integration?: string | null;
}

export interface AdminListing {
  lambdas: LambdaOverview[];
  total: number;
  deployed: number;
  /** How many the search matched; the pages are counted from this. */
  matched: number;
  page: number;
  pages: number;
}

export interface SemanticToken {
  line: number;
  column: number;
  length: number;
  kind: string;
}

export interface ResolvedCompletion {
  label: string;
  kind: string;
  detail: string;
  documentation?: string;
}

/** A lambda as its owner presents it on the showcase page. */
export interface ShowcaseEntry {
  publicKey: string;
  title: string;
  description: string;
  /** Where to link to it: its domain while that is served, its own address otherwise. See address.ts. */
  address: string;
  /** Its picture, versioned so it can be cached for good. */
  imagePath: string;
  imageType: string;
  imageBytes: number;
  /** Only online lambdas are listed; the owner sees theirs either way. */
  online: boolean;
  created: string;
  updated: string;
}

export interface ShowcaseListing {
  entries: ShowcaseEntry[];
  total: number;
  /** Where the next page starts; absent after the last one. */
  next?: number | null;
}

export interface ShowcaseLimits {
  title: number;
  description: number;
  imageBytes: number;
  imageTypes: string[];
  /** How an entry should read. */
  tone: string;
}

export interface OwnShowcase {
  showcase?: ShowcaseEntry | null;
  limits: ShowcaseLimits;
}

/** A license a source can be published under. */
export interface License {
  /** Its SPDX identifier, which is how it is asked for. */
  id: string;
  name: string;
  /** Roughly what it asks of whoever reuses the code. */
  kind: 'Permissive' | 'Copyleft' | 'PublicDomain';
  /** Where it is described in full. */
  url: string;
}

/** A published source, as the listing shows it. */
export interface SourceEntry {
  publicKey: string;
  /** What its owner calls it on the showcase, if it is there. */
  title?: string | null;
  /** The first paragraph of its documentation: what it is. */
  about?: string | null;
  /** What its owner says about it on the showcase, if it is there. */
  description?: string | null;
  license: License;
  stars: number;
  /** Whether the app answers right now. */
  online: boolean;
  /** Where the app answers - its domain while it has one, its own address otherwise. See address.ts. */
  address: string;
  /** Where its source is read, without a language. */
  path: string;
  /** Its picture on the showcase, if it has one. */
  imagePath?: string | null;
  latestVersion?: number | null;
  /** When its newest version was saved. */
  updated?: string | null;
  publishedAt: string;
}

export interface SourceListing {
  entries: SourceEntry[];
  total: number;
  next?: number | null;
}

export type SourceOrder = 'stars' | 'updated' | 'published';

/** A version as the history of a published source lists it: what it changed, never what was asked for. */
export interface SourceVersion {
  version: number;
  created: string;
  change?: string | null;
  origin?: Origin | null;
  /** Whether this is the version online. */
  online: boolean;
  zipPath: string;
}

export interface SourceProject {
  source: SourceEntry;
  author?: string | null;
  /** Who the license names: the author, or the authors of the lambda. */
  holder: string;
  activeVersion?: number | null;
  created: string;
  /** Newest first. */
  versions: SourceVersion[];
  /** Sent with a star, good for a day from a second on. */
  starTicket: string;
  /** Where it is cloned with git: every version, read only. */
  gitPath: string;
}

/** What a file of a packed project is to somebody reading it. */
export type SourceKind = 'code' | 'resource' | 'docs' | 'tests' | 'platform' | 'project';

export interface SourceFile {
  /** Its path below the project's folder. */
  path: string;
  size: number;
  kind: SourceKind;
}

export interface SourceTree {
  publicKey: string;
  version: number;
  /** The folder the project is in, inside the zip. */
  root: string;
  /** How large the zip is. */
  bytes: number;
  files: SourceFile[];
  zipPath: string;
}

export interface SourceFileContent {
  path: string;
  size: number;
  kind: SourceKind;
  /** Whether it is text; its text is in content unless it is too long to show. */
  text: boolean;
  content?: string | null;
  /** Where it is fetched as it is. */
  rawPath: string;
}

export interface StarResult {
  stars: number;
  starred: boolean;
  /** Whether this one changed the count. */
  counted: boolean;
}

/** Whether a lambda's source is published, as its owner sees it. */
export interface SourceSettings {
  published: boolean;
  license: License;
  author?: string | null;
  holder: string;
  stars: number;
  publishedAt: string;
  updated: string;
  /** Where it is read, without a language. */
  path: string;
}

export interface OwnSource {
  /** Absent while it never was published. */
  source?: SourceSettings | null;
  /** The default first. */
  licenses: License[];
  default: string;
  maxAuthor: number;
}

/** What the operator can switch on or off, and choose, in the panel. */
export interface AdminSettings {
  /** Whether the platform optimizes the databases itself, each in its quiet hours. */
  optimizeDatabases: boolean;
  /** Who the installation is for: cloud, home or enterprise. */
  profile: string;
  /** The profiles the operator may choose among; none where the host decided. */
  profiles: string[];
}

/** What the operator changes in the settings: what is left out stays as it is. */
export type AdminSettingsChange = Partial<Pick<AdminSettings, 'optimizeDatabases' | 'profile'>>;

/** Who may have a model of the build agent: everybody, whoever knows the password, or nobody. */
export type ModelAccess = 'open' | 'password' | 'off';

/** What the agent system says of itself. */
export interface AgentRunner {
  reachable: boolean;
  /** This installation's runs it works on now, and that wait. */
  running: number;
  queued: number;
  /** How many runs it works on at once, every installation's together, where it says. */
  concurrency?: number | null;
  /** Whatever else it says of itself, as label and value - never a credential. */
  facts?: { label: string; value: string }[] | null;
}

/** One value of an option of the agent's, and who may choose it. */
export interface AdminAgentValue {
  name: string;
  label: string;
  description?: string | null;
  access: ModelAccess;
  /** Whether the pages offer it now: one behind the password only where there is a password. */
  offered: boolean;
}

/** One option of the agent's, as its integration has it, and what the operator decided about it. */
export interface AdminAgentOption {
  name: string;
  label: string;
  values: AdminAgentValue[];
  default: string;
}

/** What a run may take: seconds and steps, zero for no limit, absent for what the agent holds a run to. */
export interface AgentLimits {
  seconds?: number | null;
  steps?: number | null;
}

/** What the agent of the installation is, where it sends what, and what it does. */
export interface AgentDescription {
  agent: string;
  vendor?: string | null;
  destinations: { name: string; address: string; what: string }[];
  web: 'none' | 'named' | 'any';
  searches: boolean;
  webPolicy?: string | null;
  attachments?: string[] | null;
  returnsFiles: boolean;
  asks: boolean;
  cancels: boolean;
}

/** What the operator decided about the build agent, and how its runner is. */
export interface AdminAgentSettings {
  /** Whether /build builds new apps, where there is an agent. */
  builds: boolean;
  /** Whether owners may ask the agent about their apps, where there is an agent. */
  changes: boolean;
  /** Every model the platform knows, in the order the pages list them. */
  models: { name: string; label: string; access: ModelAccess; offered: boolean }[];
  model: string;
  /** Every effort, the least first. */
  efforts: { name: string; offered: boolean }[];
  effort: string;
  /** Whether the installation has a password for the models behind one. */
  passwordSet: boolean;
  /** How many builds and changes one address may ask for in a day - a limit, set under Limits. */
  perDay: number;
  /** Where the runner listens; absent without one. */
  url?: string | null;
  /** What the agent system says of itself; absent without one, and in the answer to a change. */
  runner?: AgentRunner | null;
  /** Every option of the agent's - the source of truth; models and efforts are two of them, where it has them. */
  options?: AdminAgentOption[] | null;
  /** What a run may take, and a run on a value behind the password. */
  limits?: AgentLimits | null;
  guardedLimits?: AgentLimits | null;
  /** Which limits the agent holds a run to, and to what by default. */
  limitSupport?: { time: boolean; steps: boolean; defaultSeconds?: number | null; defaultSteps?: number | null } | null;
  /** What the agent is and where it sends what; absent without an agent. */
  agent?: AgentDescription | null;
}

/** What the operator decides about the build agent; what is left out stays as it is. */
export interface AdminAgentChange {
  builds?: boolean;
  changes?: boolean;
  models?: { name: string; access: ModelAccess }[];
  model?: string;
  efforts?: string[];
  effort?: string;
  /** Who may choose which values of each option, and its default; what is left out stays. */
  options?: { name: string; values?: { name: string; access: ModelAccess }[]; default?: string }[];
  limits?: AgentLimits;
  guardedLimits?: AgentLimits;
}

/** One run of the agent, as the panel lists it. */
export interface AdminAgentRun {
  /** The start of its id, as the log names it - never the whole. */
  ref: string;
  kind: 'build' | 'change';
  /** The lambda it was about or made, by public key. */
  lambda?: string | null;
  state: string;
  ending?: string | null;
  prompt: string;
  options?: Record<string, string> | null;
  created: string;
  seconds?: number | null;
  attachments?: RunFile[] | null;
  files?: RunFile[] | null;
  inputTokens?: number | null;
  outputTokens?: number | null;
  cost?: number | null;
  currency?: string | null;
  /** What went wrong, in the words of whatever it went wrong in. */
  detail?: string | null;
}

/**
 * How busy the installation, or a lambda, is on a typical day by the hour -
 * an indication, not a measurement.
 */
export interface TypicalDay {
  /** Whether enough was counted to tell the hours apart. */
  known: boolean;
  /** The requests of each hour of a typical day in UTC, from midnight on: 24 numbers. */
  hours: number[];
  /** The first hour of the quietest stretch, in UTC. */
  quietFrom: number;
  /** How many hours the quietest stretch is. */
  quietLength: number;
  /** What share of a typical day's requests falls into it, from 0 to 1. */
  quietShare: number;
  /** When counting began; absent before anything was counted. */
  since?: string | null;
  /** When what was counted was last written down. */
  updated?: string | null;
}

/** What keeping a database in shape last did. */
export interface OptimizationRecord {
  optimized: string;
  millis: number;
  /** The room it took before, in bytes. */
  before: number;
  after: number;
  /** What was done, as the database calls it. */
  steps: string[];
  /** What was left out, and why. */
  skipped: string[];
  failure?: string | null;
}

/** Whether the platform keeps the databases in shape, and how that went lately. */
export interface OptimizationOverview {
  enabled: boolean;
  /** The platform's own records and analytics, the last time. */
  platform?: OptimizationRecord | null;
  /** Lambdas' databases optimized in the last day, how many of them failed, and what they gave back. */
  lambdas: number;
  failed: number;
  freed: number;
  /** When a lambda's database was last optimized. */
  last?: string | null;
  /** The hour of the day in UTC a database whose quiet hours are not known is optimized from, for three hours. */
  fallbackFrom: number;
}

/** What an accent comes to in one theme, each as #rrggbb (see the server's BrandShades). */
export interface BrandShades {
  /** Text and marks on a dark page. */
  tint: string;
  /** Edges, marks and links. */
  line: string;
  /** Text on a light page. */
  text: string;
  /** Large text on a light page. */
  deep: string;
  /** A button, the same under the pointer, and what is written on it. */
  fill: string;
  hover: string;
  ink: string;
}

/** What the colours come to in one theme; none is what the platform's own are drawn in. */
export interface BrandTheme {
  accent?: BrandShades | null;
  second?: BrandShades | null;
  /** The two lights of the moving background. */
  firstLight?: string | null;
  secondLight?: string | null;
}

/** The colours the pages are drawn in, as #rrggbb - none for the platform's - and what they come to. */
export interface BrandColors {
  accent?: string | null;
  second?: string | null;
  light: BrandTheme;
  dark: BrandTheme;
}

/** A file the operator shares across the installation. */
export interface SharedFile {
  name: string;
  kind: 'picture' | 'font' | 'style' | 'text';
  /** What it is served as. */
  type: string;
  bytes: number;
  updated: string;
  /** Where it is found, whatever it holds by then - what a page links to. */
  path: string;
  /** Where it is found as it is now, which may be cached for good. */
  versionedPath: string;
  /** What a font draws. */
  font?: { family: string; from: number; to: number; italic: boolean } | null;
  /** What of the installation uses it: its fonts, the guide. */
  uses?: ('textFont' | 'headingFont' | 'guide')[] | null;
}

/** The shared files, how large they are together, and what one may be. */
export interface SharedFiles {
  files: SharedFile[];
  bytes: number;
  limits: {
    files: number;
    bytes: number;
    totalBytes: number;
    name: number;
    /** What a name may end in, by what the file is for. */
    types: Record<SharedFile['kind'], string[]>;
  };
}

/** The shared files each font is made of - none for the system's, and for headings set in the text's. */
export interface BrandFonts {
  text: SharedFile[];
  headings: SharedFile[];
  /** The languages of the pages, by their codes, each has too few letters for. */
  textLacks: string[];
  headingLacks: string[];
}

/** What the pages would be drawn with, worked out and not saved. */
export interface BrandPreview {
  colors: BrandColors;
  fonts: BrandFonts;
}

/** How the operator had the installation present itself: its name, its logo, its colours and its fonts. */
export interface AdminBranding {
  /** What the operator named it; none where it goes by the platform's own name. */
  name: string | null;
  /** The name its pages show. */
  shown: string;
  /** The logo the operator uploaded, if any. */
  logo: { type: string; bytes: number; updated: string } | null;
  /** Where the pages load the picture beside the name from - the logo, or the first letter of the name; none for the platform's mark. */
  picture: string | null;
  colors: BrandColors;
  fonts: BrandFonts;
  /** The style sheet the pages are sent with to be drawn this way; none where nothing of it is the operator's. */
  styleSheet: string | null;
  limits: { name: number; logoBytes: number; types: string[]; fontFiles: number };
}

/** The section the operator wrote into the guide, for the agents that build on the installation. */
export interface AdminGuideSection {
  /** Its title: the heading agents find it under. */
  title: string;
  /** Its text, Markdown, as kept. */
  text: string;
  /** How large the text is in UTF-8. */
  bytes: number;
}

/** The guide agents read first over MCP, and the operator's section of it. */
export interface AdminGuide {
  /** The guide as an agent reads it from platform_guide right now: Markdown, the operator's section first. */
  guide: string;
  /** How large the guide is in UTF-8 - what an agent's client is handed with every call. */
  bytes: number;
  /** The operator's section; none while there is none. */
  section: AdminGuideSection | null;
  limits: { title: number; textBytes: number };
}

/** The installation's daily usage report, and how the last one fared. */
export interface UsageReportStatus {
  /** Whether a report is sent once a day. */
  enabled: boolean;
  /** Where it is sent; absent while none is. */
  endpoint?: string | null;
  /** When the last one was made, whether or not it arrived. */
  attempted?: string | null;
  /** When the last one arrived. */
  sent?: string | null;
  /** Why the last attempt did not arrive. */
  failure?: string | null;
  /** The last report made, as the JSON that was sent. */
  report?: string | null;
}

/** What the installation keeps some of its data in: its database, its files or its secrets. */
export interface Integration {
  /** What it is: what keeps the database, the lambdas' files or their secrets, where the log goes, or the agent that builds apps. */
  kind: 'database' | 'files' | 'secrets' | 'log' | 'agent';
  /** What it is called, such as SQLite or PostgreSQL. */
  name: string;
  /** The assembly it is in, which names it - what a host references to use it. */
  assembly: string;
  /** Where it keeps what it keeps - never a password, a key or a connection string. */
  details: { label: string; value: string }[];
}

/** What a lambda of one tier may have, and what the tier is called, as the operator set it. */
export interface TierLimits {
  /** How large a version may be: its code and its resources together. */
  buildBytes: number;
  /** The room its data may take: its database and its workspace together. */
  dataBytes: number;
  /** How many days of its analytics its owner is shown, of the year that is kept. */
  analyticsDays: number;
  /** Whether it connects to other servers while the operator decided nothing about a lambda. */
  connectivity: boolean;
  /** What the pages call the tier, as written in every language; empty for its own name. */
  label?: string | null;
}

/** Every limit of the product, which the panel edits. */
export interface AdminLimits {
  /** Where a new lambda starts: Sandbox or Production. */
  defaultTier: string;
  sandbox: TierLimits;
  /** Never less than the sandbox's; the server refuses that. */
  production: TierLimits;
  system: TierLimits;
  /** How many versions of every lambda are kept. */
  versions: number;
  /** How many features every lambda may have open at once. */
  features: number;
  /** A sandbox lambda nobody visits or edits for this long is taken offline. */
  offlineAfterHours: number;
  /** And removed after this long. */
  removedAfterHours: number;
  showcaseImageBytes: number;
  /** Per client, across every lambda. */
  requestsPerSecond: number;
  /** Builds and changes per address and day. */
  buildsPerDay: number;
}

export class ApiError extends Error {
  /**
   * What kind of refusal the platform says it is - `Forbidden`, `Blocked`, … -
   * where it says; absent for one made before its own checks, like a token
   * that was not accepted.
   */
  readonly kind?: string;

  constructor(readonly status: number, message: string, kind?: string) {
    super(message);
    this.kind = kind;
  }
}

/**
 * Whether the operator's token was not accepted: missing (401), wrong (403),
 * or there is no panel on this installation at all (404).
 */
export const refusedToken = (error: unknown) => error instanceof ApiError && [401, 403, 404].includes(error.status);

const base = '/api/v1';

async function request<T>(path: string, init?: RequestInit, allow: number[] = []): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${base}${path}`, {
      ...init,
      headers: { Accept: 'application/json', ...(init?.body ? { 'Content-Type': 'application/json' } : {}), ...init?.headers },
    });
  } catch {
    throw new ApiError(0, 'The server could not be reached.');
  }

  if (!response.ok && !allow.includes(response.status)) {
    const { message, kind } = await describe(response);
    throw new ApiError(response.status, message, kind);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function describe(response: Response): Promise<{ message: string; kind?: string }> {
  try {
    const body = await response.json();
    return { message: body.message ?? body.error ?? `The server responded with ${response.status}.`, kind: body.message ? body.error : undefined };
  } catch {
    return { message: `The server responded with ${response.status}.` };
  }
}

const send = (body: unknown) => ({ method: 'POST', body: JSON.stringify(body) });

/** A lambda of one file, for the questions that are only ever about one. */
const single = (code: string): LambdaFile[] => [{ name: 'lambda.cs', code }];

/** The branding as the panel reads it: what the server leaves out where there is none, as none. */
const branded = (branding: AdminBranding): AdminBranding => ({
  ...branding,
  name: branding.name ?? null,
  logo: branding.logo ?? null,
  picture: branding.picture ?? null,
  styleSheet: branding.styleSheet ?? null,
});

/** The panel and the figures behind it are the parts of this API that authenticate. */
const withToken = (token: string, init: RequestInit = {}) => ({
  ...init,
  headers: { ...init.headers, 'X-Admin-Token': token },
});

export const api = {
  platform: () => request<Platform>('/system'),

  /** The text box on /build, and the agent behind it. Whether there is one is in `platform`. */
  builds: {
    start: (prompt: string, choice: BuildChoice = {}) =>
      request<{ id: string; queued: number; left?: number | null; model?: string | null; effort?: string | null }>(
        '/builds',
        send({ prompt, ...choice }),
      ),
    progress: (id: string) => request<BuildProgress>(`/builds/${id}`),
    /** Stops a build: at once while it waited, or once the agent says it stopped. */
    stop: (id: string) => request<BuildProgress>(`/builds/${id}/stop`, { method: 'POST' }),
    /** Where a build is pushed as it goes on: see followRun. */
    events: (id: string) => `${base}/builds/${id}/events`,
  },

  /** Files a message to the agent comes with, and those it hands back. */
  attachments: {
    /** Keeps a file for the next message, as the kind of file the page took it for. */
    upload: (file: File, type: string) =>
      request<RunFile>(`/attachments/?name=${encodeURIComponent(file.name)}&type=${encodeURIComponent(type)}`, {
        method: 'POST',
        body: file,
        headers: { 'Content-Type': type },
      }),
    /** Where one is read: a picture shown, any other file saved, never run. */
    url: (id: string) => `${base}/attachments/${id}`,
  },

  activity: (token: string) => request<Activity>('/telemetry/lambdas', withToken(token)),

  admin: {
    list: (token: string, query: AdminQuery = {}) => {
      const params = new URLSearchParams({ page: String(query.page ?? 1) });

      for (const [name, value] of Object.entries({ ...query, uses: query.uses?.join(',') })) {
        if (name !== 'page' && value !== undefined && value !== '' && value !== 0 && value !== false) {
          params.set(name, String(value));
        }
      }

      return request<AdminListing>(`/admin/lambdas?${params}`, withToken(token));
    },

    overview: (token: string) => request<AdminOverview>('/admin/overview', withToken(token)),

    storage: (token: string) => request<AdminStorage>('/admin/storage', withToken(token)),

    measureStorage: (token: string) => request<AdminStorage>('/admin/storage/measure', withToken(token, { method: 'POST' })),

    lambda: (token: string, publicKey: string) =>
      request<AdminLambdaDetail>(`/admin/lambdas/${encodeURIComponent(publicKey)}`, withToken(token)),

    tier: (token: string, publicKey: string, tier: string) =>
      request<AdminLambdaDetail>(`/admin/lambdas/${encodeURIComponent(publicKey)}/tier`,
        withToken(token, { method: 'PUT', body: JSON.stringify({ tier }) })),

    domain: (token: string, publicKey: string, domain: string | null) =>
      request<AdminLambdaDetail>(`/admin/lambdas/${encodeURIComponent(publicKey)}/domain`,
        withToken(token, { method: 'PUT', body: JSON.stringify({ domain }) })),

    deploy: (token: string, publicKey: string, version?: number) =>
      request<DeploymentResult>(`/admin/lambdas/${encodeURIComponent(publicKey)}/deployment/start`,
        withToken(token, { method: 'POST', body: JSON.stringify({ version: version ?? null }) }), [422]),

    version: (token: string, publicKey: string, version: number) =>
      request<VersionContent>(`/admin/lambdas/${encodeURIComponent(publicKey)}/versions/${version}`, withToken(token)),

    undeploy: (token: string, publicKey: string) =>
      request<void>(`/admin/lambdas/${encodeURIComponent(publicKey)}/deployment/stop`,
        withToken(token, { method: 'POST' })),

    remove: (token: string, publicKey: string) =>
      request<void>(`/admin/lambdas/${encodeURIComponent(publicKey)}`,
        withToken(token, { method: 'DELETE' })),

    block: (token: string, publicKey: string, reason: string, addresses: string[]) =>
      request<AdminLambdaDetail>(`/admin/lambdas/${encodeURIComponent(publicKey)}/block`,
        withToken(token, { method: 'POST', body: JSON.stringify({ reason, addresses }) })),

    unblock: (token: string, publicKey: string) =>
      request<AdminLambdaDetail>(`/admin/lambdas/${encodeURIComponent(publicKey)}/block`,
        withToken(token, { method: 'DELETE' })),

    connectivity: (token: string) => request<ConnectivityListing>('/admin/connectivity', withToken(token)),

    decideConnectivity: (token: string, publicKey: string, allow: boolean, note: string) =>
      request<AdminLambdaDetail>(`/admin/lambdas/${encodeURIComponent(publicKey)}/connectivity`,
        withToken(token, { method: 'PUT', body: JSON.stringify({ allow, note: note.trim() || null }) })),

    blocks: (token: string) => request<AddressBlockListing>('/admin/blocks', withToken(token)),

    removeBlock: (token: string, id: number) =>
      request<void>(`/admin/blocks/${id}`, withToken(token, { method: 'DELETE' })),

    settings: (token: string) => request<AdminSettings>('/admin/settings', withToken(token)),

    saveSettings: (token: string, change: AdminSettingsChange) =>
      request<AdminSettings>('/admin/settings', withToken(token, { method: 'PUT', body: JSON.stringify(change) })),

    /** Whether the build agent builds and changes apps here, and on which models and efforts. */
    agent: (token: string) => request<AdminAgentSettings>('/admin/agent', withToken(token)),

    saveAgent: (token: string, change: AdminAgentChange) =>
      request<AdminAgentSettings>('/admin/agent', withToken(token, { method: 'PUT', body: JSON.stringify(change) })),
    /** The newest runs of the agent, for looking into one that went wrong. */
    agentRuns: (token: string, take = 20) => request<AdminAgentRun[]>(`/admin/agent/runs?take=${take}`, withToken(token)),
    /** Runs and their time by option, over the days asked for. */
    agentUsage: (token: string, days = 30) => request<AgentUsage>(`/admin/agent/usage?days=${days}`, withToken(token)),

    limits: (token: string) => request<AdminLimits>('/admin/limits', withToken(token)),

    saveLimits: (token: string, limits: AdminLimits) =>
      request<AdminLimits>('/admin/limits', withToken(token, { method: 'PUT', body: JSON.stringify(limits) })),

    usageReport: (token: string) => request<UsageReportStatus>('/admin/usage-report', withToken(token)),

    quietHours: (token: string) => request<TypicalDay>('/admin/quiet-hours', withToken(token)),

    optimization: (token: string) => request<OptimizationOverview>('/admin/optimization', withToken(token)),

    integrations: (token: string) => request<Integration[]>('/admin/integrations', withToken(token)),

    branding: (token: string) => request<AdminBranding>('/admin/branding', withToken(token)).then(branded),

    rename: (token: string, name: string | null) =>
      request<AdminBranding>('/admin/branding', withToken(token, { method: 'PUT', body: JSON.stringify({ name }) })).then(branded),

    /** The picture as it is: the server tells what it is from its content. */
    uploadLogo: (token: string, logo: Blob) =>
      request<AdminBranding>('/admin/branding/logo', withToken(token, {
        method: 'PUT',
        body: logo,
        headers: { 'Content-Type': logo.type || 'application/octet-stream' },
      })).then(branded),

    removeLogo: (token: string) => request<void>('/admin/branding/logo', withToken(token, { method: 'DELETE' })),

    resetBranding: (token: string) => request<void>('/admin/branding', withToken(token, { method: 'DELETE' })),

    /** What colours and fonts would come to, changing nothing. */
    previewBranding: (token: string, accent: string | null, second: string | null, text: string[], headings: string[]) =>
      request<BrandPreview>(
        `/admin/branding/preview?${new URLSearchParams({
          ...(accent && { accent }),
          ...(second && { second }),
          ...(text.length > 0 && { text: text.join(',') }),
          ...(headings.length > 0 && { headings: headings.join(',') }),
        })}`,
        withToken(token),
      ),

    saveColors: (token: string, accent: string | null, second: string | null) =>
      request<AdminBranding>('/admin/branding/colors', withToken(token, { method: 'PUT', body: JSON.stringify({ accent, second }) })).then(branded),

    /** The fonts, by the names of the shared files they are made of. */
    saveFonts: (token: string, text: string[], headings: string[]) =>
      request<AdminBranding>('/admin/branding/fonts', withToken(token, { method: 'PUT', body: JSON.stringify({ text, headings }) })).then(branded),

    sharedFiles: (token: string) => request<SharedFiles>('/admin/shared', withToken(token)),

    /** The file as it is, in place of the one of that name. */
    shareFile: (token: string, name: string, file: Blob) =>
      request<SharedFile>(`/admin/shared/${encodeURIComponent(name)}`, withToken(token, {
        method: 'PUT',
        body: file,
        headers: { 'Content-Type': file.type || 'application/octet-stream' },
      })),

    deleteSharedFile: (token: string, name: string) =>
      request<void>(`/admin/shared/${encodeURIComponent(name)}`, withToken(token, { method: 'DELETE' })),

    guide: (token: string) =>
      request<AdminGuide>('/admin/guide', withToken(token)).then((read) => ({ ...read, section: read.section ?? null })),

    /** Answers with the section alone: the guide around it is read again. */
    saveGuide: (token: string, title: string, text: string) =>
      request<AdminGuideSection>('/admin/guide', withToken(token, { method: 'PUT', body: JSON.stringify({ title, text }) })),

    removeGuide: (token: string) => request<void>('/admin/guide', withToken(token, { method: 'DELETE' })),
  },

  /**
   * The tail of the log. Behind the token without exception - unlike the
   * figures, this is whatever somebody's code decided to print.
   */
  logs: (
    token: string,
    options: { since?: number; lambda?: string; level?: string; client?: string; limit?: number } = {},
  ) => {
    const query = new URLSearchParams();

    // no cursor means "whatever is there now", which the server answers with
    // the tail rather than the whole ring
    if (options.since !== undefined) query.set('since', String(options.since));
    if (options.lambda) query.set('lambda', options.lambda);
    if (options.level) query.set('level', options.level);
    if (options.client) query.set('client', options.client);
    if (options.limit) query.set('limit', String(options.limit));

    return request<LogPage>(`/logs?${query}`, withToken(token));
  },

  /** Everyone the log still holds something about, busiest first. */
  logCallers: (token: string, limit = 500) =>
    request<LogCaller[]>(`/logs/callers?limit=${limit}`, withToken(token)),

  telemetry: (minutes: number, token: string, days = 30) =>
    request<Telemetry>(`/telemetry?minutes=${minutes}&days=${days}`, withToken(token)),

  showcases: (skip = 0, take = 12) => request<ShowcaseListing>(`/showcases/?skip=${skip}&take=${take}`),

  /** The agent of the installation, changing one lambda for whoever holds its key. */
  agent: {
    state: (privateKey: string) => request<AgentState>(`/lambdas/${privateKey}/agent`),
    start: (privateKey: string, change: ChangeRequest) =>
      request<AgentState>(`/lambdas/${privateKey}/agent/start`, send(change)),
    stop: (privateKey: string) => request<AgentState>(`/lambdas/${privateKey}/agent/stop`, { method: 'POST' }),
    /** Where the run under way is pushed as it goes on: see followRun. */
    events: (privateKey: string) => `${base}/lambdas/${privateKey}/agent/events`,
  },

  showcase: (privateKey: string) => request<OwnShowcase>(`/lambdas/${privateKey}/showcase`),

  /** Leave the image out to keep the one there is. */
  saveShowcase: (privateKey: string, entry: { title: string; description: string; image?: string }) =>
    request<ShowcaseEntry>(`/lambdas/${privateKey}/showcase`, { method: 'PUT', body: JSON.stringify(entry) }),

  removeShowcase: (privateKey: string) => request<void>(`/lambdas/${privateKey}/showcase`, { method: 'DELETE' }),

  /** Asks the operator to let the lambda connect to other servers, saying what for. */
  requestConnectivity: (privateKey: string, purpose: string) =>
    request<Connectivity>(`/lambdas/${privateKey}/connectivity`, { method: 'PUT', body: JSON.stringify({ purpose }) }),

  /** Takes a request back, or gives up what was allowed. */
  withdrawConnectivity: (privateKey: string) => request<Connectivity>(`/lambdas/${privateKey}/connectivity`, { method: 'DELETE' }),

  /** Whether the lambda's source is published, and under which license. */
  source: (privateKey: string) => request<OwnSource>(`/lambdas/${privateKey}/source`),

  /** Publishes the source, or changes its license. Left out, a field stays as it is; an empty author names nobody. */
  publishSource: (privateKey: string, settings: { license?: string; author?: string }) =>
    request<SourceSettings>(`/lambdas/${privateKey}/source`, { method: 'PUT', body: JSON.stringify(settings) }),

  withdrawSource: (privateKey: string) => request<void>(`/lambdas/${privateKey}/source`, { method: 'DELETE' }),

  /**
   * The published sources, for anybody to read. A path of a file travels as
   * one segment with its slashes encoded, as the workspace's do.
   */
  sources: {
    list: (options: { search?: string; order?: SourceOrder; skip?: number; take?: number } = {}) => {
      const query = new URLSearchParams();

      if (options.search) query.set('search', options.search);
      if (options.order) query.set('order', options.order);
      if (options.skip) query.set('skip', String(options.skip));
      if (options.take) query.set('take', String(options.take));

      return request<SourceListing>(`/sources/?${query}`);
    },

    get: (publicKey: string) => request<SourceProject>(`/sources/${encodeURIComponent(publicKey)}`),

    /** The files of a version - packed on the first request for it, which may take a moment. */
    tree: (publicKey: string, version: number) =>
      request<SourceTree>(`/sources/${encodeURIComponent(publicKey)}/versions/${version}`),

    file: (publicKey: string, version: number, path: string) =>
      request<SourceFileContent>(`/sources/${encodeURIComponent(publicKey)}/versions/${version}/files/${encodeURIComponent(path)}`),

    /** Where a file is fetched as it is: a picture as a picture, anything else as text or bytes. */
    rawUrl: (publicKey: string, version: number, path: string, download = false) =>
      `${base}/sources/${encodeURIComponent(publicKey)}/versions/${version}/raw/${encodeURIComponent(path)}${download ? '?download=1' : ''}`,

    zipUrl: (publicKey: string, version: number) => `${base}/sources/${encodeURIComponent(publicKey)}/versions/${version}/zip`,

    star: (publicKey: string, ticket: string, starred: boolean) =>
      request<StarResult>(`/sources/${encodeURIComponent(publicKey)}/star`, send({ ticket, starred })),
  },

  domain: (privateKey: string) => request<DomainState>(`/lambdas/${privateKey}/domain`),

  setDomain: (privateKey: string, domain: string) =>
    request<DomainState>(`/lambdas/${privateKey}/domain`, { method: 'PUT', body: JSON.stringify({ domain }) }),

  removeDomain: (privateKey: string) => request<DomainState>(`/lambdas/${privateKey}/domain`, { method: 'DELETE' }),

  key: (key: string) => request<KeyStatus>(`/keys/${encodeURIComponent(key)}`),

  create: (publicKey: string | null, template: string | null = null) =>
    request<Lambda>('/lambdas', send({ publicKey, acceptedTerms: true, template })),

  get: (privateKey: string) => request<Lambda>(`/lambdas/${privateKey}`),

  changeKey: (privateKey: string, publicKey: string) =>
    request<Lambda>(`/lambdas/${privateKey}`, { method: 'PATCH', body: JSON.stringify({ publicKey }) }),

  remove: (privateKey: string) => request<void>(`/lambdas/${privateKey}`, { method: 'DELETE' }),

  /** Where the project zip is. A plain link, so the browser does the saving. */
  exportUrl: (privateKey: string) => `${base}/lambdas/${privateKey}/export`,

  versions: (privateKey: string) => request<VersionInfo[]>(`/lambdas/${privateKey}/versions`),

  /** One version with its files - only those below a folder when one is named, such as 'docs/' for its documentation. */
  version: (privateKey: string, version: number, folder?: string) =>
    request<VersionContent>(`/lambdas/${privateKey}/versions/${version}${folder ? `?folder=${encodeURIComponent(folder)}` : ''}`),

  /** Changes some files of the newest version and saves that as a new one, putting it online too when asked. */
  changeVersion: (privateKey: string, changes: FileChanges, deploy = false) =>
    request<SavedVersion>(`/lambdas/${privateKey}/versions/changes${deploy ? '?deploy=true' : ''}`, send(changes)),

  /** Stores a version; the change and the specification are the why, kept beside the what. */
  save: (privateKey: string, files: LambdaFile[], change?: string, specification?: string) =>
    request<VersionInfo>(`/lambdas/${privateKey}/versions`, send({ files, change: change || null, specification: specification || null })),

  deployment: (privateKey: string) => request<Deployment>(`/lambdas/${privateKey}/deployment`),

  /** Every stretch of time something was online, newest first. */
  deployments: (privateKey: string) => request<Activation[]>(`/lambdas/${privateKey}/deployment/history`),

  summary: (privateKey: string) => request<LambdaSummary>(`/lambdas/${privateKey}/summary`),

  traffic: (privateKey: string) => request<LambdaTraffic>(`/lambdas/${privateKey}/traffic`),
  analytics: (privateKey: string, days?: number) =>
    request<LambdaAnalytics>(`/lambdas/${privateKey}/analytics${days ? `?days=${days}` : ''}`),
  enableAnalytics: (privateKey: string) => request<LambdaAnalytics>(`/lambdas/${privateKey}/analytics`, { method: 'PUT' }),
  disableAnalytics: (privateKey: string) => request<void>(`/lambdas/${privateKey}/analytics`, { method: 'DELETE' }),

  /** The lambda's own log. No cursor answers with the tail. */
  lambdaLogs: (privateKey: string, options: { since?: number; level?: string; limit?: number } = {}) => {
    const query = new URLSearchParams();

    if (options.since !== undefined) query.set('since', String(options.since));
    if (options.level) query.set('level', options.level);
    if (options.limit) query.set('limit', String(options.limit));

    return request<OwnerLogPage>(`/lambdas/${privateKey}/logs?${query}`);
  },

  deploy: (privateKey: string, version?: number) =>
    request<DeploymentResult>(`/lambdas/${privateKey}/deployment/start`, send({ version: version ?? null }), [422]),

  undeploy: (privateKey: string) =>
    request<Lambda>(`/lambdas/${privateKey}/deployment/stop`, { method: 'POST' }),

  /*
   * A workspace path travels as one segment with its slashes encoded, so
   * "logs/today.txt" is asked for as "logs%2Ftoday.txt".
   */
  files: (privateKey: string) => request<WorkspaceListing>(`/lambdas/${privateKey}/files`),

  createFolder: (privateKey: string, path: string) =>
    request<WorkspaceListing>(`/lambdas/${privateKey}/folders/${encodeURIComponent(path)}`, { method: 'PUT' }),

  readFile: (privateKey: string, path: string) =>
    request<{ path: string; content: string; size: number }>(
      `/lambdas/${privateKey}/files/${encodeURIComponent(path)}`,
    ),

  /** A file as it is, streamed: for a download link, and for anything too large to send as base64. */
  fileUrl: (privateKey: string, path: string) => `${base}/lambdas/${privateKey}/files/${encodeURIComponent(path)}/content`,

  /** Sends a file as it is, streamed to the disk however large it is. */
  uploadFile: (privateKey: string, path: string, content: Blob) =>
    request<WorkspaceEntry>(`/lambdas/${privateKey}/files/${encodeURIComponent(path)}/content`, {
      method: 'PUT',
      body: content,
      headers: { 'Content-Type': 'application/octet-stream' },
    }),

  deleteFile: (privateKey: string, path: string) =>
    request<void>(`/lambdas/${privateKey}/files/${encodeURIComponent(path)}`, { method: 'DELETE' }),

  /** Every kind of data there is, and how the lambda has it. */
  data: (privateKey: string) => request<DataStore[]>(`/lambdas/${privateKey}/data`),

  /** Switches a kind of data on. */
  enableData: (privateKey: string, kind: string) =>
    request<DataStore>(`/lambdas/${privateKey}/data/${encodeURIComponent(kind)}`, { method: 'PUT' }),

  /** Switches a kind of data off, deleting everything it held. */
  disableData: (privateKey: string, kind: string) =>
    request<DataStore>(`/lambdas/${privateKey}/data/${encodeURIComponent(kind)}`, { method: 'DELETE' }),

  /**
   * The database of a lambda - or, given a feature, of its copy. Read only:
   * what is in it is written by the lambda.
   */
  database: {
    get: (privateKey: string, feature?: string) =>
      request<DatabaseInfo>(`/lambdas/${privateKey}${feature ? `/features/${feature}` : ''}/database`),

    rows: (privateKey: string, table: string, page: { offset: number; limit: number; order?: string | null; descending: boolean }, feature?: string) => {
      const query = new URLSearchParams({ offset: String(page.offset), limit: String(page.limit), descending: String(page.descending) });

      if (page.order) {
        query.set('order', page.order);
      }

      return request<DatabaseRows>(`/lambdas/${privateKey}${feature ? `/features/${feature}` : ''}/database/tables/${encodeURIComponent(table)}?${query}`);
    },
  },

  /**
   * The secrets of a lambda - or, given a feature, of its copy. A value goes
   * in and never comes out: there is no call that reads one.
   */
  secrets: {
    list: (privateKey: string, feature?: string) =>
      request<SecretListing>(`/lambdas/${privateKey}${feature ? `/features/${feature}` : ''}/secrets`),

    set: (privateKey: string, name: string, value: string, feature?: string) =>
      request<Secret>(`/lambdas/${privateKey}${feature ? `/features/${feature}` : ''}/secrets/${encodeURIComponent(name)}`, {
        method: 'PUT',
        body: JSON.stringify({ value }),
      }),

    remove: (privateKey: string, name: string, feature?: string) =>
      request<void>(`/lambdas/${privateKey}${feature ? `/features/${feature}` : ''}/secrets/${encodeURIComponent(name)}`, { method: 'DELETE' }),
  },

  /**
   * The features of a lambda: changes worked on beside it, each with a copy
   * of the data and a preview of its own, until they are merged or deleted.
   */
  feature: {
    list: (privateKey: string) => request<Feature[]>(`/lambdas/${privateKey}/features`),

    /** Starts one from a version - the newest when none is named. */
    create: (privateKey: string, name: string, specification?: string, base?: number) =>
      request<Feature>(`/lambdas/${privateKey}/features`, send({ name, specification: specification || null, base: base ?? null })),

    /** One feature with its files - only those below a folder when one is named. */
    get: (privateKey: string, feature: string, folder?: string) =>
      request<FeatureContent>(`/lambdas/${privateKey}/features/${feature}${folder ? `?folder=${encodeURIComponent(folder)}` : ''}`),

    /** Changes some of its files, leaving the rest as they are, and puts its preview online as well if asked. */
    change: (privateKey: string, feature: string, changes: FileChanges, deploy = false) =>
      request<FeatureSaved>(`/lambdas/${privateKey}/features/${feature}/changes${deploy ? '?deploy=true' : ''}`, send(changes)),

    /** What is left out stays as it is. */
    update: (privateKey: string, feature: string, update: { name?: string; specification?: string; change?: string; base?: number }) =>
      request<Feature>(`/lambdas/${privateKey}/features/${feature}`, { method: 'PATCH', body: JSON.stringify(update) }),

    remove: (privateKey: string, feature: string) => request<void>(`/lambdas/${privateKey}/features/${feature}`, { method: 'DELETE' }),

    /**
     * Replaces every file it holds, and puts its preview online as well if
     * asked. Given the save the files were made from, it is refused with 409
     * when the feature was saved again since.
     */
    save: (privateKey: string, feature: string, files: LambdaFile[], deploy = false, revision?: number) =>
      request<FeatureSaved>(`/lambdas/${privateKey}/features/${feature}/files${deploy ? '?deploy=true' : ''}`, {
        method: 'PUT',
        body: JSON.stringify({ files, revision: revision ?? null }),
      }),

    /** Puts what it holds online at its preview address. A failure answers 422, and the preview stays as it was. */
    preview: (privateKey: string, feature: string) =>
      request<FeaturePreview>(`/lambdas/${privateKey}/features/${feature}/preview/start`, { method: 'POST' }, [422]),

    stop: (privateKey: string, feature: string) =>
      request<Feature>(`/lambdas/${privateKey}/features/${feature}/preview/stop`, { method: 'POST' }),

    /** What its preview has been doing, kept apart from the lambda's own log. */
    logs: (privateKey: string, feature: string, options: { since?: number; level?: string; limit?: number } = {}) => {
      const query = new URLSearchParams();

      if (options.since !== undefined) query.set('since', String(options.since));
      if (options.level) query.set('level', options.level);
      if (options.limit) query.set('limit', String(options.limit));

      return request<OwnerLogPage>(`/lambdas/${privateKey}/features/${feature}/logs?${query}`);
    },

    /** Its copy of the lambda's data, kind by kind. */
    data: (privateKey: string, feature: string) => request<DataStore[]>(`/lambdas/${privateKey}/features/${feature}/data`),

    /** Throws its copy of the data away and copies the lambda's again. */
    refresh: (privateKey: string, feature: string) =>
      request<Feature>(`/lambdas/${privateKey}/features/${feature}/data/refresh`, { method: 'POST' }),

    /**
     * Makes it the next version and deletes it. Answers 422 while its code
     * does not compile, and refuses with 409 while it is not based on the
     * newest version.
     */
    merge: (privateKey: string, feature: string, merge: { deploy: boolean; change?: string; specification?: string }) =>
      request<FeatureMerge>(`/lambdas/${privateKey}/features/${feature}/merge`, send({
        deploy: merge.deploy,
        change: merge.change || null,
        specification: merge.specification || null,
      }), [422]),

    zipUrl: (privateKey: string, feature: string) => `${base}/lambdas/${privateKey}/features/${feature}/zip`,

    /** Its copy of the workspace, addressed the way the lambda's own is. */
    workspace: {
      list: (privateKey: string, feature: string) =>
        request<WorkspaceListing>(`/lambdas/${privateKey}/features/${feature}/workspace`),

      read: (privateKey: string, feature: string, path: string) =>
        request<{ path: string; content: string; size: number }>(
          `/lambdas/${privateKey}/features/${feature}/workspace/${encodeURIComponent(path)}`,
        ),

      url: (privateKey: string, feature: string, path: string) =>
        `${base}/lambdas/${privateKey}/features/${feature}/workspace/${encodeURIComponent(path)}/content`,

      upload: (privateKey: string, feature: string, path: string, content: Blob) =>
        request<WorkspaceEntry>(`/lambdas/${privateKey}/features/${feature}/workspace/${encodeURIComponent(path)}/content`, {
          method: 'PUT',
          body: content,
          headers: { 'Content-Type': 'application/octet-stream' },
        }),

      remove: (privateKey: string, feature: string, path: string) =>
        request<void>(`/lambdas/${privateKey}/features/${feature}/workspace/${encodeURIComponent(path)}`, { method: 'DELETE' }),

    },
  },

  /*
   * Questions for the compiler. They share one request shape; the ones about
   * a single file are sent just that file, which is all the editor's
   * providers have at hand.
   */
  check: (privateKey: string, files: LambdaFile[]) =>
    request<CompilationResult>(`/lambdas/${privateKey}/code/check`, send({ files })),

  semantics: (privateKey: string, code: string) =>
    request<{ tokens: SemanticToken[] }>(`/lambdas/${privateKey}/code/semantics`, send({ files: single(code) })),

  completions: (privateKey: string, code: string, line: number, column: number) =>
    request<{ completions: ResolvedCompletion[] }>(`/lambdas/${privateKey}/code/completions`,
      send({ files: single(code), line, column })),

  definition: (privateKey: string, files: LambdaFile[], file: string, line: number, column: number) =>
    request<{ file: string | null; line: number; column: number; length: number }>(
      `/lambdas/${privateKey}/code/definition`,
      send({ files, file, line, column })),
};
