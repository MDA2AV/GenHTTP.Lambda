
/**
 * Drafts - features, to the code: a copy of the lambda a change is tried on,
 * put online once it is right. Said without merging, bases or branches,
 * since the people reading it built an app, not a repository.
 */
export const features = {
  hint:
    'A draft lets you test changes on a separate preview link with test data before anyone else sees them. Visitors keep using your live app until you put the draft online.',
  newFeature: 'New draft',
  full: (limit: number) => `You’ve reached the limit of ${limit} active drafts. Put one online or discard one first.`,
  emptyTitle: 'No active drafts',
  emptyText:
    'Drafts let you preview changes safely before putting them online. When the agent prepares changes for you to review, they appear here.',
  start: 'New draft',
  askAgentNew: 'Ask the agent for a change',
  noChange: 'No change description yet',
  behindTitle: 'Your app changed since this draft was created',
  behind: (_newest: number) => 'out of date',
  /** Beside the branch a draft is in the lambda's git repository, in the full view. */
  branchTitle: 'Git branch for this draft',
  previewOnline: 'preview running',
  previewOutdated: 'preview outdated',
  previewOffline: 'preview offline',
  changed: 'updated',
  openPreview: 'Try it',
  openPreviewTitle: 'Open preview in a new tab',
  count: (open: number, limit: number) => `${open} of ${limit} drafts`,
  loading: 'Loading draft…',
  readFailed: 'Could not load this draft.',

  newTitle: 'New draft',
  newText:
    'Creates a separate preview copy of your app with test data. Test freely here without affecting live visitors.',
  newTextFiles:
    'Your unsaved edits will be saved into this draft so you can preview them before putting them online.',
  name: 'Name',
  namePlaceholder: 'Leaderboard',
  wanted: 'What should it do?',
  wantedPlaceholder: 'Optional. Keep the top ten scores and display them after each game.',
  olderBase: (newest: number) =>
    `Starting from an older version makes this draft out of date right away. Changes up to version ${newest} must be brought in before it can go online.`,
  create: 'Create draft',
  createFailed: 'Could not create draft.',
  retry: 'Try again',
  madeNotSaved: (name: string) =>
    `Draft “${name}” was created, but your edits couldn’t be saved into it yet. Try again, or close this dialog and open it under Drafts.`,
  created: (name: string) => `Created draft “${name}”.`,
  cancel: 'Cancel',

  featureHint:
    'A preview copy of your app using test data. Live visitors won’t see these changes until you put the draft online.',
  askAgent: 'Ask the agent',
  askCatchUp: 'Ask agent to update draft',
  catchUp: 'Update this draft with the latest online changes while keeping its own changes.',
  editCode: 'Edit code',
  deployPreview: 'Start preview',
  updatePreview: 'Update preview',
  previewDeployed: 'Preview is running.',
  previewFailed: 'Could not start preview.',
  previewStopped: 'Preview stopped.',
  previewRejected: 'Preview was not updated',
  previewNotCompiling: 'The code does not compile, so the preview still shows the last compiling version.',
  started: 'Created',
  changes: (_version: number) => 'Changed files',
  noChanges: (_version: number) => 'No changes yet.',
  editNotes: 'Name and notes',
  what: 'What does it change?',
  whatPlaceholder: 'Adds a leaderboard showing the top ten scores',
  missed: (_from: number, _to: number) => 'Changes made to your app since this draft started',
  missedNothing: 'No file changes.',

  behindText: (_base: number, newest: number) =>
    `Version ${newest} was saved after this draft started. Putting this draft online now would overwrite those changes, so bring it up to date first (the agent can do this for you).`,
  moveBase: 'Mark as up to date',
  close: 'Close',
  mergeTitle: (name: string) => `Put “${name}” online`,
  mergeTitleShort: 'Save as a new version and put it online',
  leaks: (path: string, files: string) =>
    `${files} link directly to ${path}, which points to your live app. In the preview, those links will read and modify live data instead of test data. Ask the agent to use relative paths (such as "api/items").`,
  mergeButton: 'Put online',
  saveFirst: 'Save your changes first. Both the preview and publishing use saved files.',
  mergeAndDeploy: (_version: number) => 'Put online',
  mergeText: (version: number) =>
    `Saves this draft as version ${version} and puts it online. Your app’s live data stays unchanged.`,
  deployTooNote: (active: number) => `Version ${active} remains available in your version history.`,
  deployTooOffline: 'Your app is currently offline; this will put it online.',
  notCompiling: 'The code does not compile, so it wasn’t put online. Fix the errors in the draft first.',
  mergeFailed: 'Could not put this draft online.',
  merged: (version: number | string) => `Saved as version ${version}.`,
  mergedOnline: (version: number | string) => `Version ${version} is now online.`,

  notesTitle: 'Name and notes',
  save: 'Save',
  saveFailed: 'Could not save changes.',

  baseTitle: 'Mark draft as up to date?',
  baseText: (_base: number) =>
    'A draft must include all changes from the latest version before going online. Mark it as up to date only if you or the agent have already brought those changes in.',
  moveTo: (_version: number) => 'Mark as up to date',
  baseWarning: 'This is not verified automatically. If newer changes aren’t included in this draft, putting it online will overwrite them.',

  deleteTitle: (name: string) => `Discard “${name}”?`,
  deleteText:
    'Its code, preview, and test data will be permanently deleted. Your live app and saved versions are not affected.',
  keep: 'Keep draft',
  deleteForGood: 'Discard',
  deleteFailed: 'Could not discard draft.',
  deleted: (name: string) => `Discarded draft “${name}”.`,

  all: 'All drafts',
  actions: 'Draft actions',
  download: 'Download ZIP',
  stopPreview: 'Stop preview',
  delete: 'Discard draft',
  viewsLabel: 'Draft sections',
  views: {
    overview: 'Draft',
    docs: 'Documentation',
    code: 'Code',
    tests: 'Tests',
    /** The heading of the draft's copy of the data - its database, workspace and secrets - in the list of its views. */
    data: 'Test data',
    logs: 'Logs',
  },
  missingTitle: 'This draft no longer exists',
  missingText: 'It was either put online or discarded. Check your version history for published changes.',

  /**
   * The examples in the fields of a new draft on an installation an
   * organization runs for its people (its operator chose "enterprise"): a
   * step of a tool for work rather than a game's leaderboard.
   */
  profiles: {
    enterprise: {
      namePlaceholder: 'Approval step',
      wantedPlaceholder: 'Optional. Let the team lead approve each request before it is finalized.',
      whatPlaceholder: 'Adds a team lead approval step',
    },
  },
};
