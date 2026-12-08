import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * What a version says about itself beside its program: its documentation
 * and its tests, in docs/ and tests/ of its code. The simple view has the documentation only,
 * and of it only what the app is for - called "About" there.
 */
export const context = {
  docs: {
    title: 'Documentation',
    titleSimple: 'About your app',
    hint: 'Describes what the app does, who it’s for, and key technical decisions. Agents update these docs with each change and store them per version so rollbacks stay accurate.',
    hintSimple: 'A plain-language summary of what your app does, kept up to date by the agent with every change.',
    inDraft: 'Documentation for this draft. It replaces your live docs when you put the draft online.',
    pages: { product: 'Product', decisions: 'Decisions' },
    emptyTitle: 'No documentation yet',
    emptyText: (code: (text: string) => Node) => (
      <>
        Agents store product documentation in {code('docs/product.md')} and technical decisions in{' '}
        {code('decisions.md')} right alongside your code in each version.
      </>
    ),
    emptySimpleTitle: 'No description yet',
    emptySimple: 'Ask the agent to summarize what your app does. It will keep this page updated as your app changes.',
    ask: 'Ask agent to write docs',
    describe: 'Ask agent to summarize',
    writePrompt: 'Write the documentation for this app: what it does, who it is for, and the key technical decisions behind it.',
    describePrompt: 'Write a plain-language summary of what this app does for the About section.',
    decisionsPrompt: 'Document the key technical decisions behind this app and why they were made.',
    missingProduct: 'No product overview yet',
    missingProductText: 'Explains what the app does, who uses it, and its main features in plain language.',
    missingDecisions: 'No technical decisions recorded yet',
    missingDecisionsText: 'Explains how the app is built, how it stores data, key dependencies, and trade-offs for future changes.',
    correctText: 'The agent writes and updates this summary from your requests. Notice something missing or inaccurate?',
    correct: 'Ask agent to update',
    correctPrompt: 'Update the app description: ',
    placeholder: 'Explain why entries are kept for one year',
  },
  tests: {
    title: 'Tests',
    hint: 'Automated verification instructions, scripts, and test data stored with each version. Agents keep these up to date and run them before finishing changes.',
    inDraft: 'Tests for this draft. Run them against the draft preview before putting it online.',
    pages: { testing: 'Testing guide' },
    emptyTitle: 'No tests yet',
    emptyText: (code: (text: string) => Node) => (
      <>
        Test checklists and commands live in {code('tests/README.md')}, alongside any verification scripts and fixture
        data.
      </>
    ),
    ask: 'Ask agent to write tests',
    writePrompt: 'Write automated tests for this app, including what must keep working and a test script that can run against its preview.',
    missing: 'No testing guide yet',
    missingText: 'Documents what must keep working, how to verify it, and how to run the test scripts.',
    placeholder: 'Verify that a full list rejects new entries',
  },
  files: 'Files',
  noFiles: 'No additional files.',
  none: 'none',
  missingPill: 'Not written yet',
  changedIn: (version: number) => `Updated in version ${version}`,
  changedInDraft: 'Updated in this draft',
  showChanges: 'Show diff',
  hideChanges: 'Hide diff',
  noChanges: 'No changes.',
  edit: 'Edit',
  olderVersion: 'Saved versions are read-only. Edit documentation on the latest version or in a draft.',
  writeIt: 'Write manually',
  askPage: 'Ask agent to write',
  editInCode: 'Open in Code',
  cancel: 'Cancel',
  save: 'Save',
  write: 'Write',
  preview: 'Preview',
  writeOrPreview: 'Write or preview',
  discard: 'Discard your unsaved edits to this page?',
  reading: 'Loading…',
  readFailed: 'Could not load this page.',
  saveFailed: 'Could not save changes.',
  savedDraft: 'Saved in draft.',
  savedVersion: (version: number) => `Saved as version ${version}.`,
  savedOnline: (version: number) => `Saved as version ${version} and deployed.`,
  savedNotOnline: (version: number) => `Saved as version ${version}, but not deployed.`,
  saveTitle: 'Save as new version',
  saveText: (newest: number) =>
    `Versions are immutable, so saving creates a new version based on version ${newest} with only this page updated.`,
  clash: (version: number) => `Version ${version} was saved after you started editing and also modified this page. Saving will overwrite those changes.`,
  alsoOnline: 'Also deploy as online version',
  alsoOnlineNote: 'Only documentation changed, so live behavior stays identical while keeping the latest version online.',
  skeleton: {
    product: '# App name\n\nShort summary of what this app does.\n\n## Audience\n\n## Main workflows\n\n## Key features\n\n## Out of scope\n',
    decisions: '# Decisions\n\n## Decision title\n\nWhat was decided, why, and what future changes should keep in mind.\n',
    testing: '# Testing\n\nHow to run tests and against which URL.\n\n## Expected behavior\n\n| Behavior | Request | Expected |\n|---|---|---|\n| | | |\n',
  },
};
