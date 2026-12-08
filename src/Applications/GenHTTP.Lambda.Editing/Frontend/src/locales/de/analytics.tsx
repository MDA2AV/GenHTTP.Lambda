import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Direkt von der Plattform erfasst – ohne Cookies, ohne zusätzlichen Code in Ihrer App und ohne Einwilligungsbanner.',
  loading: 'Besucherstatistiken werden geladen …',
  loadFailed: 'Die Besucherstatistiken konnten nicht geladen werden.',

  offTitle: 'Sehen Sie, wer Ihre App besucht',
  offText:
    'Erfassen Sie tägliche Besucher, beliebte Seiten, verweisende Websites, Länder und Geräte, sobald Sie die Analyse aktivieren.',
  offPrivate: 'Keine Cookies und kein Einwilligungsbanner nötig',
  offAddresses: 'Keine IP-Adressen gespeichert, nur Tageszahlen',
  offKept: (days, tier) =>
    days >= 365
      ? 'Voller 12-Monats-Verlauf gespeichert und einsehbar'
      : tier
        ? `12 Monate gespeichert: die letzten ${days} Tage sichtbar, mit ${tier} das volle Jahr`
        : `12 Monate gespeichert, die letzten ${days} Tage sichtbar`,
  switchOn: 'Analyse aktivieren',
  switchedOn: 'Die Analyse ist aktiviert. Die ersten Besuche erscheinen innerhalb weniger Minuten.',
  switchOnFailed: 'Die Analyse konnte nicht aktiviert werden.',
  demo: 'Für Demos werden keine Analysedaten erfasst. Erstellen Sie eine eigene Kopie, um Besuche zu zählen.',

  range: 'Zeitraum',
  days: (days) => (days >= 365 ? '12 Monate' : `${days} Tage`),
  premiumRange: (tier) => `${tier} schaltet bis zu 12 Monate frei`,

  visitors: 'Besucher',
  visitorsHint: 'Einzelne Personen, die eine Seite geöffnet haben – einmal pro Tag gezählt. Suchmaschinen und Bots sind ausgeschlossen.',
  views: 'Seitenaufrufe',
  viewsHint: 'Gesamtzahl der Seitenaufrufe.',
  bots: 'Bots einbeziehen',
  botsHint: 'Schließt Seitenaufrufe durch Suchmaschinen, KI-Crawler und automatisierte Programme ein. Bei den einzelnen Besuchern werden weiterhin nur Menschen gezählt.',
  withBots: 'inkl. Bots',
  hits: 'Requests',
  hitsHint: 'Alle von Ihrer App verarbeiteten Anfragen – einschließlich Seiten, Bildern und Skripten.',
  versus: (days) => `ggü. den ${days} Tagen zuvor`,
  noChange: 'keine Änderung',
  inDays: (days) => (days >= 365 ? 'in den letzten 12 Monaten' : `in den letzten ${days} Tagen`),

  perDay: {
    visitors: 'Besucher pro Tag',
    views: 'Seitenaufrufe pro Tag',
    hits: 'Requests pro Tag',
  },
  perWeek: {
    visitors: 'Besucher pro Woche',
    views: 'Seitenaufrufe pro Woche',
    hits: 'Requests pro Woche',
  },
  showValues: 'Tabelle anzeigen',
  showChart: 'Diagramm anzeigen',
  day: 'Tag',
  week: 'Woche ab',

  nobody: 'In diesem Zeitraum wurden keine Besuche erfasst.',
  nobodyYet: 'Seit dem Aktivieren der Analyse wurden noch keine Besuche erfasst. Neue Besuche erscheinen innerhalb weniger Minuten.',

  pages: 'Seiten',
  pagesHint: 'Die am häufigsten besuchten Seiten Ihrer App.',
  pagesHintBots: 'Die am häufigsten besuchten Seiten (einschließlich Bots).',
  requested: 'Am häufigsten angefragt',
  requestedHint: 'Die am häufigsten angefragten Pfade Ihrer App.',
  sources: 'Referrer',
  sourcesHint: 'Websites, die Besucher auf Ihre App weitergeleitet haben. Suchmaschinen übermitteln nur ihre Domain, keine Suchbegriffe.',
  direct: 'Direkt, Lesezeichen oder App',
  countries: 'Länder',
  countriesHint: 'Ungefähres Land anhand der Netzwerkregistrierung.',
  unknownCountry: 'Unbekannt',
  devices: 'Geräte',
  device: {
    desktop: 'Desktop',
    mobile: 'Smartphone',
    tablet: 'Tablet',
    bot: 'Bots',
    other: 'Andere',
  },
  browsers: 'Browser',
  systems: 'Betriebssysteme',
  crawlers: 'Suchmaschinen, KI und Bots',
  crawlersHint: 'Automatisierte Programme, die Ihre App aufgerufen haben. Google, Bing, OpenAI, Apple und Perplexity werden nur namentlich aufgeführt, wenn ihre veröffentlichten IP-Bereiche bestätigt wurden.',
  noCrawlers: 'In diesem Zeitraum gab es keine Besuche von Suchmaschinen, KI-Crawlern oder Bots.',
  confirmed: (name) => `Anhand der veröffentlichten Crawler-IP-Bereiche von ${name} bestätigt`,
  crawlerKinds: {
    'search-engine': 'Suchmaschinen',
    'ai-crawler': 'KI-Crawler',
    'social-preview': 'Link-Vorschauen in Chats und sozialen Netzwerken',
    advertising: 'Werbung',
    seo: 'SEO-Tools',
    monitoring: 'Verfügbarkeitsprüfung',
    'feed-reader': 'Feed-Reader',
    archiver: 'Web-Archive',
    academic: 'Forschungs-Crawler',
    scanner: 'Sicherheits-Scanner',
    'browser-automation': 'Automatisierte Browser',
    'http-library': 'Skripte und Bibliotheken',
    other: 'Andere Bots',
    unconfirmed: 'Unbestätigte Crawler-Angabe',
  },
  other: 'Sonstige',
  showAll: (count) => `Alle ${count} anzeigen`,
  showFewer: 'Weniger anzeigen',
  share: (part, whole) => `${part} von ${whole}`,
  none: 'Noch keine Daten.',

  moreKept: (since, tier) => `Erfassung seit ${since}. ${tier} schaltet den gesamten Verlauf bis zu 12 Monate frei.`,
  premiumAsk: (tier) => `Nach ${tier} fragen`,
  premiumSubject: (tier) => `Anfrage zu ${tier}`,
  premiumBody: (address) => `Guten Tag,\n\nich möchte den vollständigen Analyseverlauf für meine App freischalten: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1 ? 'Die Zahlen werden pro UTC-Tag zusammengefasst und jede Minute aktualisiert.' : `Die Zahlen werden pro UTC-Tag zusammengefasst und alle ${minutes} Minuten aktualisiert.`,
  updated: (time) => `Zuletzt aktualisiert um ${time}.`,
  since: (date) => `Erfassung seit ${date}.`,

  switchOff: 'Analyse deaktivieren',
  switchOffTitle: 'Analyse deaktivieren?',
  switchOffText: 'Die Erfassung endet sofort und alle gespeicherten Statistiken werden endgültig gelöscht. Dies lässt sich nicht rückgängig machen.',
  keep: 'Aktiviert lassen',
  switchOffConfirm: 'Deaktivieren und löschen',
  switchedOff: 'Die Analyse wurde deaktiviert und die erfassten Statistiken wurden gelöscht.',
  switchOffFailed: 'Die Analyse konnte nicht deaktiviert werden.',
};
