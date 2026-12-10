import type { DatabaseColumn, DatabaseValue } from '@genhttp-lambda/kit/api';
import { Dialog } from '@genhttp-lambda/kit/components/Dialog';
import { useEditorT } from '../../i18n';
import { Whole } from './values';

/**
 * One row opened whole: each column beside its value in full - since a row
 * of ten columns does not fit a phone, and a long text does not fit a cell.
 * The full view names each column's type as well.
 */
export function RowDialog({ table, number, columns, row, simple, onClose }: {
  table: string;
  /** Which row of the table it is in the order shown, counted from one. */
  number: number;
  columns: DatabaseColumn[];
  row: DatabaseValue[];
  simple: boolean;
  onClose: () => void;
}) {
  const said = useEditorT().data.database;

  return (
    <Dialog
      title={simple ? table : `${table} · ${said.row(number)}`}
      open
      onClose={onClose}
      wide
      footer={
        <button type="button" onClick={onClose} className="btn-ghost">
          {said.close}
        </button>
      }
    >
      <dl className="divide-y divide-slate-100 dark:divide-ink-800">
        {columns.map((column, index) => (
          <div key={column.name} className="grid gap-1 py-2.5 sm:grid-cols-[10rem,minmax(0,1fr)] sm:gap-4">
            <dt className="min-w-0">
              <span className={`block truncate text-[13px] font-medium ${simple ? '' : 'font-mono'}`} title={column.name}>{column.name}</span>
              {!simple && column.type && <span className="text-[11px] uppercase tracking-wide text-slate-400">{column.type}</span>}
            </dt>
            <dd className="min-w-0">
              <Whole value={row[index]} friendly={simple} />
            </dd>
          </div>
        ))}
      </dl>
    </Dialog>
  );
}
