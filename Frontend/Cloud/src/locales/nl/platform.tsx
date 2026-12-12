import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Gratis app maken met AI, incl. hosting',
  title: 'Maak in enkele minuten een app met AI.',
  titleAccent: 'Al het andere is al ingebouwd.',
  intro:
    'Beschrijf een app aan onze AI-agent, of koppel Claude Code, Codex of Cursor. Hij staat binnen enkele minuten online, met gratis hosting en een link om te delen, met een eigen database, versiegeschiedenis, analytics en ondersteuning voor een eigen domein.',
  build: 'Maak een app',
  ownAgent: 'Gebruik je eigen agent',
  free: 'Gratis te proberen, zonder account of creditcard.',
  heroAlt: 'Een tennisclub vraagt om een website voor baanreserveringen, en de agent bevestigt dat die online staat met een link om hem te openen en een editorlink om te bewaren',
  example: 'Elke schermafbeelding op deze pagina toont dezelfde voorbeeldapp: een website voor baanreserveringen van een tennisclub.',
  stats: {
    live: 'Live op deze instantie',
    note: 'Alles gehost op één GenHTTP-server',
    apps: 'Gehoste apps',
    appsSub: 'op deze instantie',
    requests: 'Verzoeken per dag',
    requestsSub: 'gemiddeld dagelijks verkeer',
    memory: 'Geheugen in gebruik',
    memorySub: 'totaal proces-RAM',
    cpu: 'CPU-gebruik',
    cpuSub: 'over alle cores',
  },

  contents: 'Op deze pagina',

  makeTitle: 'Bouw en pas aan in gewone taal',
  makeText: 'Beschrijf wat je wilt en vraag om wijzigingen wanneer je die nodig hebt. Je hoeft nooit code te schrijven of te lezen.',

  behindTitle: 'Database, versiegeschiedenis en analytics voor elke app',
  behindText:
    'Alles wat je nodig hebt om een echte app te draaien is ingebouwd en makkelijk te beheren, ook als je geen code leest.',

  yoursTitle: 'Volledige controle wanneer je dat wilt',
  yoursText: 'Ook gebouwd voor ontwikkelaars, en voor iedereen die volledig eigenaar wil zijn van zijn app.',

  features: {
    build: {
      name: 'Bouwen',
      title: 'Beschrijf het en ga live',
      text: 'Vertel onze agent wat je nodig hebt, of gebruik Claude Code, Codex of Cursor. Binnen enkele minuten staat je app live op een eigen link, zonder dat je een server, database of account hoeft in te stellen.',
      points: ['Gebruik onze ingebouwde agent of koppel je eigen agent via MCP', 'Binnen enkele minuten een deelbare link', 'Gratis om te beginnen, zonder account'],
      alt: 'De reserveringspagina met vier banen per uur en gelabelde geboekte tijden',
    },
    change: {
      name: 'Aanpassen',
      title: 'Stel vragen en vraag om wijzigingen',
      text: 'Je apps blijven in je lijst op de bouwpagina staan, elk met een eigen chat. Vraag naar bezoekers, inzendingen of problemen, of beschrijf wat je wilt aanpassen. Je kunt de editorlink ook delen met je eigen agent.',
      points: ['Vraag naar bezoekers, items en fouten', 'Zet werkende wijzigingen automatisch online of bekijk ze eerst als concept', 'De code blijft uit beeld, tenzij je die wilt bekijken'],
      alt: 'De bouwpagina met een vraag over de baanreserveringen van die week, het antwoord van de agent en een concept dat klaarstaat om te testen',
    },
    drafts: {
      name: 'Concepten',
      title: 'Bekijk wijzigingen voordat anderen ze zien',
      text: 'Grotere aanpassingen beginnen in een concept: een apart voorbeeld van je app dat draait op een kopie van je items. Je kunt vrijuit testen zonder de live gegevens te raken, en zet het daarna met één klik online.',
      points: ['Een aparte voorbeeldlink om te testen en feedback te vragen', 'Testdata gekopieerd van je live items', 'Online zetten als het klaar is, of weggooien'],
      alt: 'Een voorbeeld van een concept van de reserveringspagina, waarop de lessen van de trainer in het paars staan met testdata',
    },
    history: {
      name: 'Geschiedenis',
      title: 'Elke wijziging bewaard, met één klik terug te draaien',
      text: 'Elke aanpassing maakt een nieuwe versie met een duidelijke notitie van wat er veranderd is. Gaat er iets mis, dan schakel je met één klik terug naar een eerdere versie op dezelfde link, terwijl al je items behouden blijven.',
      points: ['Duidelijke samenvatting van wat er is aangevraagd en gewijzigd', 'Schakel met één klik terug naar een eerdere versie', 'Items worden gedeeld tussen versies, zodat er niets verloren gaat'],
      alt: 'De geschiedenis van de app met versies op volgorde, waarbij de nieuwste versie als online staat gemarkeerd',
    },
    about: {
      name: 'Over de app',
      title: 'Ingebouwde documentatie die altijd actueel blijft',
      text: 'Bij elke aanpassing legt de agent vast wat je app doet, wie hem gebruikt en waarom hij werkt zoals hij werkt. Je leest dit in gewone taal, en toekomstige aanpassingen bouwen voort op die context in plaats van te gokken.',
      points: ['Samenvatting in gewone taal van wat de app doet', 'Belangrijke ontwerpkeuzes bewaard voor toekomstige wijzigingen', 'Testnotities bewaard bij elke versie'],
      alt: 'De Over-weergave met een beschrijving van de baanreserveringsapp, de gebruikers en de functies in gewone taal',
    },
    records: {
      name: 'Items',
      title: 'Ingebouwde database en bestandsopslag',
      text: 'Reserveringen, aanmeldingen en scores worden opgeslagen in de eigen database van je app en blijven bij updates veilig bewaard. Bekijk elke tabel rechtstreeks in de editor, naast de bestanden die je app opslaat.',
      points: ['Een eigen database voor elke app die er een nodig heeft', 'Tabellen rechtstreeks in de editor bekijken', 'Opgeslagen bestanden direct naast je items'],
      alt: 'De Items-weergave met reserveringen en leden, tabel voor tabel',
    },
    keys: {
      name: 'Sleutels en wachtwoorden',
      title: 'Sleutels en wachtwoorden blijven privé',
      text: 'Als je app een wachtwoord of sleutel voor een externe dienst nodig heeft, vraagt de agent er alleen bij naam om. Jij vult de waarde in de editor in; die wordt versleuteld opgeslagen en nooit meer getoond. Alleen je app kan hem lezen.',
      points: ['De agent ziet je waarden nooit', 'Versleuteld opgeslagen en nooit meer getoond', 'Waarden op elk moment bijwerken of vervangen'],
      alt: 'De weergave Sleutels en wachtwoorden met een ingesteld receptiewachtwoord waarvan de waarde verborgen is',
    },
    analytics: {
      name: 'Analytics',
      title: 'Privacyvriendelijke bezoekersstatistieken, zonder cookies',
      text: 'Schakel Analytics in om bezoekersaantallen, paginaweergaven, verwijzers en apparaattypen te zien. Alles wordt op de server geteld, zonder cookies of trackingscripts.',
      points: ['Bezoekers, paginaweergaven en verwijzers', 'Geen cookies en geen persoonlijke tracking', 'Uitgeschakeld totdat je het aanzet'],
      alt: 'Analytics-grafiek met het dagelijkse aantal bezoekers van de afgelopen 30 dagen',
    },
    domain: {
      name: 'Domein',
      title: 'Gebruik je eigen domein',
      text: 'Elke app start op een gehoste link. Zodra je app klaar is om te groeien, verhuis je hem naar je eigen domein met behoud van dezelfde app, editor en items. Bezoekers op de oude link worden automatisch doorgestuurd.',
      points: ['Beschikbaar voor non-profits op aanvraag en voor bedrijven in overleg', 'Behoud dezelfde app, editor en items', 'Oude links sturen automatisch door'],
      alt: 'Het adres van de app dat verhuist van een genhttp.run-link naar het eigen domein van de tennisclub',
    },
    code: {
      name: 'Code en Git',
      title: 'Bekijk, kloon of exporteer je code op elk moment',
      text: 'Zet de editor op volledige weergave om de code, logs en statistieken van elke versie te bekijken. Kloon de repository met Git en push updates, of download een losstaand .NET-project dat je overal kunt draaien.',
      points: ['Bestanden tussen versies vergelijken', 'Git-workflow: commits op main maken versies aan, branches maken concepten aan', 'Download een losstaand project inclusief je database'],
      alt: 'De volledige weergave van de editor met de bestanden en broncode van de app',
    },
    publish: {
      name: 'Showcase en bron',
      title: 'Presenteer je app of deel de broncode',
      text: 'Zet je app in de Showcase zodat anderen hem kunnen proberen, of publiceer de broncode onder een open-sourcelicentie zodat iedereen die kan lezen, een ster kan geven en kan downloaden. Je items, bestanden en sleutels worden nooit meegestuurd.',
      points: ['In de Showcase met een screenshot en samenvatting', 'Broncode publiceren onder MIT of een andere open-sourcelicentie', 'Items, sleutels en bezoekersgegevens blijven altijd privé'],
      alt: 'Gepubliceerde broncodeweergave van de baanreserveringsapp met bestanden, documentatie, versies en de MIT-licentie',
    },
  },

  draftBadge: 'Concept',
  domainOwn: 'Productie',
  domainSubject: 'Aanvraag voor een eigen domein',
  domainAsk: 'Vraag naar een domein',
  zoom: 'Vergroten',
  close: 'Sluiten',

  closeTitle: 'Gratis te proberen.',
  closeAccent: 'Geen account nodig.',
  closeBuild: 'Maak een app',
  closeShip: 'Publiceer je app',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda is open source. Gebruik het hier of {selfHosting('host het zelf op je eigen server')}. De code staat op{' '}
      {github('GitHub')}.
    </>
  ),
};
