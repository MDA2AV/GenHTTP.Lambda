import type { ReactNode } from 'react';

/**
 * /ship of an installation somebody runs for themselves: how to connect an
 * agent of one's own over MCP and have it build and publish apps here - a
 * guide in three steps, for developers, selling nothing.
 */
export const ship = {
  eyebrow: 'Connect your agent',
  title: 'Publish from the agent you already use',
  intro:
    'Connect Claude Code, Codex, Cursor, or any MCP-compatible agent to this installation. Your agent can build apps, test changes in drafts, deploy updates, and read logs, with each app getting its own URL and database.',
  stepsTitle: 'Three steps to publish an app',
  step: (n: number) => `Step ${n}`,
  steps: [
    {
      title: 'Connect once',
      body: 'Add this installation’s MCP server address to your agent. No API key is needed: each app is protected by its own editor key.',
    },
    {
      title: 'Ask it to build or publish',
      body: 'Describe a new app or ask your agent to publish an existing project. It writes the code, checks compilation, and puts the app online.',
    },
    {
      title: 'Save the editor link',
      body: 'You receive a public app URL and a private editor link. Share the app URL with users, and keep the editor link for future updates.',
    },
  ],
  sayLike: 'Then try a prompt like',
  asks: ['Build a guestbook with an approval page for new entries.', 'Publish this app here and send me the link.'],
  /** The way to the workspace on /build, for whoever has no agent of their own. */
  noAgent: 'Don’t have your own agent? Use the build agent',

  questionsTitle: 'Good to know',
  questions: (create: (text: string) => ReactNode): [string, ReactNode][] => [
    [
      'Which agents can connect?',
      'Any agent that supports remote MCP servers over HTTP, including Claude Code, Claude, Codex, Cursor, and VS Code.',
    ],
    [
      'How do I update an app later?',
      'Pass the app’s editor link to your agent for the next change, or open it in the editor to view versions, code, records, and logs. Changes can be tested in a draft with test data before going online.',
    ],
    [
      'Can I work on an app with Git?',
      'Yes. Every app is a Git repository: clone it from the editor, push commits to main to create new versions, or push a branch to create a draft with its own preview.',
    ],
    [
      'Where do API keys and passwords go?',
      'Never in the code. Your agent declares the secret names it needs, and you enter the values in the editor. Values are stored encrypted and can never be read back, not even by the agent.',
    ],
    [
      'Can I write an app without an agent?',
      <>Yes. You can {create('write the code yourself')} starting from one of the demos. Each app is a C# GenHTTP handler compiled directly on this server.</>,
    ],
  ],

  /**
   * What to say to the agent on an installation an organization runs for its
   * people (its operator chose "enterprise"): a tool for work rather than a
   * guestbook.
   */
  profiles: {
    enterprise: {
      asks: [
        'Build a time-off request form with an approval page for the team lead.',
        'Publish this app here and send me the link.',
      ],
    },
  },
};
