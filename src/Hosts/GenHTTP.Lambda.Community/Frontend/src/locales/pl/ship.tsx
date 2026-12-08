import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Podłącz swojego agenta',
  title: 'Publikuj z agenta, którego już używasz',
  intro:
    'Podłącz Claude Code, Codex, Cursor lub dowolnego agenta obsługującego MCP do tej instalacji. Twój agent może budować aplikacje, testować zmiany w szkicach, wdrażać aktualizacje i czytać logi – a każda aplikacja dostaje własny adres URL i bazę danych.',
  stepsTitle: 'Trzy kroki do opublikowania aplikacji',
  step: (n) => `Krok ${n}`,
  steps: [
    {
      title: 'Podłącz raz',
      body: 'Dodaj do swojego agenta adres serwera MCP tej instalacji. Nie potrzeba klucza API: każda aplikacja jest chroniona własnym kluczem edytora.',
    },
    {
      title: 'Poproś o zbudowanie lub publikację',
      body: 'Opisz nową aplikację albo poproś agenta o opublikowanie istniejącego projektu. Napisze kod, sprawdzi kompilację i udostępni aplikację.',
    },
    {
      title: 'Zapisz link do edytora',
      body: 'Otrzymujesz publiczny adres URL aplikacji oraz prywatny link do edytora. Adres aplikacji przekaż użytkownikom, a link do edytora zachowaj do przyszłych aktualizacji.',
    },
  ],
  sayLike: 'Następnie wypróbuj na przykład',
  asks: ['Zbuduj księgę gości ze stroną do zatwierdzania nowych wpisów.', 'Opublikuj tę aplikację tutaj i wyślij mi link.'],
  noAgent: 'Nie masz własnego agenta? Użyj agenta budującego',

  questionsTitle: 'Warto wiedzieć',
  questions: (create) => [
    [
      'Jakie agenty mogą się połączyć?',
      'Każdy agent obsługujący zdalne serwery MCP przez HTTP, w tym Claude Code, Claude, Codex, Cursor i VS Code.',
    ],
    [
      'Jak później zaktualizować aplikację?',
      'Przekaż agentowi link do edytora aplikacji przy kolejnej zmianie albo otwórz go w edytorze, aby zobaczyć wersje, kod, wpisy i logi. Zmiany możesz przetestować w szkicu z danymi testowymi przed ich udostępnieniem.',
    ],
    [
      'Czy mogę pracować nad aplikacją z użyciem Gita?',
      'Tak. Każda aplikacja to repozytorium Git: sklonuj je z edytora, wypchnij commity do main, aby utworzyć nowe wersje, albo wypchnij gałąź, aby utworzyć szkic z własnym podglądem.',
    ],
    [
      'Gdzie trafiają klucze API i hasła?',
      'Nigdy do kodu. Twój agent deklaruje nazwy potrzebnych sekretów, a ty wpisujesz ich wartości w edytorze. Wartości są przechowywane w postaci zaszyfrowanej i nikt nie może ich odczytać – nawet agent.',
    ],
    [
      'Czy mogę napisać aplikację bez agenta?',
      <>Tak. Możesz {create('napisać kod samodzielnie')}, zaczynając od jednego z dem. Każda aplikacja to handler GenHTTP w C# kompilowany bezpośrednio na tym serwerze.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Zbuduj formularz wniosku urlopowego ze stroną akceptacji dla przełożonego.',
        'Opublikuj tę aplikację tutaj i wyślij mi link.',
      ],
    },
  },
};
