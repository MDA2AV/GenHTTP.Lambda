import type { ReactNode } from 'react';

export const showcase = {
  eyebrow: 'Showcase',
  title: 'Built here, live now',
  intro:
    'Public apps shared by their creators. Every entry is live, so clicking a card opens the working app. Most recently active apps appear first.',
  /** Written by the server as well, for a page it renders - in the form for one and in the form for more. */
  counted: (total: number) => (total === 1 ? '1 lambda' : `${total} lambdas`),
  failed: 'Could not load the showcase.',
  loadingMore: 'Loading more…',
  showMore: 'Show more',
  nothingTitle: 'Nothing in the showcase yet',
  nothing: (tab: (text: string) => ReactNode) => (
    <>
      Built something worth sharing? Open your app’s editor, go to {tab('Showcase')}, and add a title, a short
      description, and a screenshot. It will appear here while it’s online.
    </>
  ),
  buildOne: 'Build an app',
  yoursTitle: 'Want to feature your app?',
  yours: (tab: (text: string) => ReactNode) => (
    <>
      Open your app’s editor and go to {tab('Showcase')}, or ask your agent to list it. Only someone with the editor
      key can publish a listing, and you can remove it at any time.
    </>
  ),
  buildSomething: 'Create an app',
};

/** One card of the showcase, which the editor draws as a preview as well. */
export const card = {
  noPicture: 'No image yet',
  title: 'Title',
  description: 'Short description of what the app does.',
  opens: (title: string, address: string) => `${title}, opens ${address} in a new tab`,
};
