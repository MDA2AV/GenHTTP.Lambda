import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Określa, czy kod C# po stronie serwera może nawiązywać wychodzące połączenia sieciowe (żądania HTTP, gniazda, SMTP). Ponieważ lambdy współdzielą hosta, łączność wychodząca jest włączana dla każdej lambdy osobno – w ramach jej planu lub za zgodą operatora.',

  included: (tier) => `W ramach planu ${tier}`,
  includedText: (tier) => `Połączenia wychodzące są włączane automatycznie w ramach planu ${tier}.`,
  allowed: 'Dozwolone',
  allowedText: (ago) => <>Zatwierdzone przez operatora strony {ago}. Kod po stronie serwera może łączyć się z zewnętrznymi usługami.</>,
  requested: 'Oczekuje na zatwierdzenie',
  requestedText: (ago) => (
    <>Prośba wysłana {ago}. Kod nawiązujący połączenia wychodzące skompiluje się, gdy operator strony zatwierdzi tę prośbę.</>
  ),
  declined: 'Odrzucone',
  declinedText: (ago) => <>Odrzucone przez operatora strony {ago}. Możesz wysłać nową prośbę z dokładniejszym opisem, czego potrzebuje aplikacja.</>,
  none: 'Niedozwolone',
  noneText:
    'Połączenia wychodzące po stronie serwera są zablokowane – kod wywołujący zewnętrzne API, otwierający gniazda lub wysyłający e-maile nie skompiluje się. Jeśli ta lambda potrzebuje dostępu wychodzącego, wyślij prośbę poniżej.',
  operatorSaid: 'Notatka operatora',
  purposeSaid: 'Zgłoszony cel',

  connects: 'Twój kod nawiązuje połączenia wychodzące, na które ta lambda nie ma jeszcze zgody. Kompilacja nie powiedzie się do czasu zatwierdzenia.',
  connectsWaiting: 'Twój kod nawiązuje połączenia wychodzące i skompiluje się, gdy operator zatwierdzi twoją prośbę.',

  askTitle: 'Poproś o łączność',
  askAgainTitle: 'Poproś ponownie',
  editTitle: 'Edytuj prośbę',
  purpose: 'Z jakimi usługami się łączy i w jakim celu?',
  purposeHint: 'Wymień zewnętrzne API lub hosty i opisz, co twoja lambda z nimi robi. Operator strony zapozna się z tym opisem.',
  purposeExample: 'api.open-meteo.com do pobierania prognozy pogody na stronę główną',
  send: 'Wyślij prośbę',
  save: 'Zapisz',
  cancel: 'Anuluj',
  edit: 'Edytuj cel',
  asked: 'Prośba wysłana. Operator strony ją rozpatrzy.',
  askFailed: 'Nie udało się wysłać prośby.',
  withdraw: 'Wycofaj prośbę',
  withdrawn: 'Wycofano prośbę.',
  giveUp: 'Cofnij łączność',
  givenUp: 'Łączność wychodząca została wyłączona.',
  giveUpTitle: 'Wyłączyć łączność wychodzącą?',
  giveUpText:
    'Połączenia wychodzące po stronie serwera zostaną natychmiast zablokowane, a funkcje, które na nich polegają, przestaną działać. Później możesz ponownie poprosić o dostęp.',
  keep: 'Pozostaw włączoną',
  failed: 'Coś poszło nie tak.',

  coversTitle: 'Objęte API',
  covers: ['HttpClient i WebRequest', 'Gniazda i klienty WebSocket', 'E-mail (SmtpClient)', 'Zapytania DNS i ping', 'Zdalne wczytywanie XML'],
  notCovered:
    'Żądania po stronie przeglądarki nie są ograniczone: twój frontend może wywoływać publiczne API bezpośrednio z przeglądarki, a żądania przychodzące, webhooki i WebSockety działają zawsze. W przypadku publicznych API obsługujących CORS preferuj wywołania z przeglądarki.',

  refused: 'Wymagana łączność wychodząca',
  refusedText: 'Ten kod łączy się z zewnętrznymi serwerami, co wymaga zgody operatora dla tej lambdy.',
  openConnectivity: 'Poproś o łączność',
};
