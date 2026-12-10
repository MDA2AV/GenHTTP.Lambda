import type { LogCaller } from '@genhttp-lambda/kit/api';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';

import { clientHop } from './logQuery';

/**
 * Everyone the log still holds something about, over the whole ring rather
 * than over the lines on screen. Clicking an address narrows the log to it.
 */
export function CallersTable({
  callers,
  onSelect,
}: {
  callers: LogCaller[] | null;
  onSelect: (client: string) => void;
}) {
  return (
    <div className="surface mt-4 overflow-x-auto">
      <table className="w-full min-w-[46rem] text-left text-sm">
        <thead className="border-b border-grey-300 text-xs uppercase tracking-wide text-slate-500 dark:border-ink-800">
          <tr>
            <th className="px-3 py-2 font-medium">Caller</th>
            <th className="px-3 py-2 font-medium">Where</th>
            <th className="px-3 py-2 text-right font-medium">Requests</th>
            <th className="px-3 py-2 text-right font-medium">Failed</th>
            <th className="px-3 py-2 font-medium">First seen</th>
            <th className="px-3 py-2 font-medium">Last seen</th>
          </tr>
        </thead>
        <tbody>
          {callers === null ? (
            <tr>
              <td colSpan={6} className="px-3 py-3 text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <IconSpinner /> Loading callers…
                </span>
              </td>
            </tr>
          ) : callers.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-3 py-3 text-slate-500">
                No client IP addresses recorded in the log buffer yet.
              </td>
            </tr>
          ) : (
            callers.map((c) => (
              <tr key={c.client} className="border-b border-grey-300/40 last:border-0 dark:border-ink-800/60">
                <td className="px-3 py-1.5">
                  <button
                    type="button"
                    onClick={() => onSelect(clientHop(c.client))}
                    title={[c.client, c.agent].filter(Boolean).join('\n')}
                    className="font-mono text-xs text-accent-500 hover:underline dark:text-accent-400"
                  >
                    {c.client}
                  </button>
                </td>
                <td className="px-3 py-1.5 text-slate-600 dark:text-slate-400">
                  {c.place ?? c.country ?? <span className="text-slate-400">not known</span>}
                </td>
                <td className="px-3 py-1.5 text-right tabular-nums">{c.lines.toLocaleString()}</td>
                <td className={`px-3 py-1.5 text-right tabular-nums ${c.failed > 0 ? 'text-red-500' : 'text-slate-500'}`}>
                  {c.failed.toLocaleString()}
                </td>
                <td className="px-3 py-1.5 text-slate-500">{new Date(c.first).toLocaleTimeString()}</td>
                <td className="px-3 py-1.5 text-slate-500">{new Date(c.last).toLocaleTimeString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
