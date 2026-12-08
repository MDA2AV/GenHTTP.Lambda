import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Polityka prywatności',
  binding: (english) => (
    <>To tłumaczenie ma charakter wyłącznie informacyjny. Wiążąca jest {english('wersja angielska')}.</>
  ),
  intro:
    'Ta polityka wyjaśnia, jakie dane zbiera ta strona, jak je wykorzystuje, jak długo je przechowuje i kto je otrzymuje. W skrócie: nie ma tu kont użytkowników, reklam ani śledzenia przez podmioty trzecie. Serwer zapisuje żądania w logach, aby utrzymać działanie usługi i zapobiegać nadużyciom, a polecenia wysyłane do wbudowanego agenta budującego przetwarza firma Anthropic.',
  sections: {
    whoTitle: 'Administrator danych',
    who: 'Wskazana poniżej osoba prowadzi tę stronę i jest administratorem danych osobowych w rozumieniu unijnego ogólnego rozporządzenia o ochronie danych (RODO / GDPR). Wszelkie pytania dotyczące prywatności kieruj na ten adres:',

    requestsTitle: 'Logi żądań serwera',
    requests: [
      'Każde żądanie do tej strony oraz do hostowanych lambd jest zapisywane w logu serwera: źródłowy adres IP, nagłówek przekazanego adresu IP (jeśli występuje), User-Agent, żądany adres URL, znacznik czasu oraz status odpowiedzi. Serwer określa również kraj, miasto i sieć dla adresu IP na podstawie lokalnej bazy danych, bez łączenia się z zewnętrznymi usługami.',
      'Używamy tych logów do diagnozowania błędów, ograniczania przeciążeń oraz rozpatrywania zgłoszeń nadużyć. Adresy IP wykorzystujemy również w pamięci do egzekwowania limitów częstotliwości żądań i budowania. Przetwarzanie tych danych jest niezbędne do obsługi żądań i bezpiecznego działania usługi (art. 6 ust. 1 lit. f RODO).',
      'Administratorzy mogą przeglądać pełne logi żądań. Właściciel lambdy widzi jedynie kraj i przeglądarkę dla żądań kierowanych do jego lambdy – nigdy adres IP odwiedzającego.',
      'Adresy IP użyte do utworzenia lub zmiany lambdy za pomocą linku do edytora są przechowywane przy tej lambdzie w bazie danych przez 30 dni od ostatniej zmiany z danego adresu. Jeśli lambda narusza nasz regulamin, administratorzy mogą ją zablokować i odrzucać żądania z tych adresów IP w całym serwisie przez dwa tygodnie, po czym zablokowany adres jest usuwany. Wewnętrzne adresy sieciowe serwera używane przez agenta budującego nigdy nie są w tym celu zapisywane. Podstawą prawną jest nasz prawnie uzasadniony interes w zapewnieniu bezpieczeństwa usługi (art. 6 ust. 1 lit. f RODO).',
    ],
    analyticsTitle: 'Opcjonalna analityka odwiedzin dla właścicieli lambd',
    analytics: [
      'Właściciel lambdy może włączyć analitykę dla swojej aplikacji. Gdy jest włączona, serwer zapisuje dzienne zagregowane statystyki: liczbę żądań, odsłon stron, żądanych ścieżek, domen odsyłających (tylko nazwa domeny, bez pełnego adresu URL), kraje odwiedzających oraz kategorie urządzeń, przeglądarek i systemów operacyjnych. W bazie danych serwera przez rok przechowywane są wyłącznie te zbiorcze liczby; żadne adresy IP ani identyfikatory osobowe nie są przechowywane. Właściciel lambdy może je przeglądać w edytorze, a administratorzy mają do nich dostęp.',
      'Aby zliczać unikalnych odwiedzających w ciągu dnia, adres IP i nagłówek User-Agent są zamieniane w nieodwracalny skrót za pomocą losowej soli generowanej codziennie dla każdej lambdy. Skróty i sole istnieją wyłącznie w pamięci i są usuwane po jednym dniu. Nie są ustawiane żadne pliki cookie i nic nie jest zapisywane w przeglądarce odwiedzającego. Jeśli żądanie deklaruje, że pochodzi od robota indeksującego Google, Bing, OpenAI, Apple lub Perplexity, jego adres IP jest weryfikowany w pamięci względem opublikowanych przez te podmioty zakresów IP. Serwer raz dziennie odświeża publiczną listę robotów i te zakresy IP, nie wysyłając nigdzie danych o odwiedzających. Podstawą prawną jest prawnie uzasadniony interes właściciela w zrozumieniu, jak używana jest jego lambda (art. 6 ust. 1 lit. f RODO).',
    ],

    logsTitle: 'Przechowywanie logów',
    logs: 'Logi serwera znajdują się w dwóch buforach o stałym rozmiarze: w pamięci serwera (czyszczonej przy restarcie) oraz w wyjściu konsoli serwera (czyszczonym przy aktualizacji). Po zapełnieniu starsze wpisy są nadpisywane przez nowe, więc czas przechowywania zależy od ruchu na stronie. Logi nie są archiwizowane.',

    contentTitle: 'Hostowane aplikacje i treści',
    content: (days) =>
      `Lambda składa się z kodu, plików, ustawień oraz notatek do wersji. Dane te są przechowywane na serwerze, aby aplikacja mogła działać i być edytowana. Lambdy w piaskownicy oraz wszystkie ich wersje są usuwane po około ${days} dniach od ostatnich odwiedzin lub zmiany albo od razu po usunięciu za pomocą linku do edytora. Każdy, kto ma link do edytora, może przeglądać i edytować lambdę, aplikacje w galerii są publiczne, a administratorzy mogą zajrzeć do lambdy, gdy jest to konieczne do rozpatrzenia zgłoszenia nadużycia lub ochrony platformy. Podstawą prawną jest świadczenie żądanej usługi (art. 6 ust. 1 lit. b RODO).`,

    agentTitle: 'Korzystanie z wbudowanego agenta budującego',
    agent: (policy) => (
      <>
        Polecenia wpisywane na stronie budowania lub w sekcji „Zmień” w edytorze, wraz z załączonymi plikami i ostatnią
        historią rozmowy o danej aplikacji, są wysyłane do firmy Anthropic PBC w Stanach Zjednoczonych, która dostarcza
        modele Claude. Aby odpowiedzieć na pytania lub wprowadzić zmiany, agent może też odczytać kod twojej lambdy,
        notatki do wersji, logi (bez adresów IP odwiedzających), a gdy ma to związek z twoim poleceniem – także jej
        wpisy oraz statystyki odwiedzin. Agent może również przeszukiwać internet za pomocą usługi wyszukiwania Anthropic
        lub pobierać wskazane przez ciebie albo znalezione strony internetowe z naszego serwera (dzięki czemu zewnętrzne
        witryny widzą adres IP naszego serwera, a nie twój) i przekazywać ich treść do Anthropic. Przetwarzanie danych
        przez Anthropic reguluje {policy('polityka prywatności Anthropic')}. Stany Zjednoczone nie zapewniają poziomu
        ochrony danych równoważnego z unijnym. Twoje żądanie jest tam przekazywane, ponieważ jest to niezbędne do
        realizacji tego, o co prosisz (art. 6 ust. 1 lit. b oraz art. 49 ust. 1 lit. b RODO) – dlatego nie podawaj w
        poleceniach wrażliwych danych osobowych.
      </>
    ),
    agentKept:
      'Serwer przechowuje każde zlecenie dla agenta budującego (w tym załączone pliki, odpowiedzi, wykonane kroki i wygenerowane pliki) przez 30 dni, aby strona budowania i edytor mogły wyświetlać historię i zachować kontekst. Wgrane pliki, które nie zostaną wysłane, są usuwane po godzinie, a po usunięciu aplikacji usuwane są wszystkie dane przebiegów. Administratorzy mają wgląd w zlecenia i załączniki, podobnie jak w logi serwera. Treść poleceń trafia również w całości do logu serwera, a ich skrócone fragmenty oraz nazwy hostów odwiedzonych stron internetowych pojawiają się w logu usługi budowania (oba mają stały rozmiar). Agent podsumowuje też twoją prośbę w notatkach do wersji. Dodatkowo strona budowania zapisuje w lokalnej pamięci przeglądarki listę twoich aplikacji, linki do edytora oraz historię czatu, dostępną dla każdego, kto korzysta z tego profilu przeglądarki. Jeśli podłączysz własnego zewnętrznego agenta (takiego jak Claude czy Claude Code), twoje polecenia trafiają bezpośrednio do jego dostawcy, a my otrzymujemy wyłącznie kod i metadane przesyłane przez twojego agenta.',

    lambdasTitle: 'Odpowiedzialność za hostowane lambdy',
    lambdas:
      'Lambdy są tworzone i prowadzone przez ich właścicieli, a nie przez nas. To, o co lambda prosi odwiedzających i jak wykorzystuje te dane, pozostaje odpowiedzialnością właściciela i nie jest objęte niniejszą polityką (poza opisanymi wyżej logami żądań serwera oraz opcjonalną zbiorczą analityką). Nasz regulamin zabrania wykorzystywania lambd do zbierania danych osobowych innych osób; zgłoś każdą aplikację, która to robi.',

    mailTitle: 'Zapytania e-mailowe',
    mail: 'Jeśli napiszesz do nas e-mail, aby zgłosić nadużycie lub zadać pytanie, używamy twojego adresu i wiadomości wyłącznie do udzielenia odpowiedzi i załatwienia sprawy, a następnie usuwamy je, gdy przestaną być potrzebne (art. 6 ust. 1 lit. f RODO).',

    storageTitle: 'Pliki cookie i pamięć przeglądarki',
    storage:
      'Ta strona ustawia jeden funkcjonalny plik cookie o nazwie lang, który zapamiętuje wybrany przez ciebie język przez rok. Lokalna pamięć przeglądarki zapisuje wybrany motyw, ustawienia interfejsu, listę aplikacji ze strony budowania (wraz z linkami do edytora i historią czatu) oraz – w przypadku administratorów – token administratora. Żadne z tych danych nie służą do śledzenia ani nie są udostępniane podmiotom trzecim: serwis nie używa zewnętrznej analityki, reklam ani zewnętrznych zasobów (nawet czcionek). Ponieważ takie przechowywanie jest ściśle niezbędne do działania funkcji, o które prosisz, baner zgody nie jest wymagany (§ 25 ust. 2 pkt 2 niemieckiej ustawy TDDDG).',

    hostingTitle: 'Lokalizacja danych',
    hosting:
      'Wszystkie dane platformy opisane na tej stronie są przechowywane na serwerach obsługiwanych przez dostawcę hostingu na terenie Unii Europejskiej.',

    rightsTitle: 'Twoje prawa',
    rights: (mailbox) => (
      <>
        Na mocy RODO przysługuje ci prawo dostępu do swoich danych osobowych, ich sprostowania, usunięcia lub ograniczenia
        przetwarzania, a także prawo sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 15–21
        RODO). Skontaktuj się z nami pod adresem {mailbox}. Ponieważ w serwisie nie ma kont użytkowników, podaj adres IP
        i przybliżony czas dostępu albo adres swojej lambdy, abyśmy mogli odnaleźć odpowiednie dane. Nie podejmujemy
        zautomatyzowanych decyzji wywołujących skutki prawne lub w podobny sposób istotnie na ciebie wpływających (art. 22
        RODO).
      </>
    ),
    complaint:
      'Masz również prawo wnieść skargę do organu nadzorczego ds. ochrony danych właściwego dla miejsca twojego zamieszkania lub naszej siedziby. Naszym organem nadzorczym jest Pełnomocnik Krajowy ds. Ochrony Danych i Wolności Informacji Badenii-Wirtembergii (LfDI Baden-Württemberg).',
  },
  change: 'Aktualizujemy niniejszą politykę za każdym razem, gdy zmienia się serwis. Zawsze obowiązuje bieżąca wersja opublikowana na tej stronie.',
  updated: 'Ostatnia aktualizacja: 30 września 2026 r.',
};
