import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * Publishing the source of a lambda. Seen in both views, so worded for
 * somebody who had the app built: no versions, no files - its code, what it
 * shows, what is written about it, and the changes it went through.
 */
export const openSource = {
  loading: 'Loading…',
  loadFailed: 'Could not load open source status.',
  hint: (tool: Node) => (
    <>
      Publishing makes every version of this lambda’s code publicly readable, starrable, and downloadable under your
      chosen license. Runtime data is never included. Only someone with the editor key (or an agent using {tool}) can
      publish or unpublish it.
    </>
  ),
  hintSimple:
    'Publishing lets anyone browse how your app is built and reuse it under your chosen license. Your app’s data stays private, and you can unpublish it anytime.',
  open: 'Open source page',
  switch: 'Publish source code',
  publishedNow: (license: string) => `Published under ${license}. Anyone can browse and download the code.`,
  off: 'Private. Nobody can see the code until you publish it.',
  keptStars: (stars: number) => (stars === 1 ? 'Your 1 star is preserved if you republish later.' : `Your ${stars} stars are preserved if you republish later.`),
  published: 'Published. The source code is now public.',
  saved: 'Saved.',
  saveFailed: 'Could not publish source code.',
  withdrawn: 'Unpublished. The public source page has been removed.',
  withdrawFailed: 'Could not unpublish source code.',
  whatTitle: 'What is published',
  what: [
    'Your app’s code, including all previous states',
    'Pages, styles, and images served by the app',
    'App description and test notes',
    'The short note for each change',
  ],
  neverTitle: 'What stays private',
  never: [
    'Records, saved files, and keys and passwords',
    'Your original chat prompts',
    'Visitor stats and activity logs',
    'Your editor link',
  ],
  careful:
    'All code becomes public, including earlier states. Never put passwords or API keys directly in code; store them under keys and passwords so they stay private.',
  licenseLabel: 'License',
  licenseHint: 'Defines how others may use your code. MIT is the most common choice and allows reuse as long as attribution is kept.',
  readLicense: 'Read license text',
  authorLabel: 'Author name',
  optional: 'optional',
  authorPlaceholder: (key: string) => `The authors of ${key}`,
  authorHint: 'Your name or organization, displayed on the source page and in the license file. Defaults to the app’s authors if left blank.',
  publish: 'Publish',
  save: 'Save changes',
  allSaved: 'All changes saved.',
  takeDown: 'Unpublish',
  confirm: 'Unpublish source code?',
  confirmText:
    'The public source page and downloads will be removed immediately. Anyone who already downloaded the code may continue using it under its license. Existing stars are preserved if you republish later.',
  keep: 'Keep published',
  stars: (count: number) => (count === 1 ? '1 star' : `${count} stars`),
  /** Under the addresses in the sidebar, once it is published. */
  sidebar: 'Source code',
};
