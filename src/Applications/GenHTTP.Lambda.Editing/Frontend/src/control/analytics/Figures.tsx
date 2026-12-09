import type { LambdaAnalytics } from '@genhttp-lambda/kit/api';
import { IconArrowDown, IconArrowUp } from '@genhttp-lambda/kit/components/Icons';
import { count } from '@genhttp-lambda/kit/ui/format';
import { Sparkline } from '@genhttp-lambda/kit/ui/ui';
import { useEditorT } from '../../i18n';
import { Badge } from './Cards';
import type { Measure } from './counts';

/** The accent of the installation, which marks the measure the chart under the figures shows. */
const ACCENT = 'rgb(var(--accent-chart))';

/**
 * The three figures, each a tab for the chart below: its total over the
 * range, how it changed against the days before where those are shown, and
 * its days in small.
 */
export function Figures({ state, measure, onPick, bots }: {
  state: LambdaAnalytics;
  measure: Measure;
  onPick: (m: Measure) => void;
  bots: boolean;
}) {
  const said = useEditorT().analytics;

  const figures: { id: Measure; label: string; hint: string }[] = [
    { id: 'visitors', label: said.visitors, hint: said.visitorsHint },
    { id: 'views', label: said.views, hint: said.viewsHint },
    { id: 'hits', label: said.hits, hint: said.hitsHint },
  ];

  return (
    <div role="tablist" className="surface grid grid-cols-3 divide-x divide-slate-200 dark:divide-ink-800">
      {figures.map((figure) => {
        const active = figure.id === measure;
        const value = state.totals![figure.id];
        const before = state.previous?.[figure.id];

        return (
          <button
            key={figure.id}
            type="button"
            role="tab"
            aria-selected={active}
            title={figure.hint}
            onClick={() => onPick(figure.id)}
            className={`relative min-w-0 p-3 text-left transition-colors sm:p-5 ${active ? '' : 'hover:bg-slate-50 dark:hover:bg-ink-850/60'}`}
          >
            {/* the one picked is marked by a rule as well as by colour */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5"
              style={{ background: active ? ACCENT : 'transparent' }}
            />
            <div className={`flex flex-wrap items-center gap-x-1.5 text-[13px] ${active ? 'font-medium text-slate-900 dark:text-slate-100' : 'text-slate-500'}`}>
              {figure.label}
              {/* so a figure read on its own, or in a screenshot, says what it counts */}
              {figure.id === 'views' && bots && <Badge>{said.withBots}</Badge>}
            </div>
            <div className="mt-1 text-xl font-semibold tabular-nums tracking-tight sm:text-3xl">{count(value)}</div>
            <Change now={value} before={before} days={state.days} />
            <div className="mt-3 hidden sm:block">
              <Sparkline values={state.daily!.map((d) => d.totals[figure.id])} label={figure.label} />
            </div>
          </button>
        );
      })}
    </div>
  );
}

/**
 * How a figure changed against the same number of days before - with an
 * arrow and a word, never colour alone.
 */
function Change({ now, before, days }: { now: number; before: number | undefined; days: number }) {
  const said = useEditorT().analytics;

  if (before === undefined || before === 0) {
    return <div className="mt-1 hidden text-xs text-slate-500 sm:block">{said.inDays(days)}</div>;
  }

  const change = (now - before) / before;
  const shown = `${Math.abs(Math.round(change * 100))}%`;

  if (Math.round(change * 100) === 0) {
    return <div className="mt-1 text-xs text-slate-500">{said.noChange}<span className="hidden sm:inline"> · {said.versus(days)}</span></div>;
  }

  const up = change > 0;

  return (
    <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
      <span className={`inline-flex items-center gap-0.5 font-medium ${up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
        {up ? <IconArrowUp className="h-3 w-3" /> : <IconArrowDown className="h-3 w-3" />}
        {shown}
      </span>
      <span className="hidden sm:inline">{said.versus(days)}</span>
    </div>
  );
}
