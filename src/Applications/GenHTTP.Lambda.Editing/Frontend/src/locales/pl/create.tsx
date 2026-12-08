import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Utwórz lambdę',
  whatTitle: 'Wybierz punkt wyjścia',
  whatText:
    'Zacznij od działającego szablonu, który możesz dostosować, albo utwórz pustą lambdę.',
  seeIt: 'Demo na żywo',
  startFrom: 'Użyj szablonu',
  starters: {
    'demo-crud': {
      title: 'Listy i wpisy',
      description: 'Aplikacja z bazą danych, w której odwiedzający mogą dodawać, edytować i odhaczać pozycje – na przykład zadania, notatki czy stan magazynu.',
    },
    'demo-registration': {
      title: 'Rejestracja i logowanie',
      description: 'Zakładanie kont, logowanie i chronione strony widoczne tylko dla zalogowanych użytkowników.',
    },
    'demo-game': {
      title: 'Gra wieloosobowa',
      description: 'Rozgrywka wieloosobowa w przeglądarce w czasie rzeczywistym ze wspólnym stanem gry dla wszystkich graczy.',
    },
    'demo-files': {
      title: 'Udostępnianie plików i zdjęć',
      description: 'Przesyłaj zdjęcia lub dokumenty do przestrzeni roboczej i udostępniaj je odwiedzającym.',
    },
    'demo-live': {
      title: 'Aktualizacje na żywo',
      description: 'Strony aktualizujące się automatycznie w czasie rzeczywistym przy każdej zmianie danych – np. ankiety, wyniki lub panele.',
    },
    empty: {
      title: 'Pusta lambda',
      description: 'Zacznij od pustego projektu i zbuduj od zera, co tylko chcesz.',
    },
  },

  addressTitle: 'Wybierz adres',
  fromDemo: (title) => <>{title}: twoja lambda zaczyna jako edytowalna kopia tego dema.</>,
  fromNothing: 'Twoja lambda zaczyna jako pusta, gotowa na twój kod.',
  pickAgain: 'Wybierz inny szablon',
  publicKey: 'Klucz publiczny',
  free: (key) => `„${key}” jest dostępny.`,
  keyHint: 'Co najmniej 3 znaki: małe litery, cyfry i myślniki. Zostaw puste, aby wygenerować losowy klucz.',
  accept: 'Akceptuję regulamin',
  fullTerms: 'Przeczytaj cały regulamin',
  back: 'Wstecz',
  creating: 'Tworzenie…',
  submit: 'Utwórz lambdę',
  keepLink: 'Na następnej stronie zobaczysz link do edytora. Zapisz go w bezpiecznym miejscu – to jedyna droga powrotu.',
  failed: 'Nie udało się utworzyć lambdy.',
  termsShort:
    'Lambdy działają na wspólnej infrastrukturze. Tworząc lambdę, zgadzasz się nie hostować złośliwego oprogramowania, stron phishingowych, koparek kryptowalut ani niczego, co atakuje, skanuje lub zakłóca działanie innych systemów, oraz nie publikować treści, do których nie masz praw. Każdy, kto ma link do edytora, może edytować twoją lambdę, więc traktuj go jak hasło. Lambdy w piaskownicy działają, dopóki są używane; nieużywane aplikacje zostają wyłączone po miesiącu i usunięte dwa miesiące później. Hostowane aplikacje mogą zostać usunięte w dowolnym momencie.',
};
