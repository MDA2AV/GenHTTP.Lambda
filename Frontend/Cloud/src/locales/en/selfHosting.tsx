import type { ReactNode } from 'react';

/**
 * /self-hosting: genhttp.dev and the community edition side by side. Says
 * that the platform can be run elsewhere and what differs, without
 * preferring either - whoever reads it picks what suits them. Production is
 * the tier an app people use is moved to, as the editor's tier badge calls it:
 * on genhttp.dev for non-profits on request, for companies by agreement.
 */
export const selfHosting = {
  /** The page's name in the menu of every page. */
  menu: 'Self-hosting',

  eyebrow: 'Open source · cloud or self-hosted',
  title: 'Use it here,',
  titleAccent: 'or self-host it',
  intro:
    'GenHTTP Lambda is an open source AI app builder under the MIT license. Use the hosted platform on genhttp.dev, or run the community edition on your own server as a single Docker container. Both run the exact same apps; you just choose where they live and who manages the server.',

  /** The two editions, side by side, in the same words and the same order. */
  cloud: {
    kicker: 'Cloud',
    name: 'genhttp.dev',
    summary: 'Open the site and start building. We handle hosting, updates, and server maintenance.',
    points: ['Nothing to install or maintain', 'Apps run at a genhttp.run address', 'Built-in build agent included'],
    action: 'Create an app',
  },
  community: {
    kicker: 'Self-hosted',
    name: 'Community edition',
    summary: 'Run one Docker container on your own server. You control hosting, updates, and limits.',
    points: ['Single container and volume, no separate database server', 'Apps run on your own address or domain', 'Optional build agent as a companion container'],
    action: 'Self-host it',
  },

  sameTitle: 'Included in both editions',
  sameText: 'The community edition has the full feature set. Every app gets the same capabilities in both editions:',
  /** What every app gets in both editions, a few words each. */
  same: [
    'Built-in build agent',
    'Connect your own agent over MCP',
    'Full REST API',
    'Simple and full editor views',
    'Drafts with test data',
    'Version history and rollback',
    'Records, files, keys and passwords',
    'Cookie-free analytics',
    'Custom domains',
    'Git access and project downloads',
    'Showcase and open source publishing',
  ],

  differTitle: 'How they differ',
  /** The heading of the column of rows. */
  aspect: 'Aspect',
  /** Each row: what it is about, then genhttp.dev, then the community edition. */
  rows: (offline: number) => [
    ['Where apps run', 'On our hosted servers', 'On your server, in one container with one volume'],
    ['Getting started', 'Open the build page, no account needed', 'Start the Docker image and open its URL'],
    ['Server maintenance', 'Managed by us', 'Managed by you'],
    ['Cost', 'Free to try; production available for non-profits on request and companies by agreement', 'Free software; you only pay for your own server'],
    ['App URLs', 'Subdomain on genhttp.run', 'Path under your URL, or subdomains on your own domain'],
    ['Custom domain', 'Available for production apps (you register the domain)', 'Available for any app you move to production'],
    ['Inactive apps', `Taken offline after ${offline} days without visits or changes (except production apps)`, 'Configured by you'],
    ['Limits and rules', 'Set by us under our terms of service', 'Set by you in the admin panel'],
    ['Build agent', 'Included with a daily request allowance', 'Optional, using your own Claude subscription or API key'],
    ['Usage reports', 'None', 'Daily anonymous summary (version, environment, settings, and aggregate counts, never app content or personal data). Can be turned off.'],
  ],

  moveTitle: 'Moving between editions',
  move:
    'The same apps run on both editions. Move an app with Git by creating a target app and pushing the files over, or download a standalone .NET project with its SQLite database included.',

  pickTitle: 'Which option fits best',
  pickCloud: {
    title: 'Choose genhttp.dev for',
    points: [
      'Getting an app online quickly without running a server',
      'Sharing public apps with users anywhere',
      'Letting us handle hosting, security, and updates',
    ],
  },
  pickCommunity: {
    title: 'Choose the community edition for',
    points: [
      'Keeping apps and records on your own infrastructure',
      'Building internal tools for your team or private network',
      'Full control over limits, rules, and retention',
    ],
  },

  startTitle: 'Get started',
  startCloud: {
    title: 'On genhttp.dev',
    text: 'Describe an app on the build page or connect your own coding agent. No account is required.',
  },
  startCommunity: {
    title: 'On your own server',
    text: 'Start the container with a single command, open its address, and connect your agent. Full setup details are in the README.',
  },
  connect: 'Connect your agent',
  readme: 'Read the README',
  dockerHub: 'View on Docker Hub',

  sourceTitle: 'Open source',
  /** Under the comparison: the license, and where the code is. */
  source: (github: (text: string) => ReactNode) => (
    <>
      GenHTTP Lambda is released under the MIT license. Source code, issues, and releases are on {github('GitHub')}.
    </>
  ),
};
