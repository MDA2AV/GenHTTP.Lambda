import { useEffect, useState } from 'react';

import { ApiError, api, type DatabaseRows, type DatabaseTable } from '@genhttp-lambda/kit/api';
import { IconArrowDown, IconArrowUp, IconChevronLeft, IconChevronRight, IconKey, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useEditorT } from '../../i18n';
import type { Control } from '../context';
import { RowDialog } from './RowDialog';
import { Structure } from './Structure';
import { Cell } from './values';

/** How many rows one page shows: enough to read, few enough to be quick on a phone. */
const PAGE = 50;

/** How the rows are put in order: a column and which way, or the order they were written in. */
interface Sorting {
  order: string | null;
  descending: boolean;
}

/** Newest first, which is what somebody looking at what an app keeps wants first. */
const NEWEST: Sorting = { order: null, descending: true };

/** The rows of one table, a page at a time, with its columns and a way to open a row whole. */
export function TableView({ control, table, simple, refresh }: {
  control: Control;
  table: DatabaseTable;
  simple: boolean;
  /** Counts the reasons to read again. */
  refresh: number;
}) {
  const t = useEditorT();
  const said = t.data.database;
  const plain = t.data.simple;

  const [page, setPage] = useState<DatabaseRows | null>(null);
  const [offset, setOffset] = useState(0);
  const [sorting, setSorting] = useState<Sorting>(NEWEST);
  const [failure, setFailure] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [structure, setStructure] = useState(false);

  const feature = control.feature?.info.key;

  useEffect(() => {
    let alive = true;

    setBusy(true);

    api.database
      .rows(control.privateKey, table.name, { offset, limit: PAGE, order: sorting.order, descending: sorting.descending }, feature)
      .then((rows) => {
        if (alive) {
          setPage(rows);
          setFailure(null);
        }
      })
      .catch((error) => alive && setFailure(error instanceof ApiError ? error.message : said.readFailed))
      .finally(() => alive && setBusy(false));

    return () => {
      alive = false;
    };
  }, [control.privateKey, feature, table.name, offset, sorting, refresh, said]);

  // a heading sorts by its column, then the other way, then back to newest first
  const sortBy = (column: string) => {
    setOffset(0);
    setSorting((was) =>
      was.order !== column ? { order: column, descending: false } : !was.descending ? { order: column, descending: true } : NEWEST);
  };

  const columns = page?.columns ?? table.columns;
  const total = page?.total ?? table.rows ?? 0;
  const shown = page?.rows ?? [];

  return (
    <section className="min-w-0 space-y-3" aria-busy={busy}>
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <h3 className={`min-w-0 truncate text-[15px] font-medium ${simple ? '' : 'font-mono'}`}>{table.name}</h3>
        <span className="text-[13px] tabular-nums text-slate-500">{simple ? plain.records(total) : said.rows(total)}</span>
        {busy && <IconSpinner className="h-3.5 w-3.5 text-slate-400" />}
        <span className="ml-auto flex items-center gap-2">
          {!simple && (
            <button
              type="button"
              onClick={() => setStructure((was) => !was)}
              aria-expanded={structure}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                structure
                  ? 'border-accent-500 bg-accent-500/10 text-accent-700 dark:border-accent-400 dark:text-accent-400'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-ink-800 dark:text-slate-400'
              }`}
            >
              {said.columns} · {columns.length}
            </button>
          )}
          {sorting.order !== null && (
            <button type="button" onClick={() => { setOffset(0); setSorting(NEWEST); }} className="text-xs text-accent-500 hover:underline">
              {said.newestFirst}
            </button>
          )}
        </span>
      </header>

      {structure && !simple && <Structure columns={columns} />}

      {failure ? (
        <p className="surface p-4 text-sm text-red-500">{failure}</p>
      ) : page && shown.length === 0 ? (
        <p className="surface p-6 text-center text-sm text-slate-500">{said.noRows}</p>
      ) : (
        <div className="surface overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left dark:border-ink-800 dark:bg-ink-850">
                {columns.map((column) => {
                  const active = sorting.order === column.name;

                  return (
                    <th key={column.name} scope="col" className="whitespace-nowrap p-0 font-medium">
                      <button
                        type="button"
                        onClick={() => sortBy(column.name)}
                        title={said.sortBy(column.name)}
                        className={`flex w-full items-center gap-1 px-3 py-2 text-left ${
                          active ? 'text-accent-700 dark:text-accent-400' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        {column.primaryKey && !simple && <IconKey className="h-3 w-3 shrink-0 text-amber-500" />}
                        <span className={simple ? '' : 'font-mono'}>{column.name}</span>
                        {active && (sorting.descending ? <IconArrowDown className="h-3 w-3" /> : <IconArrowUp className="h-3 w-3" />)}
                      </button>
                    </th>
                  );
                })}
                <th scope="col" className="w-8 p-0"><span className="sr-only">{said.openRow}</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-ink-800">
              {shown.map((row, index) => (
                <tr
                  key={index}
                  onClick={() => setOpen(index)}
                  className="cursor-pointer align-top hover:bg-accent-500/5"
                >
                  {row.map((value, column) => (
                    <td key={column} className="max-w-[20rem] px-3 py-2">
                      <Cell value={value} friendly={simple} />
                    </td>
                  ))}
                  <td className="px-1 py-2 text-right">
                    <button
                      type="button"
                      onClick={(event) => { event.stopPropagation(); setOpen(index); }}
                      className="rounded-full p-0.5 text-slate-400 hover:text-accent-500"
                      aria-label={said.openRow}
                      title={said.openRow}
                    >
                      <IconChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {!page && (
                <tr>
                  <td colSpan={columns.length + 1} className="px-3 py-6 text-center text-slate-500">
                    <IconSpinner className="inline h-4 w-4" />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {page && total > PAGE && (
        <nav className="flex items-center justify-end gap-2 text-[13px] text-slate-500">
          <span className="tabular-nums">{said.page(offset + 1, Math.min(offset + shown.length, total), total)}</span>
          <button
            type="button"
            onClick={() => setOffset(Math.max(0, offset - PAGE))}
            disabled={offset === 0 || busy}
            className="rounded-full p-1 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-ink-850"
            aria-label={said.previous}
            title={said.previous}
          >
            <IconChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setOffset(offset + PAGE)}
            disabled={offset + PAGE >= total || busy}
            className="rounded-full p-1 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-ink-850"
            aria-label={said.next}
            title={said.next}
          >
            <IconChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}

      {open !== null && shown[open] && (
        <RowDialog table={table.name} number={offset + open + 1} columns={columns} row={shown[open]} simple={simple} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
