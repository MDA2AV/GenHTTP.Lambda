import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { ApiError, api, type DatabaseInfo, type DatabaseTable } from '@genhttp-lambda/kit/api';
import { IconAlert, IconDatabase, IconRefresh, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { bytes } from '@genhttp-lambda/kit/ui/format';
import { useEditorT } from '../../i18n';
import { useControl } from '../context';
import { HowTo } from './HowTo';
import { TableList } from './TableList';
import { TableView } from './TableView';

/**
 * The database of a lambda - or, opened on a draft, of its test data - as its
 * tables and what is in them.
 *
 * Read only, and said so: what is in a database is written by the lambda, and
 * a change to it is a change to the app, asked of the agent or made in the
 * code. So this is a place to look - which tables there are, what they hold,
 * one record in full - and it never offers to edit a cell.
 *
 * The tables sit beside the rows of the one that is open, as the files of the
 * workspace sit beside the file that is open. The newest rows come first, a
 * page at a time, and a column heading sorts by it. A row opens whole, since a
 * row of ten columns does not fit a phone and a long text does not fit a cell.
 *
 * The simple view gets the same thing in its own words: records, table by
 * table - without the types of the columns, the views, or the history Evolve
 * keeps of its migrations, none of which is anything the app keeps.
 */
export function DatabasePanel({ enabled, readOnly, generation, onChanged }: {
  /** Whether the lambda has its database switched on. */
  enabled: boolean;
  readOnly: boolean;
  /** Counts every change to the data, so what is shown is read again. */
  generation: number;
  onChanged: () => Promise<void>;
}) {
  const control = useControl();
  const t = useEditorT();
  const said = t.data.database;
  const plain = t.data.simple;
  const toast = useToast();
  const [params, setParams] = useSearchParams();

  const [info, setInfo] = useState<DatabaseInfo | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [reading, setReading] = useState(false);

  /** Counts the reloads somebody asked for, so the table that is open reads again too. */
  const [asked, setAsked] = useState(0);

  const feature = control.feature?.info.key;
  const simple = control.simple;

  const read = useCallback(async () => {
    setReading(true);

    try {
      setInfo(await api.database.get(control.privateKey, feature));
      setFailure(null);
    } catch (error) {
      setFailure(error instanceof ApiError ? error.message : t.data.readFailed);
    } finally {
      setReading(false);
    }
  }, [control.privateKey, feature, t]);

  useEffect(() => {
    read();
  }, [read, generation, enabled]);

  if (failure) {
    return <p className="text-sm text-red-500">{failure}</p>;
  }

  if (!info) {
    return (
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <IconSpinner /> {t.files.reading}
      </div>
    );
  }

  // switched off, the card above says so; what is left to say is that the
  // code would like it on
  if (!info.enabled) {
    // the simple view never shows code; it shows the kind only once it holds something
    if (simple) {
      return null;
    }

    if (!info.used && !feature) {
      return <HowTo />;
    }

    return (
      <div className="space-y-5">
        <div className={`surface flex flex-wrap items-center gap-x-4 gap-y-3 p-5 ${info.used ? 'border-amber-500/40 bg-amber-500/5' : ''}`}>
          {info.used
            ? <IconAlert className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            : <IconDatabase className="h-5 w-5 shrink-0 text-slate-400" />}
          <div className="min-w-0 flex-1">
            <p className="font-medium">{said.offTitle}</p>
            <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">{info.used ? said.offWanted : said.offText}</p>
          </div>
          {!readOnly && !feature && (
            <button
              type="button"
              className="btn-primary !px-4 !py-1.5 text-[13px]"
              onClick={async () => {
                try {
                  await api.enableData(control.privateKey, 'database');
                  toast(t.data.kinds.database.switchedOn, 'success');
                  await Promise.all([onChanged(), control.refresh()]);
                } catch (error) {
                  toast(error instanceof ApiError ? error.message : t.data.switchFailed, 'error');
                }
              }}
            >
              {said.switchOn}
            </button>
          )}
        </div>
        {!feature && <HowTo />}
      </div>
    );
  }

  // what the simple view calls records: the app's own tables, not its views
  // or the history of its migrations
  const tables = simple ? info.tables.filter((table) => table.kind === 'table' && !table.migrations) : ordered(info.tables);

  const wanted = params.get('table');
  const current = tables.find((table) => table.name === wanted) ?? tables[0] ?? null;

  const pick = (name: string) => {
    const next = new URLSearchParams(params);
    next.set('table', name);
    setParams(next, { replace: true });
  };

  const reload = async () => {
    setAsked((was) => was + 1);
    await read();
  };

  return (
    <div className="space-y-5">
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-3">
        {simple ? (
          // the title of the section names them; what is left to say is what they are
          <p className="min-w-0 max-w-2xl flex-1 text-[13px] text-slate-600 dark:text-slate-400">{plain.databaseText}</p>
        ) : (
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <IconDatabase className="h-4 w-4 text-slate-400" />
              {feature ? said.copyContents : said.contents}
            </h2>
            <span className="text-xs text-slate-500">{said.readOnly}</span>
          </div>
        )}
        <button type="button" onClick={reload} disabled={reading} className="btn-ghost !px-3 !py-1.5 text-[13px]" title={said.reload}>
          {reading ? <IconSpinner /> : <IconRefresh className="h-3.5 w-3.5" />}
          {said.reload}
        </button>
      </div>

      {tables.length === 0 ? (
        simple ? (
          <p className="surface p-6 text-center text-sm text-slate-500">{plain.noRecords}</p>
        ) : (
          <div className="surface flex flex-col items-center px-6 py-10 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-500/10 text-accent-500 dark:text-accent-400">
              <IconDatabase className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-medium">{said.empty}</h3>
            <p className="mt-1 max-w-md text-[13px] text-slate-500">{said.emptyText}</p>
          </div>
        )
      ) : (
        <div className="grid gap-5 lg:grid-cols-[15rem,minmax(0,1fr)]">
          <nav aria-label={simple ? plain.database : said.contents}>
            <TableList tables={tables} current={current?.name ?? null} simple={simple} onPick={pick} />
          </nav>

          {current ? (
            <TableView
              key={`${feature ?? ''}/${current.name}`}
              control={control}
              table={current}
              simple={simple}
              refresh={asked + generation}
            />
          ) : (
            <div className="surface flex min-h-[16rem] items-center justify-center p-6 text-sm text-slate-500">{said.pick}</div>
          )}
        </div>
      )}

      {!simple && (
        <p className="text-xs text-slate-500">
          {bytes(info.usedBytes)} / {bytes(info.quotaBytes)}
        </p>
      )}

      {!simple && !feature && <HowTo />}
    </div>
  );
}

/** Tables first and then views, each by name, and the history of the migrations last. */
function ordered(tables: DatabaseTable[]): DatabaseTable[] {
  const rank = (table: DatabaseTable) => (table.migrations ? 2 : table.kind === 'view' ? 1 : 0);

  return [...tables].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}
