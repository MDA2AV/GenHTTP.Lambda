import type { DatabaseColumn } from '@genhttp-lambda/kit/api';
import { useEditorT } from '../../i18n';

/** The columns of a table: what each is called, what it holds, and what is asked of it. */
export function Structure({ columns }: { columns: DatabaseColumn[] }) {
  const said = useEditorT().data.database;

  return (
    <ul className="surface grid gap-x-6 gap-y-1.5 p-3 text-[13px] sm:grid-cols-2 xl:grid-cols-3">
      {columns.map((column) => (
        <li key={column.name} className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <span className="truncate font-mono font-medium">{column.name}</span>
          <span className="font-mono text-xs uppercase text-slate-500">{column.type || said.untyped}</span>
          {column.primaryKey && <span className="text-[11px] text-amber-600 dark:text-amber-400">{said.primaryKey}</span>}
          {column.notNull && !column.primaryKey && <span className="text-[11px] text-slate-500">{said.required}</span>}
          {column.default != null && <span className="truncate text-[11px] text-slate-500">{said.defaultsTo(column.default)}</span>}
        </li>
      ))}
    </ul>
  );
}
