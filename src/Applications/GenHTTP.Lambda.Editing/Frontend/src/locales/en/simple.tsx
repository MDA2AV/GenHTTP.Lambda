import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * The simple view: the app, how it is doing and a box to ask for a change,
 * for somebody who had it built and does not read code. Nothing here says
 * version, deployment, file or log - a version is a change, putting one
 * online is putting it online, and going back to one is going back.
 */
export const simple = {
  view: 'View',
  simple: 'Simple',
  full: 'Full',
  simpleTitle: 'Overview of your app and a simple way to request changes',
  fullTitle: 'All sections, including code, documentation, tests, data, versions, and logs',
  simpleNote: 'Your app and a simple way to ask for changes.',
  fullNote: 'All sections, including code and logs.',
  toFull: 'Show all sections',
  /** The documentation, in the simple view: what the app is for. */
  about: 'About',
  aboutMore: 'More about your app',

  outsideTitle: 'Available in the full view',
  outsideText: 'The simple view hides code, tests, and logs. Switch to the full view to access them.',
  back: 'Back to your app',

  title: 'Your app',
  online: 'Your app is online',
  onlineFor: (span: Node) => <>Online for {span}.</>,
  onlineNow: 'Anyone with the link can open it.',
  offline: 'Your app is offline',
  offlineText: 'Nobody can open it right now. You can put it back online whenever you’re ready.',
  putOnline: 'Put online',
  openApp: 'Open app',
  copy: 'Copy link',
  copied: 'Copied',
  badge: 'Online',
  pending: 'A change is ready, but not online yet',
  pendingText: 'Visitors still see your app as it was before this change.',

  askOnline: 'Working changes go online automatically.',
  askDraft: 'Changes are saved as a draft so you can try them first.',

  problems: 'Visitors ran into errors recently',
  problemsText: 'The agent can check what happened and fix it for you.',
  fix: 'Ask the agent to fix it',

  needsKey: (count: number): string => (count === 1 ? 'Your app needs a key to work' : 'Your app needs keys to work'),
  needsKeyText: (names: Node) => (
    <>Waiting for {names}. Enter the value once; it can’t be viewed again, not even by you or the agent.</>
  ),
  enterKey: 'Enter value',

  /**
   * The tile that asks for the app to use other services - an API on the
   * internet the agent wrote it to call - which the operator of the site
   * allows, app by app.
   */
  servicesTitle: 'Your app needs external services',
  servicesText:
    'Your app connects to other services on the internet, which requires approval from the site operator. Send a short request explaining what it’s for.',
  servicesAsk: 'Request permission',
  servicesWaiting: 'Waiting for permission to use other services',
  servicesWaitingText: 'The site operator will review your request. Features using those services won’t work until it’s approved.',
  servicesDeclined: 'Permission to use other services was declined',
  servicesDeclinedText: 'You can send another request with more detail on what your app needs them for.',
  servicesAskAgain: 'Request again',
  /** Above what the owner said, in the tile. */
  servicesYouSaid: 'Your request',
  /** Above the note of the operator, in the tile. */
  servicesTheySaid: 'Operator note',
  servicesDialog: 'Request access to other services',
  servicesPurpose: 'What does your app need them for?',
  servicesPurposeHint: 'Include the service names if you know them. The site operator reviews this to decide.',
  servicesExample: 'Weather forecast on the home page, using open-meteo.com',
  servicesSend: 'Send request',
  servicesCancel: 'Cancel',
  servicesAsked: 'Request sent. The site operator will review it.',
  servicesFailed: 'Could not send the request. Please try again.',
  /** In the dialog that says a change did not go online, when the reason is that it uses other services. */
  servicesRefused: 'Your change uses external services',
  servicesRefusedText: 'Your app doesn’t have permission for that yet. Request approval from the site operator first.',

  activity: 'Today',
  hits: 'Requests today',
  hitsTitle: 'Total pages, images, and requests served by your app today',
  lastVisit: 'Last visit',
  noVisit: 'None yet',
  latest: 'Latest change',
  allChanges: 'All changes',
  askCta: 'Request a change',

  /**
   * The tile that offers hosting it professionally, while the app is in a tier
   * with one above it. Its chip is that tier's name - "Production", or what
   * the installation calls it.
   */
  premiumHeading: 'Ready to grow?',
  premiumTitle: 'Use your own domain',
  premiumText: 'Run your app on a custom domain like yourapp.com with higher storage limits.',
  premiumAsk: 'Contact us',
  /** The subject of the mail, with the name of the tier the app would move to - "Production", or what the installation calls it. */
  premiumSubject: (tier: string) => `${tier} hosting inquiry`,
  premiumBody: (address: string) => `Hello,\n\nI’d like to move my app to production hosting: ${address}\n\n`,

  historyHint: 'Every change to your app, newest first. Switch back to an earlier point anytime without losing saved data.',
  noNote: 'Change without a description',
  created: 'App created',
  isOnline: 'online',
  goBack: 'Restore this',
  putThisOnline: 'Put online',
  goBackTitle: 'Restore this change?',
  goBackText: 'Your app will switch back to how it worked after this change. All saved data stays intact, and newer changes remain in your history.',
  putOnlineTitle: 'Put this online?',
  putOnlineText: 'Visitors will see your app as it was after this change. All saved data stays intact.',
  goBackConfirm: 'Restore',
  putOnlineConfirm: 'Put online',
  cancel: 'Cancel',

  publish: 'Put latest change online',
  deployed: 'Done. Visitors now see the latest change.',
  refused: 'Change could not go online',
  refusedText: 'There is a problem preventing it from running. What was online before is still live.',
  fixRefused: 'Fix the issue preventing the latest change from running, and put it online.',

  results: {
    online: (_version: number) => 'Your change is online',
    ready: (_version: number) => 'Your change is ready',
    readyNote: 'Put it online whenever you’re ready.',
    saved: (_version: number) => 'Your change is saved',
    broken: (_version: number) => 'Change saved, but it isn’t working yet',
    stillOnline: (_version: number) => 'What was online before is still live.',
    stoppedSaved: (_version: number) => 'Progress made so far was saved.',
  },
  deploy: 'Put online',
  undo: 'Undo change',
  undoTitle: 'Put what was online before back online.',

  behindText: 'Your app changed after this draft was started. Update the draft first so it includes the latest changes. The agent can do this for you.',
  mergeText: 'This replaces what’s currently online. All saved data stays intact.',
  mergeUndo: 'You can always switch back from the overview.',

  /**
   * The tile that offers hosting it professionally, on the public platform
   * (genhttp.dev): production is not sold there - non-profits get it on
   * request with an address they register themselves, companies agree on the
   * terms. The mail asks whom the app is for, so the answer can say which.
   */
  profiles: {
    cloud: {
      premiumText:
        'Run your app on your own domain with higher storage limits. Available on request for non-profits (clubs, associations, open source projects) using a domain you register, or by agreement for companies.',
      premiumBody: (address: string) =>
        `Hello,\n\nI’d like to move my app to production hosting: ${address}\n\nOrganization type (club, association, open source project, or company): \n\n`,
    },
  },
};
