import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community edition',
  headline: 'Het platform waarop je agents apps bouwen.',
  headlineAccent: 'Open source, op je eigen server.',
  intro:
    'Beschrijf een app voor de ingebouwde bouwagent, of koppel Claude Code, Codex of Cursor via MCP. Elke app is een C# GenHTTP-handler die op deze server wordt gecompileerd en binnen enkele seconden live staat, met een eigen database, secrets, versies en Git-repository.',
  describe: 'Maak een app',
  connect: 'Koppel je agent',
  write: 'Schrijf zelf code',

  featuresTitle: 'Inbegrepen bij elke app',
  features: [
    { title: 'Eigen URL', text: 'Elke app krijgt een eigen URL op deze server op basis van zijn publieke sleutel, en kan een eigen domein gebruiken zodra hij naar productie gaat.' },
    { title: 'Database', text: 'Een geïsoleerde SQLite- of PostgreSQL-database met schemamigraties en ondersteuning voor Entity Framework Core.' },
    { title: 'Workspace-bestanden', text: 'Een eigen map voor bestanden die de app aanmaakt, zoals uploads, exports en bijlagen.' },
    { title: 'Secrets', text: 'Versleuteld op de server. Agents vragen sleutels op naam aan, jij vult de waarden in en daarna zijn ze nooit meer uit te lezen.' },
    { title: 'Concepten en versies', text: 'Test wijzigingen in een concept met gekopieerde testdata voordat je ze online zet. Eerdere versies blijven beschikbaar om met één klik terug te draaien.' },
    { title: 'Git-toegang', text: 'Elke app is een Git-repository. Kloon hem, push naar main om een versie op te slaan (voeg -o deploy toe om hem online te zetten), of push een branch om een concept aan te maken.' },
    { title: 'Analytics', text: 'Server-side paginaweergaven, verwijzers en bezoekerslanden zonder cookies zodra je dit aanzet.' },
    { title: 'Exporteerbare code', text: 'Download elke app als zelfstandig .NET-project om overal te draaien, of publiceer de broncode.' },
  ],

  runsTitle: 'Hoe het draait',
  runs: [
    { title: 'Eén proces', text: 'De server, editor, API en gehoste apps draaien in één proces en bewaren alles in één datamap. De optionele bouwagent draait ernaast.' },
    {
      title: 'Pad- of subdomeinrouting',
      text: 'Apps draaien onder /lambda/ op het adres van deze installatie, of op een eigen subdomein als er een hostingdomein is ingesteld.',
    },
    {
      title: 'Model voor vertrouwde code',
      text: 'Apps worden rechtstreeks in het serverproces gecompileerd. Statische controles blokkeren bekende onveilige patronen, maar het is geen sandbox, dus draai alleen code die je vertrouwt.',
    },
    { title: 'Open source', text: 'Uitgebracht onder de MIT-licentie: bekijk, wijzig en draai het overal.' },
  ],
  repository: 'Broncode op GitHub bekijken',

  aroundTitle: 'Verken deze installatie',
  around: {
    demos: { title: 'Begin met een demo', text: 'Werkende sjablonen, waaronder een database-API, loginflow, live updates en een spel dat je kunt kopiëren en aanpassen.' },
    showcase: { title: 'Showcase', text: 'Live apps die eigenaren hier hebben uitgelicht.' },
    api: { title: 'REST API', text: 'Volledige HTTP-API die overeenkomt met de MCP-tools, gedocumenteerd met OpenAPI.' },
    sources: { title: 'Gepubliceerde broncode', text: 'Apps waarvan de eigenaren de broncode hebben gepubliceerd om te bekijken en te downloaden.' },
    admin: { title: 'Beheer', text: 'Beheer apps, limieten, blokkades en serverlogs met je admin-token.' },
    reference: { title: 'Referentie', text: 'Documentatie over configuratie, routes en beheer op GitHub.' },
  },
};
