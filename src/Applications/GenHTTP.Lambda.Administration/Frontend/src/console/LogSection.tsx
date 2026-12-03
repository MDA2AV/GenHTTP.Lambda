import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { refusedToken, api, type LogCaller, type LogEntry, type PreviousRun } from '@genhttp-lambda/kit/api';
import { download } from '@genhttp-lambda/kit/bytes';
import { IconPlay, IconStop, IconDownload, IconTrash, IconSpinner, IconLayers, IconGlobe } from '@genhttp-lambda/kit/components/Icons';
import { Pills, Section } from '@genhttp-lambda/kit/ui/ui';

import { CallersTable } from './CallersTable';
import type { Access } from './context';
import { DEFAULT_WINDOW, LEVELS, WINDOWS, filterAndFold, formatLogText } from './logQuery';
import { LogRow } from './LogRow';
import { Notice } from './parts';

/**
 * How often the tail is asked for while following.
 *
 * A cursor means each poll carries only what is new, so this is a small
 * request rather than the whole ring - and a second and a half is fast enough
 * to read as live without a socket to keep open.
 */
const EVERY = 1500;

/** Server metadata carried on every LogPage response. */
interface LogMeta {
  capturing: boolean;
  capacity: number | null;
  readable: boolean | null;
  listsCallers: boolean;
  keeper: string | null;
  previous: PreviousRun | null;
  addresses: boolean;
}

const INITIAL_META: LogMeta = {
  capturing: true,
  capacity: null,
  readable: null,
  listsCallers: true,
  keeper: null,
  previous: null,
  addresses: true,
};

function samePrevious(a: PreviousRun | null, b: PreviousRun | null): boolean {
  if (a === b) {
    return true;
  }

  if (a === null || b === null) {
    return false;
  }

  return (
    a.started === b.started &&
    a.lastSeen === b.lastSeen &&
    a.minutes === b.minutes &&
    a.signalled === b.signalled &&
    a.fault === b.fault &&
    a.workingSet === b.workingSet &&
    a.requests === b.requests &&
    a.sockets === b.sockets
  );
}

function sameMeta(a: LogMeta, b: LogMeta): boolean {
  return (
    a.capturing === b.capturing &&
    a.capacity === b.capacity &&
    a.readable === b.readable &&
    a.listsCallers === b.listsCallers &&
    a.keeper === b.keeper &&
    a.addresses === b.addresses &&
    samePrevious(a.previous, b.previous)
  );
}

/**
 * What the server and the lambdas on it are saying, as it happens.
 *
 * Polled rather than streamed: every line carries a sequence, so asking for
 * everything after the last one seen is a cheap request that survives a
 * reconnect, a sleeping laptop and a proxy that buffers - none of which a long
 * lived response does.
 *
 * Where the installation sends its log elsewhere - to a log server of its
 * own - there is nothing to follow: the section says where it went, and asks
 * no more.
 */
export function LogSection({ access }: { access: Access }) {
  const { token, deny } = access;

  const [params, setParams] = useSearchParams();

  const [lines, setLines] = useState<LogEntry[]>([]);
  const [meta, setMeta] = useState<LogMeta>(INITIAL_META);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [following, setFollowing] = useState(true);
  const [missed, setMissed] = useState(0);
  const [opened, setOpened] = useState<number | null>(null);
  const [find, setFind] = useState('');
  const [held, setHeld] = useState(DEFAULT_WINDOW);
  const [fold, setFold] = useState(false);
  const [callers, setCallers] = useState<LogCaller[] | null>(null);
  const [showCallers, setShowCallers] = useState(false);

  // the lambda and the level live in the address, so a link from the lambda
  // listing opens this already narrowed and the narrowing survives a reload
  const lambda = params.get('lambda') ?? '';
  const level = params.get('level') ?? 'info';
  const client = params.get('client') ?? '';

  const [typed, setTyped] = useState(lambda);

  /*
   * The cursor is a ref rather than state on purpose: the poll reads it and
   * writes it every time round, and doing that through state would make the
   * timer's callback stale, restart the timer on every tick, or both.
   *
   * generation increments whenever the query changes or the effect cleans up,
   * so an in-flight response for a previous filter is discarded rather than
   * appending wrong-filter lines or overwriting cursor with a stale position.
   * inFlight prevents a slow poll tick from overlapping with the next tick for
   * the same generation and requesting the same cursor twice.
   */
  const cursor = useRef<number | null>(null);
  const generation = useRef(0);
  const inFlight = useRef<number | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const pinned = useRef(true);

  const load = useCallback(async () => {
    const gen = generation.current;

    if (inFlight.current === gen) {
      return;
    }

    inFlight.current = gen;

    try {
      const page = await api.logs(token, {
        since: cursor.current ?? undefined,
        lambda: lambda === '' ? undefined : lambda,
        client: client === '' ? undefined : client,
        level,
        // the first ask wants a window of history; every one after it wants
        // only what has happened since, which is a much smaller thing
        limit: cursor.current === null ? held : Math.min(held, 5000),
      });

      if (generation.current !== gen) {
        return;
      }

      cursor.current = page.cursor;

      const nextMeta: LogMeta = {
        capturing: page.capturing,
        capacity: page.capacity ?? null,
        readable: page.readable,
        listsCallers: page.callers,
        keeper: page.integration ?? null,
        addresses: page.addresses,
        previous: page.previous ?? null,
      };

      setMeta((was) => (sameMeta(was, nextMeta) ? was : nextMeta));
      setError(null);
      setReady(true);

      if (page.missed > 0) {
        setMissed((was) => was + page.missed);
      }

      if (page.lines.length > 0) {
        setLines((was) => {
          const all = was.concat(page.lines);

          return all.length > held ? all.slice(all.length - held) : all;
        });
      }
    } catch (problem) {
      if (generation.current !== gen) {
        return;
      }

      if (refusedToken(problem)) {
        deny();
      } else {
        setError('The log could not be read.');
      }
    } finally {
      if (inFlight.current === gen) {
        inFlight.current = null;
      }
    }
  }, [token, deny, lambda, level, client, held]);

  useEffect(() => {
    setTyped(lambda);
  }, [lambda]);

  useEffect(() => {
    if (!showCallers) {
      return;
    }

    let alive = true;

    const read = () =>
      api.logCallers(token)
        .then((result) => alive && setCallers(result))
        .catch(() => alive && setCallers(null));

    read();

    // far slower than the tail: this walks the whole ring, and who is out
    // there changes by the minute rather than by the second
    const timer = window.setInterval(read, 15000);

    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [showCallers, token]);

  // a change of filter is a different question, so the answer starts over
  // rather than appending lines from one query onto lines from another
  useEffect(() => {
    generation.current += 1;
    cursor.current = null;
    pinned.current = true;
    setLines([]);
    setMissed(0);
    setReady(false);
    setOpened(null);
    setError(null);

    return () => {
      generation.current += 1;
    };
  }, [token, lambda, level, client, held]);

  const unreadable = meta.readable === false;

  useEffect(() => {
    // a log kept elsewhere has nothing new to tell, however often it is asked
    if (unreadable) {
      return;
    }

    if (cursor.current === null || following) {
      load();
    }

    if (!following) {
      return;
    }

    const timer = window.setInterval(load, EVERY);

    return () => window.clearInterval(timer);
  }, [load, following, unreadable]);

  // following means the newest line is the one on screen; it stops as soon as
  // somebody scrolls up to read something, and resumes when they come back
  useEffect(() => {
    const box = view.current;

    if (box == null || !pinned.current) {
      return;
    }

    box.scrollTop = box.scrollHeight;
  }, [lines]);

  const shown = useMemo(() => filterAndFold(lines, find, fold), [lines, find, fold]);
  const hasPlace = useMemo(() => lines.some((l) => l.place != null), [lines]);

  const only = useCallback(
    (key: 'lambda' | 'client', to: string) => {
      setParams(
        (was) => {
          const next = new URLSearchParams(was);

          if (to === '') {
            next.delete(key);
          } else {
            next.set(key, to);
          }

          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const filterLambda = useCallback((to: string) => only('lambda', to), [only]);
  const filterClient = useCallback((to: string) => only('client', to), [only]);
  const toggleOpened = useCallback((seq: number) => setOpened((was) => (was === seq ? null : seq)), []);

  function choose(to: string) {
    setParams(
      (was) => {
        const next = new URLSearchParams(was);

        next.set('level', to);

        return next;
      },
      { replace: true },
    );
  }

  function save() {
    const name = `lambda-log-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.txt`;

    download(name, new TextEncoder().encode(formatLogText(shown)));
  }

  if (unreadable) {
    return (
      <Section title="Log" hint="What the server says, how requests are answered and what the lambdas print - sent elsewhere.">
        <div className="space-y-4">
          <Notice tone="info" title="This installation's log is kept elsewhere" to="/admin/integrations" action="Where it goes">
            {meta.keeper ? <>Its log integration, <strong className="font-medium">{meta.keeper}</strong>, takes</> : 'Its log integration takes'} every request, everything the
            server says and everything the lambdas print, and cannot hand them back here: read the log where it is kept. Owners and their
            agents are told the same - the editor shows them no log either.
          </Notice>

          {meta.previous !== null && <PreviousRunNotice previous={meta.previous} kept={false} />}
        </div>
      </Section>
    );
  }

  return (
    <Section
      title="Log"
      hint={
        <>
          {meta.capacity !== null
            ? `The last ${meta.capacity.toLocaleString()} lines of this run, held in memory and lost on a restart.`
            : `Read from ${meta.keeper ?? 'the log'}.`}
          {meta.capturing
            ? ' What a lambda prints while it is serving a request is filed under it.'
            : ' What lambdas print is not being kept on this installation.'}
          {meta.addresses ? '' : ' Caller addresses are not being recorded.'}
        </>
      }
      pills={<Pills label="Level" value={level} onChange={choose} options={LEVELS} />}
      actions={
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setFollowing((was) => !was)}
            className="btn-ghost"
            title={following ? 'Stop following the tail' : 'Follow the tail again'}
          >
            {following ? <IconStop className="h-4 w-4" /> : <IconPlay className="h-4 w-4" />}
            {following ? 'Following' : 'Paused'}
          </button>

          <button type="button" onClick={save} className="btn-ghost" disabled={shown.length === 0} title="Save what is on screen">
            <IconDownload className="h-4 w-4" />
            Save
          </button>

          {meta.listsCallers && (
            <button
              type="button"
              onClick={() => setShowCallers((was) => !was)}
              className={`btn-ghost ${showCallers ? 'bg-accent-500/10 dark:bg-accent-400/10' : ''}`}
              title="Everyone the log still holds something about, and where from"
              aria-pressed={showCallers}
            >
              <IconGlobe className="h-4 w-4" />
              Callers
            </button>
          )}

          <button
            type="button"
            onClick={() => setFold((was) => !was)}
            className={`btn-ghost ${fold ? 'bg-accent-500/10 dark:bg-accent-400/10' : ''}`}
            title={
              fold
                ? 'Showing one row per distinct line, with how many there were'
                : 'Collapse lines that are the same — same request, same caller, same answer'
            }
            aria-pressed={fold}
          >
            <IconLayers className="h-4 w-4" />
            {fold ? 'Folded' : 'Fold repeats'}
          </button>

          <button
            type="button"
            onClick={() => {
              setLines([]);
              setMissed(0);
            }}
            className="btn-ghost"
            title="Empty the view. The server keeps its own ring either way."
          >
            <IconTrash className="h-4 w-4" />
            Clear
          </button>
        </div>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            only('lambda', typed.trim());
          }}
          className="flex items-center gap-2"
        >
          <input
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            placeholder="A lambda's public key"
            aria-label="Only this lambda"
            className="field w-56 font-mono text-sm"
          />
          <button type="submit" className="btn-ghost px-3">
            Only this
          </button>
        </form>

        {lambda !== '' && (
          <button
            type="button"
            onClick={() => only('lambda', '')}
            className="chip border border-accent-500/40 text-accent-500 dark:border-accent-400/40 dark:text-accent-400"
            title="Show everything again"
          >
            {lambda} ✕
          </button>
        )}

        {client !== '' && (
          <button
            type="button"
            onClick={() => only('client', '')}
            className="chip border border-accent-500/40 font-mono text-accent-500 dark:border-accent-400/40 dark:text-accent-400"
            title="Show every caller again"
          >
            from {client} ✕
          </button>
        )}

        <div className="ml-auto flex items-center gap-2">
          <Pills
            label="How many lines to hold"
            value={held}
            onChange={setHeld}
            options={WINDOWS.map((size) => ({
              value: size,
              label: size >= 1000 ? `${size / 1000}k` : String(size),
              title: `Hold and ask for ${size.toLocaleString()} lines`,
            }))}
          />

          <input
            value={find}
            onChange={(event) => setFind(event.target.value)}
            placeholder="Find — !word excludes"
            aria-label="Find. Bare words must appear, a word after an exclamation mark must not, quotes keep a phrase together."
            title={
              'Bare words must all appear.\n' +
              '!word excludes it.\n' +
              '"two words" keeps the phrase together.\n' +
              'Matches the text, the source, the lambda, the caller, its country\n' +
              'and the protocol — so ipv6 keeps only those, PT keeps one country,\n' +
              'and !ipv4 drops the rest.'
            }
            className="field w-64 text-sm"
          />
        </div>
      </div>

      {meta.previous !== null && <PreviousRunNotice previous={meta.previous} kept={meta.capacity !== null} className="mt-4" />}

      {showCallers && meta.listsCallers && <CallersTable callers={callers} onSelect={filterClient} />}

      {missed > 0 && (
        <p className="mt-3 text-xs text-amber-700 dark:text-amber-300">
          {missed.toLocaleString()} {missed === 1 ? 'line' : 'lines'} went past before this page read them
          {meta.capacity !== null ? ` — the server holds ${meta.capacity.toLocaleString()} and no more.` : '.'}
        </p>
      )}

      {error !== null && <p className="mt-3 text-sm text-red-500">{error}</p>}

      <div
        ref={view}
        onScroll={(event) => {
          const box = event.currentTarget;

          // a few pixels of slack: a list that is one subpixel short of the
          // bottom is, to the person reading it, at the bottom
          pinned.current = box.scrollHeight - box.scrollTop - box.clientHeight < 24;
        }}
        className="surface mt-3 h-[60vh] overflow-auto font-mono text-xs leading-relaxed"
      >
        {!ready ? (
          <div className="flex items-center gap-2 p-4 text-sm text-slate-500">
            <IconSpinner /> Reading the log…
          </div>
        ) : shown.length === 0 ? (
          <div className="p-4 text-sm text-slate-500">
            {lines.length === 0
              ? 'Nothing has been said at this level yet.'
              : 'Nothing loaded matches that.'}
          </div>
        ) : (
          shown.map((line) => (
            <LogRow
              key={line.seq}
              line={line}
              open={opened === line.seq}
              onToggle={toggleOpened}
              onFilterLambda={filterLambda}
              onFilterClient={filterClient}
            />
          ))
        )}
      </div>

      <p className="mt-2 text-xs text-slate-500">
        {shown.length.toLocaleString()} {fold ? 'distinct of' : 'of'} {lines.length.toLocaleString()} loaded, holding{' '}
        {held.toLocaleString()}
        {following ? ' · following' : ' · paused'}
        {meta.capacity !== null && ' · what the server itself says is also on the container’s stdout, which is what survives a restart'}
      </p>

      {hasPlace && (
        <p className="mt-1 text-xs text-slate-500">
          Places are where an address range is <em>registered or estimated</em>, not where anybody is — a VPN, a
          phone on a roaming network and a cloud region all read as somewhere they are not. Country from the
          regional registries; town and network by{' '}
          <a href="https://db-ip.com" target="_blank" rel="noreferrer" className="underline hover:text-accent-500">
            DB-IP
          </a>{' '}
          under CC BY 4.0.
        </p>
      )}
    </Section>
  );
}

/**
 * That the run before this one did not stop but ended, and what it was doing
 * when it was last seen.
 */
function PreviousRunNotice({ previous, kept, className = '' }: { previous: PreviousRun; kept: boolean; className?: string }) {
  return (
    <div className={`border border-amber-500/40 bg-amber-500/5 px-4 py-3 text-sm ${className}`}>
      <p className="font-medium text-amber-700 dark:text-amber-300">The run before this one did not stop, it ended.</p>
      <p className="mt-1 text-slate-600 dark:text-slate-400">
        It had been up {Math.round(previous.minutes).toLocaleString()} minutes and was last seen at{' '}
        {new Date(previous.lastSeen).toLocaleString()} holding{' '}
        {Math.round(previous.workingSet / 1024 / 1024).toLocaleString()} MB with{' '}
        {previous.sockets.toLocaleString()} socket{previous.sockets === 1 ? '' : 's'} open, after{' '}
        {previous.requests.toLocaleString()} request{previous.requests === 1 ? '' : 's'}.{' '}
        {previous.signalled
          ? 'It had been asked to stop and did not finish doing so.'
          : 'Nothing asked it to stop.'}
      </p>
      {previous.fault != null && (
        <p className="mt-1 font-mono text-xs text-red-600 dark:text-red-400">{previous.fault}</p>
      )}
      {kept && (
        <p className="mt-1 text-xs text-slate-500">
          None of the lines below are from that run — the log is held in memory. The container’s stdout has what the server said.
        </p>
      )}
    </div>
  );
}
