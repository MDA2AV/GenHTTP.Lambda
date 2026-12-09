import { useState } from 'react';

import type { ChartColor } from '@genhttp-lambda/kit/ui/palette';
import { Named } from '@genhttp-lambda/kit/ui/Ranked';
import { count, share } from './parts';

/*
 * The charts of the dashboards that only the panel draws: how a whole splits
 * (a segmented bar) and how much of it is used (a fill). The kit draws the
 * rest - a series over time (Chart), a count per interval (Columns), which
 * parts are the largest (Ranked) - in the colours of its palette
 * (CHART_COLORS), the same as the editor's.
 */

export interface Part {
  label: string;
  value: number;
  color: ChartColor;
  /** Where the part leads, the lambdas it counts say. */
  to?: string;
  /** A word on what the part is, under its name in the legend. */
  hint?: string;
}

/**
 * One whole, split into a handful of parts: a bar of blocks, each its share
 * printed where it fits, and a legend that names them with their figures.
 * The figures are a table one click away, for whoever cannot tell the
 * colours apart.
 */
export function Segments({ parts, dark, label, unit = (n) => count(n) }: {
  parts: Part[];
  dark: boolean;
  /** What the bar is, for whoever cannot see it. */
  label: string;
  /** How a value is said. */
  unit?: (value: number) => string;
}) {
  const [table, setTable] = useState(false);

  const whole = parts.reduce((sum, p) => sum + p.value, 0);
  const shown = parts.filter((p) => p.value > 0);

  if (whole === 0) {
    return <p className="py-3 text-[13px] text-slate-500">Nothing to count yet.</p>;
  }

  return (
    <div>
      <div
        role="img"
        aria-label={`${label}: ${shown.map((p) => `${p.label} ${unit(p.value)}, ${share(p.value, whole)}`).join('; ')}`}
        className="flex h-7 w-full gap-[2px]"
      >
        {shown.map((part) => {
          const width = (part.value / whole) * 100;

          return (
            <div
              key={part.label}
              title={`${part.label}: ${unit(part.value)} (${share(part.value, whole)})`}
              className="flex min-w-[3px] items-center overflow-hidden rounded px-2 text-[11px] font-medium"
              style={{ width: `${width}%`, backgroundColor: part.color[dark ? 1 : 0], color: ink(part.color[dark ? 1 : 0]) }}
            >
              {/* a share printed only where it fits, never cut */}
              {width >= 9 && <span className="whitespace-nowrap">{share(part.value, whole)}</span>}
            </div>
          );
        })}
      </div>

      {table ? (
        <table className="mt-3 w-full text-[13px]">
          <tbody className="divide-y divide-grey-300 dark:divide-ink-800">
            {parts.map((part) => (
              <tr key={part.label}>
                <td className="py-1.5">{part.label}</td>
                <td className="py-1.5 text-right tabular-nums">{unit(part.value)}</td>
                <td className="w-14 py-1.5 text-right tabular-nums text-slate-500">{share(part.value, whole)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
          {/* the parts that are there; the table lists the rest at nothing */}
          {shown.map((part) => (
            <li key={part.label} className="flex min-w-0 items-start gap-2">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: part.color[dark ? 1 : 0] }} />
              <span className="min-w-0">
                <Named to={part.to}>{part.label}</Named>
                <span className="ml-1.5 tabular-nums text-slate-500">{unit(part.value)}</span>
                {part.hint && <span className="block text-xs text-slate-500">{part.hint}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      <button type="button" onClick={() => setTable((was) => !was)} className="mt-2 text-xs text-accent-600 hover:underline dark:text-accent-400">
        {table ? 'Show the legend' : 'Show as a table'}
      </button>
    </div>
  );
}

/**
 * The ink for a label inside a fill: white on a dark one, near black on a
 * light one, by the fill's luminance - the same two in both themes.
 */
function ink(fill: string): string {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const channel = parseInt(fill.slice(at, at + 2), 16) / 255;

    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? '#202124' : '#ffffff';
}

/**
 * How much of a whole is used, as a bar that turns amber and then red as it
 * fills - for what runs out.
 */
export function Fill({ used, of, warn = 0.8, bad = 0.9, label }: { used: number; of: number; warn?: number; bad?: number; label: string }) {
  const part = of > 0 ? Math.min(1, used / of) : 0;
  const colour = part >= bad ? 'bg-red-500' : part >= warn ? 'bg-amber-500' : 'bg-accent-500 dark:bg-accent-400';

  return (
    <div className="h-1.5 w-full rounded-full bg-accent-500/15 dark:bg-accent-400/15" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={of} aria-valuenow={used}>
      <div className={`h-full rounded-full ${colour}`} style={{ width: `${Math.max(part > 0 ? 1 : 0, part * 100)}%` }} />
    </div>
  );
}
