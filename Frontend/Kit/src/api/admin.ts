/**
 * The operator's panel: the installation's lambdas and what it decides about
 * each, its room, its blocks, its settings and limits, the build agent, the
 * branding and shared files, the guide and the usage report. Every call is
 * behind the admin token.
 */

import { request, withToken } from './client';
import type { RunFile } from './agent';
import type { LambdaActivity, LambdaTraffic } from './analytics';
import type { AdminBranding, BrandPreview, SharedFile, SharedFiles } from './branding';
import type { Feature } from './features';
import type { Activation, Connectivity, DeploymentResult, Lambda, LambdaSummary, VersionContent, VersionInfo } from './lambdas';
import type { ShowcaseEntry } from './showcase';
import type { SourceSettings } from './sources';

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

export interface AdminListing {
  lambdas: LambdaOverview[];
  total: number;
  deployed: number;
  /** How many the search matched; the pages are counted from this. */
  matched: number;
  page: number;
  pages: number;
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

/** The branding as the panel reads it: what the server leaves out where there is none, as none. */
const branded = (branding: AdminBranding): AdminBranding => ({
  ...branding,
  name: branding.name ?? null,
  logo: branding.logo ?? null,
  picture: branding.picture ?? null,
  styleSheet: branding.styleSheet ?? null,
});

export const adminCalls = {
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
};
