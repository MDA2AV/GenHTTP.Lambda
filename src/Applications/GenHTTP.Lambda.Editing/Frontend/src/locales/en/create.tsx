import type { ReactNode } from 'react';

export const create = {
  title: 'Create a Lambda',
  whatTitle: 'Choose a starting point',
  whatText:
    'Start from a working template you can customize, or begin with a blank lambda.',
  seeIt: 'Live demo',
  startFrom: 'Use template',
  /**
   * What each starter is called, by its id - the server names them in
   * English, and a starter it adds later is shown as the server names it.
   */
  starters: {
    'demo-crud': {
      title: 'Lists & records',
      description: 'A database-backed app where visitors can add, edit, and check off items such as tasks, notes, or inventory.',
    },
    'demo-registration': {
      title: 'User sign-up & login',
      description: 'Account registration, sign-in, and protected pages visible only to signed-in users.',
    },
    'demo-game': {
      title: 'Multiplayer game',
      description: 'Real-time multiplayer in the browser with shared live state across players.',
    },
    'demo-files': {
      title: 'File & image sharing',
      description: 'Upload images or documents to workspace storage and share them with visitors.',
    },
    'demo-live': {
      title: 'Live updates',
      description: 'Pages that update automatically in real time as data changes, such as polls, scores, or dashboards.',
    },
    empty: {
      title: 'Blank lambda',
      description: 'Start from an empty project and build whatever you want from scratch.',
    },
  } as Record<string, { title: string; description: string }>,

  addressTitle: 'Choose an address',
  fromDemo: (title: ReactNode) => (
    <>{title}: your lambda starts as an editable copy of this demo.</>
  ),
  fromNothing: 'Your lambda starts blank, ready for your own code.',
  pickAgain: 'Choose a different template',
  publicKey: 'Public key',
  free: (key: string) => `“${key}” is available.`,
  keyHint: 'At least 3 characters using lowercase letters, digits, and hyphens. Leave empty for a generated key.',
  accept: 'I accept the terms of service',
  fullTerms: 'Read the full terms of service',
  back: 'Back',
  creating: 'Creating…',
  submit: 'Create lambda',
  keepLink: 'The next page shows your editor link. Save it somewhere safe, as it’s the only way back in.',
  failed: 'Could not create lambda.',
  /** The terms in short, beside the box that accepts them - where the installation has terms. */
  termsShort:
    'Lambdas run on shared infrastructure. By creating one, you agree not to host malware, phishing pages, crypto miners, or anything that attacks, scans, or disrupts other systems, and not to publish content you do not have the right to use. Anyone with the editor link can edit your lambda, so treat it like a password. Sandbox lambdas stay online while active; unused apps go offline after a month and are removed two months later. Hosted apps may be removed at any time.',
};
