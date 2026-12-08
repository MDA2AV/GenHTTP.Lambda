import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Stwórz stronę internetową z AI',
  intro:
    'Opisz stronę internetową lub aplikację, którą chcesz mieć, a my ją dla ciebie zbudujemy i będziemy hostować. W kilka minut dostaniesz działający link do udostępnienia – za darmo i bez rejestracji.',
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
      'Czy AI naprawdę stworzy dla mnie stronę internetową za darmo?',
      `Tak. Opisz, czego potrzebujesz, a nasze AI zbuduje stronę, uruchomi ją na naszych serwerach i da ci działający link. Bez rejestracji, karty kredytowej i okresu próbnego. Strona działa tak długo, jak ktoś z niej korzysta: po ${offline} dniach bez odwiedzin ani zmian zostaje wyłączona, a po ${removed} dniach zostaje usunięta.`,
    ],
    [
      'Czy potrzebuję hostingu, serwera albo domeny?',
      'Nie. Twoja strona działa na naszych serwerach – hosting, bezpieczeństwo i aktualizacje są już zapewnione. Od razu dostajesz gotowy link do udostępnienia, więc nie musisz też kupować domeny.',
    ],
    [
      'Czy mogę stworzyć aplikację bez znajomości programowania?',
      'Tak. W ogóle nie musisz mieć do czynienia z kodem. Po prostu opisz, co ma robić twoja strona, aplikacja lub gra, a AI zajmie się resztą.',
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
