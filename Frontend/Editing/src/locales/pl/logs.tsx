import type { EditorMessages } from '../en';
import { counted } from '@genhttp-lambda/kit/locales/pl/plural';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Nie udało się załadować logów.',
  hint: (capturing, memory) =>
    'Strumień żądań, wyjścia konsoli i błędów na żywo.' +
    (capturing ? '' : ' Przechwytywanie wyjścia konsoli jest w tej instalacji wyłączone, więc wyświetlane są tylko żądania i błędy.') +
    (memory ? ' Przechowywane we wspólnym buforze kołowym w pamięci obejmującym ostatnie minuty lub godziny; bufor jest czyszczony po restarcie serwera.' : '') +
    ' Adresy IP odwiedzających są ukryte.',
  featureHint: (capturing, memory) =>
    'Strumień żądań, wyjścia konsoli i błędów z podglądu tego szkicu na żywo.' +
    (capturing ? '' : ' Przechwytywanie wyjścia konsoli jest w tej instalacji wyłączone, więc wyświetlane są tylko żądania i błędy.') +
    ' Jest oddzielony od logów działającej aplikacji.' +
    (memory ? ' Przechowywany w pamięci, obejmuje ostatnie minuty lub godziny.' : ''),
  elsewhere:
    'Ta instalacja przekazuje logi do zewnętrznej usługi logowania, więc nie są one tutaj widoczne. Przetestuj aplikację bezpośrednio lub poproś operatora serwisu o szczegóły błędów.',
  nothingPreview: 'Brak wpisów w logach. Otwórz podgląd szkicu, aby zobaczyć pojawiające się tu żądania.',
  search: 'Szukaj',
  searchLabel: 'Szukaj w logach',
  resume: 'Wznów aktualizacje na żywo',
  pause: 'Wstrzymaj aktualizacje na żywo',
  paused: 'Wstrzymane',
  live: 'Na żywo',
  show: 'Filtruj',
  all: 'Wszystkie',
  requests: 'Żądania',
  output: 'Wyjście',
  problems: 'Błędy',
  reading: 'Ładowanie logów…',
  noProblems: 'Brak ostatnich błędów w logach.',
  nothing: 'Brak wpisów w logach. Otwórz adres swojej lambdy, aby zobaczyć pojawiające się tu żądania.',
  noMatch: 'Brak pasujących wpisów w logach.',
  identical: (count) => counted(count, 'identyczny wpis', 'identyczne wpisy', 'identycznych wpisów'),
  at: (domain) => `, pod adresem ${domain}`,
  from: (country) => `, kraj: ${country}`,
};
