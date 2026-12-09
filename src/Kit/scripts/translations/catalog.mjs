/**
 * A catalog file read into a tree, which the rest of the script walks: its
 * exported objects by name, each node an object, an array or a leaf - a
 * sentence. The tables of page titles are read into the same tree (tables.mjs),
 * so a file is loaded alike whichever it is.
 */

import path from 'node:path';

import ts from 'typescript';

import { atCommit } from './git.mjs';
import { isTable, KIT, KIT_PACKAGE, localeFile, onDisk, tablePath } from './places.mjs';
import { parseTable } from './tables.mjs';

/**
 * The tree of a catalog file: its exported objects by name, each node being an
 * object (children by key), an array (children by index) or a leaf.
 *
 * `read` gives the text of another file the catalog imports from (at the same
 * commit), so a property that is only a name - the editor's `shared: SHARED` -
 * is followed to the object it names.
 */
export function parseCatalog(text, fileName, read)
{
  const source = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const roots = new Map();

  for (const statement of source.statements)
  {
    if (!ts.isVariableStatement(statement) || !statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
    {
      continue;
    }

    for (const declaration of statement.declarationList.declarations)
    {
      if (ts.isIdentifier(declaration.name) && declaration.initializer)
      {
        roots.set(declaration.name.text, toNode(declaration.initializer, source, null, fileName, read));
      }
    }
  }

  return { source, roots };
}

export function unwrap(expression)
{
  while (ts.isParenthesizedExpression(expression) || ts.isAsExpression(expression) || ts.isSatisfiesExpression(expression))
  {
    expression = expression.expression;
  }

  return expression;
}

function propertyName(property)
{
  const name = property.name;

  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name))
  {
    return name.text;
  }

  return name.getText();
}

/** The doc comment written above a node, without its stars. */
function docComment(node, source)
{
  const ranges = ts.getLeadingCommentRanges(source.text, node.getFullStart()) ?? [];
  const text = ranges
    .map((range) => source.text.slice(range.pos, range.end))
    .filter((comment) => comment.startsWith('/**'))
    .map((comment) => comment.replace(/^\/\*\*|\*\/$/g, '').replace(/^\s*\* ?/gm, '').trim())
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  return text || null;
}

export function toNode(initializer, source, property, fileName, read)
{
  let expression = unwrap(initializer);
  let home = source;

  if (ts.isIdentifier(expression) && read)
  {
    const followed = follow(expression.text, source, fileName, read);

    if (followed)
    {
      ({ expression, source: home } = followed);
      expression = unwrap(expression);
    }
  }

  const node = {
    expression: home === source ? initializer : expression,
    source: home,
    property,
    comment: property ? docComment(property, source) : null,
  };

  if (ts.isObjectLiteralExpression(expression))
  {
    node.kind = 'object';
    node.children = new Map();

    for (const member of expression.properties)
    {
      if (ts.isPropertyAssignment(member))
      {
        node.children.set(propertyName(member), toNode(member.initializer, home, member, fileName, read));
      }
      else if (ts.isShorthandPropertyAssignment(member))
      {
        // `{ units }` names a variable of the file; there are none in the catalogs today.
        throw new Error(`${fileName}: shorthand property "${member.name.text}" is not supported in a catalog.`);
      }
    }
  }
  else if (ts.isArrayLiteralExpression(expression))
  {
    node.kind = 'array';
    node.children = expression.elements.map((element) => toNode(element, home, null, fileName, read));
  }
  else
  {
    node.kind = 'leaf';
  }

  return node;
}

/** The exported object an imported name stands for, in the file it is imported from. */
function follow(name, source, fileName, read)
{
  for (const statement of source.statements)
  {
    if (!ts.isImportDeclaration(statement) || !statement.importClause?.namedBindings)
    {
      continue;
    }

    const bindings = statement.importClause.namedBindings;

    if (!ts.isNamedImports(bindings) || !bindings.elements.some((element) => element.name.text === name))
    {
      continue;
    }

    const specifier = statement.moduleSpecifier.text;

    // the kit is imported by its name, which the bundles resolve to its sources
    const base = specifier.startsWith(KIT_PACKAGE)
      ? path.join(KIT, 'src', specifier.slice(KIT_PACKAGE.length))
      : path.resolve(path.dirname(fileName), specifier);

    for (const candidate of [`${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')])
    {
      const text = read(candidate);

      if (text !== null)
      {
        const imported = parseCatalog(text, candidate, null);
        const root = imported.roots.get(name);
        return root ? { expression: root.expression, source: root.source } : null;
      }
    }
  }

  return null;
}

/** The text of a node, its lines after the first one moved left by the indentation of the line it starts on. */
export function textOf(node)
{
  if (node.json !== undefined)
  {
    return node.json;
  }

  const source = node.source;
  const start = node.expression.getStart(source);
  const text = source.text.slice(start, node.expression.end);
  return dedent(text, indentationAt(source.text, start));
}

export function indentationAt(text, position)
{
  const lineStart = text.lastIndexOf('\n', position - 1) + 1;
  return /^[ \t]*/.exec(text.slice(lineStart))[0];
}

function dedent(text, indentation)
{
  return text
    .split('\n')
    .map((line, index) => (index > 0 && line.startsWith(indentation) ? line.slice(indentation.length) : line))
    .join('\n');
}

export function indent(text, indentation)
{
  return text
    .split('\n')
    .map((line, index) => (index > 0 && line.length > 0 ? indentation + line : line))
    .join('\n');
}

/** Whitespace does not make a sentence different. */
export function same(a, b)
{
  return textOf(a).replace(/\s+/g, ' ') === textOf(b).replace(/\s+/g, ' ');
}

export function formatPath(segments)
{
  return segments
    .map((segment, index) =>
    {
      if (typeof segment === 'number')
      {
        return `[${segment}]`;
      }

      if (/^[A-Za-z_$][\w$]*$/.test(segment))
      {
        return index === 0 ? segment : `.${segment}`;
      }

      return index === 0 ? segment : `[${JSON.stringify(segment)}]`;
    })
    .join('');
}

export function child(node, segment)
{
  if (!node)
  {
    return undefined;
  }

  if (typeof segment === 'number')
  {
    return node.kind === 'array' ? node.children[segment] : undefined;
  }

  return node.kind === 'object' ? node.children.get(segment) : undefined;
}

export function nodeAt(roots, segments)
{
  let node = roots?.get(segments[0]);

  for (const segment of segments.slice(1))
  {
    node = child(node, segment);
  }

  return node;
}

export function* walkLeaves(roots, prefix = [])
{
  for (const [key, node] of roots ?? [])
  {
    yield* walkNode(node, [...prefix, key]);
  }
}

function* walkNode(node, segments)
{
  yield [segments, node];

  if (node.kind === 'object')
  {
    for (const [key, childNode] of node.children)
    {
      yield* walkNode(childNode, [...segments, key]);
    }
  }
  else if (node.kind === 'array')
  {
    for (const [index, childNode] of node.children.entries())
    {
      yield* walkNode(childNode, [...segments, index]);
    }
  }
}

/**
 * A catalog file of one language, as the base of the branch had it and as it
 * is now. A table is read the same way (tables.mjs).
 */
export function load(file, language, base)
{
  if (isTable(file))
  {
    return {
      base: base ? parseTable(file, atCommit(base, tablePath(file)), language) : null,
      now: parseTable(file, onDisk(tablePath(file)), language),
    };
  }

  const absolute = localeFile(file, language);
  const parse = (text, read) => (text === null ? null : parseCatalog(text, absolute, read));

  return {
    base: base ? parse(atCommit(base, absolute), (other) => atCommit(base, other)) : null,
    now: parse(onDisk(absolute), onDisk),
  };
}
