/*
 * The words of /build, for somebody who wants a website and does not write
 * code. They say what happens in the words such a person would search for -
 * creating a website, hosting, putting it online - and leave out the words
 * of the people who make such things.
 */
export const build = {
  title: 'Create a website with AI',
  intro:
    'Describe the website or app you want, and we’ll build and host it for you. You get a live link to share in a few minutes, for free and with no sign-up.',
  points: [
    {
      title: 'No coding needed',
      text: 'Describe what your website should do in plain language. Our AI builds it for you, with no technical setup required.',
    },
    {
      title: 'Free hosting included',
      text: 'Your site runs on our servers with security and updates handled automatically. No hosting plan, server, or domain needed.',
    },
    {
      title: 'Online in minutes',
      text: 'Share your link right away. Your site saves what visitors submit, such as sign-ups, votes, messages, and scores, so everyone sees the same live data.',
    },
  ],

  questionsTitle: 'Before you start',
  /** Asked the way people ask a search engine, answered in the words of the page. */
  questions: (offline: number, removed: number): [string, string][] => [
    [
      'Can AI really build a website for me for free?',
      `Yes. Describe what you want, and our AI builds it, hosts it, and gives you a live link. No sign-up, credit card, or trial is required. Your site stays online as long as it’s used: after ${offline} days without a visit or change it goes offline, and after ${removed} days it’s removed.`,
    ],
    [
      'Do I need hosting, a server, or a domain?',
      'No. Your website runs on our servers with hosting, security, and updates included. You receive a ready-to-share link right away, so you don’t need to buy a domain either.',
    ],
    [
      'Can I make an app without knowing how to code?',
      'Yes. You never have to touch code. Just describe what your website, app, or game should do, and the AI handles the rest.',
    ],
    [
      'Can visitors submit sign-ups, votes, or messages?',
      'Yes. Your website saves what people enter, so everyone who opens the link sees the same entries, votes, and scores.',
    ],
    [
      'How do other people open it?',
      'Just send them the link. It opens in any browser on a phone or computer, with nothing to install and no app store needed.',
    ],
    [
      'How do I change it later?',
      'Your site stays in your list on this page, so you can ask for updates or check how it’s doing right here. To edit from another device, use your editor link. If a change isn’t right, you can switch back to an earlier version at any time.',
    ],
  ],
};
