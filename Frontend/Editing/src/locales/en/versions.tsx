
export const versions = {
  hint: (limit: number) =>
    `Each version is an immutable snapshot of your code and resources, along with what was requested and changed. Compare any two versions or roll back anytime. Older versions beyond ${limit} are pruned automatically, except the one currently online.`,
  none: 'No versions yet.',
  noDescription: 'No description',
  online: 'online',
  putOnline: 'Deploy this version',
  rollBackTitle: 'Restore this earlier version',
  deploy: 'Deploy',
  rollBack: 'Roll back',
  readFailed: 'Could not load this version.',
  comparing: 'Comparing…',
  unchanged: 'No differences from the previous version.',
  first: 'Initial version.',
  status: { added: 'added', removed: 'removed', changed: 'changed', same: 'unchanged' } as Record<string, string>,
  /** What the changed files are to the version, as headings over a list of them that holds more than one kind. */
  groups: {
    code: 'Code',
    resources: 'Resources',
  },
  /** Opens the version in the code section, to read it or to change it from there. */
  files: 'Browse files',
  docs: 'Read documentation',
  feature: 'Create draft from here',
  featureTitle: 'Test changes on a copy of this version without affecting what’s online',
  binary: 'Binary file cannot be compared line by line.',
  tooLarge: 'File is too large to diff line by line.',
};
