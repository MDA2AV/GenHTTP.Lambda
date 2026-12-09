/**
 * Whether a translation kept what is not words - parameters, interpolations,
 * the kit's calls, links, placeholders - and the shape of its English.
 */

import ts from 'typescript';

import { toNode, unwrap } from './catalog.mjs';
import { isTable } from './places.mjs';
import { parseExpression, withoutTypes } from './transform.mjs';

/** The kit's calls a sentence marks its words up with; other methods (slice, toLocaleString) are a language's own business. */
const MARKUP = /^(code|b|em|link)$/;

/**
 * What a sentence has besides its words, which a translation keeps: how many
 * parameters it takes, which of them it uses and how (`k.code`, `version`),
 * the addresses it links to and the code it shows.
 */
function shapeOf(expression, source)
{
  const shape = { parameters: 0, uses: new Set(), calls: new Set(), addresses: new Set(), code: new Set() };
  const top = unwrap(expression);
  const parameters = new Map();

  if (ts.isArrowFunction(top) || ts.isFunctionExpression(top))
  {
    shape.parameters = top.parameters.length;
    top.parameters.forEach((parameter, index) =>
    {
      if (ts.isIdentifier(parameter.name))
      {
        parameters.set(parameter.name.text, `#${index}`);
      }
    });
  }

  const visit = (node) =>
  {
    if (ts.isIdentifier(node) && parameters.has(node.text) && !(ts.isParameter(node.parent) && node.parent.name === node))
    {
      const parameter = parameters.get(node.text);
      shape.uses.add(parameter);

      if (ts.isCallExpression(node.parent) && node.parent.expression === node)
      {
        shape.calls.add(`${parameter}()`);
      }
      else if (ts.isPropertyAccessExpression(node.parent) && ts.isCallExpression(node.parent.parent) && node.parent.parent.expression === node.parent && MARKUP.test(node.parent.name.text))
      {
        shape.calls.add(`${parameter}.${node.parent.name.text}()`);
      }
    }

    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    {
      if (/^(\/|https?:|mailto:|#)\S*$/.test(node.text))
      {
        shape.addresses.add(node.text);
      }

      if (ts.isCallExpression(node.parent) && /(^|\.)code$/.test(node.parent.expression.getText(source)))
      {
        shape.code.add(node.text);
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(top);
  return shape;
}

/**
 * Where a translation lost or gained something that is not words. Severe
 * problems break the page - a parameter or a link gone - and are refused;
 * the rest are reported, since a language may have a reason (a number
 * formatted its way, Strg+S for Ctrl-S).
 */
export function shapeProblems(english, englishSource, translation, translationSource)
{
  if (unwrap(english).kind === ts.SyntaxKind.NullKeyword)
  {
    // English has nothing where other languages may have a sentence (the binding version of the terms).
    return [];
  }

  const a = shapeOf(english, englishSource);
  const b = shapeOf(translation, translationSource);
  const problems = [];
  const lost = (key) => [...a[key]].filter((value) => !b[key].has(value));
  const gained = (key) => [...b[key]].filter((value) => !a[key].has(value));
  const say = (severe, list, text) => list.length > 0 && problems.push({ severe, text: `${text} ${list.join(', ')}` });

  if (b.parameters > a.parameters)
  {
    problems.push({ severe: true, text: `takes ${b.parameters} parameters, English ${a.parameters}` });
  }

  // A parameter is named by its place (#0, #1), since a translation may call it otherwise.
  say(true, lost('uses'), 'does not use the parameters');
  say(false, gained('uses'), 'uses parameters English does not use:');
  say(true, lost('calls').filter((call) => !/\.(code|b|em)\(\)$/.test(call)), 'no longer calls');
  say(false, lost('calls').filter((call) => /\.(code|b|em)\(\)$/.test(call)), 'no longer marks up with');
  say(true, lost('addresses'), 'lost the links to');
  say(false, gained('addresses'), 'links to what English does not:');
  say(false, lost('code'), 'shows other code than English instead of');

  return problems;
}

/**
 * The same comparison over two trees, so an object item is checked leaf by
 * leaf. Each problem names where it is, below `name` (empty for the item
 * itself); a different structure is always severe.
 */
export function treeProblems(english, translation, name = '')
{
  const at = (problem) => ({ ...problem, text: name ? `${name}: ${problem.text}` : problem.text });
  const severe = (text) => at({ severe: true, text });
  const below = (key) => (typeof key === 'number' ? `${name}[${key}]` : name ? `${name}.${key}` : key);
  const what = (node) => (node.kind === 'leaf' ? 'a sentence' : `an ${node.kind}`);

  if (english.kind !== translation.kind)
  {
    return [severe(`is ${what(translation)} where English has ${what(english)}`)];
  }

  if (english.kind === 'object')
  {
    const problems = [];

    for (const [key, node] of english.children)
    {
      const other = translation.children.get(key);
      problems.push(...(other ? treeProblems(node, other, below(key)) : [severe(`lacks ${key}`)]));
    }

    for (const key of translation.children.keys())
    {
      if (!english.children.has(key))
      {
        problems.push(severe(`has ${key}, which English does not`));
      }
    }

    return problems;
  }

  if (english.kind === 'array')
  {
    if (english.children.length !== translation.children.length)
    {
      return [severe(`has ${translation.children.length} entries where English has ${english.children.length}`)];
    }

    return english.children.flatMap((node, index) => treeProblems(node, translation.children[index], below(index)));
  }

  if (english.json !== undefined)
  {
    const placeholders = (json) => new Set(JSON.parse(json).match(/\{\w+\}/g) ?? []);
    const lost = [...placeholders(english.json)].filter((placeholder) => !placeholders(translation.json).has(placeholder));
    return lost.length > 0 ? [severe(`lost the placeholders ${lost.join(', ')}`)] : [];
  }

  return shapeProblems(english.expression, english.source, translation.expression, translation.source).map(at);
}

/** Whether an answer is an expression of the same shape as its English. */
export function validate(item, answer)
{
  if (isTable(item.file))
  {
    const expected = JSON.parse(item.english);

    try
    {
      const value = JSON.parse(answer);

      if (typeof expected === 'string')
      {
        return typeof value === 'string' ? treeProblems({ kind: 'leaf', json: item.english }, { kind: 'leaf', json: answer }) : [{ severe: true, text: 'is not a JSON string' }];
      }

      const same = value && typeof value === 'object' && Object.keys(expected).every((key) => typeof value[key] === 'string');
      return same ? [] : [{ severe: true, text: `is not a JSON object with ${Object.keys(expected).join(', ')}` }];
    }
    catch
    {
      return [{ severe: true, text: 'is not JSON' }];
    }
  }

  const stripped = withoutTypes(answer);

  if (stripped.error)
  {
    return [{ severe: true, text: `does not parse: ${stripped.error}` }];
  }

  const toTree = (parsed) => toNode(parsed.expression, parsed.source, null, 'answer.tsx', null);
  return treeProblems(toTree(parseExpression(item.english)), toTree(parseExpression(stripped.text)));
}
