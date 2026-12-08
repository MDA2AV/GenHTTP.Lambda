import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Darmowy hosting aplikacji z vibe codingu',
  title: 'Z localhosta do działającego linku',
  intro:
    'Masz aplikację zbudowaną w Claude Code, Codex lub Cursor, która działa tylko lokalnie? Podłącz swojego agenta i powiedz mu, żeby ją tu opublikował. Po kilku minutach zacznie działać pod publicznym adresem URL, z własną bazą danych i aktualizacjami na żywo dla każdego odwiedzającego.',
  facts: ['Za darmo', 'Bez rejestracji', 'Bez karty kredytowej', 'Bez instalacji'],

  stepsTitle: 'Opublikuj aplikację webową w trzech krokach',
  step: (n) => `Krok ${n}`,
  steps: [
    {
      title: 'Podłącz agenta raz',
      body: 'Dodaj adres naszego zdalnego serwera MCP do Claude Code, Codex, Cursor lub dowolnego zgodnego agenta. Konfiguracja zajmuje niecałą minutę i robisz ją tylko raz.',
    },
    {
      title: 'Poproś o publikację',
      body: 'Powiedz agentowi, żeby udostępnił tu aplikację. Dostosuje ją, wdroży i sprawdzi, czy odpowiada – bez repozytorium na GitHubie, pipeline’u CI ani konfiguracji Dockera.',
    },
    {
      title: 'Udostępnij link',
      body: 'Dostajesz publiczny adres URL i prywatny link do edytora. Publiczny link możesz wysłać każdemu, a link do edytora zachowaj, żeby wprowadzać późniejsze zmiany.',
    },
  ],

  togetherTitle: 'Więcej niż statyczny hosting: baza danych i tryb wieloosobowy w zestawie',
  together:
    'Statyczne hostingi wysyłają każdej przeglądarce osobną kopię aplikacji, więc wszystko zapisane w localStorage zostaje na jednym urządzeniu. Tutaj każda aplikacja ma własną bazę danych i aktualizacje z serwera w czasie rzeczywistym. Każda akcja od razu pojawia się u wszystkich, a dane zostają między wizytami.',
  sayLike: 'Potem w swoim projekcie wypróbuj na przykład taki prompt',
  asks: [
    'Opublikuj tę aplikację na GenHTTP Lambda i wyślij mi link.',
    'Niech najlepsze wyniki będą wspólne, żeby wszyscy widzieli ten sam ranking na żywo.',
  ],

  questionsTitle: 'Zanim opublikujesz',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'Czy to naprawdę za darmo?',
      <>
        Tak – bez rejestracji, karty kredytowej i okresu próbnego. Twoja aplikacja działa tak długo, jak ktoś z niej
        korzysta. Po {offline} dniach bez odwiedzin i zmian zostaje wyłączona, a po {removed} dniach jest usuwana.
      </>,
    ],
    [
      'Czy Claude Code, Codex lub Cursor mogą tu wdrożyć moją aplikację?',
      'Tak, podobnie jak każdy inny agent obsługujący zdalne serwery MCP. Dodaj adres MCP raz, a potem poproś o publikację. Agent wdroży aplikację, sprawdzi, czy działa, i zwróci ci link.',
    ],
    [
      'Dlaczego znajomi nie mogą otworzyć mojego linku z localhosta?',
      'Ponieważ localhost wskazuje wyłącznie twój własny komputer i działa tylko wtedy, gdy aplikacja jest na nim uruchomiona. Tunele przestają działać w chwili zamknięcia laptopa. Publikacja tutaj uruchamia aplikację na naszych serwerach, dzięki czemu link działa przez całą dobę.',
    ],
    [
      'Czy potrzebuję serwera, backendu albo Supabase?',
      'Nie. Każda aplikacja ma od razu własną bazę danych, miejsce na pliki i aktualizacje w czasie rzeczywistym – bez dodatkowych usług backendowych do konfigurowania ani opłacania.',
    ],
    [
      'Czy mogę zrobić grę wieloosobową bez własnego serwera?',
      'Tak. Ponieważ każda aplikacja działa z prawdziwym backendem na naszych serwerach, wystarczy poprosić agenta o dodanie trybu wieloosobowego, aby ruchy i wyniki synchronizowały się we wszystkich otwartych przeglądarkach.',
    ],
    [
      'Czy moja aplikacja musi używać konkretnego frameworka lub struktury?',
      'Nie. Agent zajmuje się konwersją: strony frontendowe, style i obrazy trafiają tu bez zmian, a logika serwerowa jest dostosowywana tak, aby działała na GenHTTP Lambda.',
    ],
    [
      'Jak mogę ją później zaktualizować?',
      'Zachowaj link do edytora otrzymany przy publikacji. Przekaż go agentowi przy kolejnych zmianach albo otwórz w przeglądarce. Każda aktualizacja tworzy nową wersję pod tym samym adresem URL, a w dowolnym momencie możesz wrócić do wcześniejszej.',
    ],
    [
      'Czy mogę wypychać zmiany przez Git?',
      'Tak. Każda aplikacja jest też repozytorium Git. Skopiuj adres do sklonowania z edytora, wprowadź zmiany lokalnie i wypchnij je: commity na main tworzą nowe wersje, a wypchnięcie gałęzi tworzy szkic z własnym adresem podglądu.',
    ],
    [
      'Gdzie trafiają moje klucze API?',
      'Nigdy do kodu. Agent zgłasza nazwę potrzebnego klucza, a ty wpisujesz jego wartość w edytorze. Wartości są przechowywane w postaci zaszyfrowanej i ani edytor, ani agent nie mogą ich później odczytać.',
    ],
    [
      'Czy mogę później wyeksportować swój kod?',
      'Tak, kod należy do ciebie. W dowolnej chwili możesz pobrać z edytora samodzielny projekt razem z bazą danych albo sklonować pełną historię Git.',
    ],
    [
      'Czy mogę zamiast tego hostować ją na własnym serwerze?',
      <>
        Tak. GenHTTP Lambda jest open source, a edycja Community uruchamia tę samą platformę w jednym kontenerze Dockera
        na twoim własnym serwerze. Szczegóły znajdziesz w porównaniu {selfHosting('Chmura czy self-hosting')}.
      </>,
    ],
    [
      'Kto może zobaczyć moją aplikację?',
      <>
        Każdy, kto ma link. Twoja aplikacja nie pojawia się na żadnej publicznej liście, chyba że dodasz ją do{' '}
        {showcase('galerii')}.
      </>,
    ],
    [
      'Czy są jakieś ograniczenia co do tego, co mogę opublikować?',
      <>
        Obowiązują podstawowe zasady bezpieczeństwa: zakaz phishingu, złośliwego oprogramowania i nadużyć. Nasz{' '}
        {terms('regulamin')} jest krótki i napisany wprost.
      </>,
    ],
  ],
  noAgent: 'Nie masz własnego agenta? Zbuduj aplikację tutaj',

};
