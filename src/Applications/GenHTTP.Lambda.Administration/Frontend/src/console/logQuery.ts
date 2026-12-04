import type { LogEntry } from '@genhttp-lambda/kit/api';

/**
 * How many lines the page will hold, and ask for.
 *
 * The server's ring goes to a million; a browser does not, so this is the
 * window onto it. Rows carry content-visibility, which lets the browser skip
 * layout for everything scrolled out of sight - without that, twenty thousand
 * rows is a tab that stops responding.
 *
 * The number chosen is also what the first load asks the server for, so
 * picking a bigger window is how you reach further back rather than only how
 * much of what arrived you keep.
 */
export const WINDOWS = [1000, 5000, 20000];

export const DEFAULT_WINDOW = 1000;

export const LEVELS = [
  { value: 'trace', label: 'All' },
  { value: 'debug', label: 'Debug' },
  { value: 'info', label: 'Info' },
  { value: 'warn', label: 'Warnings' },
  { value: 'error', label: 'Errors' },
];

/** The tint each level is read by. Chosen against both surfaces, not by eye. */
export const LEVEL_TINT: Record<string, string> = {
  trace: 'text-grey-500 dark:text-grey-600',
  debug: 'text-grey-500 dark:text-grey-600',
  info: 'text-sky-700 dark:text-sky-300',
  warn: 'text-amber-700 dark:text-amber-300',
  error: 'text-red-600 dark:text-red-400',
  critical: 'text-red-700 dark:text-red-300',
};

export const LEVEL_SHORT: Record<string, string> = {
  trace: 'TRC',
  debug: 'DBG',
  info: 'INF',
  warn: 'WRN',
  error: 'ERR',
  critical: 'CRT',
};

/**
 * The address before any " via <peer>" proxy suffix.
 *
 * A forwarded caller is recorded as "<claimed> via <peer>"; the claim is what
 * describes the caller and what narrows usefully when clicked.
 */
export function clientHop(client: string): string {
  return client.split(' via ')[0];
}

/**
 * Which protocol a caller arrived over, read off the address itself.
 *
 * Colons mean IPv6; there is nothing else it could be. Worth saying on every
 * line rather than leaving to be inferred from the shape - the two families
 * are different lengths, sort differently and, until the network was given
 * IPv6 of its own, behaved differently, so knowing which one a request took
 * is part of reading it.
 */
export function family(client?: string): 'v4' | 'v6' | null {
  if (client == null) {
    return null;
  }

  return clientHop(client).includes(':') ? 'v6' : 'v4';
}

/**
 * An address short enough to sit in a column beside the other family.
 *
 * A v4 address is fifteen characters at most and a v6 one is thirty-nine, so
 * showing both in full means either a column wide enough for the longer - most
 * of it empty most of the time - or one that resizes and makes every line jump
 * as the traffic changes. The head and tail of a v6 address identify it to a
 * reader; the whole of it is on the title, and clicking still filters by the
 * whole of it.
 */
export function brief(client: string): string {
  const claim = clientHop(client);

  if (!claim.includes(':')) {
    return client;
  }

  const groups = claim.split(':').filter((g) => g !== '');

  return groups.length > 3 ? `${groups[0]}:${groups[1]}…${groups[groups.length - 1]}` : claim;
}

/** The time of day, which is what a log is read by. */
export function clock(at: string): string {
  const when = new Date(at);

  if (Number.isNaN(when.getTime())) {
    return '--:--:--';
  }

  return when.toLocaleTimeString([], { hour12: false });
}

/**
 * What the find box understands.
 *
 * Bare words all have to appear; a word after "!" must not. Quotes keep a
 * phrase together. Everything is matched against the whole line - its text,
 * where it came from, the lambda and the caller - so "!Requests" drops the
 * request lines and leaves what the server and the lambdas said.
 */
export function parseQuery(query: string): { must: string[]; not: string[] } {
  const must: string[] = [];
  const not: string[] = [];

  for (let token of query.match(/!?"[^"]*"|\S+/g) ?? []) {
    const negated = token.startsWith('!');

    if (negated) {
      token = token.slice(1);
    }

    if (token.startsWith('"') && token.endsWith('"')) {
      token = token.slice(1, -1);
    }

    const word = token.trim().toLowerCase();

    if (word !== '') {
      (negated ? not : must).push(word);
    }
  }

  return { must, not };
}

/**
 * Narrows loaded lines by the find box, and optionally collapses repeats into
 * one row per distinct line carrying how many there were.
 *
 * Folding walks backwards so each survivor sits where it last happened rather
 * than where it first did: a log is read from the bottom, and a request that
 * has been repeating for an hour belongs at the end of the list beside
 * everything else that just happened, not at the top where it started. The
 * same line from two callers stays two rows, because which of them is doing it
 * is usually the question.
 */
export function filterAndFold(lines: LogEntry[], query: string, fold: boolean): LogEntry[] {
  const { must, not } = parseQuery(query);

  const matched = must.length === 0 && not.length === 0 ? lines : lines.filter((l) => {
    // the protocol is searchable too, so !ipv6 is a filter like any other
    const kind = family(l.client);

    const hay = `${l.text} ${l.source} ${l.lambda ?? ''} ${l.client ?? ''} ${l.agent ?? ''} ${
      l.country ?? ''
    } ${l.place ?? ''} ${kind === null ? '' : `ip${kind} ip${kind === 'v4' ? '4' : '6'}`}`.toLowerCase();

    return must.every((w) => hay.includes(w)) && !not.some((w) => hay.includes(w));
  });

  if (!fold) {
    return matched;
  }

  const seen = new Map<string, LogEntry>();

  for (let i = matched.length - 1; i >= 0; i--) {
    const line = matched[i];
    const key = `${line.level}\u0000${line.source}\u0000${line.lambda ?? ''}\u0000${line.client ?? ''}\u0000${line.text}`;
    const already = seen.get(key);

    if (already) {
      // the server folds within its own window and says how many each line
      // stands for, so these are summed rather than counted
      already.repeats += line.repeats ?? 1;
    } else {
      seen.set(key, { ...line, repeats: line.repeats ?? 1 });
    }
  }

  return [...seen.values()].reverse();
}

/** Plain text representation of the lines on screen, for saving to disk. */
export function formatLogText(lines: LogEntry[]): string {
  return lines
    .map((l) => `${l.at} ${l.level.toUpperCase()} ${l.source}${l.lambda ? ` [${l.lambda}]` : ''} ${l.text}`)
    .join('\n');
}
