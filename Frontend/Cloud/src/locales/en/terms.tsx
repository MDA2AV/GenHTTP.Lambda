import type { ReactNode } from 'react';

export const terms = {
  title: 'Terms of service',
  /**
   * Said by every translation: the terms that apply are the English ones,
   * linked in the words given. Nothing in English, where they already are.
   */
  binding: null as ((english: (text: string) => ReactNode) => ReactNode) | null,
  intro:
    'This is a free platform for building and trying out web apps on shared infrastructure. Keeping it open and reliable requires everyone to follow a few straightforward rules.',
  sections: {
    forbiddenTitle: 'Prohibited use',
    forbidden: [
      'Do not host malware, phishing pages, or crypto miners. Do not run anything that attacks, scans, floods, or disrupts other systems, harasses people, or uses code, text, images, or trademarks you do not have the right to publish.',
      'Do not use a lambda to collect, store, or forward personal data about other people. Public links are not private, and this platform is not designed to safeguard personal data.',
    ],
    actionTitle: 'Enforcement',
    action:
      'We may take any lambda offline or delete it at any time without prior notice or explanation. In practice, this happens when an app violates these rules, threatens shared infrastructure stability, or receives a verified abuse report. We may also block a lambda so it remains offline and read-only, and block the IP addresses used to modify it across the site for two weeks.',
    lastingTitle: 'Retention and availability',
    lasting: (hours: number, days: number) =>
      `A deployment stays active for approximately ${hours} hours without traffic, and an unused lambda along with all its versions is deleted about ${days} days after the last visit or edit. Saving or deploying resets the timer. This platform is not a backup service, so always keep your own copy of any code you care about.`,
    keyTitle: 'Your editor link is your access key',
    key: 'Anyone who has a lambda’s editor link can view and modify it; there is no separate account or password. Treat the link like a password: if you share it publicly, anyone can edit your app, and lost links cannot be recovered.',
    warrantyTitle: 'No warranty',
    warranty:
      'This service is provided as is, without warranties of any kind regarding uptime, functionality, or data retention. It may be restarted, modified, or discontinued at any time. Do not rely on it for critical or sensitive workloads.',
    reportTitle: 'Reporting abuse',
    report: (mailbox: ReactNode, front: (text: string) => ReactNode) => (
      <>
        If a hosted lambda violates these terms, please email {mailbox} with its address. See {front('the home page')}{' '}
        for what details to include.
      </>
    ),
  },
  change: 'We may update these terms at any time. The current version published on this page applies.',
};
