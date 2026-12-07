/*
 * Prompt composition and response marker parsing for both protocols.
 *
 * Checks that protocol 1 and protocol 2 briefs are built cleanly from named
 * sections without contradictory instructions, and that markers and handed-over
 * files are parsed safely.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { configFrom } from './config.mjs';
import { PURPOSE, asked, briefOf, continuationOf, conversationOf, declined, handedOver } from './prompts.mjs';

const baseConfig = (env = {}) => configFrom({ ANTHROPIC_API_KEY: 'test-key', ...env });

test('protocol 1 and protocol 2 build briefs carry distinct non-contradictory instructions', () => {
  const config = baseConfig({ AGENT_FETCH: 'true', AGENT_SEARCH: 'true' });

  const v1 = briefOf(config, { kind: 'build', prompt: 'a guest book', model: 'opus' }, []);
  assert.match(v1, /They cannot answer questions: there is no/);
  assert.doesNotMatch(v1, /QUESTION:/);
  assert.doesNotMatch(v1, /call hand_over/);
  assert.match(v1, /WebSearch/, 'search enabled explicitly for v1');
  assert.match(v1, /What they asked for:\n\na guest book$/);

  const v2 = briefOf(config, {
    kind: 'build',
    protocol: 2,
    view: 'simple',
    language: 'de',
    prompt: 'a guest book',
    timeout: 180,
    attachments: [
      { id: 'a'.repeat(32), name: 'logo.png', type: 'image/png', size: 2048, earlier: false },
      { id: 'b'.repeat(32), name: 'old.txt', type: 'text/plain', size: 512, earlier: true }
    ],
    history: [{ prompt: 'first ask', reply: 'first reply' }],
    continues: { kind: 'answer', asked: 'build it', question: 'which color?' }
  }, ['*']);

  assert.doesNotMatch(v2, /They cannot answer questions/);
  assert.match(v2, /Make reasonable choices and build something rather than stopping to clarify\./);
  assert.match(v2, /QUESTION:/);
  assert.match(v2, /call hand_over/);
  assert.match(v2, /any public site with fetch/);
  assert.match(v2, /say draft, and putting it online/);
  assert.match(v2, /logo\.png \(image\/png, 2 kB\): id a{32}/);
  assert.match(v2, /old\.txt \(text\/plain, 1 kB\): id b{32}/);
  assert.match(v2, /Their page is set to German/);
  assert.match(v2, /Them: first ask\nYou: first reply/);
  assert.match(v2, /You have about 3 minutes/);
  assert.match(v2, /answers what you asked them - "which color\?" - about their\nearlier message, "build it"/);
});

test('protocol 1 and protocol 2 change briefs compose cleanly without contradictory rules', () => {
  const config = baseConfig({ AGENT_FETCH: 'false' });

  const v1 = briefOf(config, {
    kind: 'change',
    key: 'editorkey123',
    deploy: true,
    language: 'en',
    prompt: 'make the header blue'
  }, ['example.org']);

  assert.match(v1, /rather than stopping\nto ask\./);
  assert.match(v1, /you cannot create\nanother one\./);
  assert.match(v1, /The owner is not a developer, and their control center calls a feature a\ndraft\./);
  assert.match(v1, /What no tool here does - a domain, the showcase,/);
  assert.doesNotMatch(v1, /Listing it in the showcase/);
  assert.match(v1, /the sites they named - example\.org - with fetch/);
  assert.match(v1, /Call create_feature with a name/);
  assert.match(v1, /call merge_feature with deploy: true/);

  const v2 = briefOf(config, {
    kind: 'change',
    protocol: 2,
    view: 'full',
    key: 'editorkey123',
    feature: '0'.repeat(32),
    deploy: false,
    prompt: 'list it in the showcase',
    timeout: 0,
    maxTurns: 25
  }, []);

  assert.doesNotMatch(v2, /rather than stopping\nto ask/);
  assert.match(v2, /They\ncannot answer while you work, so make reasonable choices\./);
  assert.doesNotMatch(v2, /you cannot create\nanother one/);
  assert.match(v2, /create another only where they ask for\none/);
  assert.doesNotMatch(v2, /The owner is not a developer, and their control center calls a feature a\ndraft\./);
  assert.match(v2, /They are a developer: use the precise words/);
  assert.match(v2, /Listing it in the showcase \(showcase\)/);
  assert.doesNotMatch(v2, /What no tool here does - a domain, the showcase/);
  assert.match(v2, /Work in the feature 0{32}/);
  assert.match(v2, /Do not merge it/);
  assert.match(v2, /There is no clock on this one, but a limit of 25 steps/);
  assert.doesNotMatch(v2, /call hand_over/, 'fetch disabled means no hand_over');
});

test('a model that does not see pictures is told not to open attachments with read_attachment', () => {
  const config = baseConfig({
    ANTHROPIC_BASE_URL: 'https://models.example.com',
    ANTHROPIC_AUTH_TOKEN: 'tok',
    AGENT_MODELS: JSON.stringify({ blind: { id: 'example/blind', pictures: false } })
  });

  const brief = briefOf(config, {
    kind: 'build',
    protocol: 2,
    model: 'blind',
    prompt: 'use this logo',
    attachments: [{ id: 'c'.repeat(32), name: 'logo.png', type: 'image/png', size: 100 }]
  }, []);

  assert.match(brief, /You do not see pictures: never read a picture they attached with\nread_attachment/);
  assert.ok(PURPOSE.includes('DECLINED:'));
});

test('declined, asked, handedOver, conversationOf and continuationOf parse edge cases safely', () => {
  assert.equal(declined('  DECLINED: That is not an app.  '), 'That is not an app.');
  assert.equal(declined('Built an app.\nDECLINED: nope'), null);

  assert.equal(asked('First version ready.\nQUESTION: Dark or light theme?  '), 'Dark or light theme?');
  assert.equal(asked('QUESTION: Only line?'), 'Only line?');
  assert.equal(asked('QUESTION: Not last\nMore text'), null);

  const textFile = handedOver({ name: 'notes.md', mediaType: 'text/markdown', content: 'hello €' });
  assert.equal(textFile.name, 'notes.md');
  assert.equal(Buffer.from(textFile.content, 'base64').toString('utf8'), 'hello €');

  assert.equal(handedOver({ name: 'bad.bin', encoding: 'base64', content: 'not!base64' }), null);
  assert.equal(handedOver({ name: '', content: 'hi' }), null);
  assert.equal(handedOver({ name: 'empty.txt', content: '' }), null);

  assert.equal(conversationOf([]), null);
  assert.match(conversationOf([{ prompt: 'one' }]), /Them: one$/);
  assert.equal(continuationOf({ protocol: 1, continues: { kind: 'retry', asked: 'x' } }), null);
  assert.match(continuationOf({ protocol: 2, continues: { kind: 'retry', asked: 'build it', done: 'saved v1' } }), /What the platform recorded of it: saved v1/);
});
