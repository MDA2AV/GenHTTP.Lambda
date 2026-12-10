import type { EditorMessages } from '../en';
import { counted } from '@genhttp-lambda/kit/locales/pl/plural';

export const stats: EditorMessages['stats'] = {
  readFailed: 'Nie udało się wczytać statystyk.',
  range: 'Zakres czasu',
  lastHour: 'Ostatnia godzina',
  lastDay: 'Ostatnie 24 godziny',
  hint: (since) =>
    `Zliczane w pamięci od ostatniego uruchomienia serwera (${since}). Po restarcie serwera liczniki się zerują.`,
  reading: 'Wczytywanie statystyk…',
  requests: 'żądania',
  websockets: (count) => `oraz ${counted(count, 'połączenie', 'połączenia', 'połączeń')} WebSocket`,
  failed: 'nieudane',
  serverErrors: (count) => counted(count, 'błąd serwera', 'błędy serwera', 'błędów serwera'),
  rejected: 'nieznalezione lub odrzucone',
  average: 'średni czas odpowiedzi',
  sent: (amount) => `przesłano ${amount}`,
  nobody: (hour) => (hour ? 'Brak żądań w ostatniej godzinie.' : 'Brak żądań w ostatnich 24 godzinach.'),
  requestsTitle: 'Żądania',
  per: (hour) => (hour ? 'Na minutę.' : 'Na 15 minut.'),
  answered: 'Udane',
  rejectedSeries: 'Nieznalezione lub odrzucone',
  failedSeries: 'Nieudane',
  timeTitle: 'Czas odpowiedzi',
  averagePer: (hour) => (hour ? 'Średnio na minutę.' : 'Średnio na 15 minut.'),
  averageSeries: 'Średnia',
  mostAsked: 'Najpopularniejsze ścieżki',
  path: 'Ścieżka',
  requestsColumn: 'Żądania',
  failedColumn: 'Nieudane',
  averageColumn: 'Średnia',
  since: 'Od uruchomienia serwera.',
};
