/**
 * The build agent: a build from /build, a change asked of it about a lambda,
 * how either is getting on, and the files a message comes with or gets back.
 */

import { base, request, send } from './client';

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

/** Whether a change is still waiting or working. */
export const isActive = (job?: ChangeJob | null) => job?.state === 'queued' || job?.state === 'running';

export const agentCalls = {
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

  /** The agent of the installation, changing one lambda for whoever holds its key. */
  agent: {
    state: (privateKey: string) => request<AgentState>(`/lambdas/${privateKey}/agent`),
    start: (privateKey: string, change: ChangeRequest) =>
      request<AgentState>(`/lambdas/${privateKey}/agent/start`, send(change)),
    stop: (privateKey: string) => request<AgentState>(`/lambdas/${privateKey}/agent/stop`, { method: 'POST' }),
    /** Where the run under way is pushed as it goes on: see followRun. */
    events: (privateKey: string) => `${base}/lambdas/${privateKey}/agent/events`,
  },
};
