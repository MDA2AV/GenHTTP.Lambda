import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Darmowy hosting z bazą danych dla aplikacji z vibe codingu',
  title: 'Z localhosta pod publiczny link',
  intro:
    'Masz aplikację zbudowaną w Claude Code, Codex lub Cursor, która działa tylko lokalnie? Podłącz swojego agenta przez MCP i powiedz mu, żeby wdrożył tu aplikację. Po kilku minutach zacznie działać pod publicznym adresem URL, z darmowym backendem: własną bazą danych i aktualizacjami na żywo dla każdego odwiedzającego.',
  facts: ['Za darmo', 'Bez rejestracji', 'Bez karty kredytowej', 'Bez instalacji'],

  stepsTitle: 'Wdróż z Claude Code, Codex lub Cursor w trzech krokach',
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

  togetherTitle: 'Więcej niż statyczny hosting: darmowy backend z bazą danych i trybem wieloosobowym',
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
        korzysta. Po {offline} dniach bez odwiedzin i aktualizacji zostaje wyłączona, a po {removed} dniach jest usuwana.
        Organizacje non-profit, takie jak projekty open source, kluby i stowarzyszenia, mogą poprosić nas o utrzymanie
        swojej aplikacji online na stałe, nawet bez regularnego ruchu, oraz o udostępnianie jej pod własną domeną, którą
        same wskażą i skonfigurują.
      </>,
    ],
    [
      'Jak opublikować aplikację zrobioną w Claude Code, Codex lub Cursor?',
      'Dodaj adres serwera MCP do swojego agenta raz, a potem poproś go o wdrożenie swojej aplikacji. Agent opublikuje ją, sprawdzi, czy działa, i zwróci publiczny link. Tak samo działa każdy inny agent obsługujący zdalne serwery MCP.',
    ],
    [
      'Jak udostępnić aplikację, która działa na localhost?',
      'Samego localhosta udostępnić się nie da: wskazuje wyłącznie twój własny komputer, gdy aplikacja jest uruchomiona, a tunel przestaje działać w chwili zamknięcia laptopa. Publikacja tutaj uruchamia aplikację na naszych serwerach, dzięki czemu jej publiczny link działa przez całą dobę.',
    ],
    [
      'Czy mogę udostępnić artefakt Claude lub stronę HTML pod publicznym linkiem?',
      'Tak. Dodaj adres serwera MCP do Claude jako własny konektor albo do swojego agenta programistycznego i poproś o opublikowanie strony tutaj. Każdy może otworzyć link bez konta, a strona może zapisywać to, co przesyłają odwiedzający, we własnej bazie danych.',
    ],
    [
      'Czy jest darmowy hosting backendu z bazą danych?',
      'Tak. Każda aplikacja zawiera własną bazę danych, miejsce na pliki i aktualizacje w czasie rzeczywistym – bez serwera, Supabase, Firebase ani innej usługi backendowej do konfigurowania czy opłacania.',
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
