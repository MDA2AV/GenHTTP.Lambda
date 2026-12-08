import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Kon domeininstellingen niet laden.',
  reaching: (domain) => `Requests naar ${domain} gaan nu naar deze lambda.`,
  saveFailed: 'Kon domein niet opslaan.',
  removed: 'Eigen domein verwijderd. Deze lambda is nu weer bereikbaar via het standaardadres.',
  removeFailed: 'Kon domein niet verwijderen.',
  hint:
    'Je pakket ondersteunt een eigen domein voor deze lambda. Laat je DNS-records eerst naar deze server wijzen en vul het domein hieronder in. Verkeer naar de oude gehoste URL wordt automatisch doorgestuurd.',
  loading: 'Laden…',
  example: 'jouw-domein.nl',
  open: (domain) => `${domain} openen`,
  label: 'Eigen domein',
  serving: (domain) => <>Actief op {domain}. Het standaardadres stuurt automatisch hierheen door.</>,
  none: 'Nog geen eigen domein ingesteld. Vul een subdomein (shop.example.com) of een hoofddomein (example.com) in.',
  change: 'Wijzigen',
  use: 'Domein opslaan',
  remove: 'Verwijderen',
  confirm: 'Eigen domein verwijderen?',
  keep: 'Domein behouden',
  confirmText: (domain) => (
    <>
      Requests naar {domain} gaan direct niet meer naar deze lambda en het standaardadres bedient de app weer
      rechtstreeks. De DNS-records bij je provider blijven ongewijzigd.
    </>
  ),
  point: 'Laat je domein naar deze server wijzen',
  check: 'DNS opnieuw controleren',
  records:
    'Voeg deze DNS-records toe bij je domeinprovider. Je kunt de AAAA-records weglaten als je geen IPv6 nodig hebt.',
  www: (www, domain) => (
    <>
      Requests naar {www} worden doorgestuurd naar {domain}, zodat zoekmachines één canonieke URL indexeren. De
      www-records zijn optioneel.
    </>
  ),
  noTarget:
    'Voor deze installatie is nog geen openbaar DNS-doel ingesteld. Vraag je beheerder waar je domein naartoe moet wijzen.',
  type: 'Type',
  name: 'Naam',
  value: 'Waarde',
  pointsHere: (domain) => <>{domain} wijst naar deze server.</>,
  alsoElsewhere: (addresses) =>
    ` Het verwijst ook naar ${addresses}, wat van een andere server is; bezoekers die daar uitkomen, bereiken deze lambda niet.`,
  elsewhere: (addresses) => `Verwijst nu naar ${addresses}, wat nog niet overeenkomt met deze server.`,
  wait: 'Het kan even duren voordat DNS-wijzigingen overal actief zijn, maximaal tot de TTL van het vorige record.',
  cname: 'Een CNAME-record gebruiken',
  cnameText: (target) => (
    <>
      Voor een subdomein kun je een CNAME-record naar {target} laten wijzen, zodat IP-wijzigingen van de server
      automatisch worden gevolgd. Houd rekening met een paar nadelen:
    </>
  ),
  cnameRoot: (example) => (
    <>
      CNAME-records zijn niet toegestaan op de root van een domein ({example}) naast standaard apex-records. Sommige
      DNS-providers bieden ALIAS, ANAME of CNAME-flattening als alternatief.
    </>
  ),
  cnameAlone: 'Een hostnaam met een CNAME kan geen andere records hebben, zoals MX (e-mail) of TXT (verificatie).',
  cnameLookup: 'Clients doen één extra DNS-lookup bij het verbinden.',
  copy: 'Kopiëren',
  copyValue: (value) => `${value} kopiëren`,
};
