import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Apps voor je team',
  headline: 'Beschrijf de tool die je team nodig heeft.',
  headlineAccent: 'Een AI-agent bouwt en host hem hier.',
  intro:
    'Formulieren, boekingskalenders of teamoverzichten: beschrijf in gewone taal wat je nodig hebt. Binnen een paar minuten heb je een link om met collega’s te delen, en later pas je hem op dezelfde manier aan zonder te programmeren.',
  describe: 'Maak een app',
  own: 'Gebruik je eigen AI-agent',

  examplesTitle: 'Wat teams hier bouwen',
  examples: [
    { title: 'Formulieren en goedkeuringen', text: 'Verlofaanvragen, inkopen en feedbackformulieren met heldere goedkeuringsstappen.' },
    { title: 'Reserveringen', text: 'Vergaderruimtes, flexplekken en apparatuurroosters, zodat iedereen ziet wat er beschikbaar is.' },
    { title: 'Lijsten en overzichten', text: 'Supportaanvragen, voorraden en inwerkchecklists waarbij duidelijk is wie wat oppakt.' },
    { title: 'Teampagina’s', text: 'Roosters, handboeken en mededelingen via één link die iedereen in het team kan openen.' },
  ],

  stepsTitle: 'Zo werkt het',
  steps: [
    {
      title: 'Beschrijf wat je nodig hebt',
      text: 'Leg uit wat de app moet doen zoals je het aan een collega zou vertellen, of kies een van de voorbeelden onder het invoerveld.',
    },
    {
      title: 'Deel de link',
      text: 'Binnen een paar minuten staat je app hier online. Deel de applink met je team en bewaar je editorlink om hem later aan te passen.',
    },
    {
      title: 'Blijf aanpassen',
      text: 'Kom terug in dezelfde chat om functies toe te voegen, iets aan te passen of te vragen naar het gebruik en de inzendingen. Eerdere versies blijven bewaard, zodat je altijd terug kunt.',
    },
  ],

  questionsTitle: 'Handig om te weten',
  questions: (showcase) => [
    ['Moet ik kunnen programmeren?', 'Nee. Beschrijf wat je app moet doen en de agent regelt de rest. Je hoeft nooit naar code te kijken.'],
    ['Wie kan mijn app openen?', 'Iedereen met de link die toegang heeft tot deze site. Deel hem met de collega’s die hem nodig hebben.'],
    ['Waar worden ingevoerde gegevens bewaard?', 'Elke app bewaart zijn eigen items rechtstreeks op deze installatie, die je organisatie beheert.'],
    [
      'Hoe vind ik mijn app later terug?',
      'Deze browser bewaart de apps die je maakt in de zijbalk op de bouwpagina. Gebruik op een ander apparaat je editorlink en bewaar die goed, want hij kan niet worden hersteld.',
    ],
    [
      'Wat als iets niet meer werkt?',
      'Vertel de agent in dezelfde chat wat er misging. Als een recente wijziging voor problemen zorgt, kun je in de editor van de app de vorige versie weer online zetten.',
    ],
    ['Kan ik zien wat collega’s hebben gebouwd?', <>Bekijk gedeelde interne apps in de {showcase('showcase')}.</>],
  ],
};
