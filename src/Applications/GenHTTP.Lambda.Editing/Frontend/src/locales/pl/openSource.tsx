import type { EditorMessages } from '../en';
import { counted } from '@genhttp-lambda/kit/locales/pl/plural';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Ładowanie…',
  loadFailed: 'Nie udało się załadować statusu open source.',
  hint: (tool) => (
    <>
      Publikacja sprawia, że każda wersja kodu tej lambdy staje się publicznie dostępna do przeglądania, oznaczania
      gwiazdką i pobierania na wybranej przez ciebie licencji. Dane z działania aplikacji nigdy nie są dołączane.
      Opublikować lambdę lub cofnąć jej publikację może wyłącznie osoba z kluczem edytora (lub agent za pomocą {tool}).
    </>
  ),
  hintSimple:
    'Publikacja pozwala każdemu podejrzeć, jak zbudowana jest twoja aplikacja, i korzystać z niej na wybranej przez ciebie licencji. Dane twojej aplikacji pozostają prywatne, a publikację możesz cofnąć w dowolnym momencie.',
  open: 'Otwórz stronę open source',
  switch: 'Opublikuj kod źródłowy',
  publishedNow: (license) => `Opublikowano na licencji ${license}. Każdy może przeglądać i pobierać kod.`,
  off: 'Prywatne. Nikt nie zobaczy kodu, dopóki go nie opublikujesz.',
  keptStars: (stars) =>
    stars === 1
      ? 'Twoja 1 gwiazdka zostanie zachowana na wypadek ponownej publikacji.'
      : `Twoje gwiazdki (${stars}) zostaną zachowane na wypadek ponownej publikacji.`,
  published: 'Opublikowano. Kod źródłowy jest teraz publiczny.',
  saved: 'Zapisano.',
  saveFailed: 'Nie udało się opublikować kodu źródłowego.',
  withdrawn: 'Wycofano publikację. Publiczna strona z kodem źródłowym została usunięta.',
  withdrawFailed: 'Nie udało się wycofać publikacji kodu źródłowego.',
  whatTitle: 'Co jest publikowane',
  what: [
    'Kod twojej aplikacji, w tym wszystkie jego wcześniejsze stany',
    'Strony, style i obrazy serwowane przez aplikację',
    'Opis aplikacji i notatki o testach',
    'Krótka notatka do każdej zmiany',
  ],
  neverTitle: 'Co pozostaje prywatne',
  never: [
    'Wpisy, zapisane pliki oraz klucze i hasła',
    'Twoje oryginalne polecenia z czatu',
    'Statystyki odwiedzin i logi aktywności',
    'Twój link do edytora',
  ],
  careful:
    'Cały kod staje się publiczny, w tym jego wcześniejsze stany. Nigdy nie umieszczaj haseł ani kluczy API bezpośrednio w kodzie; przechowuj je w kluczach i hasłach, aby pozostały prywatne.',
  licenseLabel: 'Licencja',
  licenseHint:
    'Określa, jak inni mogą korzystać z twojego kodu. Najczęstszym wyborem jest MIT – pozwala na ponowne użycie pod warunkiem zachowania informacji o autorze.',
  readLicense: 'Przeczytaj treść licencji',
  authorLabel: 'Nazwa autora',
  optional: 'opcjonalnie',
  authorPlaceholder: (key) => `Autorzy aplikacji ${key}`,
  authorHint:
    'Twoje imię i nazwisko lub nazwa organizacji wyświetlane na stronie z kodem źródłowym i w pliku licencji. Jeśli zostawisz to pole puste, zostaną wskazani autorzy aplikacji.',
  publish: 'Opublikuj',
  save: 'Zapisz zmiany',
  allSaved: 'Wszystkie zmiany zapisane.',
  takeDown: 'Wycofaj publikację',
  confirm: 'Wycofać publikację kodu źródłowego?',
  confirmText:
    'Publiczna strona z kodem źródłowym i pliki do pobrania znikną od razu. Osoby, które już pobrały kod, mogą dalej z niego korzystać na warunkach jego licencji. Dotychczasowe gwiazdki zostaną zachowane na wypadek ponownej publikacji.',
  keep: 'Zostaw opublikowany',
  stars: (count) => counted(count, 'gwiazdka', 'gwiazdki', 'gwiazdek'),
  sidebar: 'Kod źródłowy',
};
