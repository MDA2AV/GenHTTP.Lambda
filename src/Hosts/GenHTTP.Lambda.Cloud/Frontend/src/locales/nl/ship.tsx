import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Gratis hosting voor vibe-coded apps',
  title: 'Van localhost naar een live link',
  intro:
    'Heb je met Claude Code, Codex of Cursor een app gebouwd die alleen lokaal draait? Koppel je agent en zeg dat hij hem hier moet publiceren. Binnen een paar minuten staat de app live op een openbare URL, met een eigen database en realtime updates voor elke bezoeker.',
  facts: ['Gratis', 'Geen account', 'Geen creditcard', 'Niets te installeren'],

  stepsTitle: 'Je app online zetten in drie stappen',
  step: (n) => `Stap ${n}`,
  steps: [
    {
      title: 'Koppel je agent één keer',
      body: 'Voeg het adres van onze remote MCP-server toe aan Claude Code, Codex, Cursor of een andere geschikte agent. Instellen duurt nog geen minuut en hoeft maar één keer.',
    },
    {
      title: 'Laat hem publiceren',
      body: 'Vraag je agent om de app hier online te zetten. Hij past je app aan, deployt hem en controleert of hij reageert — zonder GitHub-repo, CI-pipeline of Docker-configuratie.',
    },
    {
      title: 'Deel de link',
      body: 'Je krijgt een openbare URL en een persoonlijke editorlink. Deel de openbare link met wie je wilt, en bewaar de editorlink om later wijzigingen aan te brengen.',
    },
  ],

  togetherTitle: 'Meer dan statische hosting: database en multiplayer ingebouwd',
  together:
    'Statische hosts sturen elke browser een losse kopie, waardoor alles wat in localStorage wordt opgeslagen op één apparaat blijft. Hier krijgt elke app een eigen database en realtime server-push. Acties zijn voor iedereen direct zichtbaar en gegevens blijven tussen bezoeken bewaard.',
  sayLike: 'Probeer dan in je project bijvoorbeeld een prompt als',
  asks: [
    'Publiceer deze app op GenHTTP Lambda en stuur me de link.',
    'Zorg dat de highscores gedeeld worden, zodat iedereen dezelfde live ranglijst ziet.',
  ],

  questionsTitle: 'Voordat je app online gaat',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'Is het echt gratis?',
      <>
        Ja, zonder registratie, creditcard of proefperiode. Je app blijft online zolang hij gebruikt wordt. Na {offline}{' '}
        dagen zonder bezoek of wijziging gaat hij offline, en na {removed} dagen wordt hij verwijderd.
      </>,
    ],
    [
      'Kunnen Claude Code, Codex of Cursor mijn app hier deployen?',
      'Ja, net als elke andere agent die remote MCP-servers ondersteunt. Voeg het MCP-adres één keer toe en vraag de agent om de app te publiceren. Hij deployt je app, controleert of hij draait en geeft je de link.',
    ],
    [
      'Waarom kunnen mijn vrienden mijn localhost-link niet openen?',
      'Omdat localhost alleen naar je eigen computer verwijst zolang de app daar draait. Tunnels stoppen zodra je je laptop dichtklapt. Als je hier publiceert, draait de app op onze servers zodat de link dag en nacht blijft werken.',
    ],
    [
      'Heb ik een server, een backend of Supabase nodig?',
      'Nee. Elke app heeft standaard een eigen database, bestandsopslag en realtime updates, zonder dat je een extra backenddienst hoeft in te stellen of te betalen.',
    ],
    [
      'Kan ik mijn game multiplayer maken zonder zelf een server te draaien?',
      'Ja. Omdat elke app met een echte backend op onze servers draait, hoef je je agent alleen te vragen je game multiplayer te maken. Zetten en scores worden dan direct gesynchroniseerd in elke geopende browser.',
    ],
    [
      'Moet mijn app een bepaald framework of een vaste structuur hebben?',
      'Nee. Je agent zorgt voor de omzetting: frontend-pagina’s, stijlen en afbeeldingen worden direct geüpload, en eventuele serverlogica wordt aangepast zodat die op GenHTTP Lambda draait.',
    ],
    [
      'Hoe werk ik hem later bij?',
      'Bewaar de editorlink die je bij het publiceren krijgt. Geef die aan je agent voor vervolgwijzigingen, of open hem in je browser. Elke update maakt een nieuwe versie op dezelfde URL, en je kunt altijd terug naar een eerdere versie.',
    ],
    [
      'Kan ik wijzigingen pushen met Git?',
      'Ja. Elke app is ook een Git-repository. Kopieer de kloon-URL uit de editor, breng lokaal wijzigingen aan en push: commits op main maken nieuwe versies aan, en het pushen van een branch maakt een concept met een eigen voorbeeld-URL.',
    ],
    [
      'Waar laat ik mijn API-sleutels?',
      'Nooit in je code. Je agent geeft de naam op van de sleutel die hij nodig heeft, en jij vult de waarde in de editor in. Waarden worden versleuteld opgeslagen en kunnen nooit door de editor of de agent worden uitgelezen.',
    ],
    [
      'Kan ik mijn code later exporteren?',
      'Ja, de code is van jou. Download op elk moment een zelfstandig project inclusief database vanuit de editor, of kloon de volledige Git-geschiedenis.',
    ],
    [
      'Kan ik het ook op mijn eigen server hosten?',
      <>
        Ja. GenHTTP Lambda is open source, en de community-editie draait hetzelfde platform in één Docker-container op je
        eigen server. Zie {selfHosting('Cloud vs. zelf hosten')} voor meer informatie.
      </>,
    ],
    [
      'Wie kan mijn app zien?',
      <>
        Iedereen met de link. Je app wordt nergens openbaar getoond, tenzij je hem toevoegt aan de {showcase('showcase')}.
      </>,
    ],
    [
      'Zijn er beperkingen aan wat ik mag publiceren?',
      <>
        Er gelden standaard veiligheidsregels, zoals geen phishing, malware of schadelijke inhoud. Onze{' '}
        {terms('gebruiksvoorwaarden')} zijn kort en duidelijk.
      </>,
    ],
  ],
  noAgent: 'Heb je geen eigen agent? Bouw hem dan hier',

};
