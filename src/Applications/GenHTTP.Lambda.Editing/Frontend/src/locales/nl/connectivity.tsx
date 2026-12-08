import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Bepaalt of server-side C#-code uitgaande netwerkverbindingen mag maken (HTTP-verzoeken, sockets, SMTP). Omdat lambdas een server delen, wordt uitgaande connectiviteit per lambda ingeschakeld via het pakket of na goedkeuring door de beheerder.',

  /** The state, as the heading of the card at the top of the section. */
  included: (tier) => `Inbegrepen in ${tier}`,
  includedText: (tier) => `Uitgaande verbindingen zijn automatisch ingeschakeld als onderdeel van het ${tier}-pakket.`,
  allowed: 'Toegestaan',
  /** `ago` is a relative time, such as "3 days ago". */
  allowedText: (ago) => <>De beheerder van deze site heeft dit {ago} goedgekeurd. Server-side code kan verbinding maken met externe diensten.</>,
  requested: 'Wacht op goedkeuring',
  requestedText: (ago) => (
    <>
      Verzoek {ago} ingediend. Code die uitgaande verbindingen maakt wordt gecompileerd zodra de beheerder van deze site
      dit verzoek goedkeurt.
    </>
  ),
  declined: 'Afgewezen',
  declinedText: (ago) => <>De beheerder van deze site heeft dit {ago} afgewezen. Je kunt een nieuw verzoek indienen met meer uitleg over wat je app nodig heeft.</>,
  none: 'Niet toegestaan',
  noneText:
    'Uitgaande server-side verbindingen zijn geblokkeerd; code die externe API’s aanroept, sockets opent of e-mail verstuurt wordt niet gecompileerd. Dien hieronder een verzoek in als deze lambda uitgaande toegang nodig heeft.',
  /** Above the note of the operator, as they wrote it. */
  operatorSaid: 'Opmerking van beheerder',
  /** Above what the owner said the lambda connects to, and why. */
  purposeSaid: 'Opgegeven doel',

  /** Above the card, when the code online or the newest connects and may not. */
  connects: 'Je code maakt uitgaande verbindingen, wat voor deze lambda nog niet is toegestaan. Compileren mislukt totdat dit is goedgekeurd.',
  /** The same, while a request waits. */
  connectsWaiting: 'Je code maakt uitgaande verbindingen en wordt gecompileerd zodra de beheerder je verzoek goedkeurt.',

  /** The form that asks for it. */
  askTitle: 'Connectiviteit aanvragen',
  askAgainTitle: 'Opnieuw aanvragen',
  editTitle: 'Verzoek bewerken',
  purpose: 'Met welke diensten maakt de lambda verbinding, en waarom?',
  purposeHint: 'Noem de externe API’s of hosts en wat je lambda ermee doet. De beheerder van deze site beoordeelt dit.',
  purposeExample: 'api.open-meteo.com om weersverwachtingen op te halen voor de startpagina',
  send: 'Verzoek versturen',
  save: 'Opslaan',
  cancel: 'Annuleren',
  edit: 'Doel bewerken',
  asked: 'Verzoek verstuurd. De beheerder van deze site beoordeelt het.',
  askFailed: 'Het verzoek kon niet worden verstuurd.',
  withdraw: 'Verzoek intrekken',
  withdrawn: 'Verzoek ingetrokken.',
  giveUp: 'Connectiviteit intrekken',
  givenUp: 'Uitgaande connectiviteit uitgeschakeld.',
  giveUpTitle: 'Uitgaande connectiviteit uitschakelen?',
  giveUpText:
    'Uitgaande server-side verbindingen worden direct geblokkeerd en functies die ervan afhankelijk zijn werken niet meer. Je kunt later opnieuw toegang aanvragen.',
  keep: 'Ingeschakeld houden',
  failed: 'Er is iets misgegaan.',

  /** What counts as connecting, as a short list beside the card. */
  coversTitle: 'Betrokken API’s',
  covers: ['HttpClient en WebRequest', 'Sockets en WebSocket-clients', 'E-mail (SmtpClient)', 'DNS-lookups en ping', 'Externe XML laden'],
  /** Under the list: what needs none of this. */
  notCovered:
    'Verzoeken vanuit de browser zijn niet beperkt: je frontend kan openbare API’s rechtstreeks vanuit de browser aanroepen, en inkomende verzoeken, webhooks en WebSockets werken altijd. Roep openbare API’s die CORS ondersteunen bij voorkeur vanuit de browser aan.',

  /** In the dialog that says a deployment was refused, when the reason is the lambda's connectivity. */
  refused: 'Uitgaande connectiviteit vereist',
  refusedText: 'Deze code maakt verbinding met externe servers, waarvoor goedkeuring van de beheerder nodig is voor deze lambda.',
  openConnectivity: 'Connectiviteit aanvragen',
};
