import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Self-hosting',

  eyebrow: 'Open source · chmura lub self-hosting',
  title: 'Używaj jej tutaj',
  titleAccent: 'albo uruchom u siebie',
  intro:
    'GenHTTP Lambda to narzędzie open source do budowania aplikacji AI na licencji MIT. Korzystaj z hostowanej platformy na genhttp.dev albo uruchom edycję Community na własnym serwerze jako pojedynczy kontener Dockera. Obie uruchamiają dokładnie te same aplikacje – wybierasz tylko, gdzie działają i kto zarządza serwerem.',

  cloud: {
    kicker: 'Chmura',
    name: 'genhttp.dev',
    summary: 'Otwórz stronę i zacznij budować. Hosting, aktualizacje i utrzymanie serwera są po naszej stronie.',
    points: ['Nic do instalowania ani utrzymywania', 'Aplikacje działają pod adresem na genhttp.run', 'Wbudowany agent budujący w zestawie'],
    action: 'Utwórz aplikację',
  },
  community: {
    kicker: 'Self-hosting',
    name: 'Edycja Community',
    summary: 'Uruchom jeden kontener Dockera na własnym serwerze. Hosting, aktualizacje i limity są po twojej stronie.',
    points: ['Jeden kontener i jeden wolumen, bez osobnego serwera bazy danych', 'Aplikacje działają pod własnym adresem lub domeną', 'Opcjonalny agent budujący jako dodatkowy kontener'],
    action: 'Uruchom u siebie',
  },

  sameTitle: 'Dostępne w obu edycjach',
  sameText: 'Edycja Community oferuje pełen zestaw funkcji. Każda aplikacja ma takie same możliwości w obu edycjach:',
  same: [
    'Wbudowany agent budujący',
    'Podłączanie własnego agenta przez MCP',
    'Pełne REST API',
    'Prosty i pełny widok edytora',
    'Szkice z danymi testowymi',
    'Historia wersji i przywracanie',
    'Wpisy, pliki, klucze i hasła',
    'Analityka bez plików cookie',
    'Własne domeny',
    'Dostęp przez Git i pobieranie projektu',
    'Galeria i publikacja jako open source',
  ],

  differTitle: 'Czym się różnią',
  aspect: 'Aspekt',
  rows: (offline) => [
    ['Gdzie działają aplikacje', 'Na naszych serwerach', 'Na twoim serwerze, w jednym kontenerze z jednym wolumenem'],
    ['Jak zacząć', 'Otwórz stronę budowania – bez konta', 'Uruchom obraz Dockera i otwórz jego adres'],
    ['Utrzymanie serwera', 'Po naszej stronie', 'Po twojej stronie'],
    ['Koszt', 'Darmowe testy; produkcja dla organizacji non-profit na zapytanie, a dla firm na podstawie umowy', 'Darmowe oprogramowanie; płacisz tylko za własny serwer'],
    ['Adresy aplikacji', 'Subdomena w genhttp.run', 'Ścieżka pod twoim adresem lub subdomeny w twojej domenie'],
    ['Własna domena', 'Dostępna dla aplikacji produkcyjnych (domenę rejestrujesz samodzielnie)', 'Dostępna dla każdej aplikacji przeniesionej na produkcję'],
    ['Nieaktywne aplikacje', `Wyłączane po ${offline} dniach bez odwiedzin i zmian (z wyjątkiem aplikacji produkcyjnych)`, 'Ustawiane przez ciebie'],
    ['Limity i zasady', 'Ustalane przez nas zgodnie z naszym regulaminem', 'Ustalane przez ciebie w panelu administratora'],
    ['Agent budujący', 'Wliczony z dziennym limitem zapytań', 'Opcjonalny, z twoją własną subskrypcją Claude lub kluczem API'],
    ['Raporty użycia', 'Brak', 'Codzienne anonimowe podsumowanie (wersja, środowisko, ustawienia i łączne statystyki – nigdy zawartość aplikacji ani dane osobowe). Można wyłączyć.'],
  ],

  moveTitle: 'Przenoszenie między edycjami',
  move:
    'W obu edycjach działają te same aplikacje. Możesz przenieść aplikację przez Git, tworząc aplikację docelową i wypychając tam pliki, albo pobrać samodzielny projekt .NET razem z jego bazą SQLite.',

  pickTitle: 'Która opcja pasuje najlepiej',
  pickCloud: {
    title: 'Wybierz genhttp.dev, jeśli chcesz',
    points: [
      'Szybko udostępnić aplikację bez zarządzania serwerem',
      'Udostępniać publiczne aplikacje osobom z dowolnego miejsca',
      'Powierzyć nam hosting, bezpieczeństwo i aktualizacje',
    ],
  },
  pickCommunity: {
    title: 'Wybierz edycję Community, jeśli chcesz',
    points: [
      'Trzymać aplikacje i wpisy na własnej infrastrukturze',
      'Tworzyć wewnętrzne narzędzia dla zespołu lub w sieci prywatnej',
      'Mieć pełną kontrolę nad limitami, zasadami i przechowywaniem danych',
    ],
  },

  startTitle: 'Jak zacząć',
  startCloud: {
    title: 'Na genhttp.dev',
    text: 'Opisz aplikację na stronie budowania albo podłącz własnego agenta. Nie musisz zakładać konta.',
  },
  startCommunity: {
    title: 'Na własnym serwerze',
    text: 'Uruchom kontener jednym poleceniem, otwórz jego adres i podłącz agenta. Pełną instrukcję konfiguracji znajdziesz w pliku README.',
  },
  connect: 'Podłącz swojego agenta',
  readme: 'Przeczytaj README',
  dockerHub: 'Zobacz na Docker Hub',

  sourceTitle: 'Open source',
  source: (github) => (
    <>
      GenHTTP Lambda jest udostępniana na licencji MIT. Kod źródłowy, zgłoszenia i wydania znajdziesz na{' '}
      {github('GitHubie')}.
    </>
  ),
};
