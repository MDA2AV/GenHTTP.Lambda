import { useState, type ReactNode } from 'react';

import { count } from './format';
import { chartFrame } from './palette';
import { columnPath, niceCeiling, useWidth } from './plot';
import { useShared } from './words';

/** One interval of a column chart. */
export interface Column {
  key: string;
  value: number;
  /** What the interval is called on hover and in the table: "Mon, 3 Mar", "Week of 3 Mar". */
  label: string;
  /** What it is called under the axis, where it is one of the few named there: "3 Mar". */
  tick: string;
}

/**
 * A count over time, a column an interval. Columns rather than a line: each
 * counts what happened in its interval rather than a reading at an instant.
 * The values are a table one click away, the newest first.
 *
 * Drawn at the width it is given, so its labels stay the size of text on a
 * phone. One measure, in the installation's accent unless a colour is given.
 */
export function Columns({ title, unit, columns, empty, dark, format = count, color = 'rgb(var(--accent-chart))' }: {
  /** What the columns count, over the chart and over the values in the table. */
  title: string;
  /** What an interval is, over the first column of the table: a day, a week. */
  unit: string;
  columns: Column[];
  /** What is said where nothing was counted. */
  empty: ReactNode;
  dark: boolean;
  format?: (value: number) => string;
  color?: string;
}) {
  const words = useShared();
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const [frame, width] = useWidth(720);

  const total = columns.reduce((all, c) => all + c.value, 0);
  const nice = niceCeiling(Math.max(1, ...columns.map((c) => c.value)), true);

  const height = width < 480 ? 180 : 260;
  const pad = { top: 12, right: 8, bottom: 26, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / Math.max(1, columns.length);
  const gap = Math.min(4, Math.max(1, slot * 0.25));
  const barW = Math.max(1, slot - gap);
  const y = (v: number) => plotH - (v / nice) * plotH;

  const { ink, grid } = chartFrame(dark);

  // the first, the last, and a few between - never one under every column
  const every = Math.max(1, Math.ceil(columns.length / (width < 480 ? 3 : 6)));
  const last = columns.length - 1;

  return (
    <figure className="surface p-4">
      <div className="flex items-start justify-between gap-4">
        <figcaption className="text-sm font-medium">{title}</figcaption>
        <button type="button" onClick={() => setTable((open) => !open)} className="shrink-0 text-xs text-accent-500 hover:underline dark:text-accent-400">
          {table ? words.chart.showChart : words.chart.showValues}
        </button>
      </div>

      {total === 0 ? (
        <p className="py-14 text-center text-sm text-slate-500">{empty}</p>
      ) : table ? (
        <div className="mt-3 max-h-72 overflow-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-white text-slate-500 dark:bg-ink-900">
              <tr>
                <th className="py-1 pr-3 font-medium">{unit}</th>
                <th className="py-1 text-right font-medium">{title}</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {[...columns].reverse().map((c) => (
                <tr key={c.key} className="border-t border-slate-200 dark:border-ink-800">
                  <td className="py-1 pr-3 text-slate-500">{c.label}</td>
                  <td className="py-1 text-right">{format(c.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div ref={frame} className="relative mt-3">
          {hover !== null && (
            <div
              className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap border border-slate-200 bg-white px-2.5 py-1.5 text-xs shadow-md dark:border-ink-800 dark:bg-ink-900"
              style={{ left: `${((pad.left + slot * hover + slot / 2) / width) * 100}%` }}
            >
              <div className="text-slate-500">{columns[hover].label}</div>
              <div className="font-semibold tabular-nums">{format(columns[hover].value)}</div>
            </div>
          )}

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full"
            role="img"
            aria-label={`${title}: ${format(total)}`}
            onMouseLeave={() => setHover(null)}
            onMouseMove={(event) => {
              const box = event.currentTarget.getBoundingClientRect();
              const at = ((event.clientX - box.left) / box.width) * width - pad.left;
              setHover(Math.min(last, Math.max(0, Math.floor(at / slot))));
            }}
          >
            <g transform={`translate(${pad.left},${pad.top})`}>
              {[0, nice / 2, nice].map((tick) => (
                <g key={tick}>
                  <line x1={0} x2={plotW} y1={y(tick)} y2={y(tick)} stroke={grid} strokeWidth={1} />
                  <text x={-8} y={y(tick) + 4} textAnchor="end" fontSize={12} fill={ink}>{format(tick)}</text>
                </g>
              ))}

              {columns.map((c, i) => {
                const h = c.value > 0 ? Math.max(2, plotH - y(c.value)) : 0;

                return (
                  <g key={c.key}>
                    {/* the whole slot answers the pointer, not only the column */}
                    <rect x={i * slot} y={0} width={slot} height={plotH} fill="transparent" />
                    {h > 0 && (
                      <path
                        d={columnPath(i * slot + gap / 2, plotH - h, barW, h)}
                        style={{ fill: color }}
                        opacity={hover === null || hover === i ? 1 : 0.45}
                      />
                    )}
                  </g>
                );
              })}

              {columns.map((c, i) =>
                i === last || (i % every === 0 && last - i >= every / 2) ? (
                  <text
                    key={c.key}
                    x={i * slot + slot / 2}
                    y={plotH + 18}
                    fontSize={12}
                    fill={ink}
                    textAnchor={i === 0 ? 'start' : i === last ? 'end' : 'middle'}
                  >
                    {c.tick}
                  </text>
                ) : null)}
            </g>
          </svg>
        </div>
      )}
    </figure>
  );
}
