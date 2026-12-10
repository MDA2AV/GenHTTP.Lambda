import type { LambdaAnalytics } from '@genhttp-lambda/kit/api';
import { Columns, type Column } from '@genhttp-lambda/kit/ui/Columns';
import { useEditorT } from '../../i18n';
import type { Measure } from './counts';

/**
 * The measure picked, a column a day - or a week, over a year, where a
 * column a day would be thinner than the gap between two.
 */
export function Daily({ state, measure, dark, date }: {
  state: LambdaAnalytics;
  measure: Measure;
  dark: boolean;
  date: (day: string, options?: Intl.DateTimeFormatOptions) => string;
}) {
  const said = useEditorT().analytics;

  const days = state.daily ?? [];
  const weekly = state.days > 92;

  const columns: Column[] = [];

  if (weekly) {
    // whole weeks back from today, so the newest column is never a stub
    for (let end = days.length; end > 0; end -= 7) {
      const slice = days.slice(Math.max(0, end - 7), end);
      const start = slice[0].date;

      columns.unshift({ key: start, value: slice.reduce((total, d) => total + d.totals[measure], 0), label: `${said.week} ${date(start)}`, tick: date(start) });
    }
  } else {
    for (const day of days) {
      columns.push({ key: day.date, value: day.totals[measure], label: date(day.date, { weekday: 'short', day: 'numeric', month: 'short' }), tick: date(day.date) });
    }
  }

  return (
    <div className="mt-6">
      <Columns
        title={(weekly ? said.perWeek : said.perDay)[measure]}
        unit={weekly ? said.week : said.day}
        columns={columns}
        empty={state.earliest == null ? said.nobodyYet : said.nobody}
        dark={dark}
      />
    </div>
  );
}
