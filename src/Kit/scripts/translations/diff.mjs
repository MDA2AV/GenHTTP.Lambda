/**
 * What a language needs, sentence by sentence: the English as it is now beside
 * the English of the base, and the language as it is now and at the base.
 */

import { child, formatPath, nodeAt, parseCatalog, same } from './catalog.mjs';
import { atCommit, blame } from './git.mjs';
import { localeFile, SOURCE } from './places.mjs';

/**
 * Walks the English tree as it is now beside the English of the base and the
 * language as it is now and at the base, and says what the language needs.
 */
export function compare(context, segments, english, before, target, targetBefore, items, removals)
{
  if (!target)
  {
    items.push({ path: segments, kind: before ? 'missing' : 'new', english, before: null, current: null });
    return;
  }

  if (english.kind === 'object' && target.kind === 'object')
  {
    for (const [key, node] of english.children)
    {
      compare(context, [...segments, key], node, child(before, key), target.children.get(key), child(targetBefore, key), items, removals);
    }

    for (const key of target.children.keys())
    {
      if (!english.children.has(key))
      {
        removals.push([...segments, key]);
      }
    }

    return;
  }

  const walkable =
    english.kind === 'array' &&
    target.kind === 'array' &&
    before?.kind === 'array' &&
    before.children.length === english.children.length &&
    target.children.length === english.children.length;

  if (walkable)
  {
    english.children.forEach((node, index) =>
      compare(context, [...segments, index], node, before.children[index], target.children[index], child(targetBefore, index), items, removals),
    );

    return;
  }

  if (context.redo.some((prefix) => covers(prefix, segments)))
  {
    items.push({ path: segments, kind: 'redo', english, before: null, current: target });
    return;
  }

  const changed = !before || before.kind !== english.kind || !same(before, english);
  const mismatched = target.kind !== english.kind;

  if (!changed && !mismatched)
  {
    const then = context.stale ? staleness(context, segments, english, target) : null;

    if (then)
    {
      items.push({ path: segments, kind: 'stale', english, before: then, current: target });
    }

    return;
  }

  // New in English and already in the language, or changed and already
  // translated: written in this branch, so done unless asked for again.
  const written = !before || !targetBefore || !same(targetBefore, target);

  if (written && !mismatched && !context.force)
  {
    return;
  }

  items.push({ path: segments, kind: before ? 'changed' : 'new', english, before: before ?? null, current: target });
}

/** Whether a --redo prefix names a sentence or something it is in. */
function covers(prefix, segments)
{
  const name = formatPath(segments);
  return name === prefix || name.startsWith(`${prefix}.`) || name.startsWith(`${prefix}[`);
}

/**
 * What English said when the language last touched a sentence, where English
 * changed in a later commit and said something else - a translation that was
 * left behind. Null where it is not.
 */
function staleness(context, segments, english, target)
{
  if (english.json !== undefined)
  {
    return null;
  }

  const englishTouched = touched(english);
  const targetTouched = touched(target);

  if (englishTouched.time <= targetTouched.time)
  {
    return null;
  }

  const key = `${targetTouched.commit} ${context.file}`;

  if (!context.history.has(key))
  {
    const absolute = localeFile(context.file, SOURCE);
    const text = atCommit(targetTouched.commit, absolute);
    context.history.set(key, text === null ? null : parseCatalog(text, absolute, (other) => atCommit(targetTouched.commit, other)));
  }

  const then = nodeAt(context.history.get(key)?.roots, segments);
  return then && !same(then, english) ? then : null;
}

/** The newest commit that touched the lines of a node, and when; lines not committed yet are the newest of all. */
function touched(node)
{
  const { lines, times } = blame(node.source.fileName);
  const source = node.source;
  const first = source.getLineAndCharacterOfPosition(node.expression.getStart(source)).line + 1;
  const last = source.getLineAndCharacterOfPosition(node.expression.end).line + 1;
  let newest = { commit: null, time: -Infinity };

  for (let line = first; line <= last; line++)
  {
    const commit = lines[line];
    const time = commit ? times.get(commit) : Infinity;

    if (time > newest.time)
    {
      newest = { commit, time };
    }
  }

  return newest;
}
