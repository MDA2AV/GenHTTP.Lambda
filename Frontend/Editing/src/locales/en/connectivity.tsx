import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * Whether the code may connect to other servers - its connectivity - in the
 * full view's section of that name: where it stands, what counts, and asking the
 * operator of the site for it.
 */
export const connectivity = {
  hint:
    'Controls whether server-side C# code can make outbound network connections (HTTP requests, sockets, SMTP). Because lambdas share a host, outbound connectivity is enabled per lambda either through its tier or by operator approval.',

  /** The state, as the heading of the card at the top of the section. */
  /** With the name of the lambda's tier, as the installation calls it - "Production" by its own name. */
  included: (tier: string) => `Included in ${tier}`,
  includedText: (tier: string) => `Outbound connections are enabled automatically as part of the ${tier} tier.`,
  allowed: 'Allowed',
  /** `ago` is a relative time, such as "3 days ago". */
  allowedText: (ago: Node) => <>Approved by the site operator {ago}. Server-side code can connect to external services.</>,
  requested: 'Pending approval',
  requestedText: (ago: Node) => (
    <>Requested {ago}. Code making outbound connections will compile once the site operator approves this request.</>
  ),
  declined: 'Declined',
  declinedText: (ago: Node) => <>Declined by the site operator {ago}. You can submit a new request with more detail on what your app needs.</>,
  none: 'Not allowed',
  noneText:
    'Server-side outbound connections are blocked; code that calls external APIs, opens sockets, or sends email won’t compile. Submit a request below if this lambda needs outbound access.',
  /** Above the note of the operator, as they wrote it. */
  operatorSaid: 'Operator note',
  /** Above what the owner said the lambda connects to, and why. */
  purposeSaid: 'Requested purpose',

  /** Above the card, when the code online or the newest connects and may not. */
  connects: 'Your code makes outbound connections, which aren’t allowed for this lambda yet. Compilation will fail until approved.',
  /** The same, while a request waits. */
  connectsWaiting: 'Your code makes outbound connections and will compile once the operator approves your request.',

  /** The form that asks for it. */
  askTitle: 'Request connectivity',
  askAgainTitle: 'Request again',
  editTitle: 'Edit request',
  purpose: 'Which services does it connect to, and why?',
  purposeHint: 'List the external APIs or hosts and what your lambda does with them. The site operator reviews this.',
  purposeExample: 'api.open-meteo.com to fetch weather forecasts for the home page',
  send: 'Send request',
  save: 'Save',
  cancel: 'Cancel',
  edit: 'Edit purpose',
  asked: 'Request sent. The site operator will review it.',
  askFailed: 'Could not send request.',
  withdraw: 'Withdraw request',
  withdrawn: 'Request withdrawn.',
  giveUp: 'Revoke connectivity',
  givenUp: 'Outbound connectivity disabled.',
  giveUpTitle: 'Disable outbound connectivity?',
  giveUpText:
    'Server-side outbound connections will be blocked immediately, and features relying on them will stop working. You can request access again later.',
  keep: 'Keep enabled',
  failed: 'Something went wrong.',

  /** What counts as connecting, as a short list beside the card. */
  coversTitle: 'Covered APIs',
  covers: ['HttpClient and WebRequest', 'Sockets and WebSocket clients', 'Email (SmtpClient)', 'DNS lookups and ping', 'Remote XML loading'],
  /** Under the list: what needs none of this. */
  notCovered:
    'Browser-side requests aren’t restricted: your frontend can call public APIs directly from the browser, and incoming requests, webhooks, and WebSockets always work. Prefer browser-side calls for public APIs that support CORS.',

  /** In the dialog that says a deployment was refused, when the reason is the lambda's connectivity. */
  refused: 'Outbound connectivity required',
  refusedText: 'This code connects to external servers, which requires operator approval for this lambda.',
  openConnectivity: 'Request connectivity',
};
