import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Legt fest, ob serverseitiger C#-Code ausgehende Netzwerkverbindungen herstellen darf (HTTP-Anfragen, Sockets, SMTP). Da sich Lambdas einen Host teilen, wird die ausgehende Konnektivität pro Lambda freigeschaltet – entweder über den Tarif oder nach Freigabe durch den Betreiber.',

  /** The state, as the heading of the card at the top of the section. */
  included: (tier) => `In ${tier} enthalten`,
  includedText: (tier) => `Ausgehende Verbindungen sind im Tarif ${tier} automatisch freigeschaltet.`,
  allowed: 'Erlaubt',
  /** `ago` is a relative time, such as "3 days ago". */
  allowedText: (ago) => <>Vom Betreiber dieser Website {ago} freigegeben. Serverseitiger Code kann sich mit externen Diensten verbinden.</>,
  requested: 'Freigabe ausstehend',
  requestedText: (ago) => (
    <>Freigabe {ago} angefragt. Code mit ausgehenden Verbindungen wird kompiliert, sobald der Betreiber dieser Website die Anfrage freigibt.</>
  ),
  declined: 'Abgelehnt',
  declinedText: (ago) => <>Vom Betreiber dieser Website {ago} abgelehnt. Sie können eine neue Anfrage senden und genauer beschreiben, was Ihre App benötigt.</>,
  none: 'Nicht erlaubt',
  noneText:
    'Ausgehende serverseitige Verbindungen sind gesperrt; Code, der externe APIs aufruft, Sockets öffnet oder E-Mails sendet, wird nicht kompiliert. Stellen Sie unten eine Anfrage, wenn dieses Lambda ausgehenden Zugriff benötigt.',
  /** Above the note of the operator, as they wrote it. */
  operatorSaid: 'Hinweis des Betreibers',
  /** Above what the owner said the lambda connects to, and why. */
  purposeSaid: 'Angegebener Zweck',

  /** Above the card, when the code online or the newest connects and may not. */
  connects: 'Ihr Code baut ausgehende Verbindungen auf, was für dieses Lambda noch nicht freigegeben ist. Die Kompilierung schlägt fehl, bis die Freigabe erteilt wird.',
  /** The same, while a request waits. */
  connectsWaiting: 'Ihr Code baut ausgehende Verbindungen auf und wird kompiliert, sobald der Betreiber Ihre Anfrage freigibt.',

  /** The form that asks for it. */
  askTitle: 'Konnektivität anfragen',
  askAgainTitle: 'Erneut anfragen',
  editTitle: 'Anfrage bearbeiten',
  purpose: 'Mit welchen Diensten verbindet es sich, und warum?',
  purposeHint: 'Nennen Sie die externen APIs oder Hosts und wofür Ihr Lambda sie nutzt. Der Betreiber dieser Website prüft diese Angaben.',
  purposeExample: 'api.open-meteo.com zum Abrufen von Wettervorhersagen für die Startseite',
  send: 'Anfrage senden',
  save: 'Speichern',
  cancel: 'Abbrechen',
  edit: 'Zweck bearbeiten',
  asked: 'Anfrage gesendet. Der Betreiber dieser Website prüft sie.',
  askFailed: 'Anfrage konnte nicht gesendet werden.',
  withdraw: 'Anfrage zurückziehen',
  withdrawn: 'Anfrage zurückgezogen.',
  giveUp: 'Konnektivität widerrufen',
  givenUp: 'Ausgehende Konnektivität deaktiviert.',
  giveUpTitle: 'Ausgehende Konnektivität deaktivieren?',
  giveUpText:
    'Ausgehende serverseitige Verbindungen werden sofort gesperrt, und Funktionen, die darauf angewiesen sind, funktionieren nicht mehr. Sie können den Zugriff später erneut anfragen.',
  keep: 'Aktiviert lassen',
  failed: 'Etwas ist schiefgelaufen.',

  /** What counts as connecting, as a short list beside the card. */
  coversTitle: 'Betroffene APIs',
  covers: ['HttpClient und WebRequest', 'Sockets und WebSocket-Clients', 'E-Mail (SmtpClient)', 'DNS-Abfragen und Ping', 'Laden externer XML-Daten'],
  /** Under the list: what needs none of this. */
  notCovered:
    'Anfragen aus dem Browser sind nicht eingeschränkt: Ihr Frontend kann öffentliche APIs direkt im Browser aufrufen, und eingehende Anfragen, Webhooks und WebSockets funktionieren immer. Rufen Sie öffentliche APIs mit CORS-Unterstützung am besten direkt im Browser auf.',

  /** In the dialog that says a deployment was refused, when the reason is the lambda's connectivity. */
  refused: 'Ausgehende Konnektivität erforderlich',
  refusedText: 'Dieser Code verbindet sich mit externen Servern. Dafür benötigt dieses Lambda eine Freigabe durch den Betreiber.',
  openConnectivity: 'Konnektivität anfragen',
};
