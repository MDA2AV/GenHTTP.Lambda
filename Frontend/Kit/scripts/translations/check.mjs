/**
 * check and show: every language against English, and one sentence in every
 * language.
 */

import { formatPath, load, textOf, walkLeaves } from './catalog.mjs';
import { catalogFiles, languages, SOURCE, TABLES } from './places.mjs';
import { treeProblems } from './validate.mjs';

/**
 * Every sentence of every language against its English: what is missing or
 * extra, and what lost a part that is not words. Only the severe ones fail it;
 * the others are for a person to look at.
 */
export function check()
{
  const targets = languages().filter((language) => language !== SOURCE);
  let severe = 0;
  let mild = 0;

  for (const file of [...catalogFiles(SOURCE), ...Object.keys(TABLES)])
  {
    const english = load(file, SOURCE, null).now;

    for (const language of targets)
    {
      const target = load(file, language, null).now;

      if (!target)
      {
        console.log(`error   ${language} ${file}: missing`);
        severe++;
        continue;
      }

      for (const [root, node] of english.roots)
      {
        const other = target.roots.get(root);
        const problems = other ? treeProblems(node, other, root) : [{ severe: true, text: `${root}: missing` }];

        for (const problem of problems)
        {
          console.log(`${problem.severe ? 'error  ' : 'look at'} ${language} ${file} ${problem.text}`);
          problem.severe ? severe++ : mild++;
        }
      }
    }
  }

  console.log(severe + mild === 0 ? 'Every language has what English has.' : `\n${severe} errors, ${mild} to look at.`);
  process.exitCode = severe === 0 ? 0 : 1;
}

/** One sentence in every language, to look a word up. */
export function show(file, name)
{
  for (const language of languages())
  {
    const catalog = load(file, language, null).now;
    const node = [...walkLeaves(catalog?.roots)].find(([segments]) => formatPath(segments) === name)?.[1];
    console.log(`${language.padEnd(6)} ${node ? textOf(node) : '(none)'}`);
  }
}
