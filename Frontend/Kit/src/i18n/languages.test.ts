import assert from 'node:assert/strict';
import test from 'node:test';

import { LANGUAGES, sentences } from './languages.ts';

/*
 * A headline whose catalog keeps its two sentences apart is read as one run
 * of text: with a space between them, except in Japanese, which starts the
 * next sentence right after the 。 of the one before. Node runs it as it is,
 * without a build (CI's "Test the kit").
 */

test('sentences are joined the way each language writes them', () => {
  assert.equal(sentences('en', 'Make an app with AI in minutes.', 'Everything else is already built in.'),
    'Make an app with AI in minutes. Everything else is already built in.');

  assert.equal(sentences('ja', 'AIで、数分でアプリを作成。', 'あとはすべて最初からそろっています。'),
    'AIで、数分でアプリを作成。あとはすべて最初からそろっています。', 'Japanese runs them together');

  assert.equal(sentences('ko', '하나.', '둘.'), '하나. 둘.', 'Korean puts a space between them, as it does between words');

  for (const language of LANGUAGES) {
    assert.equal(sentences(language, 'One.'), 'One.', `a single sentence stays as it is in ${language}`);
  }
});
