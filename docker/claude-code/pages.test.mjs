/*
 * What a page comes back as, and the threads it is read on.
 * CI runs it with node --test 'docker/claude-code/*.test.mjs'.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { readable, readableApart, forTests } from './pages.mjs';

const { spare } = forTests;

test('a page comes back as text with its links and pictures', () => {
  const page = `<!doctype html><html lang="de"><head><title>Our  club</title>
    <meta name="description" content="Tennis since 1920">
    <link rel="stylesheet" href="/css/site.css"><style>body{color:#123456}</style>
    <script>alert("no")</script></head>
    <body><h1>Welcome &amp; hello</h1><p>Courts&nbsp;open <b>daily</b>.<br>Call <a href="tel:+491234">us</a></p>
    <ul><li><a href="/members">Members</a></li><li><a href="javascript:void(0)">Nothing</a></li></ul>
    <img src="img/logo.png" alt="Logo"><script>document.write("hidden")</script>
    <p>K&ouml;ln &#8211; &#x2764;</p></body></html>`;

  const text = readable(page, 'https://club.example/start/');

  assert.match(text, /^Title: Our club$/m);
  assert.match(text, /^Language: de$/m);
  assert.match(text, /^description: Tennis since 1920$/m);
  assert.match(text, /^Stylesheets: https:\/\/club\.example\/css\/site\.css$/m);
  assert.match(text, /^Inline styles: /m);
  assert.match(text, /^# Welcome & hello$/m);
  assert.match(text, /Courts open daily\.\nCall \[us\]\(tel:\+491234\)/);
  assert.match(text, /^- \[Members\]\(https:\/\/club\.example\/members\)$/m);
  assert.match(text, /^- Nothing$/m);
  assert.match(text, /!\[Logo\]\(https:\/\/club\.example\/start\/img\/logo\.png\)/);
  assert.match(text, /Köln – ❤/);
  assert.doesNotMatch(text, /alert|hidden|color:#123456/);
});

test('a page made to take long is read in time, and nothing waits for it meanwhile', async () => {
  // what took minutes with the patterns alone
  for (const hostile of ['<!--'.repeat(200_000), '<a x=1 '.repeat(100_000), '<script>'.repeat(100_000)]) {
    const started = Date.now();
    readable(hostile, 'https://example.org/');
    assert.ok(Date.now() - started < 2000, `read in ${Date.now() - started} ms`);
  }

  // and apart from the thread that serves every build, given up after a while
  const text = await readableApart('<html><body><h1>Hi</h1><!-- not closed', 'https://example.org/');
  assert.match(text, /# Hi/);
});

test('a reader is kept for the next page, and one that ends without an answer is not waited for', { timeout: 20_000 }, async () => {
  assert.match(await readableApart('<h1>First</h1>', 'https://example.org/'), /# First/);

  const kept = spare.at(-1);
  assert.ok(kept, 'the reader that answered waits for the next page');

  assert.match(await readableApart('<h2>Second</h2>', 'https://example.org/'), /## Second/);
  assert.equal(spare.at(-1), kept, 'the next page was read by the reader kept, not a new one');

  // a reader that ends while it reads: its page is given up at once, not after
  // the five seconds a page may take - a page this long keeps it busy until then
  const long = '<p>Words to read, and more of them.</p>'.repeat(100_000);
  const started = Date.now();
  const reading = readableApart(long, 'https://example.org/');

  assert.ok(!spare.includes(kept), 'the reader is taken while it reads');
  kept.terminate();

  assert.equal(await reading, null, 'a reader that ended gave no text');
  assert.ok(Date.now() - started < 2500, `given up after ${Date.now() - started} ms`);
  assert.ok(!spare.includes(kept), 'a reader that ended is not kept');

  // one that ends while it waits is no spare any more either
  assert.match(await readableApart('<h1>Third</h1>', 'https://example.org/'), /# Third/);
  const waiting = spare.at(-1);
  await waiting.terminate();
  assert.ok(!spare.includes(waiting), 'a spare reader that ended is let go');

  assert.match(await readableApart('<h1>Fourth</h1>', 'https://example.org/'), /# Fourth/, 'and the next page has a reader all the same');
});
