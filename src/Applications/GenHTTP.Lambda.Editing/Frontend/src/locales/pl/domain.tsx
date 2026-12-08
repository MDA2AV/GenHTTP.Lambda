import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Nie udało się wczytać ustawień domeny.',
  reaching: (domain) => `Żądania do ${domain} są teraz kierowane do tej lambdy.`,
  saveFailed: 'Nie udało się zapisać domeny.',
  removed: 'Usunięto własną domenę. Ta lambda znów odpowiada pod swoim domyślnym adresem.',
  removeFailed: 'Nie udało się usunąć domeny.',
  hint:
    'Twój plan pozwala udostępniać tę lambdę pod własną domeną. Najpierw skieruj rekordy DNS na ten serwer, a potem wpisz domenę poniżej. Żądania na stary adres będą przekierowywane automatycznie.',
  loading: 'Ładowanie…',
  example: 'twoja-domena.pl',
  open: (domain) => `Otwórz ${domain}`,
  label: 'Własna domena',
  serving: (domain) => <>Działa pod adresem {domain}. Domyślny adres przekierowuje tutaj automatycznie.</>,
  none: 'Nie ustawiono własnej domeny. Wpisz subdomenę (shop.example.com) lub domenę główną (example.com).',
  change: 'Zmień',
  use: 'Zapisz domenę',
  remove: 'Usuń',
  confirm: 'Usunąć własną domenę?',
  keep: 'Zostaw domenę',
  confirmText: (domain) => (
    <>
      Żądania do {domain} natychmiast przestaną być kierowane do tej lambdy, a domyślny adres znów zacznie obsługiwać ją
      bezpośrednio. Twoje rekordy DNS u dostawcy pozostaną bez zmian.
    </>
  ),
  point: 'Skieruj domenę na ten serwer',
  check: 'Sprawdź DNS ponownie',
  records:
    'Dodaj te rekordy DNS u swojego dostawcy domeny. Możesz pominąć rekordy AAAA, jeśli nie potrzebujesz IPv6.',
  www: (www, domain) => (
    <>
      Żądania do {www} są przekierowywane na {domain}, dzięki czemu wyszukiwarki indeksują jeden kanoniczny adres URL.
      Rekordy www są opcjonalne.
    </>
  ),
  noTarget:
    'Ta instalacja nie ma jeszcze skonfigurowanego publicznego adresu docelowego DNS. Zapytaj operatora serwisu, gdzie skierować domenę.',
  type: 'Typ',
  name: 'Nazwa',
  value: 'Wartość',
  pointsHere: (domain) => <>{domain} wskazuje na ten serwer.</>,
  alsoElsewhere: (addresses) =>
    ` Wskazuje też na ${addresses}, co należy do innego serwera; odwiedzający skierowani tam nie dotrą do tej lambdy.`,
  elsewhere: (addresses) => `Obecnie wskazuje na ${addresses}, co jeszcze nie odpowiada temu serwerowi.`,
  wait: 'Propagacja zmian DNS może chwilę potrwać – maksymalnie do czasu TTL poprzedniego rekordu.',
  cname: 'Rekord CNAME jako alternatywa',
  cnameText: (target) => (
    <>
      Dla subdomeny możesz ustawić rekord CNAME wskazujący na {target}, dzięki czemu będzie automatycznie podążać za
      zmianami adresu IP serwera. Zwróć uwagę na kilka ograniczeń:
    </>
  ),
  cnameRoot: (example) => (
    <>
      Rekordy CNAME nie są dozwolone w korzeniu domeny ({example}) obok standardowych rekordów głównych. Niektórzy
      dostawcy DNS oferują w zamian rekord ALIAS, ANAME lub spłaszczanie CNAME.
    </>
  ),
  cnameAlone: 'Nazwa hosta z rekordem CNAME nie może mieć innych rekordów, takich jak MX (poczta) czy TXT (weryfikacja).',
  cnameLookup: 'Klienci wykonują podczas łączenia jedno dodatkowe zapytanie DNS.',
  copy: 'Kopiuj',
  copyValue: (value) => `Kopiuj ${value}`,
};
