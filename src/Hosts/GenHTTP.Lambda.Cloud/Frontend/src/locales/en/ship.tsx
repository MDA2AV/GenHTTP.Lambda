import type { ReactNode } from 'react';

/**
 * /ship, the guide for developers who built an app with their own agent and
 * want it online: connect the agent, ask it to publish, share the link - in
 * the words they search for (hosting a vibe-coded app, from localhost, with a
 * database and multiplayer built in).
 */
export const ship = {
  eyebrow: 'Free hosting for vibe-coded apps',
  title: 'From localhost to a live link',
  intro:
    'Built an app with Claude Code, Codex, or Cursor that only runs locally? Connect your agent and tell it to publish here. In a few minutes it’s live at a public URL with its own database and real-time updates for every visitor.',
  facts: ['Free', 'No sign-up', 'No credit card', 'Nothing to install'],

  stepsTitle: 'Three steps from localhost to a public link',
  step: (n: number) => `Step ${n}`,
  steps: [
    {
      title: 'Connect your agent once',
      body: 'Add our remote MCP server address to Claude Code, Codex, Cursor, or any compatible agent. Setup takes under a minute and only needs to be done once.',
    },
    {
      title: 'Ask it to publish',
      body: 'Tell your agent to put the app online here. It adapts and deploys your app and verifies that it responds, without a GitHub repo, CI pipeline, or Docker setup.',
    },
    {
      title: 'Share the link',
      body: 'You get a public URL and a private editor link. Share the public link with anyone, and save the editor link to make updates later.',
    },
  ],

  togetherTitle: 'More than static hosting: database and multiplayer built in',
  together:
    'Static hosts serve an isolated copy to each browser, so anything saved in localStorage stays on one device. Here, every app gets its own database and real-time server push. Actions show up for everyone immediately, and data persists between visits.',

  sayLike: 'Then, inside your project, try a prompt like',
  asks: [
    'Publish this app on GenHTTP Lambda and send me the link.',
    'Make the high scores shared so everyone sees the same live leaderboard.',
  ],

  questionsTitle: 'Before you publish',
  questions: (
    offline: number,
    removed: number,
    showcase: (text: string) => ReactNode,
    terms: (text: string) => ReactNode,
    selfHosting: (text: string) => ReactNode,
  ): [string, ReactNode][] => [
    [
      'Is it really free?',
      <>
        Yes, with no sign-up, credit card, or trial. Your app stays online as long as it’s used. After {offline} days
        without a visit or update it goes offline, and after {removed} days it’s removed.
      </>,
    ],
    [
      'Can Claude Code, Codex, or Cursor deploy my app here?',
      'Yes, along with any other agent that supports remote MCP servers. Add the MCP address once, then ask it to publish. Your agent deploys the app, verifies it’s running, and returns the link.',
    ],
    [
      'Why can’t my friends open my localhost link?',
      'Because localhost only points to your own computer while the app is running. Tunnels stop working as soon as you close your laptop. Publishing here hosts the app on our servers so the link keeps working around the clock.',
    ],
    [
      'Do I need a server, a backend, or Supabase?',
      'No. Every app includes its own database, file storage, and real-time updates out of the box, with no extra backend service to configure or pay for.',
    ],
    [
      'Can I make my game multiplayer without running a server?',
      'Yes. Because each app runs with a real backend on our servers, you can simply ask your agent to make your game multiplayer so moves and scores sync across every open browser.',
    ],
    [
      'Does my app need a specific framework or structure?',
      'No. Your agent handles the conversion: frontend pages, styles, and images upload as-is, and any server logic is adapted to run on GenHTTP Lambda.',
    ],
    [
      'How do I update it later?',
      'Keep the editor link returned when you publish. Give it to your agent for follow-up changes, or open it in your browser. Every update creates a new version at the same URL, and you can roll back anytime.',
    ],
    [
      'Can I push changes with Git?',
      'Yes. Every app is also a Git repository. Copy the clone URL from the editor, make changes locally, and push: commits on main create new versions, and pushing a branch creates a draft with its own preview URL.',
    ],
    [
      'Where do my API keys go?',
      'Never in your code. Your agent declares the key name it needs, and you enter the value in the editor. Values are stored encrypted and can never be read back by the editor or the agent.',
    ],
    [
      'Can I export my code later?',
      'Yes, the code is yours. Download a standalone project with its database from the editor at any time, or clone the full Git history.',
    ],
    [
      'Can I host it on my own server instead?',
      <>
        Yes. GenHTTP Lambda is open source, and the community edition runs the same platform in a single Docker
        container on your own server. See {selfHosting('Cloud vs. self-hosted')} for details.
      </>,
    ],
    [
      'Who can see my app?',
      <>Anyone with the link. Your app isn’t listed publicly unless you add it to the {showcase('showcase')}.</>,
    ],
    [
      'Are there any restrictions on what I can publish?',
      <>Standard safety rules apply, such as no phishing, malware, or abusive content. Our {terms('terms of service')} are brief and straightforward.</>,
    ],
  ],

  /** The way to the workspace on /build, for whoever has no agent of their own. */
  noAgent: 'Don’t have your own agent? Build here instead',
};
