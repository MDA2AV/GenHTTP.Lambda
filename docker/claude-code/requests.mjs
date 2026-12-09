/*
 * The page fetch's requests: GET or HEAD, made here, to an address
 * addresses.mjs lets through and connected with its lookup - redirects
 * followed while they stay readable, the body decompressed and held to a
 * size, the whole within a time.
 */

import { request as plain } from 'node:http';
import { request as secure } from 'node:https';
import { createGunzip, createInflate, createBrotliDecompress } from 'node:zlib';

import { Refusal, refusalOf, vetted } from './addresses.mjs';

/** What a page may come to, decompressed: more is cut, and said to be. */
export const LARGEST = 4 * 1024 * 1024;

/** How long one request may take, redirects included. */
export const PATIENCE = 20_000;

const REDIRECTS = 5;

const AGENT = 'Mozilla/5.0 (compatible; GenHTTP-Lambda-Agent/1; reads a page somebody asked about)';

/**
 * One request, without following a redirect: the status, the headers, and
 * as much of the body as there may be, decompressed.
 */
function once(url, method, signal) {
  return new Promise((resolve, reject) => {
    const send = url.protocol === 'https:' ? secure : plain;

    const req = send(url, {
      method,
      agent: false,
      lookup: vetted,
      signal,
      headers: {
        'user-agent': AGENT,
        accept: 'text/html,application/xhtml+xml,text/*;q=0.9,*/*;q=0.5',
        'accept-encoding': 'gzip, deflate, br',
        'accept-language': '*'
      }
    }, res => {
      const head = { status: res.statusCode ?? 0, message: res.statusMessage ?? '', headers: res.headers };

      if (method === 'HEAD' || [204, 304].includes(head.status) || (head.status >= 300 && head.status < 400)) {
        res.resume();
        return resolve({ ...head, body: null, cut: false });
      }

      const encoding = String(res.headers['content-encoding'] ?? '').trim().toLowerCase();

      const unpack = encoding === 'gzip' || encoding === 'x-gzip' ? createGunzip()
        : encoding === 'deflate' ? createInflate()
          : encoding === 'br' ? createBrotliDecompress()
            : null;

      if (encoding && encoding !== 'identity' && !unpack) {
        res.resume();
        return resolve({ ...head, body: null, cut: false, packed: encoding });
      }

      const stream = unpack ? res.pipe(unpack) : res;
      const chunks = [];
      let size = 0;
      let cut = false;

      stream.on('data', chunk => {
        if (cut) return;

        if (size + chunk.length > LARGEST) {
          chunks.push(chunk.subarray(0, LARGEST - size));
          size = LARGEST;
          cut = true;
          req.destroy();
          return resolve({ ...head, body: Buffer.concat(chunks), cut });
        }

        chunks.push(chunk);
        size += chunk.length;
      });

      stream.on('end', () => resolve({ ...head, body: Buffer.concat(chunks), cut }));
      stream.on('error', error => (cut ? null : reject(error)));
    });

    req.on('error', reject);
    req.end();
  });
}

/**
 * A page, following redirects within the sites and stopping at one that
 * leaves them - which is said, so the agent knows where the page went.
 */
export async function read(start, method, sites) {
  const signal = AbortSignal.timeout(PATIENCE);
  const visited = [];

  let url = start;

  for (let hop = 0; ; hop++) {
    const refusal = refusalOf(url, sites);

    if (refusal) {
      if (hop === 0) throw new Refusal(refusal);
      return { url, visited, left: refusal };
    }

    const answer = await once(url, method, signal);
    const location = answer.headers.location;

    if (![301, 302, 303, 307, 308].includes(answer.status) || typeof location !== 'string') {
      return { url, visited, ...answer };
    }

    if (hop >= REDIRECTS) throw new Refusal(`More than ${REDIRECTS} redirects; the last went to ${location}.`);

    let next;

    try { next = new URL(location, url); } catch { throw new Refusal(`It redirects to an address that is not one: ${location}`); }

    visited.push(url.href);
    url = next;
  }
}
