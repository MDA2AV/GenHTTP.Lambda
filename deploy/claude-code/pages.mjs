/*
 * What a page comes back as: HTML as readable text with its links and
 * pictures in Markdown and what its head says above it, other text as it is.
 * Not a renderer: what a script would put on the page is not there.
 *
 * A page is somebody else's, so it is turned into text on a thread of its own
 * and given up after a while (readableApart): however it is made, the proxy
 * goes on serving every build. Such a thread loads this module alone, and is
 * kept for the next page rather than started for each.
 */

import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

/** What is text to read; anything else is described, not shown. */
export const TEXTUAL = /^(text\/|application\/(xhtml\+xml|xml|json|javascript|ecmascript|ld\+json|rss\+xml|atom\+xml|manifest\+json)|image\/svg\+xml)|\+json$|\+xml$/;

/** The body as text, in the charset the server or the page names. */
export function decode(body, type, html) {
  let charset = /charset\s*=\s*"?([\w.:-]+)/i.exec(type)?.[1];

  if (!charset && html) {
    const start = body.subarray(0, 4096).toString('latin1');
    charset = /<meta[^>]+charset\s*=\s*["']?([\w.:-]+)/i.exec(start)?.[1];
  }

  try {
    return new TextDecoder(charset || 'utf-8').decode(body);
  } catch {
    return new TextDecoder('utf-8').decode(body);
  }
}

/* The named entities old pages are written with: Latin-1 in order, and a few more. */
const LATIN = ('nbsp iexcl cent pound curren yen brvbar sect uml copy ordf laquo not shy reg macr deg plusmn sup2 sup3 '
  + 'acute micro para middot cedil sup1 ordm raquo frac14 frac12 frac34 iquest Agrave Aacute Acirc Atilde Auml Aring '
  + 'AElig Ccedil Egrave Eacute Ecirc Euml Igrave Iacute Icirc Iuml ETH Ntilde Ograve Oacute Ocirc Otilde Ouml times '
  + 'Oslash Ugrave Uacute Ucirc Uuml Yacute THORN szlig agrave aacute acirc atilde auml aring aelig ccedil egrave '
  + 'eacute ecirc euml igrave iacute icirc iuml eth ntilde ograve oacute ocirc otilde ouml divide oslash ugrave '
  + 'uacute ucirc uuml yacute thorn yuml').split(' ');

const ENTITIES = new Map([
  ...LATIN.map((name, index) => [name, String.fromCharCode(160 + index)]),
  ['amp', '&'], ['lt', '<'], ['gt', '>'], ['quot', '"'], ['apos', '\''], ['hellip', '…'], ['mdash', '—'],
  ['ndash', '–'], ['lsquo', '‘'], ['rsquo', '’'], ['sbquo', '‚'], ['ldquo', '“'], ['rdquo', '”'], ['bdquo', '„'],
  ['bull', '•'], ['trade', '™'], ['euro', '€'], ['dagger', '†'], ['permil', '‰'], ['OElig', 'Œ'], ['oelig', 'œ'],
  ['Scaron', 'Š'], ['scaron', 'š'], ['ensp', ' '], ['emsp', ' '], ['thinsp', ' '], ['zwnj', ''], ['zwj', ''],
  ['lrm', ''], ['rlm', '']
]);

function entities(text) {
  return text.replace(/&(#x[0-9a-f]{1,6}|#[0-9]{1,7}|[a-z][a-z0-9]{1,7});/gi, (whole, name) => {
    if (name[0] === '#') {
      const code = name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }

    return ENTITIES.get(name) ?? whole;
  });
}

function attributes(text) {
  const found = {};

  for (const m of text.matchAll(/([a-z_:][-a-z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi)) {
    found[m[1].toLowerCase()] = entities(m[2] ?? m[3] ?? m[4] ?? '');
  }

  return found;
}

/**
 * An address on the page, made whole - or nothing for one that is not worth
 * giving. A mail address or a telephone number is kept as it is: on an old
 * homepage it is often the contact the new one needs.
 */
function whole(value, base) {
  const given = value?.trim();

  // a link to a place on the same page says nothing a reader of the text needs
  if (!given || given.startsWith('#') || /^(javascript|data|blob):/i.test(given)) return null;
  if (/^(mailto|tel):/i.test(given)) return given;

  try { return new URL(given, base).href; } catch { return null; }
}

const BREAKS = new Set(['p', 'div', 'section', 'article', 'header', 'footer', 'main', 'nav', 'aside', 'form',
  'table', 'ul', 'ol', 'dl', 'blockquote', 'figure', 'figcaption', 'address', 'pre', 'fieldset', 'details', 'summary']);

/**
 * HTML as text a model can read: what the page says, its headings, lists,
 * links and pictures in Markdown, and above it what the head says about it -
 * title, description, language, preview, stylesheets. Not a renderer: what
 * a script would put on the page is not there.
 */
export function readable(html, address) {
  html = defused(html);

  let base = address;
  const baseTag = /<base\b([^>]*)>/i.exec(html);
  if (baseTag) base = whole(attributes(baseTag[1]).href, address) ?? address;

  const facts = [];
  const title = between(html, 'title');
  if (title?.trim()) facts.push(`Title: ${entities(title.replace(/\s+/g, ' ').trim())}`);

  const lang = /<html\b([^>]*)>/i.exec(html);
  if (lang && attributes(lang[1]).lang) facts.push(`Language: ${attributes(lang[1]).lang}`);

  const styles = [];
  const icons = [];

  for (const m of html.matchAll(/<(meta|link)\b([^>]*)>/gi)) {
    const a = attributes(m[2]);

    if (m[1].toLowerCase() === 'meta') {
      const name = (a.name ?? a.property ?? '').toLowerCase();
      if (a.content && ['description', 'keywords', 'og:title', 'og:description', 'og:image', 'theme-color'].includes(name)) {
        facts.push(`${name}: ${name === 'og:image' ? whole(a.content, base) ?? a.content : a.content}`);
      }
    } else {
      const rel = (a.rel ?? '').toLowerCase();
      const href = whole(a.href, base);
      if (href && rel.includes('stylesheet')) styles.push(href);
      if (href && rel.includes('icon')) icons.push(href);
    }
  }

  if (icons.length) facts.push(`Icon: ${icons[0]}`);
  if (styles.length) facts.push(`Stylesheets: ${styles.slice(0, 10).join(', ')}`);

  const body = /<body\b[^>]*>([\s\S]*)$/i.exec(html)?.[1] ?? html;

  // inline styles are counted over the whole page, the head among it
  const { styled } = without(html, ['style']);
  if (styled > 0) facts.push(`Inline styles: ${styled} characters (raw: true shows them)`);

  const { kept } = without(body, HIDDEN);

  const links = [];

  const text = kept
    .replace(/\s+/g, ' ')
    .replace(/<(\/?)([a-z][a-z0-9]*)\b([^>]*)>/gi, (_, closing, tag, rest) => {
      tag = tag.toLowerCase();

      if (tag === 'a') {
        if (closing) {
          const href = links.pop();
          return href ? `](${href})` : '';
        }

        const href = whole(attributes(rest).href, base);
        links.push(href);
        return href ? '[' : '';
      }

      if (closing) {
        if (/^h[1-6]$/.test(tag) || BREAKS.has(tag)) return '\n\n';
        if (tag === 'td' || tag === 'th') return ' |';
        return tag === 'li' || tag === 'tr' || tag === 'dt' || tag === 'dd' ? '\n' : '';
      }

      if (/^h[1-6]$/.test(tag)) return `\n\n${'#'.repeat(Number(tag[1]))} `;
      if (BREAKS.has(tag)) return '\n\n';
      if (tag === 'br') return '\n';
      if (tag === 'hr') return '\n\n---\n\n';
      if (tag === 'li') return '\n- ';
      if (tag === 'tr') return '\n|';
      if (tag === 'td' || tag === 'th') return ' ';

      if (tag === 'img') {
        const a = attributes(rest);
        const src = whole(a.src ?? a['data-src'], base);
        return src ? ` ![${(a.alt ?? '').trim()}](${src}) ` : '';
      }

      if (tag === 'input' || tag === 'button' || tag === 'select' || tag === 'textarea') {
        const a = attributes(rest);
        const label = a.value ?? a.placeholder ?? a.name;
        return tag === 'input' && label && a.type !== 'hidden' ? ` [${a.type ?? 'text'}: ${label}] ` : ' ';
      }

      return '';
    });

  const said = entities(text)
    .split('\n')
    .map(line => line.replace(/[ \t\f\v ]+/g, ' ').trim())
    .join('\n')
    .replace(/\[\s*\]\([^)]*\)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return `${facts.join('\n')}${facts.length ? '\n\n' : ''}${said}`;
}

/**
 * The page with what the patterns below would take quadratic time over taken
 * out first, in one pass each: comments - one left open runs to the end - and
 * a tag that never closes, whose rest is text. A page is somebody else's, and
 * its reader has a few seconds for it.
 */
function defused(html) {
  let out = '';
  let at = 0;

  for (;;) {
    const open = html.indexOf('<!--', at);

    if (open < 0) {
      out += html.slice(at);
      break;
    }

    out += html.slice(at, open);

    const close = html.indexOf('-->', open + 4);

    if (close < 0) break;

    at = close + 3;
  }

  // what comes after the last > cannot close a tag
  const last = out.lastIndexOf('>');

  return last < 0 ? out.replaceAll('<', '&lt;') : out.slice(0, last + 1) + out.slice(last + 1).replaceAll('<', '&lt;');
}

/** What a page holds that is no text to read. */
const HIDDEN = ['script', 'style', 'noscript', 'template', 'svg', 'iframe', 'object', 'canvas', 'head'];

/** The text of the first element of a name, found in one pass. */
function between(html, name) {
  const lower = html.toLowerCase();
  const open = lower.indexOf(`<${name}`);

  if (open < 0) return undefined;

  const start = lower.indexOf('>', open);
  const close = start < 0 ? -1 : lower.indexOf(`</${name}`, start);

  return close < 0 ? undefined : html.slice(start + 1, close);
}

/**
 * The page without the elements of the names given, and how much of it was
 * inline style - in one pass, where a pattern would look for the end of an
 * element from every place one starts. One that is never closed runs to the
 * end.
 */
function without(html, names) {
  const lower = html.toLowerCase();

  let kept = '';
  let styled = 0;
  let at = 0;
  let from = 0;

  for (;;) {
    const open = lower.indexOf('<', from);

    if (open < 0) break;

    const name = names.find(n => lower.startsWith(n, open + 1) && !/[a-z0-9-]/.test(lower[open + 1 + n.length] ?? ''));

    if (!name) {
      from = open + 1;
      continue;
    }

    kept += html.slice(at, open) + ' ';

    const start = lower.indexOf('>', open);
    const close = start < 0 ? -1 : lower.indexOf(`</${name}`, start);

    if (close < 0) {
      at = html.length;
      break;
    }

    if (name === 'style') styled += close - start - 1;

    const end = lower.indexOf('>', close);

    at = from = end < 0 ? html.length : end + 1;
  }

  return { kept: kept + html.slice(at), styled };
}

/* --------------------------------------------------------------- readers */

/** How long turning one page into text may take, on a thread of its own. */
const READING = 5000;

/**
 * Readers kept between pages. Starting one costs a thread and a fresh copy of
 * this module - far longer than reading most pages - so the next page takes
 * one that waits. A few, since a build may read several pages at once; any
 * beyond them is started for its page and let go after it.
 */
const SPARE = 2;

/** The readers reading no page now. */
const spare = [];

/** A reader for one page: one that waits, or a new one. */
function reader() {
  const waiting = spare.pop();

  if (waiting) return waiting;

  const worker = new Worker(new URL(import.meta.url), { workerData: { reader: true } });

  // a reader keeps nothing running: a page being read holds the process
  // with its time limit, and a spare one holds nothing
  worker.unref();

  // one that ends while it waits is no spare any more; what goes wrong while
  // it reads is said to its page (readableApart)
  worker.on('exit', () => {
    const at = spare.indexOf(worker);
    if (at >= 0) spare.splice(at, 1);
  });

  worker.on('error', () => {});

  return worker;
}

/**
 * A page as text, worked out on a thread of its own - or nothing, where that
 * takes too long or the thread ends without an answer. A reader that answered
 * is kept for the next page; one that did not is let go.
 */
export function readableApart(html, address) {
  const worker = reader();

  return new Promise(resolve => {
    const done = (text, sound) => {
      clearTimeout(timer);
      worker.off('message', answered).off('error', failed).off('exit', failed);

      if (sound && spare.length < SPARE) spare.push(worker);
      else worker.terminate();

      resolve(text);
    };

    const answered = text => done(text, true);
    const failed = () => done(null, false);

    const timer = setTimeout(failed, READING);

    worker.on('message', answered).on('error', failed).on('exit', failed);
    worker.postMessage({ html, address });
  });
}

// for pages.test.mjs, which looks at the readers kept
export const forTests = { spare };

// a reader, started by readableApart: one page after another, until let go
if (!isMainThread && workerData?.reader) {
  parentPort.on('message', ({ html, address }) => parentPort.postMessage(readable(html, address)));
}
