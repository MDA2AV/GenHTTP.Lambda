import type { ReactNode } from 'react';

/**
 * /build of an installation somebody runs for themselves: the workspace,
 * where its build agent - if it has one - builds an app from a sentence and
 * answers about it afterwards. Plain words, for developers and for whoever
 * they let use it.
 */
export const build = {
  title: 'Build an app with AI',
  intro:
    'Describe what you need to the build agent. It builds your app, puts it online here, and keeps it in your list so you can ask questions and request updates anytime.',
  /** Under the box: the two other ways to create an app, each wrapped in a link. */
  other: (ship: (text: string) => ReactNode, create: (text: string) => ReactNode) => (
    <>
      You can also {ship('connect your own agent')} or {create('write the code yourself')}.
    </>
  ),

  /**
   * The same page on an installation an organization runs for its people (its
   * operator chose "enterprise"), for colleagues who do not write code.
   */
  profiles: {
    enterprise: {
      intro:
        'Describe what your team needs. The agent builds the app, puts it online here, and keeps it in your list so you can ask questions or update it anytime.',
    },
  },
};
