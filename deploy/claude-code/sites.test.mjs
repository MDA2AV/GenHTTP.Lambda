/*
 * Which sites a message names, and which hosts belong to them - the rule the
 * runner and the page fetch both take from sites.mjs.
 * CI runs it with node --test 'deploy/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { sitesIn, belongs, sitesFrom } from './sites.mjs';

test('the sites a message names are found, whatever is written around them', () => {
  assert.deepEqual(sitesIn(['Look at myoldhomepage.com and create a new version for it']), ['myoldhomepage.com']);
  assert.deepEqual(sitesIn(['See https://www.Example.org/about?x=1.']), ['www.example.org']);
  assert.deepEqual(sitesIn(['(club.de), "shop.example.co.uk/path" and http://foo.lambda:8080/x']), ['club.de', 'shop.example.co.uk', 'foo.lambda']);
  assert.deepEqual(sitesIn(['Die Seite der Müller-Bäckerei.de, bitte']), ['xn--mller-bckerei-hfb76a.de']);
  assert.deepEqual(sitesIn(['first a.com', 'then b.org and a.com']), ['a.com', 'b.org']);
});

test('files, abbreviations and mail addresses are not sites', () => {
  assert.deepEqual(sitesIn(['Put it in index.html, app.js and styles.css, like Node.js does']), []);
  assert.deepEqual(sitesIn(['e.g. this, z.B. das, i.e. U.S.A.']), []);
  assert.deepEqual(sitesIn(['write to info@club.de or a@b.com']), []);
  assert.deepEqual(sitesIn(['a GenHTTP.Lambda app']), []);
  assert.deepEqual(sitesIn(['999.1.1.1 is no address']), []);
});

test('no more than ten sites are taken from a message', () => {
  const many = Array.from({ length: 15 }, (_, i) => `site${i}.com`).join(' ');
  assert.equal(sitesIn([many]).length, 10);
});

test('a host belongs to a site with or without www, and nowhere else', () => {
  assert.ok(belongs('www.example.com', ['example.com']));
  assert.ok(belongs('example.com', ['www.example.com']));
  assert.ok(belongs('EXAMPLE.com.', ['example.com']));
  assert.ok(!belongs('blog.example.com', ['example.com']), 'a name below it is somebody else\'s as often as not');
  assert.ok(!belongs('evil.github.io', ['github.io']));
  assert.ok(!belongs('evilexample.com', ['example.com']));
  assert.ok(!belongs('example.com.evil.net', ['example.com']));
  assert.ok(belongs('93.184.216.34', ['93.184.216.34']));
  assert.ok(!belongs('1.93.184.216.34', ['93.184.216.34']));
});

test('the header takes host names only', () => {
  assert.deepEqual(sitesFrom('a.com, B.org,localhost,[::1],x y.com,'), ['a.com', 'b.org']);
});
