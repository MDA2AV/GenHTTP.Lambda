import { memo } from 'react';

import type { LogEntry } from '@genhttp-lambda/kit/api';

import { LEVEL_SHORT, LEVEL_TINT, brief, clientHop, clock, family } from './logQuery';

/**
 * One line in the operator's log.
 *
 * The row itself is a plain container rather than a button so the lambda key,
 * the caller address and the detail toggle sit beside each other as native
 * buttons without nesting interactive controls, and the line's text can be
 * selected and copied directly.
 */
export const LogRow = memo(function LogRow({
  line,
  open,
  onToggle,
  onFilterLambda,
  onFilterClient,
}: {
  line: LogEntry;
  open: boolean;
  onToggle: (seq: number) => void;
  onFilterLambda: (lambda: string) => void;
  onFilterClient: (client: string) => void;
}) {
  const detailId = line.detail != null ? `log-detail-${line.seq}` : undefined;
  const protocol = family(line.client);

  return (
    <div
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 26px' }}
      className="border-b border-grey-300/40 px-3 py-1 last:border-0 hover:bg-slate-50 dark:border-ink-800/60 dark:hover:bg-ink-850"
    >
      <div className="flex w-full items-baseline gap-2 text-left">
        <span className="shrink-0 text-grey-500 dark:text-grey-600">{clock(line.at)}</span>

        {line.repeats > 1 && (
          <span
            className="shrink-0 rounded-sm bg-slate-200 px-1 text-[10px] font-semibold tabular-nums text-slate-700 dark:bg-ink-800 dark:text-grey-300"
            title="How many identical lines this one stands for"
          >
            ×{line.repeats.toLocaleString()}
          </span>
        )}

        <span className={`w-8 shrink-0 font-semibold ${LEVEL_TINT[line.level] ?? ''}`}>
          {LEVEL_SHORT[line.level] ?? line.level}
        </span>

        {line.lambda != null && (
          <button
            type="button"
            onClick={() => onFilterLambda(line.lambda!)}
            className="shrink-0 text-left text-accent-500 hover:underline dark:text-accent-400"
            title="Only this lambda"
          >
            {line.lambda}
          </button>
        )}

        <span className="shrink-0 text-grey-500 dark:text-grey-600">{line.source}</span>

        {/* a request line names its domain in its text already */}
        {line.domain != null && line.source !== 'Requests' && (
          <span className="shrink-0 text-grey-500 dark:text-grey-600" title="Served at the lambda's own domain">
            {line.domain}
          </span>
        )}

        {line.client != null && (
          <span className="flex shrink-0 items-baseline gap-1">
            <span
              className={`w-5 shrink-0 text-[10px] font-semibold ${
                protocol === 'v6'
                  ? 'text-violet-600 dark:text-violet-400'
                  : 'text-teal-700 dark:text-teal-400'
              }`}
              title={protocol === 'v6' ? 'Arrived over IPv6' : 'Arrived over IPv4'}
            >
              {protocol}
            </span>

            {/*
              * Where the range is registered. Held to two characters
              * whether or not there is an answer, so the addresses
              * beside it stay in one column.
              */}
            <span
              className="w-[2ch] shrink-0 text-grey-500 dark:text-grey-600"
              title={
                line.country
                  ? `Registered in ${line.country} — where the address range is allocated, not necessarily where the caller is`
                  : 'No registry entry for this address'
              }
            >
              {line.country ?? ''}
            </span>

            {/*
              * Fixed width, because the two families are different
              * lengths - an address can be fifteen characters or
              * thirty-nine - and a column that resizes to whichever
              * turned up makes the text beside it jump about. The
              * whole of it is on the title.
              */}
            <button
              type="button"
              onClick={() => onFilterClient(clientHop(line.client!))}
              title={[line.client, line.place, line.agent].filter(Boolean).join('\n')}
              className="w-[17ch] shrink-0 truncate text-left text-grey-500 hover:text-accent-500 hover:underline dark:text-grey-600 dark:hover:text-accent-400"
            >
              {brief(line.client)}
            </button>
          </span>
        )}

        <span className="whitespace-pre-wrap break-all text-slate-800 dark:text-grey-200">{line.text}</span>

        {line.place != null && (
          <span className="hidden shrink-0 truncate text-grey-500 xl:inline xl:max-w-[26ch] dark:text-grey-600" title={line.place}>
            {line.place}
          </span>
        )}

        {line.detail != null && (
          <button
            type="button"
            onClick={() => onToggle(line.seq)}
            aria-expanded={open}
            aria-controls={detailId}
            aria-label={open ? 'Hide details' : 'Show details'}
            title={open ? 'Hide details' : 'Show details'}
            className="ml-auto shrink-0 rounded px-1.5 text-grey-500 hover:bg-slate-200/70 hover:text-slate-800 dark:text-grey-500 dark:hover:bg-ink-800 dark:hover:text-grey-200"
          >
            {open ? '▾' : '▸'}
          </button>
        )}
      </div>

      {open && line.detail != null && (
        <pre
          id={detailId}
          className="mt-1 overflow-x-auto whitespace-pre bg-slate-50 p-2 text-[11px] text-slate-700 dark:bg-ink-950 dark:text-grey-400"
        >
          {line.detail}
        </pre>
      )}
    </div>
  );
});
