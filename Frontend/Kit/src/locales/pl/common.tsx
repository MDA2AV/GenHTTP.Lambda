import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Strona główna',
  build: 'Stwórz aplikację',
  ship: 'Opublikuj',
  showcase: 'Galeria',
  admin: 'Admin',
  source: 'Kod źródłowy',
  sourceOnGitHub: 'GenHTTP Lambda na GitHubie',
  communityOnDiscord: 'GenHTTP Lambda na Discordzie',
  lightMode: 'Włącz jasny motyw',
  darkMode: 'Włącz ciemny motyw',
  openMenu: 'Otwórz menu',
  closeMenu: 'Zamknij menu',
  language: 'Język',
  terms: 'Regulamin',
  privacy: 'Polityka prywatności',
  imprint: 'Nota prawna',
  writeCode: 'Napisz kod samodzielnie',
  contact: 'Kontakt',
};

export const common: KitMessages['common'] = {
  loading: 'Ładowanie…',
  loadingEditor: 'Ładowanie edytora…',
  editorFailed: 'Nie udało się załadować edytora',
  pageFailed: 'Nie udało się załadować tej strony',
  editorFailedWhy: 'Strona prawdopodobnie została zaktualizowana, gdy ta karta była otwarta.',
  reload: 'Odśwież stronę',
  backToStart: 'Wróć na stronę główną',
  tryAgain: 'Spróbuj ponownie',
  copy: 'Kopiuj',
  copied: 'Skopiowano',
  copyToClipboard: 'Kopiuj do schowka',
  openInNewTab: 'Otwórz w nowej karcie',
  close: 'Zamknij',
  operatorCountry: 'Niemcy',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Nie znaleziono strony',
  heading: 'Ta strona nie istnieje',
  text: 'Link może być nieaktualny albo lambda, do której prowadził, została usunięta.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Zgłoś nadużycie',
  title: 'Zgłoś lambdę',
  write: 'Wyślij zgłoszenie',
  subject: 'Zgłoszenie nadużycia',
  intro:
    'Ponieważ każdy może tu hostować aplikacje, czasem dochodzi do nadużyć. Jeśli jakaś strona na tej platformie wyłudza dane, przeprowadza ataki albo narusza prawa autorskie, daj nam znać – usuniemy ją.',
  how: (mailbox, strong, path) => (
    <>
      Wyślij wiadomość na {mailbox} i podaj {strong('adres strony')} (na przykład {path}) oraz krótki opis
      problemu. Zrzut ekranu też pomoże. Nie potrzebujesz konta, żeby wysłać zgłoszenie.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('Co dalej:')} Każde zgłoszenie sprawdzamy osobiście. Jeśli strona narusza nasz {terms('regulamin')},
      wyłączamy ją, zwykle w ciągu doby. Nie ujawniamy, kto ją opublikował, i nie możemy odpowiedzieć na każdą
      wiadomość, ale czytamy wszystkie zgłoszenia.
    </>
  ),
  danger:
    'Jeśli komuś grozi bezpośrednie niebezpieczeństwo albo dochodzi do przestępstwa, skontaktuj się też z lokalnymi służbami. Możemy jedynie usunąć hostowane strony.',
};
