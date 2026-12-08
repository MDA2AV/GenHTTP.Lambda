import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Rechtstreeks bijgehouden door het platform zonder cookies, zonder extra code in je app en zonder dat er een cookiemelding nodig is.',
  loading: 'Bezoekersstatistieken laden…',
  loadFailed: 'Kon bezoekersstatistieken niet laden.',

  offTitle: 'Zie wie je app bezoekt',
  offText:
    'Houd dagelijkse bezoekers, populaire pagina’s, verwijzende sites, landen en apparaten bij vanaf het moment dat je Analytics aanzet.',
  offPrivate: 'Geen cookies en geen cookiebanner nodig',
  offAddresses: 'Geen IP-adressen opgeslagen, alleen dagtotalen',
  offKept: (days, tier) =>
    days >= 365
      ? 'Volledige geschiedenis van 12 maanden bewaard en zichtbaar'
      : tier
        ? `12 maanden bewaard: bekijk de laatste ${days} dagen, of het hele jaar met ${tier}`
        : `12 maanden bewaard, met de laatste ${days} dagen zichtbaar`,
  switchOn: 'Analytics inschakelen',
  switchedOn: 'Analytics is ingeschakeld. De eerste bezoeken verschijnen binnen een paar minuten.',
  switchOnFailed: 'Analytics kon niet worden ingeschakeld.',
  demo: 'Voor demo’s wordt geen analytics bijgehouden. Maak een eigen kopie om bezoekers te meten.',

  range: 'Periode',
  days: (days) => (days >= 365 ? '12 maanden' : `${days} dagen`),
  premiumRange: (tier) => `${tier} biedt tot 12 maanden`,

  visitors: 'Bezoekers',
  visitorsHint: 'Unieke bezoekers die een pagina hebben geopend, één keer per dag geteld. Zoekmachines en bots tellen niet mee.',
  views: 'Paginaweergaven',
  viewsHint: 'Totaal aantal keren dat een pagina is geopend.',
  bots: 'Bots meetellen',
  botsHint: 'Tel ook paginaweergaven van zoekmachines, AI-crawlers en geautomatiseerde tools mee. Unieke bezoekers tellen altijd alleen mensen.',
  withBots: 'incl. bots',
  hits: 'Requests',
  hitsHint: 'Alle verzoeken die je app heeft afgehandeld, inclusief pagina’s, afbeeldingen en scripts.',
  versus: (days) => `t.o.v. vorige ${days} dagen`,
  noChange: 'geen verandering',
  inDays: (days) => (days >= 365 ? 'in de afgelopen 12 maanden' : `in de afgelopen ${days} dagen`),

  perDay: {
    visitors: 'Bezoekers per dag',
    views: 'Paginaweergaven per dag',
    hits: 'Requests per dag',
  },
  perWeek: {
    visitors: 'Bezoekers per week',
    views: 'Paginaweergaven per week',
    hits: 'Requests per week',
  },
  showValues: 'Tabel tonen',
  showChart: 'Grafiek tonen',
  day: 'Dag',
  week: 'Week van',

  nobody: 'Geen bezoeken gemeten in deze periode.',
  nobodyYet: 'Nog geen bezoeken gemeten sinds analytics is ingeschakeld. Nieuwe bezoeken verschijnen binnen een paar minuten.',

  pages: 'Pagina’s',
  pagesHint: 'Meest bezochte pagina’s in je app.',
  pagesHintBots: 'Meest bezochte pagina’s (inclusief bots).',
  requested: 'Meest opgevraagd',
  requestedHint: 'Meest opgevraagde paden die je app heeft afgehandeld.',
  sources: 'Verwijzers',
  sourcesHint: 'Websites die bezoekers naar je app hebben gestuurd. Zoekmachines geven alleen hun domein door, geen zoekopdrachten.',
  direct: 'Direct, bladwijzer of app',
  countries: 'Landen',
  countriesHint: 'Geschat land op basis van netwerkregistratie.',
  unknownCountry: 'Onbekend',
  devices: 'Apparaten',
  device: {
    desktop: 'Desktop',
    mobile: 'Telefoon',
    tablet: 'Tablet',
    bot: 'Bots',
    other: 'Overig',
  },
  browsers: 'Browsers',
  systems: 'Besturingssystemen',
  crawlers: 'Zoekmachines, AI en bots',
  crawlersHint: 'Geautomatiseerde tools die je app hebben bezocht. Google, Bing, OpenAI, Apple en Perplexity worden alleen bij naam genoemd als ze zijn geverifieerd via hun gepubliceerde IP-reeksen.',
  noCrawlers: 'In deze periode zijn er geen zoekmachines, AI-crawlers of bots langs geweest.',
  confirmed: (name) => `Geverifieerd via de gepubliceerde IP-reeksen voor crawlers van ${name}`,
  crawlerKinds: {
    'search-engine': 'Zoekmachines',
    'ai-crawler': 'AI-crawlers',
    'social-preview': 'Linkvoorbeelden in chats en sociale media',
    advertising: 'Advertenties',
    seo: 'SEO-tools',
    monitoring: 'Uptime-monitoring',
    'feed-reader': 'Feedreaders',
    archiver: 'Webarchieven',
    academic: 'Onderzoekscrawlers',
    scanner: 'Beveiligingsscanners',
    'browser-automation': 'Geautomatiseerde browsers',
    'http-library': 'Scripts en bibliotheken',
    other: 'Overige bots',
    unconfirmed: 'Niet-geverifieerde crawlerclaim',
  },
  other: 'Overige',
  showAll: (count) => `Alle ${count} tonen`,
  showFewer: 'Minder tonen',
  share: (part, whole) => `${part} van ${whole}`,
  none: 'Nog geen gegevens.',

  moreKept: (since, tier) => `Gemeten sinds ${since}. ${tier} biedt de volledige geschiedenis tot 12 maanden.`,
  premiumAsk: (tier) => `Vraag naar ${tier}`,
  premiumSubject: (tier) => `Aanvraag voor ${tier}`,
  premiumBody: (address) => `Hallo,\n\nIk wil graag toegang tot de volledige analyticsgeschiedenis voor mijn app: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1 ? 'Aantallen worden per UTC-dag gegroepeerd en elke minuut bijgewerkt.' : `Aantallen worden per UTC-dag gegroepeerd en elke ${minutes} minuten bijgewerkt.`,
  updated: (time) => `Laatst bijgewerkt om ${time}.`,
  since: (date) => `Gemeten sinds ${date}.`,

  switchOff: 'Analytics uitschakelen',
  switchOffTitle: 'Analytics uitschakelen?',
  switchOffText: 'De meting stopt direct en alle opgeslagen statistieken worden definitief verwijderd. Dit kan niet ongedaan worden gemaakt.',
  keep: 'Ingeschakeld houden',
  switchOffConfirm: 'Uitschakelen en verwijderen',
  switchedOff: 'Analytics is uitgeschakeld en de opgeslagen statistieken zijn verwijderd.',
  switchOffFailed: 'Analytics kon niet worden uitgeschakeld.',
};
