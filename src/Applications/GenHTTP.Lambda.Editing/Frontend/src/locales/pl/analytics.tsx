import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Zliczane bezpośrednio przez platformę – bez plików cookie, bez dodatkowego kodu w aplikacji i bez konieczności wyświetlania banera zgody.',
  loading: 'Wczytuję statystyki odwiedzin…',
  loadFailed: 'Nie udało się wczytać statystyk odwiedzin.',

  offTitle: 'Zobacz, kto odwiedza twoją aplikację',
  offText:
    'Śledź dzienną liczbę odwiedzających, popularne strony, witryny odsyłające, kraje i urządzenia od momentu włączenia analityki.',
  offPrivate: 'Bez plików cookie i bez banera zgody',
  offAddresses: 'Bez zapisywania adresów IP – tylko dzienne sumy',
  offKept: (days, tier) =>
    days >= 365
      ? 'Pełna 12-miesięczna historia jest przechowywana i widoczna'
      : tier
        ? `Przechowywane przez 12 miesięcy: widzisz ostatnie ${days} dni lub cały rok w planie ${tier}`
        : `Przechowywane przez 12 miesięcy, pokazujemy ostatnie ${days} dni`,
  switchOn: 'Włącz analitykę',
  switchedOn: 'Analityka włączona. Pierwsze wizyty pojawią się w ciągu kilku minut.',
  switchOnFailed: 'Nie udało się włączyć analityki.',
  demo: 'W wersjach demo analityka nie jest rejestrowana. Utwórz własną kopię, aby śledzić odwiedzających.',

  range: 'Zakres czasu',
  days: (days) => (days >= 365 ? '12 miesięcy' : `${days} dni`),
  premiumRange: (tier) => `Plan ${tier} odblokowuje do 12 miesięcy`,

  visitors: 'Odwiedzający',
  visitorsHint: 'Unikalne osoby, które otworzyły stronę – każda liczona raz dziennie. Wyszukiwarki i boty są wykluczone.',
  views: 'Odsłony stron',
  viewsHint: 'Łączna liczba otwarć stron.',
  bots: 'Uwzględnij boty',
  botsHint: 'Uwzględniaj odsłony wyszukiwarek, robotów AI i narzędzi automatycznych. Unikalni odwiedzający to zawsze wyłącznie ludzie.',
  withBots: 'z botami',
  hits: 'Żądania',
  hitsHint: 'Wszystkie żądania obsłużone przez twoją aplikację, w tym strony, obrazy i skrypty.',
  versus: (days) => `względem poprzednich ${days} dni`,
  noChange: 'bez zmian',
  inDays: (days) => (days >= 365 ? 'w ostatnich 12 miesiącach' : `w ostatnich ${days} dniach`),

  perDay: {
    visitors: 'Odwiedzający dziennie',
    views: 'Odsłony stron dziennie',
    hits: 'Żądania dziennie',
  },
  perWeek: {
    visitors: 'Odwiedzający tygodniowo',
    views: 'Odsłony stron tygodniowo',
    hits: 'Żądania tygodniowo',
  },
  showValues: 'Pokaż tabelę',
  showChart: 'Pokaż wykres',
  day: 'Dzień',
  week: 'Tydzień od',

  nobody: 'Brak odnotowanych wizyt w tym okresie.',
  nobodyYet: 'Od włączenia analityki nie odnotowano jeszcze wizyt. Nowe wizyty pojawiają się w ciągu kilku minut.',

  pages: 'Strony',
  pagesHint: 'Najczęściej odwiedzane strony w twojej aplikacji.',
  pagesHintBots: 'Najczęściej odwiedzane strony (wraz z botami).',
  requested: 'Najczęściej żądane',
  requestedHint: 'Najczęściej wywoływane ścieżki obsługiwane przez twoją aplikację.',
  sources: 'Źródła odwiedzin',
  sourcesHint: 'Witryny, które skierowały odwiedzających do twojej aplikacji. Wyszukiwarki przekazują tylko swoją domenę, bez zapytań.',
  direct: 'Wejście bezpośrednie, zakładka lub aplikacja',
  countries: 'Kraje',
  countriesHint: 'Przybliżony kraj na podstawie rejestracji sieci.',
  unknownCountry: 'Nieznany',
  devices: 'Urządzenia',
  device: {
    desktop: 'Komputer',
    mobile: 'Telefon',
    tablet: 'Tablet',
    bot: 'Boty',
    other: 'Inne',
  },
  browsers: 'Przeglądarki',
  systems: 'Systemy operacyjne',
  crawlers: 'Wyszukiwarki, AI i boty',
  crawlersHint: 'Automatyczne narzędzia, które odwiedziły twoją aplikację. Google, Bing, OpenAI, Apple i Perplexity są wymieniane z nazwy tylko po weryfikacji z ich opublikowanymi zakresami IP.',
  noCrawlers: 'W tym okresie nie odnotowano wizyt wyszukiwarek, robotów AI ani innych botów.',
  confirmed: (name) => `Zweryfikowano z opublikowanymi zakresami IP dla ${name}`,
  crawlerKinds: {
    'search-engine': 'Wyszukiwarki',
    'ai-crawler': 'Roboty AI',
    'social-preview': 'Podglądy linków w czatach i mediach społecznościowych',
    advertising: 'Reklama',
    seo: 'Narzędzia SEO',
    monitoring: 'Monitoring dostępności',
    'feed-reader': 'Czytniki kanałów',
    archiver: 'Archiwa internetu',
    academic: 'Roboty badawcze',
    scanner: 'Skanery bezpieczeństwa',
    'browser-automation': 'Zautomatyzowane przeglądarki',
    'http-library': 'Skrypty i biblioteki',
    other: 'Inne boty',
    unconfirmed: 'Niezweryfikowany robot',
  },
  other: 'Inne',
  showAll: (count) => `Pokaż wszystkie (${count})`,
  showFewer: 'Pokaż mniej',
  share: (part, whole) => `${part} z ${whole}`,
  none: 'Brak danych.',

  moreKept: (since, tier) => `Rejestrowanie od ${since}. Plan ${tier} odblokowuje pełną historię do 12 miesięcy.`,
  premiumAsk: (tier) => `Zapytaj o plan ${tier}`,
  premiumSubject: (tier) => `Zapytanie o plan ${tier}`,
  premiumBody: (address) => `Dzień dobry,\n\nproszę o odblokowanie pełnej historii analityki dla mojej aplikacji: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1 ? 'Statystyki są grupowane według dni UTC i aktualizowane co minutę.' : `Statystyki są grupowane według dni UTC i aktualizowane co ${minutes} min.`,
  updated: (time) => `Ostatnia aktualizacja: ${time}.`,
  since: (date) => `Rejestrowanie od ${date}.`,

  switchOff: 'Wyłącz analitykę',
  switchOffTitle: 'Wyłączyć analitykę?',
  switchOffText: 'Zliczanie zostanie natychmiast zatrzymane, a wszystkie zebrane statystyki zostaną trwale usunięte. Tego nie można cofnąć.',
  keep: 'Pozostaw włączoną',
  switchOffConfirm: 'Wyłącz i usuń',
  switchedOff: 'Analityka została wyłączona, a zebrane statystyki usunięte.',
  switchOffFailed: 'Nie udało się wyłączyć analityki.',
};
