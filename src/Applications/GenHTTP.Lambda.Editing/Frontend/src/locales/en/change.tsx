import type { ReactNode } from 'react';

type Node = ReactNode;

/** The agent of the installation, changing the lambda for its owner. */
export const change = {
  hint: 'Describe what you want to change, and the built-in agent will update your app live. Changes are tested in a separate draft so visitors aren’t affected until everything works.',
  reading: 'Loading agent status…',
  readFailed: 'Could not reach the agent.',
  label: 'What would you like to change?',
  placeholder: 'Keep the top ten scores instead of five, add a dark mode, …',
  placeholderNext: 'What else would you like to change?',
  /** Above the box, while the next message answers the question the agent asked. */
  answering: 'Your reply to the agent’s question',
  placeholderAnswer: 'Type your reply to continue…',
  send: 'Apply change',
  sending: 'Sending…',
  goOnline: 'Put online automatically when done',
  goOnlineOn: 'Working changes go online as a new version right away. Visitors see the current version until then.',
  goOnlineOff: 'Changes stay in a draft at a preview link so you can review them before putting them online.',
  where: 'Target',
  whereTitle: 'Start a new draft or continue an existing one',
  newFeature: 'New draft',
  full: (limit: number) =>
    `You’ve reached the limit of ${limit} active drafts. Continue an existing draft, or put one online or discard it first.`,
  /** Under the box, while a value in the lists - a model, say - that only runs with the installation's password is chosen. */
  unlimited: 'With the site password, this runs using the extended limits configured by the operator.',
  left: (left: number, perDay: number) => `${left} of ${perDay} left today`,
  leftTitle: 'The build page and this section share one daily request allowance.',
  noneLeft: (time: string) => `Daily limit reached. You can send more requests starting at ${time}.`,
  ideas: ['Improve the mobile layout', 'Add a dark mode', 'Polish the visual design'],
  fixLog: 'Fix the errors in the log',
  how: [
    { title: 'Reads current context', text: 'Reviews your code and past change notes so existing features keep working.' },
    { title: 'Tests in a draft', text: 'Works in a separate preview copy so live visitors aren’t disrupted.' },
    { title: 'Publishes safely', text: 'Puts working changes online or saves a draft for review, with one-click rollback.' },
  ],
  asked: 'You requested',
  goesOnline: 'goes online when done',
  review: 'saved as a draft to review',
  inFeature: (name: string) => `in draft “${name}”`,
  queued: (ahead: number) =>
    ahead === 1 ? 'Queued: 1 job ahead of this one.' : `Queued: ${ahead} jobs ahead of this one.`,
  starting: 'Starting…',
  working: 'Working on it',
  leaveOpen: 'This continues in the background if you switch tabs or close the page.',
  stop: 'Stop',
  stopping: 'Stopping…',
  stopTitle: 'Stop this change?',
  stopText:
    'Any progress saved so far stays in its draft. What’s currently online stays unchanged unless it was already published.',
  keepGoing: 'Keep going',
  stopIt: 'Stop',
  log: 'Steps taken',
  took: (time: string) => `took ${time}`,
  steps: {
    guide: 'Reading platform guide',
    demos: 'Reviewing demos',
    read: 'Reading code',
    readFile: (file: Node) => <>Reading {file}</>,
    logs: 'Reading logs',
    logsPreview: 'Reading draft logs',
    readFeature: 'Reading draft',
    create: 'Creating lambda',
    feature: 'Creating draft',
    featureStarted: (name: Node) => <>Created draft {name}</>,
    update: 'Updating draft notes',
    rebase: (_version: number) => 'Marking draft as up to date',
    merge: 'Putting draft online',
    discard: 'Discarding draft',
    write: (files: Node) => <>Updating {files}</>,
    writeAll: (files: Node) => <>Writing {files}</>,
    removing: (files: Node) => <>, removing {files}</>,
    more: (count: number) => `+${count} more`,
    check: 'Compiling',
    deploy: 'Putting online',
    deployPreview: 'Starting preview',
    deployVersion: (version: number) => `Putting version ${version} online`,
    upload: (path: Node) => <>Saving {path}</>,
    delete: (path: Node) => <>Removing {path}</>,
    list: 'Listing saved files',
    switchOn: { database: 'Enabling database', secrets: 'Enabling secrets', workspace: 'Enabling workspace' },
    records: 'Reading database',
    secrets: 'Checking secrets',
    /** The agent asked for the lambda to connect to other servers, which the operator of the site allows. */
    connectivity: 'Requesting external connectivity',
    /** The agent read who visits the app, or - asked to - switched counting visits on. */
    analytics: 'Checking analytics',
    /** The agent published the app's source code, or looked at whether it is. */
    source: 'Publishing source code',
    /** The agent read a page of a website the owner named in their message; site is its address, like www.example.com. */
    web: (site: Node) => <>Reading {site}</>,
    search: 'Searching the web',
    /** The agent reads a file the owner sent with their message; file is its name. */
    attachment: (file: Node) => <>Reading attached file {file}</>,
    showcase: 'Updating showcase listing',
    /** The agent hands the owner a file, shown beside its answer; file is its name. */
    file: (file: Node) => <>Creating file {file}</>,
    /** The agent changed whether the editor opens in the simple or the full view. */
    view: 'Updating editor view',
    other: (tool: string) => `Running ${tool}`,
  },
  marks: {
    version: (version: number) => `v${version}`,
    online: 'online',
    previewOnline: 'preview online',
    compiles: 'compiles',
    errors: (count: number) => (count === 1 ? '1 error' : `${count} errors`),
    problems: (count: number) => (count === 1 ? '1 error' : `${count} errors`),
    clean: 'no errors',
    refused: 'refused',
  },
  results: {
    online: (version: number) => `Version ${version} is online`,
    ready: (version: number) => `Version ${version} is ready`,
    readyNote: 'It compiles cleanly. Review the diff and deploy when ready.',
    saved: (version: number) => `Saved as version ${version}`,
    notOnline: 'Not put online.',
    broken: (version: number) => `Version ${version} was saved, but does not compile`,
    stillOnline: (version: number) => `Version ${version} remains online.`,
    nothingOnline: 'Nothing new was put online.',
    unchanged: 'No changes were made',
    stopped: 'Stopped',
    stoppedSaved: (version: number) => `Version ${version} was saved before stopping.`,
    stoppedFeature: (name: string) => `Progress so far is saved in draft “${name}”.`,
    feature: (name: string) => `Ready to try in draft “${name}”`,
    featureBroken: (name: string) => `Draft “${name}” isn’t working yet`,
    tryIt: 'Test it at its preview link, then put it online when ready.',
    previewOffline: 'Preview is offline. Start it from the draft to test it.',
    previewStill: 'The latest edits don’t compile yet, so the preview still shows the last working version.',
    notMerged: 'Nothing new was put online.',
    failed: 'Could not complete the change',
    timeout:
      'The request timed out before making changes. Try asking for a smaller update or running it again.',
    turns:
      'The agent reached its step limit before making changes. Try a smaller request or split it into two steps.',
    timedOut: 'Timed out before finishing. Progress made so far was kept.',
    usedUp: 'Reached the step limit before finishing. Progress made so far was kept.',
    /** It stopped with an error after it had done part of the work. */
    brokeOff: 'Stopped due to an error before finishing. Progress made so far was kept.',
    unauthorised:
      'The agent couldn’t authenticate, so nothing ran. This is a server configuration issue, not your request.',
    nothing: 'Finished without making changes or returning a message.',
    /** The agent never said how the change ended: it forgot it, or the platform could not reach it for too long. */
    lost: 'Lost contact with the agent before it finished. Any saved progress is in your history.',
    asked: 'Question before continuing',
    answerBelow: 'Reply below and the agent will continue from there.',
  },
  /** What the lambda waits for after a change, and whom. */
  waitsFor: {
    connectivity: 'Waiting for the site operator to review the connectivity request.',
    keys: (names: string[]) => (names.length === 1 ? `Waiting for secret ${names[0]} to be set.` : `Waiting for secrets ${names.join(', ')} to be set.`),
  },
  /** Carries a change on where it stopped: it waited for something, or ran out of time. */
  goOn: 'Continue',
  goOnTitle: 'Resume from where it stopped',
  /** A lambda the agent created beside this one, by its public key; its editor link is in the answer. */
  created: (key: string) => `Created lambda ${key}`,
  seeChanges: 'View changes',
  open: 'Open app',
  openPreview: 'Try preview',
  openFeature: 'Open draft',
  deploy: (version: number) => `Deploy version ${version}`,
  undo: (version: number) => `Restore version ${version}`,
  undoTitle: 'Put the previous version back online. The new version remains in history.',
  again: 'Try again',
  /** Said for a moment when a change ends, wherever the owner is in the editor. */
  toast: {
    online: (version: number) => `Version ${version} is now online.`,
    saved: (version: number) => `Saved as version ${version}.`,
    feature: (name: string) => `Ready to try in draft “${name}”.`,
    unchanged: 'No changes were made.',
    failed: 'Could not complete the change.',
    stopped: 'Change stopped.',
    /** It answered a question - perhaps switching a setting on for it - rather than change the app; the answer is in the Change section. */
    answered: 'The agent replied.',
    /** It asks something before it goes on; the owner answers in the Change section. */
    asked: 'The agent has a question.',
  },
  offTitle: 'Update with your own agent',
  off: 'Connect your own MCP-compatible agent (such as Claude) using the address below, share your editor link with it, and describe what to change.',
  own: 'Or use your own agent',
  ownText:
    'Any MCP-compatible agent can update this app too. Connect it to the address below, share your editor link, and describe your changes with no daily request limit or timeout.',

  /**
   * The box on an installation an organization runs for its people (its
   * operator chose "enterprise"): a change to a tool for work rather than to
   * a game.
   */
  profiles: {
    enterprise: {
      placeholder: 'Add a department column, sort entries by date, …',
    },
  },
};
