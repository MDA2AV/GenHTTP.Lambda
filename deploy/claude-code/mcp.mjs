/*
 * The door of the proxy's MCP server: the least of MCP's streamable HTTP that
 * the CLI speaks - JSON-RPC posted to one path, answered with JSON. No
 * session, no stream, no other capability: nothing is pushed, and nothing is
 * kept between calls.
 *
 * What a call means is the answer's (fetch.mjs). This holds who may post, how
 * much, and that whatever goes wrong behind it is answered - an error in
 * place of the answer - rather than ending the proxy, and every build's
 * tunnels with it.
 */

import { createServer } from 'node:http';

const failure = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });

const reply = (res, status, body, headers = {}) => {
  // the caller may have gone, or been answered already, while its call was read
  if (res.headersSent || res.destroyed) return;

  const payload = body === null ? '' : JSON.stringify(body);
  res.writeHead(status, { ...(payload ? { 'content-type': 'application/json' } : {}), ...headers });
  res.end(payload);
};

/*
 * A call larger than may be is answered at once and the connection closed
 * once that is sent: what more of it comes is read and thrown away until
 * then, so the caller sees why rather than a connection cut.
 */
const tooLarge = (res, largest) => reply(res, 413,
  failure(null, -32600, `That call is larger than ${Math.round(largest / 1024 / 1024)} MB, so it is not read.`),
  { connection: 'close' });

/**
 * The answers to a message or a batch: each message on its own, so one that
 * fails takes no other with it, and a notification answered with nothing.
 */
async function answered(message, headers, answer) {
  const one = async m => {
    try {
      return await answer(m, headers);
    } catch (e) {
      // the kind of error alone: what it says may carry an address that was read
      console.log(`failed a call: ${e?.name ?? 'error'}`);
      return m?.id === undefined ? null : failure(m.id, -32603, 'The call failed here, not at the page. Try again.');
    }
  };

  const answers = (await Promise.all((Array.isArray(message) ? message : [message]).map(one))).filter(Boolean);

  if (answers.length === 0) return [202, null];

  return [200, Array.isArray(message) ? answers : answers[0]];
}

/**
 * Starts the server at /mcp on its own port. answer(message, headers) gives
 * the answer to one JSON-RPC message, or nothing for a notification; largest
 * is the most a call may come to.
 */
export function serveMcp({ port, answer, largest }) {
  const server = createServer((req, res) => {
    const path = String(req.url ?? '').split('?')[0];

    if (path !== '/mcp') return reply(res, 404, { error: 'not here' });

    // nothing a browser loaded is meant to reach this
    if (req.headers.origin) return reply(res, 403, { error: 'no' });

    if (req.method !== 'POST') return reply(res, 405, null, { allow: 'POST' });

    // a caller that says how large its call is hears before a byte is read
    if (Number(req.headers['content-length']) > largest) return tooLarge(res, largest);

    const chunks = [];
    let length = 0;
    let over = false;

    req.on('data', chunk => {
      if (over) return;

      length += chunk.length;

      if (length <= largest) {
        chunks.push(chunk);
        return;
      }

      over = true;
      chunks.length = 0;
      tooLarge(res, largest);
    });

    // a call broken off has nobody left to answer
    req.on('error', () => {});

    req.on('end', () => {
      if (over) return;

      let message;

      try { message = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch {
        return reply(res, 400, failure(null, -32700, 'That is not JSON.'));
      }

      answered(message, req.headers, answer)
        .then(([status, body]) => reply(res, status, body))
        .catch(() => reply(res, 500, failure(null, -32603, 'The call failed here. Try again.')));
    });
  });

  server.listen(port);

  return server;
}
