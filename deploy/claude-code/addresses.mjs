/*
 * Which places the page fetch may read: public addresses on the standard
 * ports, of a site the build may read (sites.mjs).
 *
 * A name is resolved once, every address it has is checked, and the
 * connection goes to the address checked (vetted, the lookup requests.mjs
 * connects with) - so a name cannot be public for the check and the machine's
 * own network for the request. The networks of the containers, the host's,
 * loopback, link-local and the cloud's metadata all fall under that.
 */

import { BlockList, isIP } from 'node:net';
import { lookup } from 'node:dns';

import { belongs } from './sites.mjs';

/**
 * Why something is not read, said to the agent as it is: a rule held here,
 * not a failure of the page.
 */
export class Refusal extends Error {}

/*
 * Everything that is not an address on the public internet. An IPv4-mapped
 * IPv6 address is checked against the IPv4 rules by BlockList itself - which
 * is also why there is no rule for the mapped range as a whole: BlockList
 * would apply it to every IPv4 address. The ranges that carry an IPv4 address
 * inside an IPv6 one some other way (NAT64, 6to4) are refused whole.
 */
const PRIVATE = new BlockList();

for (const [network, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16],
  ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]
]) PRIVATE.addSubnet(network, prefix, 'ipv4');

// ::/96 carries an IPv4 address the old way and ::ffff:0:0:0/96 the
// translated way; neither is a public address of its own
for (const [network, prefix] of [
  ['::', 96], ['::ffff:0:0:0', 96], ['64:ff9b::', 96], ['64:ff9b:1::', 48], ['100::', 64], ['2001::', 23],
  ['2001:db8::', 32], ['2002::', 16], ['fc00::', 7], ['fe80::', 10], ['fec0::', 10], ['ff00::', 8]
]) PRIVATE.addSubnet(network, prefix, 'ipv6');

export const isPublic = (address, family) =>
  !PRIVATE.check(address, family === 6 || family === 'IPv6' ? 'ipv6' : 'ipv4');

/**
 * The lookup the connection is made with: every address the name has must be
 * public, and the connection goes to those. A name with one address inside
 * the machine is refused whole rather than tried at its other ones.
 */
export function vetted(hostname, options, callback) {
  lookup(hostname, { all: true, verbatim: true }, (error, addresses) => {
    if (error) return callback(error);

    if (addresses.length === 0 || addresses.some(a => !isPublic(a.address, a.family))) {
      return callback(new Refusal(`${hostname} is not at a public address, and only public addresses are read.`));
    }

    if (options?.all) return callback(null, addresses);

    callback(null, addresses[0].address, addresses[0].family);
  });
}

/**
 * Why an address may not be read, or nothing when it may. The name is
 * checked here and its addresses as it is connected to.
 */
export function refusalOf(url, sites) {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return 'Only http and https addresses are read.';
  if (url.username || url.password) return 'An address with a user name or password in it is not read.';
  if (!['', '80', '443'].includes(url.port)) return 'Only the standard ports (80 and 443) are read.';

  const host = url.hostname.replace(/^\[|\]$/g, '');

  if (!belongs(host, sites)) {
    return sites.length > 0
      ? `${host} is not one of the sites the request names (${sites.join(', ')}), so it is not read.`
      : 'The request names no site, so no page is read.';
  }

  if (isIP(host) && !isPublic(host, isIP(host))) return `${host} is not a public address, and only public addresses are read.`;

  return null;
}
