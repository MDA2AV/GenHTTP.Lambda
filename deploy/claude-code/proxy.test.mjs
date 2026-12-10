/*
 * The egress proxy's tunnels: where they go, and that one nobody uses any
 * more is closed - with a short idle time and a local server standing in for
 * the API on 443.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, connect } from 'node:net';

import { serveTunnels } from './proxy.mjs';

/** A server that sends back what it is sent, and the connections it has had. */
async function echo() {
  const sockets = [];
  const server = createServer(socket => {
    sockets.push(socket);
    socket.on('error', () => {});
    socket.pipe(socket);
  });

  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));

  return { server, sockets, port: server.address().port };
}

/** The proxy, its tunnels connected to the echo server whatever they name, and where they asked to go. */
async function proxy(echoPort, idle) {
  const asked = [];
  const server = serveTunnels({
    port: 0,
    allowed: ['api.example'],
    idle,
    connect: (port, host) => {
      asked.push(`${host}:${port}`);
      return connect(echoPort, '127.0.0.1');
    }
  });

  await new Promise(resolve => server.once('listening', resolve));

  return { server, asked, port: server.address().port };
}

/**
 * Settles as the promise does, or fails after a few seconds: a socket left
 * waiting fails the test rather than holding it.
 */
function limited(promise, what, ms = 5000) {
  let timer;
  const late = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`${what} after ${ms} ms`)), ms); });

  return Promise.race([promise, late]).finally(() => clearTimeout(timer));
}

/** A CONNECT to target through the proxy: the status it answered with, and the socket. */
const tunnel = (port, target) => limited(new Promise((resolve, reject) => {
  const socket = connect(port, '127.0.0.1', () => socket.write(`CONNECT ${target} HTTP/1.1\r\nHost: ${target}\r\n\r\n`));
  socket.once('data', d => resolve({ socket, status: Number(String(d).split(' ')[1]) }));
  socket.once('error', reject);
}), `no answer to CONNECT ${target}`);

const echoed = (socket, text) => limited(new Promise(resolve => {
  socket.once('data', d => resolve(String(d)));
  socket.write(text);
}), `nothing came back for ${text}`);

const closed = socket => limited(new Promise(resolve => (socket.destroyed ? resolve() : socket.once('close', resolve))), 'still open');

test('a tunnel goes to an allowed host on 443, and nowhere else', { timeout: 15_000 }, async t => {
  t.mock.method(console, 'log', () => {});

  const api = await echo();
  const { server, asked, port } = await proxy(api.port, 60_000);

  try {
    const open = await tunnel(port, 'api.example:443');
    assert.equal(open.status, 200);
    assert.equal(await echoed(open.socket, 'hello'), 'hello', 'what goes in comes back through the tunnel');
    open.socket.destroy();

    const below = await tunnel(port, 'eu.api.example:443');
    assert.equal(below.status, 200, 'a name below an allowed one is allowed');
    below.socket.destroy();

    for (const target of ['evil.example:443', 'api.example:8443', 'api.example.evil:443']) {
      const refused = await tunnel(port, target);
      assert.equal(refused.status, 403, target);
      await closed(refused.socket);
    }

    assert.deepEqual(asked, ['api.example:443', 'eu.api.example:443'], 'nothing refused was connected to');

    const plain = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(plain.status, 405, 'a plain request is no tunnel');
  } finally {
    server.close();
    server.closeAllConnections();
    api.server.close();
    for (const s of api.sockets) s.destroy();
  }
});

test('a tunnel that carries nothing for a while is closed at both ends, and one in use is not', { timeout: 15_000 }, async t => {
  const log = t.mock.method(console, 'log', () => {});

  const IDLE = 500;
  const api = await echo();
  const { server, port } = await proxy(api.port, IDLE);

  try {
    const { socket, status } = await tunnel(port, 'api.example:443');
    assert.equal(status, 200);

    // in use for three times as long as it may be idle: never closed meanwhile
    for (let i = 0; i < 15; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      assert.equal(await echoed(socket, `ping ${i}`), `ping ${i}`, 'a tunnel in use stays open');
    }

    assert.equal(socket.destroyed, false);

    const quiet = Date.now();
    await closed(socket);

    const after = Date.now() - quiet;
    assert.ok(after >= IDLE - 50, `closed after ${after} ms of quiet, not before it was idle`);
    assert.ok(after < IDLE + 3000, `closed after ${after} ms of quiet`);

    await closed(api.sockets[0]);
    assert.ok(api.sockets[0].destroyed, 'the API\'s end is closed with it');

    assert.ok(log.mock.calls.some(c => /closed an idle tunnel to api\.example/.test(c.arguments[0])), 'the log says why');
  } finally {
    server.close();
    server.closeAllConnections();
    api.server.close();
    for (const s of api.sockets) s.destroy();
  }
});
