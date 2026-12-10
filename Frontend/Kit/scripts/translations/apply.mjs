/**
 * apply: the answers of the translators put into the catalogs and tables,
 * each checked first, and what English no longer has removed - spliced into
 * the text of a catalog, so the rest of it stays as written.
 */

import fs from 'node:fs';
import path from 'node:path';

import { indent, indentationAt, nodeAt, parseCatalog, unwrap } from './catalog.mjs';
import { CATALOG_TYPES, CATALOGS, GLOSSARY, isTable, localeFile, onDisk, REPOSITORY, SOURCE, split, TABLES, WORK } from './places.mjs';
import { writeTable } from './tables.mjs';
import { typeset, typesetJson, withoutTypes } from './transform.mjs';
import { validate } from './validate.mjs';

/** The blocks of an answer file: `=== file path`, then the expression. */
export function readAnswer(text)
{
  const answers = new Map();
  let current = null;

  for (const line of text.split('\n'))
  {
    const header = /^=== (\S+) (.+?)\s*$/.exec(line);

    if (header)
    {
      current = { key: `${header[1]} ${header[2]}`, lines: [] };
      answers.set(current.key, current);
    }
    else if (current)
    {
      current.lines.push(line);
    }
  }

  return new Map([...answers].map(([key, { lines }]) => [key, lines.join('\n').trim()]));
}

export function apply()
{
  const plan = JSON.parse(fs.readFileSync(path.join(WORK, 'plan.json'), 'utf8'));
  const glossary = JSON.parse(fs.readFileSync(GLOSSARY, 'utf8'));
  const then = new Set();
  let failed = false;

  for (const [language, work] of Object.entries(plan.languages))
  {
    const answers = new Map();
    const answered = new Set();

    for (const request of work.requests)
    {
      const file = path.join(WORK, request.replace('.request.md', '.answer.md'));

      if (fs.existsSync(file))
      {
        answered.add(request);
        readAnswer(fs.readFileSync(file, 'utf8')).forEach((value, key) => answers.set(key, value));
      }
    }
    const rules = glossary.languages[language]?.typography;
    const report = { applied: 0, kept: 0, missing: [], refused: [], warnings: [], removed: 0 };
    const accepted = [];

    for (const item of work.items)
    {
      const answer = answers.get(`${item.file} ${item.name}`);

      // A sentence asked to be checked may be left out of an answer: it was right.
      const checked = (item.kind === 'redo' || item.kind === 'stale') && answered.has(item.request);
      const unchanged = answer !== undefined && item.current !== null && answer.replace(/\s+/g, ' ') === item.current.replace(/\s+/g, ' ');

      if ((answer === undefined || answer.length === 0) && checked || unchanged)
      {
        report.kept++;
        continue;
      }

      if (answer === undefined || answer.length === 0)
      {
        report.missing.push(item.name);
        continue;
      }

      const problems = validate(item, answer);
      const severe = problems.filter((problem) => problem.severe);

      if (severe.length > 0)
      {
        report.refused.push(`${item.name}: ${severe.map((problem) => problem.text).join('; ')}`);
        continue;
      }

      report.warnings.push(...problems.map((problem) => `${item.name}: ${problem.text}`));
      accepted.push({ ...item, text: isTable(item.file) ? typesetJson(answer, rules) : typeset(withoutTypes(answer).text, rules) });
    }

    const byFile = Map.groupBy([...accepted.map((item) => ({ ...item, action: 'set' })), ...work.removals.map((item) => ({ ...item, action: 'remove' }))], (item) => item.file);

    for (const [file, items] of byFile)
    {
      if (isTable(file))
      {
        // what is made of a table, like the pictures of the link previews, is made again
        if (writeTable(file, language, items, report) && TABLES[file].then)
        {
          then.add(TABLES[file].then);
        }
      }
      else
      {
        writeCatalog(language, file, items, report);
      }
    }

    const parts = [`${report.applied} translated`];

    if (report.kept > 0)
    {
      parts.push(`${report.kept} kept`);
    }

    if (report.removed > 0)
    {
      parts.push(`${report.removed} removed`);
    }

    if (report.missing.length > 0)
    {
      parts.push(`${report.missing.length} unanswered`);
    }

    if (report.refused.length > 0)
    {
      parts.push(`${report.refused.length} refused`);
    }

    console.log(`${language.padEnd(6)} ${parts.join(', ')}`);

    for (const name of report.missing)
    {
      console.log(`         unanswered: ${name}`);
    }

    for (const line of report.refused)
    {
      console.log(`         refused: ${line}`);
    }

    for (const line of report.warnings)
    {
      console.log(`         look at: ${line}`);
    }

    failed ||= report.missing.length > 0 || report.refused.length > 0;
  }

  if (failed)
  {
    console.log('\nWhat was refused or unanswered was left as it was. Extract again to ask for exactly that.');
    process.exitCode = 1;
  }
  else
  {
    console.log('\nNext: npm run build (or npx tsc --noEmit), and read the diff of the languages you know.');
  }

  for (const line of then)
  {
    console.log(line);
  }
}

function writeCatalog(language, file, items, report)
{
  const absolute = localeFile(file, language);
  const text = onDisk(absolute) ?? skeleton(file, items);
  const english = parseCatalog(onDisk(localeFile(file, SOURCE)), localeFile(file, SOURCE), onDisk);

  fs.mkdirSync(path.dirname(absolute), { recursive: true });
  fs.writeFileSync(absolute, rewriteCatalog(text, absolute, english, items, report));
}

/**
 * The text of a catalog file with the items put in - each set where it is,
 * added beside where English has it, or removed - counted in the report.
 * `english` is the same file of English, read; nothing is read or written here.
 */
export function rewriteCatalog(text, fileName, english, items, report)
{
  const catalog = parseCatalog(text, fileName, null);
  const edits = [];

  items.forEach((item, order) =>
  {
    const segments = item.path;
    const node = nodeAt(catalog.roots, segments);

    if (item.action === 'remove')
    {
      if (node?.property)
      {
        edits.push([...removal(node.property, text), order]);
        report.removed++;
      }

      return;
    }

    if (node)
    {
      const start = node.expression.getStart(catalog.source);
      edits.push([start, node.expression.end, indent(item.text, indentationAt(text, start)), order]);
      report.applied++;
      return;
    }

    const parent = nodeAt(catalog.roots, segments.slice(0, -1));
    const englishParent = nodeAt(english.roots, segments.slice(0, -1));
    const key = segments.at(-1);

    if (parent?.kind !== 'object' || englishParent?.kind !== 'object')
    {
      report.refused.push(`${item.name}: there is no object to put it in`);
      return;
    }

    edits.push([...insertion(parent, englishParent, key, item.text, text, catalog.source), order]);
    report.applied++;
  });

  return splice(text, edits);
}

/**
 * Where a new property goes: after the nearest property English has before
 * it, or before the nearest one after it - written the way English writes it,
 * on the same line or on the next.
 */
function insertion(parent, englishParent, key, value, text, source)
{
  const keys = [...englishParent.children.keys()];
  const at = keys.indexOf(key);
  const englishProperty = englishParent.children.get(key).property;
  const englishSource = englishProperty.getSourceFile();
  const name = englishProperty.name.getText(englishSource);
  const ownLine = englishSource.text.slice(englishProperty.name.end, englishProperty.initializer.getStart(englishSource)).includes('\n');

  const written = (indentation) =>
    ownLine ? `${name}:\n${indentation}  ${indent(value, `${indentation}  `)}` : `${name}: ${indent(value, indentation)}`;

  for (let index = at - 1; index >= 0; index--)
  {
    const previous = parent.children.get(keys[index]);

    if (previous?.property)
    {
      const indentation = indentationAt(text, previous.property.getStart(source));
      const comma = /^\s*,/.exec(text.slice(previous.property.end));

      return comma
        ? [previous.property.end + comma[0].length, previous.property.end + comma[0].length, `\n${indentation}${written(indentation)},`]
        : [previous.property.end, previous.property.end, `,\n${indentation}${written(indentation)}`];
    }
  }

  for (let index = at + 1; index < keys.length; index++)
  {
    const next = parent.children.get(keys[index]);

    if (next?.property)
    {
      const start = next.property.getStart(source);
      const indentation = indentationAt(text, start);
      return [start, start, `${written(indentation)},\n${indentation}`];
    }
  }

  // An empty object: open it.
  const brace = unwrap(parent.expression).getStart(source);
  const indentation = indentationAt(text, brace) + '  ';
  return [brace + 1, unwrap(parent.expression).end - 1, `\n${indentation}${written(indentation)},\n${indentation.slice(2)}`];
}

/**
 * A catalog file a language does not have yet, typed the way the other files
 * of the language are: by the type its English exports, by the type of the
 * folder it is a part of (a section of the editor is EditorMessages['frame']),
 * or as a part of the site's Messages.
 */
function skeleton(qualified, items)
{
  const [catalog, file] = split(qualified);
  const english = (relative) => onDisk(path.join(REPOSITORY, CATALOGS[catalog], SOURCE, relative)) ?? '';
  const named = CATALOG_TYPES[catalog] ?? 'Messages';
  const folder = path.posix.dirname(file);
  const up = folder === '.' ? '..' : path.posix.join(...folder.split('/').map(() => '..'), '..');
  const own = /export type (\w+) = typeof (\w+);/.exec(english(file));
  const whole = folder === '.' ? null : /export type (\w+) = typeof (\w+);/.exec(english(path.posix.join(folder, 'index.ts')));
  const roots = items.filter((item) => item.path.length === 1).map((item) => item.path[0]);
  const lines = [];

  if (own)
  {
    lines.push(`import type { ${own[1]} } from '${up}/${SOURCE}/${file.replace(/\.tsx?$/, '')}';`, '');
  }
  else if (whole)
  {
    lines.push(`import type { ${whole[1]} } from '${up}/${SOURCE}/${folder}';`, '');
  }
  else
  {
    lines.push(`import type { ${named} } from '${up}/${SOURCE}';`, '');
  }

  for (const root of roots)
  {
    const type = own?.[2] === root ? own[1] : whole ? `${whole[1]}['${root}']` : `${named}['${root}']`;
    lines.push(`export const ${root}: ${type} = {};`, '');
  }

  return lines.join('\n');
}

/** Splices edits into a text: each is [from, to, text, order], none overlapping. */
function splice(text, edits)
{
  const sorted = [...edits].sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[3] - b[3]);
  let result = '';
  let cursor = 0;

  for (const [from, to, replacement] of sorted)
  {
    if (from < cursor)
    {
      throw new Error('Two edits of the same catalog overlap.');
    }

    result += text.slice(cursor, from) + replacement;
    cursor = to;
  }

  return result + text.slice(cursor);
}

/** The range that removes a property with its comments and its comma. */
function removal(property, text)
{
  let end = property.end;
  const comma = /^\s*,/.exec(text.slice(end));

  if (comma)
  {
    end += comma[0].length;
  }

  return [property.getFullStart(), end, ''];
}
