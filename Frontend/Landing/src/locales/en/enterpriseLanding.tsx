import type { ReactNode } from 'react';

/**
 * The front page of an installation an organization runs for its people (its
 * operator chose "enterprise"), for the colleagues who come to have their
 * tools built: what they can have built for their work, how it goes, and
 * what they ask first. For people who do not write code, in the words of the
 * editor's simple view - an app, a draft, putting it online, records - and
 * nothing about running the platform, which is the operators' business.
 */
export const enterpriseLanding = {
  /** Above the heading, where the installation has no name of its own to show there. */
  eyebrow: 'Apps for your team',
  headline: 'Describe the tool your team needs.',
  headlineAccent: 'An AI agent builds and hosts it here.',
  intro:
    'Forms, booking calendars, or team trackers: describe what you need in plain language. In a few minutes you get a link to share with colleagues, and you can update it the same way later with no coding required.',
  describe: 'Create an app',
  /** The way to /ship, for whoever already works with an AI agent of their own. */
  own: 'Use your own AI agent',

  examplesTitle: 'What teams build here',
  examples: [
    { title: 'Forms and approvals', text: 'Time-off requests, purchases, and feedback forms with clear review workflows.' },
    { title: 'Bookings', text: 'Meeting rooms, shared desks, and equipment schedules so everyone sees what’s available.' },
    { title: 'Lists and trackers', text: 'Support requests, inventories, and onboarding checklists with clear ownership.' },
    { title: 'Team pages', text: 'Schedules, handbooks, and announcements at a single link anyone on the team can open.' },
  ],

  stepsTitle: 'How it works',
  steps: [
    {
      title: 'Describe what you need',
      text: 'Explain what the app should do as you would to a colleague, or pick one of the starter ideas below the prompt box.',
    },
    {
      title: 'Share the link',
      text: 'Within minutes your app is live here. Share the app link with your team, and save your editor link to make changes later.',
    },
    {
      title: 'Iterate anytime',
      text: 'Come back to the same chat to add features, make adjustments, or ask about usage and submitted entries. Previous versions stay saved so you can always switch back.',
    },
  ],

  questionsTitle: 'Good to know',
  /** The last answer links to the showcase, around the words it is given. */
  questions: (showcase: (text: string) => ReactNode): [string, ReactNode][] => [
    ['Do I need to know how to code?', 'No. Describe what your app should do and the agent handles everything. You never have to look at code.'],
    ['Who can open my app?', 'Anyone with the link who has access to this site. Share it with the colleagues who need it.'],
    ['Where is submitted data stored?', 'Each app stores its own records directly on this installation managed by your organization.'],
    [
      'How do I find my app later?',
      'This browser saves the apps you create in your sidebar on the build page. To open an app on another device, use your editor link and keep it safe since it cannot be recovered.',
    ],
    [
      'What if something stops working?',
      'Tell the agent what went wrong in the same chat. If a recent change caused an issue, you can put the previous version back online from the app’s editor.',
    ],
    ['Can I see what colleagues have built?', <>Browse shared internal apps in the {showcase('showcase')}.</>],
  ],
};
