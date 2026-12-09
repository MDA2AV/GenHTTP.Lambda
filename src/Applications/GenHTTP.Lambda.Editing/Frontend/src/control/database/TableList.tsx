import type { DatabaseTable } from '@genhttp-lambda/kit/api';
import { IconHistory, IconTable } from '@genhttp-lambda/kit/components/Icons';
import { useEditorT } from '../../i18n';

/** The tables to pick from, with how much each holds. */
export function TableList({ tables, current, simple, onPick }: {
  tables: DatabaseTable[];
  current: string | null;
  simple: boolean;
  onPick: (name: string) => void;
}) {
  const t = useEditorT();
  const said = t.data.database;
  const plain = t.data.simple;

  return (
    <ul className="surface divide-y divide-slate-200 dark:divide-ink-800 lg:max-h-[40rem] lg:overflow-y-auto">
      {tables.map((table) => {
        const active = table.name === current;

        return (
          <li key={table.name}>
            <button
              type="button"
              onClick={() => onPick(table.name)}
              aria-current={active ? 'true' : undefined}
              title={table.migrations ? said.migrationsHint : table.name}
              className={`flex w-full items-center gap-2.5 border-l-2 px-3 py-2.5 text-left text-[13px] transition-colors ${
                active
                  ? 'border-accent-500 bg-accent-500/10 text-accent-700 dark:border-accent-400 dark:text-accent-400'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-ink-850'
              } ${table.migrations ? 'text-slate-500' : ''}`}
            >
              {table.migrations
                ? <IconHistory className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                : <IconTable className={`h-3.5 w-3.5 shrink-0 ${active ? '' : 'text-slate-400'}`} />}
              <span className="min-w-0 flex-1">
                <span className={`block truncate ${simple ? 'font-medium' : 'font-mono'}`}>{table.name}</span>
                {!simple && (table.kind === 'view' || table.migrations) && (
                  <span className="text-[11px] uppercase tracking-wide text-slate-400">{table.migrations ? said.migrations : said.view}</span>
                )}
              </span>
              <span className="shrink-0 text-xs tabular-nums text-slate-400">
                {table.rows == null ? '–' : simple ? plain.records(table.rows) : table.rows.toLocaleString()}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
