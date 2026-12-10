/**
 * The workspace on /build: the apps somebody had built, kept in their
 * browser, and a conversation with the agent about each - what it is, how
 * it is doing, what should change. For people who do not write code, in the
 * words of the editor's simple view: a draft, putting it online, records,
 * keys and passwords. Never merge, branch, commit, version numbers or files.
 */
export const workspace = {
  /** The button at the top of the list of apps, which starts on a new one. */
  newApp: 'New app',
  /** The heading of the list of apps this browser remembers. */
  yourApps: 'Your apps',
  /** Under the list: where it is kept. */
  keptHere: 'Saved in this browser only. Use an app’s editor link to open it on another device.',
  /** On a phone, the button that shows the list of apps. */
  showApps: 'Your apps',
  closeApps: 'Close list',
  /** In the list, beside an app the agent is working on. */
  working: 'Agent is working',
  /** In the list, beside an app that is not online. */
  offline: 'Offline',

  add: 'Add an app',
  addLabel: 'Editor link or editor key',
  addButton: 'Add',
  addNotKey: 'Please enter a valid editor link or editor key.',
  addUnknown: 'No app matches this editor key.',
  addDemo: 'This is a read-only demo. Open it in the editor to create your own editable copy.',
  addFailed: 'Could not add this app right now. Please try again in a moment.',

  /** The state of an app, at the top of its conversation. */
  online: 'Online',
  blocked: 'Blocked',
  openApp: 'Open app',
  more: 'More',
  openEditor: 'Open editor',
  copyEditor: 'Copy editor link',
  forget: 'Remove from list',
  forgetTitle: 'Remove from this list?',
  forgetText:
    'Your app will stay online and nothing about it will change. This only removes the editor link from this browser. Keep the link if you want to add it back later.',
  cancel: 'Cancel',
  gone: 'This app no longer exists',
  goneText: 'It was deleted, or its editor key has changed. You can remove it from this list.',
  unreadable: 'Could not load your app right now.',

  /** What waits for the owner, above the conversation. */
  attention: {
    offlineTitle: 'Your app is offline',
    offlineText: 'Visitors can’t open it until you put it back online.',
    putBack: 'Put online',
    keysTitle: (count: number) => (count === 1 ? 'Your app needs a key or password' : `Your app needs ${count} keys or passwords`),
    keysText: 'Enter the value below. Only your app can read it, and it’s never shown again, not even to the agent.',
    value: 'Value',
    save: 'Save',
    /** A draft the agent left for the owner to try: its name follows. */
    draftTitle: (name: string) => `Ready to try: ${name}`,
    draftText: 'This draft runs on test data at its own preview link. Nobody else sees these changes until you put it online.',
    tryIt: 'Try it',
    putOnline: 'Put online',
    putOnlineTitle: 'Put this draft online?',
    putOnlineText: 'Everyone who opens your app will see these changes. The previous version stays in your history if you want to switch back.',
    putOnlineFailed: 'This draft isn’t working yet and wasn’t put online. Ask the agent to fix it.',
    /** A draft begun before the app last changed, which has to take that change in before it can go online. */
    outOfDate: 'Out of date: your app changed after this draft was started.',
    bringUp: 'Bring up to date',
    /** What the button above puts into the box, for the agent to do in that draft. */
    bringUpAsk: 'Update this draft with the latest online changes while keeping its own changes.',
    /** Above the box, while the next message goes to a draft rather than a new one. */
    inDraft: (name: string) => `Working in draft “${name}”`,
    leaveDraft: 'Start a new draft instead',
    blockedTitle: 'This app was blocked by the site operator',
    blockedText: 'It’s currently offline and can’t be edited. Open the editor to see the reason.',
    failed: 'Something went wrong. Please try again in a moment.',
  },

  /** For an app with no conversation yet. */
  firstTitle: (name: string) => `How would you like to update ${name}?`,
  firstText: 'Ask about visitors, submitted entries, or errors, or describe any changes you want to make.',
  /** What the owner might ask about an app, offered before they type. */
  suggestions: [
    'How many people visited this week?',
    'What entries came in recently?',
    'Are there any errors right now?',
    'Improve the layout on mobile',
    'Undo the last change',
  ],

  /** The box at the bottom: for a new app, and for one that exists. */
  placeholderApp: (name: string) => `Ask about ${name} or describe a change…`,
  /** The box while the agent waits for an answer to the question it asked. */
  placeholderAnswer: 'Type your answer…',
  /** Above the box while the next message answers the agent's question. */
  answering: 'Your next message will answer the agent’s question.',
  /** Beside that, for whoever wants to ask about something else rather than answer. */
  askSomethingElse: 'Ask something else instead',

  /** Files that go with a message, and files the agent hands back. */
  files: {
    /** The paper clip beside the box. */
    attach: 'Attach a file',
    /** What the paper clip says when pointed at: how many files and how large each may be. */
    attachHint: (count: number, size: string) => (count === 1 ? `Attach 1 file (up to ${size})` : `Attach up to ${count} files (up to ${size} each)`),
    uploading: 'Uploading…',
    remove: 'Remove',
    save: 'Save',
    /** Above the files someone sent with a message. */
    attached: 'Attached',
    /** Above the files the agent wrote for the person, such as a text or a table. */
    forYou: 'Files for you',
    tooMany: (most: number) => (most === 1 ? 'You can attach only 1 file per message.' : `You can attach up to ${most} files per message.`),
    tooLarge: (name: string, most: string) => `${name} is too large (maximum ${most}).`,
    /** A file of a kind the agent of this site takes none of, such as a video. */
    kind: (name: string) => `${name} isn’t a supported file type here.`,
    failed: (name: string) => `Could not upload ${name}. Please try again.`,
  },

  /** What a request waits for besides its turn, while nobody works on it. */
  waits: {
    /** The AI service behind the agent has too much to do right now. */
    overloaded: 'The AI service is busy right now. Your request will resume automatically.',
    /** This site used up what its account with the AI service allows for now. */
    rateLimited: 'The AI service limit has been reached for now. Your request will resume automatically.',
    preparing: 'Getting ready…',
    /** The agent of this site does not answer; it is asked again. */
    unreachable: 'The agent isn’t responding right now. Retrying automatically…',
    other: 'Waiting…',
  },
  /** After one of the waits above, where it is known: the time it goes on. */
  until: (time: string) => `(until about ${time})`,
  send: 'Send',
  stop: 'Stop',
  stopping: 'Stopping…',
  goOnline: 'Put changes online automatically',
  goOnlineOn: 'Working changes go online as soon as they’re ready.',
  goOnlineOff: 'Changes are saved as a draft so you can try them first.',
  /** A value in the lists under the box - the agent's model, say, named as the agent names it - that only runs with the site's password. */
  withPassword: (value: string) => `${value} (password)`,
  left: (left: number, perDay: number) => `${left} of ${perDay} left today`,
  noneLeft: (time: string) => `Daily limit reached. You can send more requests starting at ${time}.`,
  /** Where the operator of the site switched building off, or there is no agent. */
  noBuilds: 'Building new apps directly on this site is turned off. Connect your own AI assistant instead.',
  /** Where the operator switched asking the agent about an app off. */
  noChanges: 'The built-in agent is turned off on this site. Update your app in the editor or with your own AI assistant.',
  connectOwn: 'Connect your own assistant',

  /** The two sides of the conversation, for whoever cannot see who said what. */
  you: 'You',
  agent: 'Agent',
  ahead: (waiting: number) => (waiting === 1 ? '1 request ahead of yours. You’re next.' : `${waiting} requests ahead of yours.`),
  leaveOpen: 'You can close this page; the agent will keep working and the reply will be here when you return.',
  showWork: 'Steps taken',

  /** What came of a message, under the agent's answer. */
  results: {
    online: 'Change is online',
    undo: 'Undo',
    draft: 'Ready to try in a draft',
    draftBroken: 'This draft isn’t working yet',
    saved: 'Change saved (not online yet)',
    putOnline: 'Put online',
    earlier: 'Restored the previous version',
    stopped: 'Stopped. Progress saved so far was kept.',
    failed: 'Something went wrong.',
    /** The agent said it was done, but the app is as it was. */
    unchanged: 'No changes were made.',
    /** It stopped with an error after it had done part of the work. */
    brokeOff: 'Stopped due to an error before finishing. Progress saved so far was kept.',
    /** It stopped with an error before it saved anything. */
    nothingSaved: 'Stopped due to an error before making any changes. Please try again.',
    /** Opens the technical words of what went wrong, for whoever wants them. */
    whatWentWrong: 'Error details',
    timedOut: 'The request timed out before finishing.',
    usedUp: 'The agent reached its step limit before finishing.',
    unauthorised: 'The agent couldn’t authenticate, so nothing ran. This is a site configuration issue, not your request.',
    /** A message whose answer never came back: the agent forgot it, or another took its place. */
    lost: 'No reply was received. Any changes the agent made are recorded in your app’s history in the editor.',
    /** The agent asks something before it goes on; its question follows. */
    asked: 'Quick question before continuing',
    /** Under its question. */
    answerBelow: 'Reply below and the agent will continue from there.',
    /** What the app waits for after a message, and whom. */
    waitsFor: {
      /** The agent asked for the app to use other services on the internet; whoever runs this site decides. */
      connectivity: 'Waiting for the site operator to allow access to external services.',
      /** The names are those of the keys and passwords the app's code reads, such as WEATHER_API_KEY. */
      keys: (names: string[]) => `Waiting for you to enter ${names.join(', ')}.`,
    },
    /** Carries on where a message stopped: it waited for something, or ran out of time. */
    goOn: 'Continue',
    goOnTitle: 'Resume from where it stopped',
    undoTitle: 'Switch back to the previous version',
    /** A new app the agent built beside this one, by its address name; its editor link is in the answer. */
    created: (name: string) => `Created a new app: ${name}`,
    /** The settings it changed, each a small mark under the answer. */
    settings: {
      analytics: 'Visitor stats enabled',
      database: 'Records enabled',
      secrets: 'Keys and passwords enabled',
      workspace: 'Saved files enabled',
      source: 'Code published',
      connectivity: 'Requested access to external services',
      discarded: 'Draft discarded',
      showcase: 'Added to the showcase',
      /** It changed whether the editor opens simple or with everything. */
      view: 'Editor view updated',
    },
    seeSource: 'View code',
    /** After the first build: the editor link is remembered here as well. */
    remembered: 'Saved in this browser under Your apps.',
  },

  /** What the agent is doing while it works on an app, in the words of this page. */
  steps: {
    reading: 'Reviewing your app',
    changing: 'Updating your app',
    draft: 'Creating a draft',
    upToDate: 'Updating the draft',
    putOnline: 'Putting it online',
    discard: 'Discarding draft',
    visitors: 'Checking visitor stats',
    publish: 'Publishing code',
    errors: 'Checking for errors',
  },
};
