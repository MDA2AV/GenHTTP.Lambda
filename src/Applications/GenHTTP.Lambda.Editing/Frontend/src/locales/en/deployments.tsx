
export const deployments = {
  hint: (until: string | null) =>
    `Deployments stay online while active${until ? ` (currently until ${until} without traffic)` : ''}. Any visit or new deployment resets this timer.`,
  takeOffline: 'Take offline',
  readFailed: 'Could not load deployment history.',
  reading: 'Loading deployment history…',
  none: 'No deployments yet.',
  noDescription: 'No description',
  deployed: (when: string, by: string) => `Deployed ${when} by ${by}`,
  duration: 'Time online',
  online: 'online',
  short: {
    replaced: 'replaced',
    stopped: 'taken offline',
    expired: 'expired',
    admin: 'stopped by operator',
    ended: 'ended',
  } as Record<string, string>,
  putBack: (version: number) => `Restore version ${version}`,
  timeline: 'Active versions over the last 7 days',
  block: (version: number, from: string, to: string | null) => `Version ${version}, ${from} to ${to ?? 'now'}`,
  weekAgo: '7 days ago',
  now: 'now',
};
