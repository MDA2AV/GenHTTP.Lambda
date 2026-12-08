import type { EditorMessages } from '../en';
import { counted } from '@genhttp-lambda/kit/locales/pl/plural';

export const summary: EditorMessages['summary'] = {
  reading: 'Wczytywanie przeglądu…',
  readDocs: 'Przeczytaj dokumentację',
  hint: (since, kept, retention, tier) =>
    `Ruch jest zliczany od ostatniego uruchomienia serwera (${since}). ` +
    (kept
      ? `Ta lambda pozostaje online, dopóki jest używana, i jest usuwana po ${retention === 1 ? '1 dniu' : `${retention} dniach`} bez odwiedzin i zmian.`
      : `Ta lambda działa w planie ${tier}, więc pozostaje online i zachowana niezależnie od aktywności.`),
  onlineFor: (duration, version) => (
    <>
      Online od {duration('jakiegoś czasu')}, serwuje wersję {version}.
    </>
  ),
  offline: 'Offline. Wdróż wersję, aby zacząć obsługiwać żądania.',
  nothing: 'Nie zapisano jeszcze kodu.',
  requestsToday: 'żądania dziś',
  lastHour: (count) => `${count} w ostatniej godzinie`,
  hourly: 'Żądania na godzinę (ostatnie 24 godziny)',
  failed: 'nieudane',
  failedTitle: (failed, rejected) =>
    `W ostatnich 24 godzinach: ${counted(failed, 'błąd serwera', 'błędy serwera', 'błędów serwera')}, nieznalezione lub odrzucone żądania: ${rejected}`,
  average: 'średni czas odpowiedzi',
  noneYet: 'brak',
  lastVisit: 'ostatnia wizyta',
  problems: 'Wykryto niedawne błędy',
  openLog: 'Otwórz logi',
  latest: 'Najnowsza wersja',
  allVersions: 'Wszystkie wersje',
  noDescription: 'Bez opisu',
  version: (version) => `Wersja ${version}`,
  notOnline: 'jeszcze nie online',
  wanted: 'Polecenie',
  noVersions: 'Jeszcze nie ma wersji.',
  inProgress: 'W toku',
  allFeatures: 'Wszystkie szkice',
  previewOnline: 'Podgląd działa',
  previewOffline: 'Podgląd jest offline',
  behind: 'nieaktualny',
  storage: 'Miejsce',
  versionAllowance: 'Kod i zasoby',
  data: 'Dane',
};
