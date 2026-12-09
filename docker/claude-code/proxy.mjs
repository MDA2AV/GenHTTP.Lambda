/*
 * The agent's only way off the machine, with two doors.
 *
 * The first is a CONNECT proxy and nothing else: no caching, no plain HTTP
 * forwarding, no rewriting. The agent sits on a network with no route out, so
 * the set of hosts named here is the complete list of places a tunnel can
 * reach - which is the point of it, and is easier to be sure of in fifty lines
 * than in a configuration file for a general purpose proxy.
 *
 * The second is the page fetch (fetch.mjs), on a port of its own: GET and
 * HEAD, made here, to public addresses of the sites a build's request names.
 * A tunnel could not be held to a method - what goes through it is TLS this
 * cannot read - so reading a page is not a tunnel. PROXY_FETCH=false leaves
 * that door shut.
 */

import { createServer } from 'node:http';
import { connect } from 'node:net';

import { serveFetch } from './fetch.mjs';

/**
 * How long a tunnel may carry nothing, either way, before it is closed. Longer
 * than the CLI waits for an answer of the API (ten minutes), so a call is never
 * cut while it is waited for; what it cuts is a connection nobody uses any
 * more, or whose other end is gone without saying so - which would otherwise
 * hold its sockets for as long as the proxy runs.
 */
const IDLE = 15 * 60_000;

/**
 * Starts the CONNECT proxy: a tunnel to a host allowed, or a name below it,
 * on 443 - and to nothing else. idle and connect are the time above and the
 * network, which a test makes short and local.
 */
export function serveTunnels({ port, allowed, idle = IDLE, connect: reach = connect }) {
  const permitted = host =>
    allowed.some(name => host === name || host.endsWith('.' + name));

  const server = createServer((req, res) => {
    // anything that is not CONNECT is a plain request, and the agent has no
    // business making one: everything it legitimately does is TLS
    res.writeHead(405, { 'content-type': 'text/plain' });
    res.end('this proxy only does CONNECT\n');
  });

  server.on('connect', (req, client, head) => {
    const [host, port = '443'] = String(req.url ?? '').split(':');
    const name = host.toLowerCase();

    if (!permitted(name) || port !== '443') {
      console.log(`refused ${req.url}`);
      client.write('HTTP/1.1 403 Forbidden\r\n\r\n');
      return client.destroy();
    }

    const upstream = reach(Number(port), name);

    upstream.once('connect', () => {
      client.write('HTTP/1.1 200 Connection Established\r\n\r\n');
      if (head?.length) upstream.write(head);
      upstream.pipe(client);
      client.pipe(upstream);
    });

    const drop = () => { upstream.destroy(); client.destroy(); };

    const idled = () => {
      // both ends may fall idle at the same moment; the tunnel closes once
      if (upstream.destroyed && client.destroyed) return;

      console.log(`closed an idle tunnel to ${name}`);
      drop();
    };

    // from the start: a connection that never comes about is idle too
    upstream.setTimeout(idle, idled);
    client.setTimeout(idle, idled);

    upstream.on('error', drop);
    client.on('error', drop);

    console.log(`allowed ${name}`);
  });

  server.listen(port);

  return server;
}

if (import.meta.main) {
  const port = Number(process.env.PROXY_PORT ?? 3128);

  if (process.env.PROXY_FETCH !== 'false') serveFetch(Number(process.env.PROXY_FETCH_PORT ?? 3129));

  const allowed = (process.env.PROXY_ALLOW ?? 'api.anthropic.com,console.anthropic.com,statsig.anthropic.com,claude.ai')
    .split(',')
    .map(h => h.trim().toLowerCase())
    .filter(Boolean);

  serveTunnels({ port, allowed })
    .once('listening', () => console.log(`egress proxy on ${port}, allowing: ${allowed.join(', ')}`));
}
