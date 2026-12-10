/**
 * The repository: a file as a commit had it, and which commit last touched
 * each of its lines.
 */

import { execFileSync } from 'node:child_process';
import path from 'node:path';

import { REPOSITORY } from './places.mjs';

export function git(args, options = {})
{
  return execFileSync('git', args, { cwd: REPOSITORY, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...options });
}

/** The text of a file of the repository at a commit, or null where it did not exist. */
export function atCommit(ref, absolute)
{
  const relative = path.relative(REPOSITORY, absolute).split(path.sep).join('/');

  try
  {
    return git(['show', `${ref}:${relative}`], { stdio: ['ignore', 'pipe', 'ignore'] });
  }
  catch
  {
    return null;
  }
}

const blames = new Map();

/**
 * Which commit last touched each line of a file, by its number, and when each
 * of those commits was made; lines not committed yet are newer than anything.
 */
export function blame(absolute)
{
  if (!blames.has(absolute))
  {
    const lines = [];
    const times = new Map();

    try
    {
      let commit = null;
      let line = 0;

      for (const row of git(['blame', '--porcelain', '--', path.relative(REPOSITORY, absolute)]).split('\n'))
      {
        const header = /^([0-9a-f]{40}) \d+ (\d+)/.exec(row);

        if (header)
        {
          [commit, line] = [header[1], Number(header[2])];
        }
        else if (row.startsWith('committer-time '))
        {
          times.set(commit, /^0+$/.test(commit) ? Infinity : Number(row.slice('committer-time '.length)));
        }
        else if (row.startsWith('\t'))
        {
          lines[line] = commit;
        }
      }
    }
    catch
    {
      // Not committed at all: newer than anything.
    }

    blames.set(absolute, { lines, times });
  }

  return blames.get(absolute);
}
