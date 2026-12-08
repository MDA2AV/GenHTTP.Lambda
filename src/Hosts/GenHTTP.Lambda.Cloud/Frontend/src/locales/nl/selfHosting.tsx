import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Zelf hosten',

  eyebrow: 'Open source · cloud of zelf gehost',
  title: 'Gebruik het hier,',
  titleAccent: 'of host het zelf',
  intro:
    'GenHTTP Lambda is een open source AI-appbouwer onder de MIT-licentie. Gebruik het gehoste platform op genhttp.dev, of draai de community-editie op je eigen server als één enkele Docker-container. Beide draaien exact dezelfde apps; je kiest alleen waar ze staan en wie de server beheert.',

  cloud: {
    kicker: 'Cloud',
    name: 'genhttp.dev',
    summary: 'Open de site en begin met bouwen. Wij regelen de hosting, updates en het serveronderhoud.',
    points: ['Niets te installeren of te onderhouden', 'Apps draaien op een genhttp.run-adres', 'Ingebouwde bouwagent inbegrepen'],
    action: 'Maak een app',
  },
  community: {
    kicker: 'Zelf gehost',
    name: 'Community-editie',
    summary: 'Draai één Docker-container op je eigen server. Jij regelt de hosting, updates en limieten.',
    points: ['Eén container en één volume, geen aparte databaseserver', 'Apps draaien op je eigen adres of domein', 'Optionele bouwagent als extra container'],
    action: 'Zelf hosten',
  },

  sameTitle: 'Inbegrepen in beide edities',
  sameText: 'De community-editie biedt alle functies. Elke app krijgt in beide edities dezelfde mogelijkheden:',
  same: [
    'Ingebouwde bouwagent',
    'Je eigen agent koppelen via MCP',
    'Volledige REST API',
    'Eenvoudige en volledige editorweergave',
    'Concepten met testdata',
    'Versiegeschiedenis en terugzetten',
    'Items, bestanden, sleutels en wachtwoorden',
    'Analytics zonder cookies',
    'Eigen domeinen',
    'Git-toegang en projectdownloads',
    'Showcase en open source publiceren',
  ],

  differTitle: 'Waarin ze verschillen',
  aspect: 'Aspect',
  rows: (offline) => [
    ['Waar apps draaien', 'Op onze gehoste servers', 'Op jouw server, in één container met één volume'],
    ['Aan de slag', 'Open de bouwpagina, geen account nodig', 'Start de Docker-image en open de URL'],
    ['Serverbeheer', 'Door ons beheerd', 'Door jou beheerd'],
    ['Kosten', 'Gratis te proberen; productie beschikbaar voor non-profits op aanvraag en bedrijven in overleg', 'Gratis software; je betaalt alleen voor je eigen server'],
    ['App-URL’s', 'Subdomein op genhttp.run', 'Pad onder jouw URL, of subdomeinen op je eigen domein'],
    ['Eigen domein', 'Beschikbaar voor apps in productie (je registreert het domein zelf)', 'Beschikbaar voor elke app die je naar productie verplaatst'],
    ['Inactieve apps', `Offline gehaald na ${offline} dagen zonder bezoek of wijzigingen (behalve apps in productie)`, 'Door jou ingesteld'],
    ['Limieten en regels', 'Door ons vastgesteld volgens onze gebruiksvoorwaarden', 'Door jou ingesteld in het beheerpaneel'],
    ['Bouwagent', 'Inbegrepen met een dagelijkse limiet voor verzoeken', 'Optioneel, met je eigen Claude-abonnement of API-sleutel'],
    ['Gebruiksrapporten', 'Geen', 'Dagelijks anoniem overzicht (versie, omgeving, instellingen en totale aantallen, nooit app-inhoud of persoonsgegevens). Kan worden uitgezet.'],
  ],

  moveTitle: 'Overstappen tussen edities',
  move:
    'Op beide edities draaien dezelfde apps. Verplaats een app met Git door een doel-app aan te maken en de bestanden ernaartoe te pushen, of download een zelfstandig .NET-project inclusief de SQLite-database.',

  pickTitle: 'Welke optie past het best',
  pickCloud: {
    title: 'Kies genhttp.dev voor',
    points: [
      'Snel een app online zetten zonder zelf een server te draaien',
      'Openbare apps delen met gebruikers, waar dan ook',
      'Hosting, beveiliging en updates aan ons overlaten',
    ],
  },
  pickCommunity: {
    title: 'Kies de community-editie voor',
    points: [
      'Apps en items op je eigen infrastructuur houden',
      'Interne tools bouwen voor je team of besloten netwerk',
      'Volledige controle over limieten, regels en bewaartermijnen',
    ],
  },

  startTitle: 'Aan de slag',
  startCloud: {
    title: 'Op genhttp.dev',
    text: 'Beschrijf een app op de bouwpagina of koppel je eigen coding agent. Je hebt geen account nodig.',
  },
  startCommunity: {
    title: 'Op je eigen server',
    text: 'Start de container met één commando, open het adres en koppel je agent. Alle installatiedetails staan in de README.',
  },
  connect: 'Koppel je agent',
  readme: 'Lees de README',
  dockerHub: 'Bekijk op Docker Hub',

  sourceTitle: 'Open source',
  source: (github) => (
    <>
      GenHTTP Lambda wordt uitgebracht onder de MIT-licentie. De broncode, issues en releases staan op {github('GitHub')}.
    </>
  ),
};
