import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * The words of the pages of the published sources, /source and every project
 * below it, in English. Fetched with those pages, since most visitors never
 * open one; every other language's catalog is typed as this one.
 *
 * Read by developers and by anybody else who followed a link, so the words
 * are plain: a project is a lambda somebody built here, a version is what it
 * was at one save, and a change is the line that version says about itself.
 */
export const source = {
  /** The frame of these pages. */
  shell: {
    section: 'Open source',
    /** What a screen reader calls the link to the front page; platform is what the installation is called - GenHTTP Lambda, or the name its operator gave it. */
    home: (platform: string) => `${platform}, home page`,
  },

  /** What a lambda is, for somebody who arrived at the code of one. */
  lambda: {
    label: 'What is a lambda?',
    /** platform is what the installation is called - GenHTTP Lambda, or the name its operator gave it. */
    text: (platform: string) =>
      `A web app hosted on ${platform}: describe what you need, an AI agent writes it in C#, and it’s live at its own URL in minutes with full version history.`,
    build: 'Create your own',
  },

  catalog: {
    eyebrow: 'Open source',
    title: 'Explore open source apps',
    intro:
      'Apps whose owners published their source code, complete with version history, documentation, and tests. Browse the code online or download a standalone .NET project.',
    searchLabel: 'Search projects',
    searchPlaceholder: 'Search by name or description',
    orderLabel: 'Sort by',
    orders: {
      stars: 'Most stars',
      updated: 'Recently updated',
      published: 'Newly published',
    },
    /** Written for one, and for more. */
    counted: (total: number) => (total === 1 ? '1 project' : `${total} projects`),
    failed: 'Could not load projects.',
    loadingMore: 'Loading more…',
    showMore: 'Show more',
    nothingTitle: 'No published projects yet',
    nothing: (tab: (text: string) => Node) => (
      <>
        Built something others can learn from? Open your app’s editor, go to {tab('Open source')}, choose a license,
        and publish its code here.
      </>
    ),
    noMatchTitle: 'No matching projects',
    noMatch: (query: string) => `No published projects match “${query}”.`,
    clear: 'Show all projects',
    yoursTitle: 'Publish your project',
    yours: (tab: (text: string) => Node) => (
      <>
        Open your app’s editor and go to {tab('Open source')}, or ask your agent to publish it. Only someone with the
        editor key can publish under their chosen license, and app data (records, files, and secrets) is never included.
      </>
    ),
    build: 'Create an app',
    online: 'Online',
    offline: 'Offline',
    changed: (ago: string) => `updated ${ago}`,
    stars: (count: number) => (count === 1 ? '1 star' : `${count} stars`),
  },

  project: {
    loading: 'Loading source…',
    failed: 'Could not load source code.',
    missingTitle: 'No published source found',
    missing: 'The owner may have unpublished it, or no lambda exists at this address.',
    all: 'All projects',
    by: (name: string) => `by ${name}`,
    versions: (count: number) => (count === 1 ? '1 version' : `${count} versions`),
    onlineAt: (address: Node) => <>Online at {address}</>,
    offline: 'Currently offline',
    openApp: 'Open app',
    opens: (address: string) => `Opens ${address} in a new tab`,
    published: (ago: string) => `Published ${ago}`,
    changed: (ago: string) => `Updated ${ago}`,
    picture: (name: string) => `Screenshot of ${name}`,
    tabsLabel: 'Project sections',
    tabs: {
      code: 'Code',
      docs: 'Documentation',
      tests: 'Tests',
      changes: 'Changes',
    },
  },

  /** Which version is being read. */
  versions: {
    label: 'Version',
    choose: 'Switch version',
    newest: 'latest',
    online: 'online',
    older: (version: number, ago: string, newest: number) =>
      `Viewing version ${version}, saved ${ago}. The latest is version ${newest}.`,
    toNewest: 'View latest',
    noChange: 'No change note provided',
  },

  star: {
    star: 'Star',
    add: 'Star this project',
    remove: 'Remove star',
    count: (count: number) => (count === 1 ? '1 star' : `${count} stars`),
    failed: 'Could not update star.',
  },

  /** The menu beside the star, as a repository page has it: cloning with git first, then downloading. */
  clone: {
    button: 'Code',
    title: 'Clone with Git',
    /** Says which versions a clone holds, as tags, and which is main. */
    what: (oldest: number, newest: number) =>
      oldest === newest
        ? `Includes the current version on main, tagged v${newest}.`
        : `Includes every version on main, tagged v${oldest} through v${newest}, with main at the latest.`,
    readOnly:
      'Read-only repository. To build on it, create your own lambda and copy these files over (see AGENTS.md in the repo and check the license).',
  },

  download: {
    title: (version: number) => `Download version ${version}`,
    what:
      'A standalone .NET 10 project with a Dockerfile, documentation, tests, and license. App data (records, saved files, and secrets) is never included.',
    zip: 'Download ZIP',
    preparing: 'Preparing download…',
    slow: 'The first download of a version is packaged on demand and may take a moment.',
    failed: 'Could not prepare the project download. Please try again.',
    run: 'Run locally',
    local: 'With the .NET 10 SDK:',
    container: 'Or with Docker:',
    agent: 'Or open the folder with your coding agent to build on it under its license.',
    copy: 'Copy',
    copied: 'Copied',
  },

  tree: {
    label: 'Files',
    files: (count: number) => (count === 1 ? '1 file' : `${count} files`),
    packing: 'Loading version files…',
    packingSlow: 'The first time a version is opened it is packaged on demand, which may take a moment for larger projects.',
    failed: 'Could not load files for this version.',
    legend: 'File categories',
    /** What each kind of file is, by where the project keeps it. */
    kinds: {
      code: 'The lambda’s C# code and supporting source files',
      resource: 'Served assets and migrations: pages, scripts, styles, images, and database migrations',
      docs: 'Product overview and design decisions',
      tests: 'Test documentation and scripts',
      platform: 'Local platform shims for standalone execution',
      project: 'Host entry point, project file, Dockerfile, and license',
    },
    /** The same, in a word, beside the legend's dots. */
    short: {
      code: 'Code',
      resource: 'Resources',
      docs: 'Docs',
      tests: 'Tests',
      platform: 'Platform',
      project: 'Project',
    },
  },

  file: {
    loading: 'Loading…',
    failed: 'Could not load this file.',
    missing: (path: string) => `${path} does not exist in this version.`,
    binary: 'Binary file cannot be displayed.',
    tooLarge: 'This file is too large to display here.',
    download: 'Download',
    raw: 'Raw',
    rawTitle: 'Open raw file',
    copy: 'Copy',
    copied: 'Copied',
    lines: (count: number) => (count === 1 ? '1 line' : `${count} lines`),
    plain: 'Syntax highlighting disabled for large files.',
    line: (line: number) => `Line ${line}`,
  },

  docs: {
    pages: 'Pages',
    product: 'Overview',
    decisions: 'Decisions',
    loading: 'Loading…',
    failed: 'Could not load this page.',
    noneTitle: 'No documentation in this version',
    none: 'Documentation lives in docs/ and explains what the app does, who it’s for, and key design decisions.',
  },

  tests: {
    files: 'Scripts and data',
    noneTitle: 'No test notes in this version',
    none: 'Test instructions live in tests/README.md alongside any test scripts.',
  },

  changes: {
    title: 'Version history',
    intro: 'Saved versions are immutable. Each entry describes what changed in that version.',
    agent: 'Built by an agent',
    online: 'online',
    browse: 'Browse code',
    noChange: 'No note',
  },
};

export type SourceMessages = typeof source;
