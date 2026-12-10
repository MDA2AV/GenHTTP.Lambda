import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Galeria',
  title: 'Powstały tutaj, działają teraz',
  intro:
    'Publiczne aplikacje udostępnione przez ich twórców. Każda z nich działa na żywo, więc kliknięcie karty otwiera działającą aplikację. Jako pierwsze wyświetlają się ostatnio używane.',
  // prerendered with a placeholder in place of the number: only 1 may have words of its own
  counted: (total) => (total === 1 ? '1 lambda w galerii' : `Lambdy w galerii: ${total}`),
  failed: 'Nie udało się załadować galerii.',
  loadingMore: 'Ładowanie kolejnych…',
  showMore: 'Pokaż więcej',
  nothingTitle: 'Galeria jest jeszcze pusta',
  nothing: (tab) => (
    <>
      Masz coś wartego pokazania? Otwórz edytor swojej aplikacji, przejdź do zakładki {tab('Galeria')} i dodaj tytuł,
      krótki opis oraz zrzut ekranu. Pojawi się tutaj, dopóki będzie działać online.
    </>
  ),
  buildOne: 'Zbuduj aplikację',
  yoursTitle: 'Chcesz pokazać tu swoją aplikację?',
  yours: (tab) => (
    <>
      Otwórz edytor swojej aplikacji i przejdź do zakładki {tab('Galeria')} albo poproś swojego agenta o jej
      dodanie. Wpis może opublikować tylko osoba mająca klucz edytora, a w każdej chwili możesz go usunąć.
    </>
  ),
  buildSomething: 'Utwórz aplikację',
};

export const card: KitMessages['card'] = {
  noPicture: 'Jeszcze brak obrazu',
  title: 'Tytuł',
  description: 'Krótki opis tego, co robi aplikacja.',
  opens: (title, address) => `${title} – otwiera ${address} w nowej karcie`,
};
