import type { ReactNode } from 'react';

export const privacy = {
  title: 'Privacy policy',
  /**
   * Said by every translation: the policy that applies is the English one,
   * linked in the words given. Nothing in English, where it already is.
   */
  binding: null as ((english: (text: string) => ReactNode) => ReactNode) | null,
  intro:
    'This policy explains what data this site collects, how it is used, how long it is kept, and who receives it. In short: there are no user accounts, no advertising, and no third-party tracking. The server logs requests to keep the service running and prevent abuse, and prompts sent to the built-in build agent are processed by Anthropic.',
  sections: {
    whoTitle: 'Controller',
    who: 'The person listed below operates this site and is responsible for personal data processing under the EU General Data Protection Regulation (GDPR). Contact this address with any privacy questions:',

    requestsTitle: 'Server request logs',
    requests: [
      'Every request to this site and to hosted lambdas is recorded in the server log: source IP address, forwarded IP header (if present), user agent, requested URL, timestamp, and response status. The server also resolves the country, city, and network of the IP address using a local database without contacting external services.',
      'We use these logs to diagnose errors, mitigate overload, and investigate abuse reports. IP addresses are also used in memory to enforce request and build rate limits. Processing these details is necessary to answer requests and operate the service securely (Art. 6(1)(f) GDPR).',
      'Administrators can view full request logs. A lambda owner can see only the country and browser of requests to their lambda, never the visitor IP address.',
      'IP addresses used to create or modify a lambda via its editor link are stored with that lambda in the database for 30 days after the last change from that address. If a lambda violates our terms, administrators may block it and reject requests from those IP addresses across the site for two weeks, after which the blocked address is deleted. Internal server network addresses used by the build agent are never stored for this purpose. The legal basis is our legitimate interest in keeping the service safe (Art. 6(1)(f) GDPR).',
    ],

    analyticsTitle: 'Optional visitor analytics for lambda owners',
    analytics: [
      'A lambda owner may enable analytics for their app. When enabled, the server records daily aggregated counts: requests, page views, requested paths, referring domains (domain name only, not the full URL), visitor countries, and device, browser, and operating system categories. Only these aggregate counts are stored in the server database for one year; no IP addresses or personal identifiers are kept. The lambda owner can view them in the editor, and administrators can access them.',
      'To count unique visitors per day, the IP address and user agent are converted into an irreversible hash using a random salt generated daily per lambda. Hashes and salts exist only in memory and are discarded after one day. No cookies are set and nothing is stored in the visitor’s browser. If a request claims to be from Google, Bing, OpenAI, Apple, or Perplexity crawlers, its IP address is verified in memory against their published IP ranges. The server refreshes a public crawler list and those IP ranges once daily without sending visitor data anywhere. The legal basis is the owner’s legitimate interest in understanding how their lambda is used (Art. 6(1)(f) GDPR).',
    ],

    logsTitle: 'Log retention',
    logs: 'Server logs exist in two fixed-size buffers: in server memory (cleared on restart) and in the server console output (cleared on update). Once full, older entries are overwritten by new ones, so retention depends on site traffic. Logs are not archived.',

    contentTitle: 'Hosted apps and content',
    content: (days: number) =>
      `A lambda consists of its code, files, settings, and version notes. This data is stored on the server so the app can run and be edited. Sandbox lambdas and all of their versions are deleted approximately ${days} days after their last visit or change, or immediately when deleted via the editor link. Anyone with the editor link can view and edit the lambda, showcase listings are public, and administrators may inspect a lambda when necessary to handle abuse reports or protect the platform. The legal basis is providing the requested service (Art. 6(1)(b) GDPR).`,

    agentTitle: 'Using the built-in build agent',
    agent: (policy: (text: string) => ReactNode) => (
      <>
        Prompts you enter on the build page or in the editor’s Change section, along with attached files and recent
        conversation history for that app, are sent to Anthropic PBC in the United States, which provides the Claude
        models. To answer questions or apply updates, the agent may also read your lambda’s code, version notes, logs
        (which exclude visitor IP addresses), and, when relevant to your request, its records and visitor statistics.
        The agent may also search the web via Anthropic’s search service or fetch web pages you mention or it finds
        from our server (so external sites see our server IP, not yours), and pass that content to Anthropic as well.
        Anthropic’s processing is governed by {policy('Anthropic’s privacy policy')}. The United States does not
        provide an EU-equivalent level of data protection. Your request is transferred because it is necessary to
        fulfill what you asked for (Art. 6(1)(b) and Art. 49(1)(b) GDPR), so please do not include sensitive personal
        data in your prompts.
      </>
    ),
    agentKept:
      'The server stores each build agent request (including attached files, responses, steps taken, and generated files) for 30 days so the build page and editor can display the history and maintain context. Uploaded files that are never sent are deleted after one hour, and all run data is deleted if the app is deleted. Administrators can inspect requests and attachments just like server logs. Prompts are also logged in full in the server log, and truncated excerpts plus visited website hostnames appear in the build service log (both fixed-size). The agent also summarizes your request in version notes. Additionally, the build page stores your app list, editor links, and chat history in your browser’s local storage, accessible to anyone using that browser profile. If you connect your own external agent (such as Claude or Claude Code), your prompts go directly to that provider and we only receive the code and metadata your agent sends.',

    lambdasTitle: 'Responsibility for hosted lambdas',
    lambdas:
      'Lambdas are created and operated by their owners, not by us. What a lambda asks visitors to enter and how it uses that data is the owner’s responsibility and is not covered by this policy (aside from the server request logs and optional aggregate analytics described above). Our terms prohibit using lambdas to collect personal data from other people; please report any app that does.',

    mailTitle: 'Email inquiries',
    mail: 'If you email us to report abuse or ask a question, we use your address and message solely to respond and handle the matter, and delete them once they are no longer needed (Art. 6(1)(f) GDPR).',

    storageTitle: 'Cookies and browser storage',
    storage:
      'This site sets one functional cookie, lang, which remembers your chosen language for one year. Browser local storage saves your theme preference, UI settings, your build page app list (including editor links and chat history), and (for administrators) the admin token. None of this data is used for tracking or shared with third parties: this site uses no third-party analytics, ads, or external resources (including fonts). Because this storage is strictly necessary for features you request, no consent banner is required (§ 25(2) no. 2 TDDDG).',

    hostingTitle: 'Data location',
    hosting:
      'All platform data described on this page is stored on servers operated by a hosting provider within the European Union.',

    rightsTitle: 'Your rights',
    rights: (mailbox: ReactNode) => (
      <>
        Under the GDPR, you have the right to access, rectify, erase, or restrict processing of your personal data, and
        to object to processing based on legitimate interest (Art. 15 to 21 GDPR). Contact {mailbox}. Because there are
        no user accounts, please include the IP address and approximate time of access, or your lambda’s address, so we
        can locate relevant records. We do not perform automated decision-making with legal or similarly significant
        effects (Art. 22 GDPR).
      </>
    ),
    complaint:
      'You also have the right to lodge a complaint with a data protection supervisory authority where you live or where we operate. Our supervisory authority is the State Commissioner for Data Protection and Freedom of Information of Baden-Württemberg (LfDI Baden-Württemberg).',
  },
  change: 'We update this policy whenever the site changes. The current version on this page always applies.',
  updated: 'Last updated on 30 September 2026.',
};
