import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * The files of a version, in the full view: its code and its resources,
 * browsed in a tree and changed by hand.
 */
export const code = {
  title: 'Code',
  version: (version: number) => `version ${version}`,
  edited: ', edited',
  loadFailed: 'Could not load this version.',
  compiles: 'Compiles cleanly.',
  notYet: 'Does not compile yet.',
  checkFailed: 'Could not check the code.',
  saved: (version: number | undefined) => `Saved as version ${version}.`,
  featureSaved: 'Saved in draft.',
  featureLoadFailed: 'Could not load this draft.',
  previewOnline: 'Saved. Preview updated.',
  previewRefused: 'Saved, but the code does not compile yet. The preview still shows the last compiling version; check compiler output below.',
  isOnline: (version: number | undefined) => `Version ${version} is now online.`,
  notOnline: 'Could not deploy. Check compiler output below.',
  failed: 'Something went wrong.',
  unchanged: 'No changes since the last save.',
  demo: 'Read-only demo. Create your own copy from it to make changes.',
  /** The hint beside the title, on a version of the lambda. */
  hint: (b: (text: string) => Node) => (
    <>
      Files in this version. {b('Code')} holds the C# files (compiled from any folder) plus supporting files such as
      docs, tests, or frontend sources that are stored with the version without being compiled or served.{' '}
      {b('Resources')} holds served assets and migrations (HTML, scripts, styles, images, SQL migrations). Saving
      creates a new version without affecting what’s online; use a draft to test changes first. Press Ctrl-S to save or
      F12 to jump to a definition.
    </>
  ),
  /** The hint beside the title, in a draft. */
  hintFeature: (b: (text: string) => Node) => (
    <>
      Files in this draft: {b('Code')} (C# files compiled from any folder, plus stored docs and tests) and{' '}
      {b('Resources')} (served assets and migrations). Saving updates the draft and its preview link without affecting
      live visitors.
    </>
  ),
  inFeature: (name: string) => `in “${name}”`,
  changedElsewhere: 'This draft was updated elsewhere (for example by an agent) since you opened it. Reload the latest version before saving to avoid overwriting changes.',
  readAgain: 'Reload saved version',
  newer: (version: number) => `Version ${version} is newer than the version currently open.`,
  check: 'Check',
  save: 'Save',
  deploy: 'Deploy',
  deployPreviewTitle: 'Save and update the draft preview',
  binary: (size: string) => `Binary file cannot be edited here (${size}).`,
  saveAndDeploy: 'Save and deploy',
  saveVersion: 'Save new version',
  fromOlder: (version: number, newest: number) =>
    `You’re editing version ${version}, while version ${newest} is newer. Saving creates a new latest version without the changes introduced after version ${version}.`,
  featureInstead: (start: (text: string) => Node) => (
    <>
      Want to test first? {start('Save as a draft instead')} to get a separate preview link before putting anything
      online.
    </>
  ),
  cancel: 'Cancel',
  what: 'What changed? Optional; shown in version history.',
  placeholder: 'Add a contact form',
  goToDefinition: 'Go to definition',

  /** The version shown, picked from the pill under the title. */
  versionLabel: 'Version',
  shown: (version: number, online: boolean, newest: boolean) =>
    `Version ${version}${online ? ', online' : newest ? ', latest' : ''}`,
  optionOnline: ' (online)',
  /** Asked before another version is opened over what was typed and not saved. */
  switchUnsaved: 'You have unsaved changes. Switch versions anyway?',
  noVersion: 'No versions available yet.',

  /** The tree of the files, beside the editor. */
  label: 'Files',
  /** The group of the files that are the program and what is kept with it. */
  codeGroup: 'Code',
  codeWhy: 'Not served publicly. All .cs files are compiled; other files are stored with the version.',
  /** The group of the files read and served while the lambda runs. */
  resources: 'Resources',
  resourcesPublic: 'Public: served by this version via Resources.',
  resourcesPrivate: 'Included in this version, but not served directly.',
  noResources: 'No resources in this version.',
  count: (files: number) => (files === 1 ? '1 file' : `${files} files`),
  groupUsage: (files: string, size: string) => `${files}, ${size}`,
  /** Under the tree: what the version comes to, of what a version may. */
  usage: (used: string, of: string) => `Using ${used} of ${of} allowed for this version (code and resources combined).`,
  /** Under the tree: each call links to the section of that kind of data - Database, Workspace, Secrets. */
  scope: (database: (text: string) => Node, workspace: (text: string) => Node, secrets: (text: string) => Node) => (
    <>
      Runtime data ({database('database')}, {workspace('workspace')}, and {secrets('secrets')}) is shared across all
      versions.
    </>
  ),
  download: 'Download',
  /** The buttons in the header of each group of files. */
  newIn: (group: string) => `New file in ${group}`,
  uploadIn: (group: string) => `Upload to ${group}`,
  pick: 'Select a file to view or edit it.',
};
