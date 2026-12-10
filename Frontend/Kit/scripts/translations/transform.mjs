/**
 * An answer made into what a catalog holds: parsed as an expression, the types
 * and unused parameters taken off, and the language's typography applied to
 * its words.
 */

import ts from 'typescript';

import { unwrap } from './catalog.mjs';

export function parseExpression(text)
{
  const wrapped = `const __ = (\n${text}\n);`;
  const source = ts.createSourceFile('answer.tsx', wrapped, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const diagnostics = source.parseDiagnostics ?? [];

  if (diagnostics.length > 0)
  {
    return { error: ts.flattenDiagnosticMessageText(diagnostics[0].messageText, '\n') };
  }

  const declaration = source.statements[0]?.declarationList?.declarations[0];

  if (!declaration?.initializer)
  {
    return { error: 'not an expression' };
  }

  return { source, expression: declaration.initializer };
}

/**
 * The answer with the types taken off: the catalogs of the other languages are
 * typed by the English one, and its types (ReactNode, Node, the guide's Text)
 * are not imported there - where they mean something else, like the DOM's Text.
 * Parameters the translation no longer uses go as well, the way the catalogs
 * have it: the trailing ones dropped, the others named with an underscore.
 */
export function withoutTypes(text)
{
  const parsed = parseExpression(text);

  if (parsed.error)
  {
    return { error: parsed.error };
  }

  const { source } = parsed;
  const cuts = [];

  const visit = (node) =>
  {
    if (ts.isArrowFunction(node) || ts.isFunctionExpression(node))
    {
      for (const parameter of node.parameters)
      {
        if (parameter.type)
        {
          const from = (parameter.questionToken ?? parameter.name).end;
          cuts.push([from, parameter.type.end, '']);
        }
      }

      if (node.type)
      {
        const colon = source.text.lastIndexOf(':', node.type.getStart(source));
        cuts.push([colon, node.type.end, '']);
      }
    }

    if ((ts.isAsExpression(node) || ts.isSatisfiesExpression(node)) && !(ts.isTypeReferenceNode(node.type) && node.type.getText(source) === 'const'))
    {
      cuts.push([node.expression.end, node.end, '']);
      visit(node.expression);
      return;
    }

    ts.forEachChild(node, visit);
  };

  visit(source.statements[0]);
  return { text: unwrapped(tidyParameters(edit(source.text, cuts))) };
}

/** Text with replacements made, each [from, to, text], none overlapping. */
function edit(text, edits)
{
  let result = text;

  for (const [from, to, replacement] of [...edits].sort((a, b) => b[0] - a[0]))
  {
    result = result.slice(0, from) + replacement + result.slice(to);
  }

  return result;
}

/** The expression out of the declaration parseExpression wraps it in. */
function unwrapped(wrapped)
{
  return wrapped.slice('const __ = (\n'.length, wrapped.length - '\n);'.length);
}

/**
 * The sentences of an answer that are functions - the answer itself, or the
 * values of the objects and arrays it is made of - without the parameters
 * they do not use.
 */
function tidyParameters(wrapped)
{
  const source = ts.createSourceFile('answer.tsx', wrapped, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];

  const sentence = (node) =>
  {
    node = unwrap(node);

    if (ts.isObjectLiteralExpression(node))
    {
      node.properties.forEach((property) => ts.isPropertyAssignment(property) && sentence(property.initializer));
    }
    else if (ts.isArrayLiteralExpression(node))
    {
      node.elements.forEach(sentence);
    }
    else if ((ts.isArrowFunction(node) || ts.isFunctionExpression(node)) && node.parameters.length > 0)
    {
      const used = new Set();

      const look = (inner) =>
      {
        const named = ts.isPropertyAccessExpression(inner.parent) && inner.parent.name === inner;
        const key = (ts.isPropertyAssignment(inner.parent) || ts.isJsxAttribute(inner.parent)) && inner.parent.name === inner;

        if (ts.isIdentifier(inner) && !named && !key)
        {
          used.add(inner.text);
        }

        ts.forEachChild(inner, look);
      };

      look(node.body);

      const names = node.parameters.map((parameter) => (ts.isIdentifier(parameter.name) ? parameter.name.text : null));
      let keep = names.length;

      while (keep > 0 && names[keep - 1] !== null && !used.has(names[keep - 1]))
      {
        keep--;
      }

      const kept = node.parameters.slice(0, keep).map((parameter, index) =>
      {
        const name = names[index];
        const text = parameter.getText(source);
        return name !== null && !used.has(name) && !name.startsWith('_') ? `_${text}` : text;
      });

      const original = node.parameters.map((parameter) => parameter.getText(source));

      if (kept.length !== original.length || kept.some((text, index) => text !== original[index]))
      {
        const first = node.parameters[0].getStart(source);
        const last = node.parameters.at(-1).end;
        const parenthesized = wrapped.slice(0, first).trimEnd().endsWith('(');
        edits.push(parenthesized ? [first, last, kept.join(', ')] : [first, last, `(${kept.join(', ')})`]);
      }
    }
  };

  sentence(source.statements[0].declarationList.declarations[0].initializer);
  return edit(wrapped, edits);
}

/**
 * The language's spacing as a function of a text: French puts a non-breaking
 * space before ? ! : ; and inside « », which nobody types reliably.
 */
function spacing(rules)
{
  const before = rules?.nbspBefore ? new RegExp(` (?=[${escape(rules.nbspBefore)}])`, 'g') : null;
  const after = rules?.nbspAfter ? new RegExp(`(?<=[${escape(rules.nbspAfter)}]) `, 'g') : null;

  return (words) =>
  {
    let result = before ? words.replace(before, '\u00a0') : words;
    result = after ? result.replace(after, '\u00a0') : result;
    return result;
  };
}

/** The language's typography, applied to the words only, never to code. */
export function typeset(text, rules)
{
  if (!rules?.nbspBefore && !rules?.nbspAfter)
  {
    return text;
  }

  const { source } = parseExpression(text);
  const space = spacing(rules);
  const edits = [];

  const visit = (node) =>
  {
    const isCode = ts.isCallExpression(node.parent) && /(^|\.)code$/.test(node.parent.expression.getText(source));

    if (!isCode && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node) || ts.isJsxText(node)))
    {
      // The text of JSX starts at its position: getStart would skip its leading spaces.
      const from = ts.isJsxText(node) ? node.pos : node.getStart(source);
      const words = source.text.slice(from, node.end);

      // A lone space between two parts of a sentence is not typography.
      if (words.trim().length > 0)
      {
        edits.push([from, node.end, space(words)]);
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(source.statements[0]);
  return unwrapped(edit(source.text, edits));
}

/** The same typography for the strings of a table's answer, in its objects and arrays too. */
export function typesetJson(answer, rules)
{
  const space = spacing(rules);

  const words = (value) =>
  {
    if (typeof value === 'string')
    {
      return space(value);
    }

    if (Array.isArray(value))
    {
      return value.map(words);
    }

    return value !== null && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, words(inner)])) : value;
  };

  return JSON.stringify(words(JSON.parse(answer)));
}

function escape(characters)
{
  return characters.replace(/[\\\]^-]/g, '\\$&');
}
