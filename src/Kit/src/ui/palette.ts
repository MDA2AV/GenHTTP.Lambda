/**
 * The colours the charts of the editor and the panel are drawn in, one
 * palette for both: a request that succeeded is the same blue on both pages.
 *
 * A colour is a step for each surface, light and dark, checked with the
 * palette validator against both - for colour blindness too - rather than
 * picked by eye. They are categories, not the installation's: an operator's
 * accent is not a series, and two of their colours could be told apart by
 * nobody. The one measure an owner's chart shows is the accent
 * (`--accent-chart`), and what is drawn over a series never rests on colour
 * alone - a legend or a table names each.
 */

/** A colour as a step for each surface. */
export type ChartColor = [light: string, dark: string];

/** The categorical order, in which a chart takes its series. */
export const CHART_COLORS = {
  blue: ['#1a73e8', '#4285f4'],
  orange: ['#e8710a', '#d56e0c'],
  purple: ['#9334e6', '#a142f4'],
  green: ['#188038', '#34a853'],
  /** What is left over, or nothing in particular. */
  grey: ['#5f6368', '#9aa0a6'],
  /** Reserved for what is wrong: a blocked lambda, a server error. */
  red: ['#c5221f', '#ea4335'],
} satisfies Record<string, ChartColor>;

/** What a chart's frame is drawn in: its labels, its grid, and the surface behind it. */
export function chartFrame(dark: boolean) {
  return dark
    ? { ink: '#9aa0a6', grid: '#3c4043', surface: '#292a2d' }
    : { ink: '#5f6368', grid: '#e8eaed', surface: '#ffffff' };
}
