
export const logs = {
  readFailed: 'Could not load logs.',
  hint: (capturing: boolean, memory: boolean) =>
    'Live stream of requests, console output, and errors.' +
    (capturing ? '' : ' Console output capture is disabled on this installation, so only requests and errors are shown.') +
    (memory ? ' Stored in a shared in-memory ring buffer covering recent minutes to hours, cleared on server restart.' : '') +
    ' Visitor IP addresses are hidden.',
  featureHint: (capturing: boolean, memory: boolean) =>
    'Live stream of requests, output, and errors from this draft’s preview.' +
    (capturing ? '' : ' Console output capture is disabled on this installation, so only requests and errors are shown.') +
    ' Kept separate from your live app’s logs.' +
    (memory ? ' Stored in memory covering recent minutes to hours.' : ''),
  /** Shown instead of the log where the installation sends it to a log system of its own, which cannot be read from here. */
  elsewhere:
    'This installation forwards logs to an external logging service, so they aren’t visible here. Test your app directly or ask the site operator if you need error details.',
  nothingPreview: 'No log entries yet. Open the draft preview to see requests appear here.',
  search: 'Search',
  searchLabel: 'Search logs',
  resume: 'Resume live updates',
  pause: 'Pause live updates',
  paused: 'Paused',
  live: 'Live',
  show: 'Filter',
  all: 'All',
  requests: 'Requests',
  output: 'Output',
  problems: 'Errors',
  reading: 'Loading logs…',
  noProblems: 'No recent errors in the log.',
  nothing: 'No log entries yet. Open your lambda’s address to see requests appear here.',
  noMatch: 'No matching log entries.',
  identical: (count: number) => `${count} identical lines`,
  at: (domain: string) => `, at ${domain}`,
  from: (country: string) => `, from ${country}`,
};
