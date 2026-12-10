import type { ReactNode } from 'react';

type Node = ReactNode;

export const summary = {
  reading: 'Loading overview…',
  readDocs: 'Read documentation',
  hint: (since: string, kept: boolean, retention: number, tier: string) =>
    `Traffic is counted since the server last started (${since}). ` +
    (kept
      ? `This lambda stays online while active and is removed after ${retention} days without visits or changes.`
      : `This lambda is in the ${tier} tier, so it stays online and stored regardless of activity.`),
  onlineFor: (duration: (text: string) => Node, version: number) => (
    <>
      Online for {duration('a while')}, serving version {version}.
    </>
  ),
  offline: 'Offline. Deploy a version to start serving requests.',
  nothing: 'No code saved yet.',
  requestsToday: 'requests today',
  lastHour: (count: number) => `${count} in the last hour`,
  hourly: 'Requests per hour (last 24 hours)',
  failed: 'failed',
  failedTitle: (failed: number, rejected: number) =>
    `${failed} server errors and ${rejected} not found or refused requests in the last 24 hours`,
  average: 'average response',
  noneYet: 'none yet',
  lastVisit: 'last visit',
  problems: 'Recent errors detected',
  openLog: 'Open logs',
  latest: 'Latest version',
  allVersions: 'All versions',
  noDescription: 'No description',
  version: (version: number) => `Version ${version}`,
  notOnline: 'not online yet',
  wanted: 'Request',
  noVersions: 'No versions yet.',
  inProgress: 'Drafts',
  allFeatures: 'All drafts',
  previewOnline: 'Preview running',
  previewOffline: 'Preview offline',
  behind: 'out of date',
  storage: 'Storage',
  /** The meter of what a version may hold, which its code and its resources share. */
  versionAllowance: 'Code and resources',
  /** The meter of what the lambda may keep, which its database and its workspace share. */
  data: 'Data',
};
