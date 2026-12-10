/*
 * The words of /build, for somebody who wants a website and does not write
 * code. They say what happens in the words such a person would search for -
 * making a website with AI, free, hosting, putting it online - and leave out
 * the words of the people who make such things.
 */
export const build = {
  /** The heading of the page: making a website with AI, in the words people search for it with in the language. */
  title: 'Make a website with AI',
  intro:
    'Describe the website or app you want, and our AI builds it and hosts it for you. You get a link to share in a few minutes, for free and with no sign-up.',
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
      'Can AI build a website for me for free?',
      'Yes. Describe what you want, and our AI builds it, hosts it, and gives you a live link. No sign-up, credit card, or trial is required.',
    ],
    [
      'What kind of website can I make?',
      'One that does something for the people who open it: a booking page for courts or rooms, a poll, a sign-up sheet, a quiz, a leaderboard, an event page, or a game to play with friends. Describe it in your own words, the way you would explain it to a person.',
    ],
    [
      'Can I make an app without knowing how to code?',
      'Yes. You never have to touch code. Just describe what your website, app, or game should do, and the AI handles the rest.',
    ],
    [
      'Do I need hosting, a server, or a domain?',
      'No. Your website runs on our servers with hosting, security, and updates included. You receive a ready-to-share link right away, so you don’t need to buy a domain either.',
    ],
    [
      'Is it free forever?',
      `It stays free and online as long as it’s used. After ${offline} days without a visit or a change it goes offline, and after ${removed} days it’s removed. Non-profits, such as clubs, associations, and open source projects, can ask us to keep theirs online for good, even when it’s quiet, and to serve it at a domain of their own that they bring and set up.`,
    ],
    [
      'Can I use my own domain?',
      'Your website starts at an address of its own on our domain. A domain of your own is available for non-profits, such as clubs and open source projects, on request, and for companies by agreement.',
    ],
    [
      'Will my website show ads?',
      'No, we show no advertising. The AI adds a small line at the bottom saying where the website was made, and takes it out if you ask.',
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
