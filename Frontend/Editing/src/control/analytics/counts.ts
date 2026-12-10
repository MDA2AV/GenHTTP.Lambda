import type { AnalyticsTotals, AnalyticsValue, LambdaAnalytics } from '@genhttp-lambda/kit/api';

/** What the figures at the top count, each a tab for the chart under them. */
export type Measure = 'visitors' | 'views' | 'hits';

/**
 * The pages people opened: what the analytics are without the views of bots,
 * everywhere a view is counted - the totals, the days and every breakdown.
 */
export function withoutBots(state: LambdaAnalytics): LambdaAnalytics {
  const people = <T extends { views: number; botViews: number }>(counted: T): T => ({
    ...counted,
    views: Math.max(0, counted.views - (counted.botViews ?? 0)),
    botViews: 0,
  });

  const list = (values: AnalyticsValue[] | null) => values?.map(people) ?? null;

  return {
    ...state,
    totals: state.totals && people(state.totals),
    previous: state.previous && people(state.previous),
    daily: state.daily?.map((day) => ({ ...day, totals: people(day.totals) })) ?? null,
    pages: list(state.pages),
    referrers: list(state.referrers),
    countries: list(state.countries),
    devices: list(state.devices),
    browsers: list(state.browsers),
    systems: list(state.systems),
    crawlers: list(state.crawlers),
  };
}

export const sum = (values: AnalyticsValue[] | null, by: keyof Pick<AnalyticsTotals, 'views' | 'hits'>) =>
  (values ?? []).reduce((total, v) => total + v[by], 0);
