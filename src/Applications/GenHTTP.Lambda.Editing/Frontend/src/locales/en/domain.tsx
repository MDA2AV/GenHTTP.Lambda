import type { ReactNode } from 'react';

type Node = ReactNode;

export const domain = {
  readFailed: 'Could not load domain settings.',
  reaching: (domain: string) => `Requests to ${domain} now route to this lambda.`,
  saveFailed: 'Could not save domain.',
  removed: 'Custom domain removed. This lambda now answers at its default address.',
  removeFailed: 'Could not remove domain.',
  hint:
    'Your tier supports serving this lambda on a custom domain. Point your DNS records to this server first, then enter the domain below. Requests to the old hosted URL will redirect automatically.',
  loading: 'Loading…',
  example: 'your-domain.com',
  open: (domain: string) => `Open ${domain}`,
  label: 'Custom domain',
  serving: (domain: Node) => <>Active on {domain}. The default address redirects here automatically.</>,
  none: 'No custom domain set. Enter a subdomain (shop.example.com) or an apex domain (example.com).',
  change: 'Change',
  use: 'Save domain',
  remove: 'Remove',
  confirm: 'Remove custom domain?',
  keep: 'Keep domain',
  confirmText: (domain: Node) => (
    <>
      Requests to {domain} will stop routing to this lambda immediately, and the default address will serve it directly
      again. Your DNS records at your provider won’t be modified.
    </>
  ),
  point: 'Point your domain to this server',
  check: 'Check DNS again',
  records:
    'Add these DNS records at your domain provider. You can omit the AAAA records if you don’t need IPv6.',
  /** Under the DNS records, when the domain was entered without www: why there are records for the name with www as well. */
  www: (www: Node, domain: Node) => (
    <>
      Requests to {www} redirect to {domain} so search engines index one canonical URL. The www records are optional.
    </>
  ),
  /** Instead of the DNS records, where the server has no public address a domain could point to - one run on localhost. */
  noTarget:
    'This installation has no public DNS target configured yet. Ask your site operator where to point your domain.',
  type: 'Type',
  name: 'Name',
  value: 'Value',
  pointsHere: (domain: Node) => <>{domain} points to this server.</>,
  alsoElsewhere: (addresses: string) =>
    ` It also resolves to ${addresses}, which belongs to another server; visitors routed there won’t reach this lambda.`,
  elsewhere: (addresses: string) => `Currently resolves to ${addresses}, which doesn’t match this server yet.`,
  wait: 'DNS changes can take some time to propagate, up to the TTL of the previous record.',
  cname: 'Using a CNAME record instead',
  cnameText: (target: Node) => (
    <>
      For a subdomain, you can point a CNAME record to {target} so it automatically follows server IP changes. Note a
      few trade-offs:
    </>
  ),
  cnameRoot: (example: Node) => (
    <>
      CNAME records aren’t allowed at the root of a domain ({example}) alongside standard apex records. Some DNS
      providers offer ALIAS, ANAME, or CNAME flattening as an alternative.
    </>
  ),
  cnameAlone: 'A hostname with a CNAME cannot hold other records such as MX (email) or TXT (verification).',
  cnameLookup: 'Clients perform one extra DNS lookup when connecting.',
  copy: 'Copy',
  copyValue: (value: string) => `Copy ${value}`,
};
