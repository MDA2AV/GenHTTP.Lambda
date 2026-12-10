/**
 * The front page of an installation somebody runs for themselves: what the
 * platform does and how to start, for developers - technical, but without
 * jargon where a plain word does, and nothing it does not do.
 */
export const landing = {
  eyebrow: 'GenHTTP Lambda · Community edition',
  headline: 'The platform your agents build apps on.',
  headlineAccent: 'Open source, on your own server.',
  intro:
    'Describe an app for the built-in build agent, or connect Claude Code, Codex, or Cursor over MCP. Each app is a C# GenHTTP handler compiled on this server and live in seconds, with its own database, secrets, versions, and Git repository.',
  describe: 'Create an app',
  connect: 'Connect your agent',
  write: 'Write code yourself',

  featuresTitle: 'Included with every app',
  features: [
    { title: 'Dedicated URL', text: 'Every app gets its own URL on this server based on its public key, and can use a custom domain once moved to production.' },
    { title: 'Database', text: 'An isolated SQLite or PostgreSQL database with schema migrations and Entity Framework Core support.' },
    { title: 'Workspace files', text: 'A dedicated directory for files the app creates, such as uploads, exports, and attachments.' },
    { title: 'Secrets', text: 'Encrypted on the server. Agents request keys by name, you enter the values, and they are never readable again.' },
    { title: 'Drafts and versions', text: 'Test changes in a draft with copied test data before putting them online. Previous versions stay available for one-click rollback.' },
    { title: 'Git access', text: 'Every app is a Git repository. Clone it, push to main to save a version (add -o deploy to put it online), or push a branch to create a draft.' },
    { title: 'Analytics', text: 'Server-side page views, referrers, and visitor countries without cookies once enabled.' },
    { title: 'Exportable code', text: 'Download any app as a standalone .NET project to run anywhere, or publish its source code.' },
  ],

  runsTitle: 'How it runs',
  runs: [
    { title: 'Single process', text: 'The server, editor, API, and hosted apps run in one process and store everything in one data directory. The optional build agent runs alongside it.' },
    {
      title: 'Path or subdomain routing',
      text: 'Apps run under /lambda/ on this installation’s address, or on their own subdomains when a hosting domain is configured.',
    },
    {
      title: 'Trusted code model',
      text: 'Apps compile directly into the server process. Static checks block common unsafe patterns, but it is not a sandbox, so only run code you trust.',
    },
    { title: 'Open source', text: 'Released under the MIT license: inspect, modify, and run it anywhere.' },
  ],
  repository: 'View source on GitHub',

  aroundTitle: 'Explore this installation',
  around: {
    demos: { title: 'Start from a demo', text: 'Working templates including a database API, login flow, live updates, and a game that you can copy and customize.' },
    showcase: { title: 'Showcase', text: 'Live apps that owners chose to feature here.' },
    api: { title: 'REST API', text: 'Full HTTP API matching the MCP tools, documented with OpenAPI.' },
    sources: { title: 'Published sources', text: 'Apps whose owners published their source code to browse and download.' },
    admin: { title: 'Administration', text: 'Manage apps, limits, blocks, and server logs with your admin token.' },
    reference: { title: 'Reference', text: 'Configuration, routes, and operations documentation on GitHub.' },
  },
};
