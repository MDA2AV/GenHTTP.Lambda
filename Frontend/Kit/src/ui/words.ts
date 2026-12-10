import { createContext, useContext } from 'react';

/**
 * The words of the parts the control center shares with the administration
 * console: badges, how long ago, how long something ran, what ended it.
 *
 * The console is English, and has these in English without asking for
 * anything. The editor is in the visitor's language, and hands the same words
 * in that language down through the context below.
 */
export const SHARED = {
  units: { s: 's', min: 'min', h: 'h', d: 'd' },
  /** A number with its unit: "3 min" here, "3分" where no space goes between them. */
  amount: (value: number, unit: string) => `${value} ${unit}`,
  /** Two amounts making one span: "3 h 12 min". */
  pair: (larger: string, smaller: string) => `${larger} ${smaller}`,
  never: 'never',
  justNow: 'just now',
  ago: (span: string) => `${span} ago`,
  in: (span: string) => `in ${span}`,

  /** Where something came from. */
  origins: {
    agent: 'agent',
    template: 'template',
    admin: 'operator',
    system: 'platform',
    api: 'API / editor',
    git: 'git push',
    unknown: 'unknown',
  } as Record<string, string>,

  /** Why something stopped being online. */
  endings: {
    replaced: 'replaced by a newer deployment',
    stopped: 'taken offline',
    expired: 'expired due to inactivity',
    admin: 'taken offline by operator',
    ended: 'ended',
  } as Record<string, string>,

  whatThisIs: 'About this section',
  byAgent: 'by agent',
  writtenByAgent: 'Written by an agent',
  /**
   * What the mark says of what the agent running on this server wrote: what
   * it ran on, as the agent names it - opus · high.
   */
  writtenByBuildAgent: (ranOn: string) => (ranOn ? `Written by the built-in agent (${ranOn})` : 'Written by the built-in agent'),
  byGit: 'via Git',
  pushedWithGit: 'Pushed via Git',
  more: 'More',
  of: (used: string, total: string) => `${used} of ${total}`,
  online: (version: number) => `Online · v${version}`,
  onlineTitle: (version: number) => `Online, serving version ${version}`,
  offline: 'Offline',
  offlineTitle: 'Offline: not currently serving requests',
  /**
   * What each tier is called on a badge where the installation gives it no
   * label of its own - named by what it is for.
   */
  tiers: {
    Sandbox: 'Sandbox',
    Production: 'Production',
    System: 'System',
    Demo: 'Demo',
  } as Record<string, string>,
  /** What each tier is for, shown when the badge is pointed at. */
  tierTitles: {
    Sandbox: 'For trying things out: taken offline after a period of inactivity',
    Production: 'For live apps: stays online regardless of traffic, supports custom domains, and has higher storage limits',
    System: 'Core platform app: always online, cannot be blocked, and excluded from the showcase',
    Demo: 'Read-only demo maintained by this installation',
  } as Record<string, string>,
  tier: (tier: string) => `${tier} tier`,

  /** Which way visitors came in, which the console shows as well. */
  entrances: {
    title: 'Traffic by host',
    note: 'Since server start, including WebSocket connections.',
  },

  chart: {
    showChart: 'Show chart',
    showValues: 'Show table',
    none: 'No data yet.',
    time: 'Time',
  },

  /** A list of the largest parts, of which a few are shown at first. */
  ranked: {
    showAll: (count: number) => `Show all ${count}`,
    showFewer: 'Show fewer',
  },

  diagnostics: {
    compiles: 'Compiles cleanly.',
    none: 'No messages yet. Run Check or Deploy to compile your code.',
    line: (line: number) => `line ${line}`,
  },
};

export type SharedWords = typeof SHARED;

export const SharedWordsContext = createContext<SharedWords>(SHARED);

/** The shared words, in the language of whatever is showing them. */
export const useShared = () => useContext(SharedWordsContext);
