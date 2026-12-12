import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Aplikacja AI za darmo, z hostingiem',
  title: 'Stwórz aplikację z AI w kilka minut.',
  titleAccent: 'Cała reszta jest już wbudowana.',
  intro:
    'Opisz aplikację naszemu agentowi AI albo podłącz Claude Code, Codex lub Cursor. W kilka minut będzie online – z darmowym hostingiem i linkiem do udostępnienia, a także z własną bazą danych, historią wersji, analityką i obsługą własnej domeny.',
  build: 'Stwórz aplikację',
  ownAgent: 'Użyj własnego agenta',
  free: 'Wypróbuj za darmo – bez rejestracji i bez karty kredytowej.',
  heroAlt: 'Klub tenisowy prosi o stronę do rezerwacji kortów, a agent potwierdza, że jest już online, podając link do jej otwarcia i link do edytora do zachowania',
  example: 'Wszystkie zrzuty ekranu na tej stronie pokazują tę samą przykładową aplikację: stronę rezerwacji kortów w klubie tenisowym.',
  stats: {
    live: 'Na żywo z tej instancji',
    note: 'Wszystkie aplikacje na jednym serwerze GenHTTP',
    apps: 'Hostowane aplikacje',
    appsSub: 'na tej instancji',
    requests: 'Żądania dziennie',
    requestsSub: 'typowy ruch dzienny',
    memory: 'Zajęta pamięć',
    memorySub: 'łączny RAM procesu',
    cpu: 'Użycie CPU',
    cpuSub: 'na wszystkich rdzeniach',
  },

  contents: 'Na tej stronie',

  makeTitle: 'Twórz i zmieniaj prostym językiem',
  makeText: 'Opisz, czego potrzebujesz, i proś o zmiany, kiedy tylko zechcesz. Nigdy nie musisz pisać ani czytać kodu.',

  behindTitle: 'Baza danych, historia wersji i analityka dla każdej aplikacji',
  behindText:
    'Wszystko, czego potrzebujesz do działania prawdziwej aplikacji, jest wbudowane i proste w zarządzaniu – nawet jeśli nie czytasz kodu.',

  yoursTitle: 'Pełna kontrola, kiedy jej potrzebujesz',
  yoursText: 'Stworzone także dla programistów i każdego, kto chce mieć swoją aplikację w pełni na własność.',

  features: {
    build: {
      name: 'Budowanie',
      title: 'Opisz i udostępnij',
      text: 'Powiedz naszemu agentowi, czego potrzebujesz, albo użyj Claude Code, Codex lub Cursor. W kilka minut twoja aplikacja działa pod własnym linkiem – bez konfigurowania serwera, bazy danych czy konta.',
      points: ['Skorzystaj z naszego wbudowanego agenta lub podłącz własnego przez MCP', 'Gotowy link do udostępnienia w kilka minut', 'Darmowy start bez rejestracji'],
      alt: 'Strona rezerwacji kortów pokazująca cztery korty w podziale na godziny z oznaczonymi rezerwacjami',
    },
    change: {
      name: 'Zmień',
      title: 'Pytaj i zlecaj zmiany',
      text: 'Twoje aplikacje zostają na liście na stronie budowania, każda z własnym czatem. Pytaj o odwiedzających, przesłane wpisy lub błędy albo opisz, co chcesz zmienić. Możesz też przekazać link do edytora własnemu agentowi.',
      points: ['Pytaj o odwiedzających, wpisy i błędy', 'Udostępniaj działające zmiany automatycznie lub najpierw sprawdź je jako szkic', 'Kod nie wchodzi w drogę, chyba że zechcesz do niego zajrzeć'],
      alt: 'Strona budowania z pytaniem o tygodniowe rezerwacje kortów, odpowiedzią agenta oraz szkicem gotowym do wypróbowania',
    },
    drafts: {
      name: 'Szkice',
      title: 'Przetestuj zmiany na podglądzie, zanim zobaczą je inni',
      text: 'Większe aktualizacje zaczynają się od szkicu: osobnego podglądu aplikacji działającego na kopii twoich wpisów. Możesz testować bez obaw o prawdziwe dane, a potem udostępnić zmianę jednym kliknięciem.',
      points: ['Osobny link podglądu do testów i zbierania uwag', 'Dane testowe skopiowane z twoich bieżących wpisów', 'Udostępnij, gdy będzie gotowe, albo odrzuć'],
      alt: 'Podgląd szkicu strony rezerwacji kortów pokazujący lekcje trenera na fioletowo na danych testowych',
    },
    history: {
      name: 'Historia',
      title: 'Każda zmiana zapisana, z powrotem jednym kliknięciem',
      text: 'Każda aktualizacja tworzy nową wersję z czytelnym opisem tego, co się zmieniło. Jeśli coś pójdzie nie tak, jednym kliknięciem wrócisz do wcześniejszej wersji pod tym samym linkiem – ze wszystkimi wpisami na miejscu.',
      points: ['Czytelne podsumowanie zgłoszonych próśb i wprowadzonych zmian', 'Powrót do dowolnej wcześniejszej wersji jednym kliknięciem', 'Wpisy pozostają wspólne między wersjami, więc nic nie ginie'],
      alt: 'Historia aplikacji z listą wersji po kolei, z najnowszą oznaczoną jako online',
    },
    about: {
      name: 'O aplikacji',
      title: 'Wbudowana dokumentacja zawsze na bieżąco',
      text: 'Przy każdej aktualizacji agent zapisuje, co robi twoja aplikacja, kto z niej korzysta i dlaczego działa w określony sposób. Możesz to przeczytać prostym językiem, a kolejne aktualizacje opierają się na tym kontekście zamiast zgadywać.',
      points: ['Opis działania aplikacji prostym językiem', 'Kluczowe decyzje projektowe zapisane na potrzeby przyszłych zmian', 'Notatki z testów przechowywane przy każdej wersji'],
      alt: 'Widok „O aplikacji” opisujący prostym językiem aplikację do rezerwacji kortów, jej użytkowników i funkcje',
    },
    records: {
      name: 'Wpisy',
      title: 'Wbudowana baza danych i przechowywanie plików',
      text: 'Rezerwacje, zapisy i wyniki trafiają do własnej bazy danych aplikacji i pozostają bezpieczne przy każdej aktualizacji. Każdą tabelę możesz przeglądać bezpośrednio w edytorze, obok plików zapisywanych przez aplikację.',
      points: ['Własna baza danych dla każdej aplikacji, która jej potrzebuje', 'Przeglądanie tabel bezpośrednio w edytorze', 'Zapisane pliki wyświetlane tuż obok twoich wpisów'],
      alt: 'Widok „Wpisy” pokazujący rezerwacje i członków uporządkowanych tabela po tabeli',
    },
    keys: {
      name: 'Klucze i hasła',
      title: 'Klucze i hasła pozostają prywatne',
      text: 'Gdy aplikacja potrzebuje hasła lub klucza do zewnętrznej usługi, agent prosi o niego tylko po nazwie. Wartość podajesz w edytorze, gdzie zostaje zaszyfrowana i nigdy więcej nie jest pokazywana. Odczytać może ją wyłącznie twoja aplikacja.',
      points: ['Agent nigdy nie widzi twoich wartości', 'Szyfrowane podczas zapisu i nigdy więcej nie wyświetlane', 'Zmiana lub aktualizacja wartości w dowolnym momencie'],
      alt: 'Widok „Klucze i hasła” pokazujący skonfigurowane hasło recepcji z ukrytą wartością',
    },
    analytics: {
      name: 'Analityka',
      title: 'Statystyki odwiedzin z poszanowaniem prywatności, bez ciasteczek',
      text: 'Włącz analitykę, żeby sprawdzać liczbę odwiedzających, odsłony, źródła wizyt oraz typy urządzeń. Wszystko jest zliczane po stronie serwera, bez ciasteczek i bez skryptów śledzących.',
      points: ['Odwiedzający, odsłony i źródła wizyt', 'Bez ciasteczek i bez śledzenia użytkowników', 'Wyłączona, dopóki jej nie włączysz'],
      alt: 'Wykres w sekcji „Analityka” pokazujący dzienną liczbę odwiedzających z ostatnich 30 dni',
    },
    domain: {
      name: 'Domena',
      title: 'Użyj własnej domeny',
      text: 'Każda aplikacja zaczyna pod udostępnionym linkiem. Gdy zechcesz ją rozwinąć, przenieś ją na własną domenę, zachowując tę samą aplikację, edytor i wpisy. Wejścia na stary link przekierują się automatycznie.',
      points: ['Dostępne dla organizacji non-profit na zapytanie oraz dla firm po uzgodnieniu warunków', 'Zachowujesz tę samą aplikację, edytor i wpisy', 'Stare linki przekierowują automatycznie'],
      alt: 'Adres aplikacji zmieniany z linku w domenie genhttp.run na własną domenę klubu tenisowego',
    },
    code: {
      name: 'Kod i Git',
      title: 'Przeglądaj, klonuj lub eksportuj kod w dowolnym momencie',
      text: 'Przełącz edytor na pełny widok, aby przeglądać kod, logi i metryki każdej wersji. Sklonuj repozytorium przez Git i wypchnij zmiany albo pobierz samodzielny projekt .NET, który uruchomisz w dowolnym miejscu.',
      points: ['Porównywanie plików między wersjami', 'Praca z Git: commity na main tworzą wersje, a gałęzie tworzą szkice', 'Pobranie samodzielnego projektu wraz z bazą danych'],
      alt: 'Pełny widok edytora prezentujący pliki aplikacji oraz jej kod źródłowy',
    },
    publish: {
      name: 'Galeria i kod źródłowy',
      title: 'Zaprezentuj swoją aplikację lub opublikuj jej kod',
      text: 'Dodaj aplikację do galerii, aby inni mogli ją wypróbować, albo opublikuj jej kod na licencji open source, żeby każdy mógł go przeglądać, dać gwiazdkę i pobrać. Twoje wpisy, pliki i klucze nigdy nie są dołączane.',
      points: ['Prezentacja w galerii ze zrzutem ekranu i opisem', 'Publikacja kodu na licencji MIT lub innej licencji open source', 'Wpisy, klucze i dane o odwiedzających zawsze pozostają prywatne'],
      alt: 'Widok opublikowanego kodu aplikacji do rezerwacji kortów z plikami, dokumentacją, wersjami i licencją MIT',
    },
  },

  draftBadge: 'Szkic',
  domainOwn: 'Produkcja',
  domainSubject: 'Zapytanie o własną domenę',
  domainAsk: 'Zapytaj o domenę',
  zoom: 'Powiększ',
  close: 'Zamknij',

  closeTitle: 'Wypróbuj za darmo.',
  closeAccent: 'Rejestracja nie jest potrzebna.',
  closeBuild: 'Stwórz aplikację',
  closeShip: 'Opublikuj swoją aplikację',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda jest open source. Korzystaj z niej tutaj lub {selfHosting('uruchom ją na własnym serwerze')}. Kod znajduje się na{' '}
      {github('GitHubie')}.
    </>
  ),
};
