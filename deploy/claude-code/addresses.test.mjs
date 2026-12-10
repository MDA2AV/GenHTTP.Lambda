/*
 * Which addresses the page fetch reads, checked without the internet.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { isPublic, refusalOf, vetted } from './addresses.mjs';

test('only public addresses are public', () => {
  for (const [address, family] of [['8.8.8.8', 4], ['2606:4700::1111', 6], ['93.184.216.34', 4], ['::ffff:8.8.8.8', 6]]) {
    assert.ok(isPublic(address, family), address);
  }

  for (const [address, family] of [
    ['127.0.0.1', 4], ['10.1.2.3', 4], ['172.17.0.2', 4], ['192.168.1.1', 4], ['169.254.169.254', 4],
    ['100.64.0.1', 4], ['0.0.0.0', 4], ['224.0.0.1', 4], ['::1', 6], ['::', 6], ['fd00:c0de:1a::2', 6],
    ['fe80::1', 6], ['::ffff:10.0.0.1', 6], ['::ffff:127.0.0.1', 6], ['2002:a00:1::', 6], ['64:ff9b::a00:1', 6]
  ]) {
    assert.ok(!isPublic(address, family), address);
  }
});

test('addresses that carry an IPv4 address inside an IPv6 one are not public', () => {
  assert.equal(isPublic('::7f00:1', 6), false);
  assert.equal(isPublic('::ffff:0:7f00:1', 6), false);
  assert.equal(isPublic('2606:4700::6810:84e5', 6), true);
});

test('an address is read only where it is a named site on a standard port', () => {
  const sites = ['example.com', '127.0.0.1'];
  const refused = url => refusalOf(new URL(url), sites);

  assert.equal(refused('https://example.com/'), null);
  assert.equal(refused('http://www.example.com/old/index.html'), null);
  assert.equal(refused('https://example.com:443/'), null);

  assert.match(refused('https://example.com:8080/'), /standard ports/);
  assert.match(refused('ftp://example.com/'), /http and https/);
  assert.match(refused('https://user:secret@example.com/'), /user name or password/);
  assert.match(refused('https://evil.example/?key=abc'), /not one of the sites/);
  assert.match(refused('http://127.0.0.1/'), /not a public address/);
  assert.match(refused('http://[::1]/'), /not one of the sites/);
  assert.match(refusalOf(new URL('https://example.com/'), []), /names no site/);
});

test('a name that resolves into the machine is refused as it is connected to', async () => {
  const error = await new Promise(resolve => vetted('localhost', { all: true }, e => resolve(e)));
  assert.match(String(error?.message), /not at a public address/);
});
