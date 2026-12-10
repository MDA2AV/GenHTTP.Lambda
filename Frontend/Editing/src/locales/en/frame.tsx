import type { ReactNode } from 'react';

type Node = ReactNode;

/** The frame around the sections: the sidebar, its menu and its dialogs. */
export const frame = {
  title: 'Editor',
  sections: {
    overview: 'Overview',
    docs: 'Documentation',
    tests: 'Tests',
    change: 'Change',
    features: 'Drafts',
    showcase: 'Showcase',
    source: 'Open source',
    domain: 'Domain',
    versions: 'Versions',
    history: 'History',
    deployments: 'Deployments',
    stats: 'Stats',
    /** Who visits the lambda - from where, to which pages, on what - once its owner switched it on. */
    analytics: 'Analytics',
    logs: 'Logs',
    /** Whether the code may connect to other servers - call an API, open a socket - which the operator allows, in the full view only. */
    connectivity: 'Connectivity',
    /** Every file of a version - its code and its resources - to read and to change, in the full view only. */
    code: 'Code',
  },
  sectionsLabel: 'Sections',
  /** The groups the sections of the full view are gathered in, under the overview and the documentation. */
  groups: {
    develop: 'Develop',
    program: 'Program and data',
    run: 'Run',
    sharing: 'Sharing',
  },
  loadFailed: 'Could not load this lambda.',
  online: (version: number | string) => `Version ${version} is online.`,
  deployFailed: 'Could not deploy this lambda.',
  offline: 'Taken offline. Your code is still saved.',
  offlineFailed: 'Could not take this lambda offline.',
  leave: 'You have unsaved changes. Leave anyway?',
  nothingTitle: 'Invalid editor link',
  createNew: 'Create a new lambda',
  loading: 'Loading lambda…',
  moreActions: 'More actions',
  redeploy: (version: number) => `Redeploy version ${version}`,
  takeOffline: 'Take offline',
  copyLink: 'Copy app link',
  copyPrivate: 'Copy editor link',
  privateLink: 'Anyone with this link can edit the lambda. Keep it private.',
  rename: 'Change address',
  download: 'Download .NET project',
  delete: 'Delete lambda',
  deploy: (version: number) => `Deploy version ${version}`,
  problems: 'Recent errors detected',
  demoTitle: 'Read-only demo maintained by this installation.',
  demo: (start: (text: string) => Node) => (
    <>
      Explore its code, history, data, and logs. To edit or customize it, {start('create your own copy')}.
    </>
  ),
  /** Above every section of an app the operator of the site has blocked, in both views. */
  blockedTitle: 'Blocked by the site operator.',
  /** Under blockedTitle, when the operator gave a reason: `reason` is their note, as they wrote it (usually in English). */
  blockedReason: (reason: string) => `Reason: “${reason}”`,
  /** Under blockedTitle, and blockedReason where there is one; `write` links to the site's mail address. */
  blocked: (write: (text: string) => Node) => (
    <>
      This app is offline and can no longer be edited or put online. You can still inspect and download its code and
      data. If you believe this is a mistake, {write('contact us')}.
    </>
  ),
  keep: 'Save this link. It’s the only way to return to this lambda.',
  gotIt: 'Got it',
  rejected: (version: number) => `Version ${version} could not be deployed`,
  refused: 'Deployment refused',
  openCode: 'Open code',
  close: 'Close',
  notCompiling: 'The code does not compile. The previous version remains online.',
  moved: (path: string) => `Address updated to ${path}.`,
  deleteTitle: 'Delete this lambda?',
  cancel: 'Cancel',
  deleteForGood: 'Delete permanently',
  deleteFailed: 'Could not delete this lambda.',
  deleteText: (key: Node) => (
    <>All versions, data, history, and the address {key} will be permanently deleted. This cannot be undone.</>
  ),
  openInTab: 'Open in a new tab',
  open: (address: string) => `Open ${address} in a new tab`,
  copyAddress: 'Copy address',
  renameFailed: 'Could not change the address.',
  moveIt: 'Update address',
  renameText: 'The old address stops working immediately, so update any links pointing to it.',
  changing: 'Agent is updating this lambda',
  waiting: 'Update queued for the agent',
  follow: 'View progress',
  changeRunning: 'An update is in progress',
  changeEnded: 'Update finished',
};
