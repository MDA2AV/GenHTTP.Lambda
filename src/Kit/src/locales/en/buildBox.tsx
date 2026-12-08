/**
 * Building a new app in the workspace on /build, where there is an agent to
 * build it: what is asked, the steps it takes, and how it ended - in the words
 * of somebody who wants an app, as the editor’s Change section says them.
 */
export const buildBox = {
  placeholder: 'Describe the app you want…',
  password: 'Password',
  /** Under the box, while something chosen in the lists under it only runs with the site's password. */
  unlimited: 'This option requires the site password and runs with extended time and step limits.',
  ideas: [
    'An event sign-up page for our club',
    'A potluck sign-up sheet so nobody brings the same dish',
    'A guestbook for our wedding',
    'A live poll where people vote and see the results',
    'A leaderboard for our weekly quiz night',
    'A birthday page where friends can leave wishes',
  ],
  ahead: (waiting: number) =>
    waiting === 1 ? '1 app ahead of yours. You’re next.' : `${waiting} apps ahead of yours.`,
  starting: 'Starting…',
  online: 'Your app is online',
  notOnline: 'Your app was created, but it isn’t online yet.',
  open: 'Open your app',
  /** What the agent is doing, in the words of this page rather than those of its tools. */
  steps: {
    guide: 'Getting ready',
    examples: 'Reviewing examples',
    create: 'Setting up an address',
    write: 'Building your app',
    improve: 'Refining your app',
    check: 'Checking for issues',
    online: 'Putting it online',
    trying: 'Testing it out',
    looking: 'Reviewing your app',
    forRecords: 'Setting up records',
    forKeys: 'Setting up keys and passwords',
    forFiles: 'Setting up file storage',
    records: 'Checking records',
    keys: 'Checking required keys and passwords',
    addFile: 'Adding a file',
    removeFile: 'Removing a file',
    files: 'Checking saved files',
    /** The agent asked for the app to use other services on the internet, which the operator of the site allows. */
    services: 'Requesting access to external services',
    /** The agent is reading a page of a website - one the person named, such as their old homepage, or one it found; site is its address, like www.example.com. */
    site: (site: string) => `Reading ${site}`,
    /** The agent searches the web for something the app needs. */
    search: 'Searching the web',
    /** The agent looks at a file the person sent with their message, such as a logo or a list. */
    attachment: 'Reading your attached file',
    /** The agent lists the app in the showcase of the site, which the person asked for. */
    showcase: 'Adding to the showcase',
    /** The agent writes a file for the person, such as a text or a table, which is shown beside its answer. */
    file: 'Creating a file for you',
  },

  /** Above the editor link, once the app is built. */
  further: 'Your editor link',
  keep: 'Save this link somewhere safe. It’s the only way to edit your app from another device, and it can’t be recovered if lost.',
  copyLink: 'Copy editor link',
  lifetime: (offline: number, removed: number) =>
    `Your app stays online as long as it’s used. After ${offline} days without visits or changes it goes offline, and after ${removed} days it’s removed. You can put it back online here or in the editor.`,

  failedToStart: 'Could not start the build. Please try again.',
  noAnswer: 'The agent finished without returning a response.',
  failed: 'Something went wrong while building your app.',

  /**
   * The same box on an installation an organization runs for its people
   * (its operator chose "enterprise"): what colleagues build for their work
   * rather than for a club or a party. Only what differs from the sentences
   * above.
   */
  profiles: {
    enterprise: {
      placeholder: 'Describe the tool your team needs…',
      ideas: [
        'A time-off request form with team lead approval',
        'A booking calendar for our meeting rooms',
        'An onboarding checklist for new team members',
        'An equipment inventory tracking who has each item',
        'A tracker for open support requests and owners',
        'A feedback form for our training sessions',
      ],
    },
  },
};
