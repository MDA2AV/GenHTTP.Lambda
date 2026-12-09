#!/usr/bin/env node
/**
 * Translates what a change wrote in English, without anybody reading a whole
 * catalog.
 *
 *   npm run translations -- extract [--base <ref>] [--force] [--stale] [--redo <path>]...
 *   npm run translations -- apply
 *   npm run translations -- check
 *   npm run translations -- show <file> <path>
 *
 * Every component with pages has a catalog of its own (CATALOGS in
 * places.mjs), the sites, the published sources and the runner a table of
 * page titles, and the link previews a table of their words (TABLES); a file
 * is named by its catalog or table: kit/common.tsx, editor/frame.tsx,
 * cloud/pages.json, brand/cards.json.
 *
 * `extract` compares the English catalogs (each catalog's en folder, and the
 * English of the tables) with the base of the branch, and writes one request
 * per language into .translations/: the register and the fixed words of that
 * language, and each sentence that is new or changed, with what it said before
 * and what the language says now. A translator - the `translator` agent, one
 * per language - reads its request alone and writes its answer beside it.
 * `apply` puts the answers into the catalogs and tables, checks that each kept
 * what is not words (parameters, interpolations, the kit's calls, links,
 * placeholders), and removes what English no longer has.
 *
 * A sentence is a "leaf": a property whose value is not an object or an array
 * literal - a string, a template, a function returning one or some JSX. A new
 * object is one item as a whole. An array is walked element by element while
 * its length stays the same, and is one item once it changes.
 *
 * What the branch already translated counts as done: a changed English
 * sentence is asked for only where the language still says what it said at
 * the base. After changing English again once translated, commit and extract
 * with --base HEAD; --force asks for every changed sentence regardless.
 *
 * --stale also asks for every sentence whose English was changed in a later
 * commit than its translation and says something else now (by git blame), and
 * --redo asks for a sentence, or everything under a path, to be checked again.
 *
 * This file reads the command line; each command is a module of its own
 * (extract.mjs, apply.mjs, check.mjs), built from the parts beside it: what is
 * translated and where (places.mjs), the repository (git.mjs), a catalog read
 * into a tree (catalog.mjs) and a table read into the same (tables.mjs), what
 * a language needs (diff.mjs), an answer made into a catalog's expression
 * (transform.mjs) and checked against its English (validate.mjs). Only this
 * file does anything when it is loaded, so the others can be tested alone.
 */

import { apply } from './apply.mjs';
import { check, show } from './check.mjs';
import { extract } from './extract.mjs';

const [command, ...rest] = process.argv.slice(2);

switch (command)
{
  case 'extract':
  {
    const values = (flag) => rest.flatMap((value, index) => (rest[index - 1] === flag ? [value] : []));
    extract({ base: values('--base')[0], force: rest.includes('--force'), stale: rest.includes('--stale'), redo: values('--redo') });
    break;
  }
  case 'apply':
    apply();
    break;
  case 'check':
    check();
    break;
  case 'show':
    show(rest[0], rest[1]);
    break;
  default:
    console.log('Usage: npm run translations -- extract [--base <ref>] [--force] [--stale] [--redo <path>]... | apply | check | show <file> <path>');
    process.exitCode = 2;
}
