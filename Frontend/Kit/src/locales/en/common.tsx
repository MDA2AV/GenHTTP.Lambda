import type { ReactNode } from 'react';

/** What the frame of every page says, whatever page it is. */
export const shell = {
  main: 'Home',
  build: 'Create an app',
  ship: 'Publish',
  showcase: 'Showcase',
  admin: 'Admin',
  /** The link to the platform's own code on GitHub, in the footer and the phone's menu. */
  source: 'Source code',
  /** What the GitHub icon in the bar says it is, to whoever cannot see it. */
  sourceOnGitHub: 'GenHTTP Lambda on GitHub',
  /** What the Discord icon in the bar says it is, to whoever cannot see it. */
  communityOnDiscord: 'GenHTTP Lambda on Discord',
  lightMode: 'Switch to light mode',
  darkMode: 'Switch to dark mode',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  language: 'Language',
  // the footer, under every page that scrolls
  terms: 'Terms of service',
  privacy: 'Privacy policy',
  imprint: 'Legal notice',
  writeCode: 'Write code yourself',
  contact: 'Contact',
};

/** Words more than one page needs. */
export const common = {
  loading: 'Loading…',
  loadingEditor: 'Loading editor…',
  editorFailed: 'Could not load the editor',
  pageFailed: 'Could not load this page',
  editorFailedWhy: 'The site was likely updated while this tab was open.',
  reload: 'Reload page',
  backToStart: 'Back to home',
  tryAgain: 'Try again',
  copy: 'Copy',
  copied: 'Copied',
  copyToClipboard: 'Copy to clipboard',
  openInNewTab: 'Open in a new tab',
  close: 'Close',
  /** The last line of the operator's address, which is in Germany. */
  operatorCountry: 'Germany',
};

export const notFound = {
  title: 'Page Not Found',
  heading: 'This page does not exist',
  text: 'The link may be outdated, or the lambda it pointed to has been deleted.',
};

export const abuse = {
  report: 'Report abuse',
  title: 'Report a lambda',
  write: 'Send report',
  subject: 'Abuse report',
  intro:
    'Since anyone can host apps here, abuse can happen. If a page on this platform is phishing, running an attack, or violating copyright, let us know and we’ll take it down.',
  how: (mailbox: ReactNode, strong: (text: string) => ReactNode, path: ReactNode) => (
    <>
      Email {mailbox} with {strong('the page address')} (for example, {path}) and a short note explaining the issue.
      A screenshot helps. You don’t need an account to submit a report.
    </>
  ),
  next: (strong: (text: string) => ReactNode, terms: (text: string) => ReactNode) => (
    <>
      {strong('What happens next:')} We review every report personally. If the page violates our{' '}
      {terms('terms of service')}, we take it offline, usually within a day. We don’t share who published it and can’t
      reply to every message, though every report is read.
    </>
  ),
  danger:
    'If someone is in immediate danger or a crime is taking place, please contact your local authorities as well. We can only remove hosted pages.',
};
