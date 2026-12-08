import type { SourceMessages } from '../en/source';
import { counted } from '@genhttp-lambda/kit/locales/pl/plural';

/** Teksty stron z opublikowanym kodem – /source i każdego projektu pod nim – po polsku. */
export const source: SourceMessages = {
  shell: {
    section: 'Open source',
    home: (platform) => `${platform} – strona główna`,
  },

  lambda: {
    label: 'Czym jest lambda?',
    text: (platform) =>
      `Aplikacja webowa hostowana na platformie ${platform}: opisz, czego potrzebujesz, agent AI napisze ją w C#, a w kilka minut będzie dostępna pod własnym adresem wraz z pełną historią wersji.`,
    build: 'Stwórz własną',
  },

  catalog: {
    eyebrow: 'Open source',
    title: 'Poznaj aplikacje open source',
    intro:
      'Aplikacje, których właściciele opublikowali kod źródłowy wraz z historią wersji, dokumentacją i testami. Przeglądaj kod online lub pobierz samodzielny projekt .NET.',
    searchLabel: 'Szukaj projektów',
    searchPlaceholder: 'Szukaj po nazwie lub opisie',
    orderLabel: 'Sortuj według',
    orders: {
      stars: 'Najwięcej gwiazdek',
      updated: 'Ostatnio zaktualizowane',
      published: 'Ostatnio opublikowane',
    },
    counted: (total) => counted(total, 'projekt', 'projekty', 'projektów'),
    failed: 'Nie udało się załadować projektów.',
    loadingMore: 'Ładowanie kolejnych…',
    showMore: 'Pokaż więcej',
    nothingTitle: 'Brak opublikowanych projektów',
    nothing: (tab) => (
      <>
        Udało ci się stworzyć coś, z czego inni mogą się uczyć? Otwórz edytor swojej aplikacji, przejdź do{' '}
        {tab('Open source')}, wybierz licencję i opublikuj jej kod tutaj.
      </>
    ),
    noMatchTitle: 'Brak pasujących projektów',
    noMatch: (query) => `Żaden opublikowany projekt nie pasuje do „${query}”.`,
    clear: 'Pokaż wszystkie projekty',
    yoursTitle: 'Opublikuj swój projekt',
    yours: (tab) => (
      <>
        Otwórz edytor swojej aplikacji i przejdź do {tab('Open source')} albo poproś swojego agenta o publikację.
        Publikować na wybranej licencji może tylko osoba posiadająca klucz edytora, a dane aplikacji (wpisy, pliki i
        sekrety) nigdy nie są dołączane.
      </>
    ),
    build: 'Stwórz aplikację',
    online: 'Online',
    offline: 'Offline',
    changed: (ago) => `zaktualizowano ${ago}`,
    stars: (count) => counted(count, 'gwiazdka', 'gwiazdki', 'gwiazdek'),
  },

  project: {
    loading: 'Ładowanie kodu źródłowego…',
    failed: 'Nie udało się załadować kodu źródłowego.',
    missingTitle: 'Nie znaleziono opublikowanego kodu źródłowego',
    missing: 'Właściciel mógł wycofać publikację albo pod tym adresem nie ma żadnej lambdy.',
    all: 'Wszystkie projekty',
    by: (name) => `autor: ${name}`,
    versions: (count) => counted(count, 'wersja', 'wersje', 'wersji'),
    onlineAt: (address) => <>Online pod adresem {address}</>,
    offline: 'Obecnie offline',
    openApp: 'Otwórz aplikację',
    opens: (address) => `Otwiera ${address} w nowej karcie`,
    published: (ago) => `Opublikowano ${ago}`,
    changed: (ago) => `Zaktualizowano ${ago}`,
    picture: (name) => `Zrzut ekranu aplikacji ${name}`,
    tabsLabel: 'Sekcje projektu',
    tabs: {
      code: 'Kod',
      docs: 'Dokumentacja',
      tests: 'Testy',
      changes: 'Zmiany',
    },
  },

  versions: {
    label: 'Wersja',
    choose: 'Zmień wersję',
    newest: 'najnowsza',
    online: 'online',
    older: (version, ago, newest) =>
      `Przeglądasz wersję ${version}, zapisaną ${ago}. Najnowsza to wersja ${newest}.`,
    toNewest: 'Zobacz najnowszą',
    noChange: 'Brak opisu zmian',
  },

  star: {
    star: 'Gwiazdka',
    add: 'Daj temu projektowi gwiazdkę',
    remove: 'Usuń gwiazdkę',
    count: (count) => counted(count, 'gwiazdka', 'gwiazdki', 'gwiazdek'),
    failed: 'Nie udało się zaktualizować gwiazdki.',
  },
  clone: {
    button: 'Kod',
    title: 'Sklonuj przez Git',
    what: (oldest, newest) =>
      oldest === newest
        ? `Zawiera bieżącą wersję na gałęzi main z tagiem v${newest}.`
        : `Zawiera wszystkie wersje na gałęzi main, oznaczone od v${oldest} do v${newest}, przy czym main wskazuje najnowszą.`,
    readOnly:
      'Repozytorium tylko do odczytu. Aby je rozwijać, utwórz własną lambdę i skopiuj te pliki (szczegóły w pliku AGENTS.md w repozytorium; sprawdź też licencję).',
  },

  download: {
    title: (version) => `Pobierz wersję ${version}`,
    what:
      'Samodzielny projekt .NET 10 z plikiem Dockerfile, dokumentacją, testami i licencją. Dane aplikacji (wpisy, zapisane pliki i sekrety) nigdy nie są dołączane.',
    zip: 'Pobierz ZIP',
    preparing: 'Przygotowywanie pobierania…',
    slow: 'Pierwsze pobranie danej wersji jest pakowane na żądanie i może potrwać chwilę.',
    failed: 'Nie udało się przygotować projektu do pobrania. Spróbuj ponownie.',
    run: 'Uruchom lokalnie',
    local: 'Z zainstalowanym .NET 10 SDK:',
    container: 'Lub w Dockerze:',
    agent: 'Możesz też otworzyć folder w swoim agencie kodującym i rozwijać projekt zgodnie z jego licencją.',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
  },

  tree: {
    label: 'Pliki',
    files: (count) => counted(count, 'plik', 'pliki', 'plików'),
    packing: 'Ładowanie plików wersji…',
    packingSlow: 'Przy pierwszym otwarciu wersja jest pakowana na żądanie, co w przypadku większych projektów może potrwać chwilę.',
    failed: 'Nie udało się załadować plików tej wersji.',
    legend: 'Kategorie plików',
    kinds: {
      code: 'Kod C# lambdy i pomocnicze pliki źródłowe',
      resource: 'Serwowane zasoby i migracje: strony, skrypty, style, obrazy oraz migracje bazy danych',
      docs: 'Opis produktu i decyzje projektowe',
      tests: 'Dokumentacja i skrypty testowe',
      platform: 'Lokalne moduły zastępcze platformy do samodzielnego uruchamiania',
      project: 'Punkt wejścia hosta, plik projektu, Dockerfile i licencja',
    },
    short: {
      code: 'Kod',
      resource: 'Zasoby',
      docs: 'Dokumentacja',
      tests: 'Testy',
      platform: 'Platforma',
      project: 'Projekt',
    },
  },

  file: {
    loading: 'Ładowanie…',
    failed: 'Nie udało się załadować tego pliku.',
    missing: (path) => `${path} nie istnieje w tej wersji.`,
    binary: 'Nie można wyświetlić pliku binarnego.',
    tooLarge: 'Ten plik jest za duży, aby go tutaj wyświetlić.',
    download: 'Pobierz',
    raw: 'Surowy',
    rawTitle: 'Otwórz surowy plik',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    lines: (count) => counted(count, 'linia', 'linie', 'linii'),
    plain: 'Podświetlanie składni wyłączone dla dużych plików.',
    line: (line) => `Linia ${line}`,
  },

  docs: {
    pages: 'Strony',
    product: 'Przegląd',
    decisions: 'Decyzje',
    loading: 'Ładowanie…',
    failed: 'Nie udało się załadować tej strony.',
    noneTitle: 'Brak dokumentacji w tej wersji',
    none: 'Dokumentacja znajduje się w folderze docs/ i wyjaśnia, co robi aplikacja, dla kogo jest przeznaczona oraz główne decyzje projektowe.',
  },

  tests: {
    files: 'Skrypty i dane',
    noneTitle: 'Brak informacji o testach w tej wersji',
    none: 'Instrukcje testowania znajdują się w pliku tests/README.md wraz ze skryptami testowymi.',
  },

  changes: {
    title: 'Historia wersji',
    intro: 'Zapisane wersje są niezmienne. Każdy wpis opisuje, co zmieniło się w danej wersji.',
    agent: 'Zbudowane przez agenta',
    online: 'online',
    browse: 'Przeglądaj kod',
    noChange: 'Bez notatki',
  },
};
