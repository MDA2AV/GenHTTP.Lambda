/**
 * The analytics of a lambda: who visits it, from where, to which pages - in
 * both views, so in the words of the simple view.
 */
export const analytics = {
  /** Next to the section's title, on hover. */
  hint: 'Tracked directly by the platform with no cookies, no extra code in your app, and no consent banner needed.',
  loading: 'Loading visitor stats…',
  loadFailed: 'Could not load visitor stats.',

  /** The page shown while analytics are off. */
  offTitle: 'See who visits your app',
  offText:
    'Track daily visitors, popular pages, referring sites, countries, and devices from the moment you turn analytics on.',
  offPrivate: 'No cookies and no consent banner needed',
  offAddresses: 'No IP addresses stored, only daily totals',
  /** With the tier that shows more, as the installation calls it - "Production" by its own name - where there is one. */
  offKept: (days: number, tier: string | null) =>
    days >= 365
      ? 'Full 12-month history stored and visible'
      : tier
        ? `Stored for 12 months: view the last ${days} days, or the full year with ${tier}`
        : `Stored for 12 months, showing the last ${days} days`,
  switchOn: 'Enable analytics',
  switchedOn: 'Analytics enabled. The first visits will appear within a few minutes.',
  switchOnFailed: 'Could not enable analytics.',
  demo: 'Analytics aren’t recorded for demos. Create your own copy to track visitors.',

  range: 'Time range',
  days: (days: number) => (days >= 365 ? '12 months' : `${days} days`),
  /** On a range the tier does not show, on hover, with the tier that does - "Production" by its own name. */
  premiumRange: (tier: string) => `${tier} unlocks up to 12 months`,

  /** The figures at the top; each one picks what the chart below shows. */
  visitors: 'Visitors',
  visitorsHint: 'Unique people who opened a page, counted once per day. Search engines and bots are excluded.',
  views: 'Page views',
  viewsHint: 'Total number of times a page was opened.',
  /** The switch beside the time ranges: whether the page views count the pages bots opened as well. Off, they count people only. */
  bots: 'Include bots',
  botsHint: 'Include page views from search engines, AI crawlers, and automated tools. Unique visitors always count humans only.',
  /** Beside "Page views" at the top while bots are included. */
  withBots: 'incl. bots',
  hits: 'Requests',
  hitsHint: 'All requests handled by your app, including pages, images, and scripts.',
  /** Under a figure: how it changed against the days before the ones shown. */
  versus: (days: number) => `vs. previous ${days} days`,
  noChange: 'no change',
  /** Under a figure when there is nothing to compare with. */
  inDays: (days: number) => (days >= 365 ? 'in the last 12 months' : `in the last ${days} days`),

  /** Above the chart, for the figure picked. */
  perDay: {
    visitors: 'Visitors per day',
    views: 'Page views per day',
    hits: 'Requests per day',
  },
  perWeek: {
    visitors: 'Visitors per week',
    views: 'Page views per week',
    hits: 'Requests per week',
  },
  showValues: 'Show table',
  showChart: 'Show chart',
  day: 'Day',
  week: 'Week of',

  nobody: 'No visits recorded during this period.',
  nobodyYet: 'No visits recorded since analytics were enabled. New visits appear within a few minutes.',

  pages: 'Pages',
  pagesHint: 'Most visited pages in your app.',
  /** The same, while the bots are included. */
  pagesHintBots: 'Most visited pages (including bots).',
  requested: 'Most requested',
  requestedHint: 'Most requested paths handled by your app.',
  sources: 'Referrers',
  sourcesHint: 'Websites that sent visitors to your app. Search engines report only their domain, not search queries.',
  direct: 'Direct, bookmark, or app',
  countries: 'Countries',
  countriesHint: 'Approximate country based on network registration.',
  unknownCountry: 'Unknown',
  devices: 'Devices',
  device: {
    desktop: 'Desktop',
    mobile: 'Phone',
    tablet: 'Tablet',
    bot: 'Bots',
    other: 'Other',
  },
  browsers: 'Browsers',
  systems: 'Operating systems',
  crawlers: 'Search engines, AI, and bots',
  crawlersHint:
    'Automated tools that visited your app. Google, Bing, OpenAI, Apple, and Perplexity are listed by name only when verified against their published IP ranges.',
  noCrawlers: 'No search engines, AI crawlers, or bots visited during this period.',
  /** On hover, next to the name of a crawler that was confirmed. */
  confirmed: (name: string) => `Verified against ${name}’s published crawler IP ranges`,
  /** The kinds of programs that are counted without a name of their own. */
  crawlerKinds: {
    'search-engine': 'Search engines',
    'ai-crawler': 'AI crawlers',
    'social-preview': 'Chat and social link previews',
    advertising: 'Advertising',
    seo: 'SEO tools',
    monitoring: 'Uptime monitoring',
    'feed-reader': 'Feed readers',
    archiver: 'Web archives',
    academic: 'Research crawlers',
    scanner: 'Security scanners',
    'browser-automation': 'Automated browsers',
    'http-library': 'Scripts and libraries',
    other: 'Other bots',
    /** Programs that called themselves Google, Bing and so on, but did not come from their addresses. */
    unconfirmed: 'Unverified crawler claim',
  },
  /** What did not fit in a day's list, gathered in one row. */
  other: 'Other',
  showAll: (count: number) => `Show all ${count}`,
  showFewer: 'Show fewer',
  /** Next to a share in a list, on hover. */
  share: (part: string, whole: string) => `${part} of ${whole}`,
  none: 'No data yet.',

  /**
   * For an app that counted more than its tier shows, with the tier that shows
   * it - "Production" by its own name.
   */
  moreKept: (since: string, tier: string) => `Recording since ${since}. ${tier} unlocks the full history up to 12 months.`,
  premiumAsk: (tier: string) => `Ask about ${tier}`,
  premiumSubject: (tier: string) => `${tier} tier inquiry`,
  premiumBody: (address: string) => `Hello,\n\nI’d like to unlock full analytics history for my app: ${address}\n\n`,

  /** At the foot of the page. */
  footer: (minutes: number) =>
    minutes === 1 ? 'Counts are grouped by UTC day and updated every minute.' : `Counts are grouped by UTC day and updated every ${minutes} minutes.`,
  updated: (time: string) => `Last updated at ${time}.`,
  since: (date: string) => `Recording since ${date}.`,

  switchOff: 'Turn off analytics',
  switchOffTitle: 'Turn off analytics?',
  switchOffText: 'Tracking stops immediately and all recorded stats are permanently deleted. This cannot be undone.',
  keep: 'Keep enabled',
  switchOffConfirm: 'Turn off and delete',
  switchedOff: 'Analytics turned off and recorded stats deleted.',
  switchOffFailed: 'Could not turn off analytics.',
};
