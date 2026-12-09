import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { count } from './format';
import { useShared } from './words';

/** One row of a ranked list. */
export interface Rank {
  key: string;
  label: ReactNode;
  value: number;
  /** Where the row leads. */
  to?: string;
  /** What the value is said as, where a count is not it - a size, say. */
  said?: string;
  /** A word beside the figure - its share of something. */
  aside?: string;
  /** What a pointer is told about the row: its share of the whole, say. */
  title?: string;
  /** What kind of thing the row is, before its name. */
  icon?: ReactNode;
  /** Drawn in red, for what is wrong. */
  bad?: boolean;
  /** Set apart, for what is not a value of its own - the visitors no site sent. */
  muted?: boolean;
  mono?: boolean;
}

/**
 * The largest parts first, each over a bar as long as its share of the
 * largest, on one baseline - so the list reads as a chart at a glance and as
 * numbers when read, and compares them more exactly than blocks laid end to
 * end. One hue: the rows are told apart by their names, not their colours.
 * A few at first, the rest a click away.
 *
 * The rows come in the order they are shown; whoever makes them sorts them.
 */
export function Ranked({ rows, empty, limit = 8, of, format = count }: {
  rows: Rank[];
  /** What is said where there is no row. */
  empty: ReactNode;
  /** How many are shown before the rest is asked for. */
  limit?: number;
  /** The whole the bars are measured against, where it is not the largest - every lambda, say. */
  of?: number;
  /** How a value is said, where a row does not say it itself. */
  format?: (value: number) => string;
}) {
  const words = useShared();
  const [all, setAll] = useState(false);

  if (rows.length === 0) {
    return <p className="py-6 text-center text-sm text-slate-500">{empty}</p>;
  }

  const largest = Math.max(1, of ?? 0, ...rows.map((r) => r.value));
  const shown = all ? rows : rows.slice(0, limit);

  return (
    <>
      <ul className="space-y-1">
        {shown.map((row) => (
          <li key={row.key} className="relative flex items-center gap-3 text-[13px]" title={row.title}>
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 rounded-r-sm ${row.bad ? 'bg-red-500/15' : 'bg-accent-500/10 dark:bg-accent-400/15'}`}
              style={{ width: `${(row.value / largest) * 100}%` }}
            />
            <span className={`relative flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 ${row.muted ? 'italic text-slate-500' : ''}`}>
              {row.icon}
              <span className={`truncate ${row.mono ? 'font-mono text-[12px]' : ''}`}>
                <Named to={row.to}>{row.label}</Named>
              </span>
            </span>
            {row.aside && <span className="relative shrink-0 text-xs tabular-nums text-slate-500">{row.aside}</span>}
            <span className="relative w-16 shrink-0 pr-1 text-right tabular-nums">{row.said ?? format(row.value)}</span>
          </li>
        ))}
      </ul>

      {rows.length > limit && (
        <button type="button" onClick={() => setAll((was) => !was)} className="mt-2 text-xs text-accent-500 hover:underline dark:text-accent-400">
          {all ? words.ranked.showFewer : words.ranked.showAll(rows.length)}
        </button>
      )}
    </>
  );
}

/** A name that leads somewhere where it has somewhere to lead. */
export function Named({ to, children }: { to?: string; children: ReactNode }) {
  return to ? (
    <Link to={to} className="text-ink-900 hover:text-accent-600 hover:underline dark:text-slate-200 dark:hover:text-accent-400">{children}</Link>
  ) : (
    <>{children}</>
  );
}
