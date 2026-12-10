import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Aplikacje dla twojego zespołu',
  headline: 'Opisz narzędzie, którego potrzebuje twój zespół.',
  headlineAccent: 'Agent AI zbuduje je i udostępni tutaj.',
  intro:
    'Formularze, kalendarze rezerwacji czy zestawienia dla zespołu: opisz zwykłymi słowami, czego potrzebujesz. W kilka minut dostaniesz link, którym podzielisz się ze współpracownikami, a później zaktualizujesz wszystko w ten sam sposób, bez pisania kodu.',
  describe: 'Utwórz aplikację',
  own: 'Użyj własnego agenta AI',

  examplesTitle: 'Co zespoły tu tworzą',
  examples: [
    { title: 'Formularze i akceptacje', text: 'Wnioski urlopowe, zakupy i ankiety z przejrzystym procesem akceptacji.' },
    { title: 'Rezerwacje', text: 'Sale konferencyjne, wspólne biurka i harmonogramy sprzętu, aby każdy widział, co jest wolne.' },
    { title: 'Listy i rejestry', text: 'Zgłoszenia, stany magazynowe i listy wdrożeniowe z jasnym podziałem odpowiedzialności.' },
    { title: 'Strony zespołowe', text: 'Grafiki, poradniki i ogłoszenia pod jednym linkiem, który otworzy każdy w zespole.' },
  ],

  stepsTitle: 'Jak to działa',
  steps: [
    {
      title: 'Opisz, czego potrzebujesz',
      text: 'Wyjaśnij, co ma robić aplikacja, tak jak powiedziałbyś współpracownikowi – albo wybierz jeden z gotowych pomysłów pod polem opisu.',
    },
    {
      title: 'Udostępnij link',
      text: 'W ciągu kilku minut aplikacja zaczyna tu działać. Przekaż jej link zespołowi i zapisz link do edytora, żeby móc wprowadzać zmiany później.',
    },
    {
      title: 'Rozwijaj w każdej chwili',
      text: 'Wróć do tej samej rozmowy, aby dodać nowe funkcje, coś poprawić albo zapytać o statystyki użycia i przesłane wpisy. Poprzednie wersje są zachowane, więc w każdej chwili możesz do nich wrócić.',
    },
  ],

  questionsTitle: 'Warto wiedzieć',
  questions: (showcase) => [
    ['Czy muszę umieć programować?', 'Nie. Opisz, co ma robić aplikacja, a agent zajmie się resztą. Nie musisz w ogóle zaglądać do kodu.'],
    ['Kto może otworzyć moją aplikację?', 'Każdy, kto ma link i dostęp do tej strony. Wyślij go osobom z zespołu, które jej potrzebują.'],
    ['Gdzie przechowywane są przesłane dane?', 'Każda aplikacja przechowuje swoje wpisy bezpośrednio w tej instalacji, którą zarządza twoja organizacja.'],
    [
      'Jak później odnajdę swoją aplikację?',
      'Ta przeglądarka zapisuje utworzone aplikacje w panelu bocznym na stronie tworzenia. Aby otworzyć aplikację na innym urządzeniu, użyj swojego linku do edytora – przechowuj go w bezpiecznym miejscu, ponieważ nie można go odzyskać.',
    ],
    [
      'Co jeśli coś przestanie działać?',
      'Powiedz agentowi w tej samej rozmowie, co poszło nie tak. Jeśli problem wywołała ostatnia zmiana, w edytorze aplikacji możesz ponownie udostępnić poprzednią wersję.',
    ],
    ['Czy mogę zobaczyć, co zbudowali inni z zespołu?', <>Przejrzyj udostępnione aplikacje wewnętrzne w {showcase('Galerii')}.</>],
  ],
};
