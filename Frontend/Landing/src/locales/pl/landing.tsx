import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community edition',
  headline: 'Platforma, na której twoje agenty budują aplikacje.',
  headlineAccent: 'Open source, na własnym serwerze.',
  intro:
    'Opisz aplikację wbudowanemu agentowi budującemu albo połącz Claude Code, Codex lub Cursor przez MCP. Każda aplikacja to handler GenHTTP w C#, kompilowany na tym serwerze i działający w kilka sekund – z własną bazą danych, sekretami, wersjami i repozytorium Git.',
  describe: 'Utwórz aplikację',
  connect: 'Połącz swojego agenta',
  write: 'Napisz kod samodzielnie',

  featuresTitle: 'Co zawiera każda aplikacja',
  features: [
    { title: 'Własny adres URL', text: 'Każda aplikacja dostaje własny URL na tym serwerze oparty na kluczu publicznym, a po przeniesieniu na produkcję może korzystać z własnej domeny.' },
    { title: 'Baza danych', text: 'Odizolowana baza danych SQLite lub PostgreSQL z migracjami schematu i obsługą Entity Framework Core.' },
    { title: 'Pliki przestrzeni roboczej', text: 'Dedykowany katalog na pliki tworzone przez aplikację, takie jak przesłane pliki, eksporty i załączniki.' },
    { title: 'Sekrety', text: 'Szyfrowane na serwerze. Agenty zgłaszają potrzebne klucze po nazwie, ty wpisujesz wartości i nikt nie może ich już odczytać.' },
    { title: 'Szkice i wersje', text: 'Przetestuj zmiany w szkicu z kopią danych testowych, zanim je udostępnisz. Poprzednie wersje pozostają gotowe do przywrócenia jednym kliknięciem.' },
    { title: 'Dostęp przez Git', text: 'Każda aplikacja to repozytorium Git. Sklonuj je, wypchnij zmiany do main, aby zapisać wersję (dodaj -o deploy, by ją udostępnić), albo wypchnij gałąź, żeby utworzyć szkic.' },
    { title: 'Analityka', text: 'Zliczane po stronie serwera odsłony, źródła ruchu i kraje odwiedzających – bez ciasteczek, zaraz po włączeniu.' },
    { title: 'Eksport kodu', text: 'Pobierz dowolną aplikację jako samodzielny projekt .NET i uruchom ją gdziekolwiek albo opublikuj jej kod źródłowy.' },
  ],

  runsTitle: 'Jak to działa',
  runs: [
    { title: 'Jeden proces', text: 'Serwer, edytor, API i uruchomione aplikacje działają w jednym procesie i przechowują wszystko w jednym katalogu danych. Opcjonalny agent budujący działa tuż obok.' },
    {
      title: 'Routing po ścieżce lub subdomenie',
      text: 'Aplikacje działają pod /lambda/ na adresie tej instalacji albo na własnych subdomenach, jeśli skonfigurowano domenę hostującą.',
    },
    {
      title: 'Model zaufanego kodu',
      text: 'Aplikacje kompilują się bezpośrednio do procesu serwera. Statyczna analiza blokuje typowe niebezpieczne wzorce, ale nie jest to izolowana piaskownica, więc uruchamiaj tylko kod, któremu ufasz.',
    },
    { title: 'Open source', text: 'Wydane na licencji MIT: przeglądaj, modyfikuj i uruchamiaj w dowolnym miejscu.' },
  ],
  repository: 'Zobacz kod na GitHubie',

  aroundTitle: 'Poznaj tę instalację',
  around: {
    demos: { title: 'Zacznij od dema', text: 'Działające szablony: API bazodanowe, logowanie, aktualizacje na żywo i gra, które możesz skopiować oraz dostosować.' },
    showcase: { title: 'Galeria', text: 'Działające aplikacje, które ich właściciele zdecydowali się tu zaprezentować.' },
    api: { title: 'REST API', text: 'Pełne API HTTP odpowiadające narzędziom MCP, opisane w OpenAPI.' },
    sources: { title: 'Opublikowane źródła', text: 'Aplikacje, których właściciele opublikowali kod źródłowy do przeglądania i pobrania.' },
    admin: { title: 'Administracja', text: 'Zarządzaj aplikacjami, limitami, blokadami i logami serwera za pomocą tokena administratora.' },
    reference: { title: 'Dokumentacja', text: 'Dokumentacja konfiguracji, tras i obsługi na GitHubie.' },
  },
};
