import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Stwórz stronę internetową z AI',
  intro:
    'Opisz stronę internetową lub aplikację, którą chcesz mieć, a nasze AI ją zbuduje i będzie hostować. W kilka minut dostaniesz link do udostępnienia – za darmo i bez rejestracji.',
  points: [
    {
      title: 'Bez programowania',
      text: 'Opisz prostym językiem, co ma robić twoja strona. Nasze AI zbuduje ją dla ciebie, bez żadnej technicznej konfiguracji.',
    },
    {
      title: 'Darmowy hosting w zestawie',
      text: 'Twoja strona działa na naszych serwerach, a bezpieczeństwem i aktualizacjami zajmujemy się automatycznie. Nie potrzebujesz hostingu, serwera ani domeny.',
    },
    {
      title: 'Online w kilka minut',
      text: 'Od razu udostępnij swój link. Twoja strona zapisuje wszystko, co wyślą odwiedzający – zapisy, głosy, wiadomości i wyniki – dzięki czemu wszyscy widzą te same aktualne dane.',
    },
  ],

  questionsTitle: 'Zanim zaczniesz',
  questions: (offline, removed) => [
    [
      'Czy AI zrobi dla mnie stronę internetową za darmo?',
      'Tak. Opisz, czego potrzebujesz, a nasze AI zbuduje stronę, uruchomi ją na naszych serwerach i da ci działający link. Bez rejestracji, karty kredytowej i okresu próbnego.',
    ],
    [
      'Jaką stronę internetową mogę zrobić?',
      'Taką, która coś robi dla osób, które ją otwierają: stronę rezerwacji kortów lub sal, ankietę, listę zapisów, quiz, ranking, stronę wydarzenia albo grę dla znajomych. Opisz ją własnymi słowami, tak jak wyjaśniłbyś to drugiej osobie.',
    ],
    [
      'Czy mogę stworzyć aplikację bez znajomości programowania?',
      'Tak. W ogóle nie musisz mieć do czynienia z kodem. Po prostu opisz, co ma robić twoja strona, aplikacja lub gra, a AI zajmie się resztą.',
    ],
    [
      'Czy potrzebuję hostingu, serwera albo domeny?',
      'Nie. Twoja strona działa na naszych serwerach – hosting, bezpieczeństwo i aktualizacje są już zapewnione. Od razu dostajesz gotowy link do udostępnienia, więc nie musisz też kupować domeny.',
    ],
    [
      'Czy to jest darmowe na zawsze?',
      `Strona pozostaje darmowa i online tak długo, jak ktoś z niej korzysta. Po ${offline} dniach bez odwiedzin i zmian zostaje wyłączona, a po ${removed} dniach usunięta. Organizacje non-profit, takie jak kluby, stowarzyszenia i projekty open source, mogą poprosić nas o utrzymanie swojej strony online na stałe, nawet gdy nikt jej nie odwiedza, oraz o udostępnianie jej pod własną domeną, którą same wskażą i skonfigurują.`,
    ],
    [
      'Czy mogę użyć własnej domeny?',
      'Twoja strona zaczyna pod osobnym adresem w naszej domenie. Własna domena jest dostępna na życzenie dla organizacji non-profit, takich jak kluby i projekty open source, a dla firm – po uzgodnieniu.',
    ],
    [
      'Czy moja strona będzie wyświetlać reklamy?',
      'Nie, nie pokazujemy żadnych reklam. AI dodaje na dole małą linijkę z informacją, gdzie strona powstała, i usuwa ją, jeśli o to poprosisz.',
    ],
    [
      'Czy odwiedzający mogą wysyłać zapisy, głosy lub wiadomości?',
      'Tak. Twoja strona zapisuje to, co wpisują użytkownicy, więc każdy, kto otworzy link, widzi te same wpisy, głosy i wyniki.',
    ],
    [
      'Jak inni mogą ją otworzyć?',
      'Wystarczy wysłać im link. Strona otwiera się w dowolnej przeglądarce na telefonie lub komputerze – bez instalowania czegokolwiek i bez sklepu z aplikacjami.',
    ],
    [
      'Jak mogę ją później zmienić?',
      'Twoja strona zostaje na liście na tej stronie, więc od razu tutaj możesz poprosić o poprawki albo sprawdzić, jak działa. Aby edytować z innego urządzenia, użyj swojego linku do edytora. Jeśli jakaś zmiana ci się nie spodoba, w każdej chwili możesz wrócić do wcześniejszej wersji.',
    ],
  ],

};
