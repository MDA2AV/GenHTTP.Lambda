/**
 * Who visits a lambda and how it answers them: its analytics, written down
 * and kept for days, and its traffic, counted in memory since the server
 * started.
 */

import { request } from './client';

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

export const analyticsCalls = {
  traffic: (privateKey: string) => request<LambdaTraffic>(`/lambdas/${privateKey}/traffic`),

  analytics: (privateKey: string, days?: number) =>
    request<LambdaAnalytics>(`/lambdas/${privateKey}/analytics${days ? `?days=${days}` : ''}`),

  enableAnalytics: (privateKey: string) => request<LambdaAnalytics>(`/lambdas/${privateKey}/analytics`, { method: 'PUT' }),

  disableAnalytics: (privateKey: string) => request<void>(`/lambdas/${privateKey}/analytics`, { method: 'DELETE' }),
};
