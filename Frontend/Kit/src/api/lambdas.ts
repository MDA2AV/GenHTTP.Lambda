/**
 * A lambda as whoever holds its editor key has it: the lambda and its tier,
 * its versions and what was online when, its domain, whether it may connect
 * to other servers, the summary of the dashboard, and its own log.
 */

import { base, logQuery, request, send, type LogQuery } from './client';
import type { CompilationResult } from './code';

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

export interface DeploymentResult extends CompilationResult {
  lambda?: Lambda;
}

export interface Deployment {
  deployed: boolean;
  version?: number;
  deployedAt?: string;
  deployedUntil?: string;
}

/** The calls about a lambda itself, which `api` has at its root. */
export const lambdaCalls = {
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

  deploy: (privateKey: string, version?: number) =>
    request<DeploymentResult>(`/lambdas/${privateKey}/deployment/start`, send({ version: version ?? null }), [422]),

  undeploy: (privateKey: string) =>
    request<Lambda>(`/lambdas/${privateKey}/deployment/stop`, { method: 'POST' }),

  summary: (privateKey: string) => request<LambdaSummary>(`/lambdas/${privateKey}/summary`),

  /** The lambda's own log. No cursor answers with the tail. */
  lambdaLogs: (privateKey: string, options: Pick<LogQuery, 'since' | 'level' | 'limit'> = {}) =>
    request<OwnerLogPage>(`/lambdas/${privateKey}/logs?${logQuery(options)}`),

  domain: (privateKey: string) => request<DomainState>(`/lambdas/${privateKey}/domain`),

  setDomain: (privateKey: string, domain: string) =>
    request<DomainState>(`/lambdas/${privateKey}/domain`, { method: 'PUT', body: JSON.stringify({ domain }) }),

  removeDomain: (privateKey: string) => request<DomainState>(`/lambdas/${privateKey}/domain`, { method: 'DELETE' }),

  /** Asks the operator to let the lambda connect to other servers, saying what for. */
  requestConnectivity: (privateKey: string, purpose: string) =>
    request<Connectivity>(`/lambdas/${privateKey}/connectivity`, { method: 'PUT', body: JSON.stringify({ purpose }) }),

  /** Takes a request back, or gives up what was allowed. */
  withdrawConnectivity: (privateKey: string) => request<Connectivity>(`/lambdas/${privateKey}/connectivity`, { method: 'DELETE' }),
};
