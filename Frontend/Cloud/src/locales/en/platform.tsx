import type { ReactNode } from 'react';

/**
 * /, the front page of genhttp.dev, told as what every app gets: an AI app
 * builder with free hosting, for both groups - in the words of the simple
 * view (a draft, test data, putting online, records, keys and passwords),
 * with the developer's words only where a feature is about code. Every
 * screenshot shows one example app, the court booking of a tennis club that
 * does not exist.
 */
export const platform = {
  /** The first line of the heading of the front page, small and above the rest: what people search for to find it (an app made with AI, free, hosted - in the words the language searches with). */
  eyebrow: 'Free AI app builder with hosting',
  title: 'Make an app with AI in minutes.',
  titleAccent: 'Everything else is already built in.',
  intro:
    'Describe an app to our AI agent, or connect Claude Code, Codex, or Cursor. It goes online in minutes with free hosting and a link you can share, backed by its own database, version history, analytics, and custom domain support.',
  build: 'Create an app',
  ownAgent: 'Use your own agent',
  free: 'Free to try, with no sign-up or credit card.',
  /** The first picture: a new app being asked for on the page that builds websites, and the agent's answer. */
  heroAlt: 'A tennis club requests a court booking website, and the agent confirms it is online with a link to open it and an editor link to save',
  /** Under the first picture: every picture on the page shows the same app, an example made up for it. */
  example: 'Every screenshot on this page shows the same example app: a tennis club court booking site.',

  /** Live statistics strip on the front page showing the platform running on a single server. */
  stats: {
    /** Small uppercase kicker above the four live figures. */
    live: 'Live on this instance',
    /** Short note beside the kicker explaining that all apps share one server. */
    note: 'All hosted on a single GenHTTP server',
    /** Label for the total number of apps on this instance (online and offline). */
    apps: 'Hosted apps',
    appsSub: 'on this instance',
    /** Label for the typical number of HTTP requests served per day. */
    requests: 'Requests per day',
    requestsSub: 'typical daily traffic',
    /** Label for current memory consumption of the server process in GB. */
    memory: 'Memory in use',
    memorySub: 'total process RAM',
    /** Label for recent CPU usage of the server process in percent. */
    cpu: 'CPU usage',
    cpuSub: 'across all cores',
  },

  /** Above the list of every feature, which leads to their sections. */
  contents: 'On this page',

  makeTitle: 'Build and update in plain language',
  makeText: 'Describe what you want and ask for changes whenever you need them. You never have to write or read code.',

  /** A heading that carries what the front page is found by: a database, version history and analytics - in the words people search for them with in the language. */
  behindTitle: 'Database, version history, and analytics for every app',
  behindText:
    'Everything you need to run a real app is built in and easy to manage, even if you don’t read code.',

  yoursTitle: 'Full control when you want it',
  yoursText: 'Built for developers too, and for anyone who wants full ownership of their app.',

  /**
   * Each feature: its name in the list at the top (one or two words), its
   * section, and what its screenshot shows (alt) for whoever cannot see it.
   */
  features: {
    build: {
      name: 'Build',
      title: 'Describe it and go live',
      text: 'Tell our agent what you need, or use Claude Code, Codex, or Cursor. Within minutes your app is live at its own link, with no server, database, or account to set up.',
      points: ['Use our built-in agent or connect your own over MCP', 'Get a shareable link in minutes', 'Free to start, with no sign-up'],
      alt: 'The court booking page showing four courts by hour with booked slots labeled',
    },
    change: {
      name: 'Change',
      title: 'Ask questions and request updates',
      text: 'Your apps stay in your list on the build page, each with its own chat. Ask about visitors, submitted entries, or issues, or describe what you’d like to change. You can also share the editor link with your own agent.',
      points: ['Ask about visitors, records, and errors', 'Put working changes online automatically or review them as a draft first', 'Code stays out of the way unless you want to inspect it'],
      alt: 'The build page showing a question about weekly court bookings, the agent’s answer, and a draft ready to test',
    },
    drafts: {
      name: 'Drafts',
      title: 'Preview changes before anyone sees them',
      text: 'Larger updates start in a draft: a separate preview of your app running on a copy of your records. You can test freely without affecting live data, then put it online with one click.',
      points: ['Separate preview link for testing and feedback', 'Test data copied from your live records', 'Put online when ready, or discard'],
      alt: 'A draft preview of the court booking page showing coach lessons in purple using test data',
    },
    history: {
      name: 'History',
      title: 'Every change saved, with one-click rollback',
      text: 'Each update creates a new version with a clear note of what changed. If something goes wrong, switch back to an earlier version in one click at the same link, with all your records intact.',
      points: ['Clear summary of what was requested and changed', 'Roll back to any earlier version in one click', 'Records stay shared across versions so nothing is lost'],
      alt: 'The app history listing versions in order, with the latest version marked online',
    },
    about: {
      name: 'About',
      title: 'Built-in documentation that stays current',
      text: 'With every update, the agent records what your app does, who uses it, and why it works the way it does. You can read it in plain language, and future updates build on that context instead of guessing.',
      points: ['Plain-language summary of what the app does', 'Key design decisions saved for future changes', 'Testing notes stored alongside each version'],
      alt: 'The About view describing the court booking app, its users, and its features in plain language',
    },
    records: {
      name: 'Records',
      title: 'Built-in database and file storage',
      text: 'Bookings, sign-ups, and scores are stored in your app’s own database and stay safe across updates. Browse every table directly in the editor alongside any files your app saves.',
      points: ['Dedicated database for every app that needs one', 'Browse tables directly in the editor', 'Saved files listed right next to your records'],
      alt: 'The Records view showing bookings and members organized table by table',
    },
    keys: {
      name: 'Keys and passwords',
      title: 'Keys and passwords stay private',
      text: 'When your app needs a password or external service key, the agent asks for it by name. You enter the value in the editor, where it’s encrypted and never shown again. Only your app can read it.',
      points: ['The agent never sees your values', 'Stored encrypted and never displayed again', 'Update or replace values at any time'],
      alt: 'Keys and passwords view showing a configured front desk password with its value hidden',
    },
    analytics: {
      name: 'Analytics',
      title: 'Privacy-friendly visitor stats, no cookies',
      text: 'Enable analytics to see visitor counts, page views, referrers, and device types. Everything is counted on the server without cookies or tracking scripts.',
      points: ['Visitors, page views, and referrers', 'No cookies and no personal tracking', 'Turned off until you enable it'],
      alt: 'Analytics chart showing daily visitor counts over the last 30 days',
    },
    domain: {
      name: 'Domain',
      title: 'Use your own domain',
      text: 'Every app starts on a hosted link. When it’s ready to grow, move it to your own domain while keeping the same app, editor, and records. Visits to the old link redirect automatically.',
      /** Who gets a domain of their own: non-profits (clubs, open source projects) on request, companies on terms agreed with them. */
      points: ['Available to non-profits on request and companies by agreement', 'Keep the same app, editor, and records', 'Old links redirect automatically'],
      alt: 'The app address moving from a genhttp.run link to the tennis club’s custom domain',
    },
    code: {
      name: 'Code and Git',
      title: 'Inspect, clone, or export your code anytime',
      text: 'Switch the editor to full view to inspect every version’s code, logs, and metrics. Clone the repository with Git and push updates, or download a standalone .NET project you can run anywhere.',
      points: ['Compare files across versions', 'Git workflow: commits on main create versions, branches create drafts', 'Download a standalone project including your database'],
      alt: 'The full view of the editor displaying the app’s files and source code',
    },
    publish: {
      name: 'Showcase and source',
      title: 'Feature your app or share its source',
      text: 'List your app in the showcase for others to try, or publish its source under an open source license so anyone can read, star, and download it. Your records, files, and keys are never included.',
      points: ['Feature in the showcase with a screenshot and summary', 'Publish source under MIT or another open source license', 'Records, keys, and visitor data always stay private'],
      alt: 'Published source view of the court booking app showing files, documentation, versions, and the MIT license',
    },
  },

  /** On the address bar above the picture of a draft. */
  draftBadge: 'Draft',
  /** On the address bar above the domain the app moved to: the name of the tier an app with a domain is in, as the editor's tier badge says it. */
  domainOwn: 'Production',
  domainSubject: 'Custom domain inquiry',
  domainAsk: 'Ask about a domain',
  zoom: 'Enlarge',
  close: 'Close',

  closeTitle: 'Free to try.',
  closeAccent: 'No sign-up needed.',
  closeBuild: 'Create an app',
  closeShip: 'Publish your app',
  /** At the end of the page: the platform is open source, and can be run elsewhere. */
  openSource: (selfHosting: (text: string) => ReactNode, github: (text: string) => ReactNode) => (
    <>
      GenHTTP Lambda is open source. Use it here or {selfHosting('self-host it on your own server')}. The code is on{' '}
      {github('GitHub')}.
    </>
  ),
};
