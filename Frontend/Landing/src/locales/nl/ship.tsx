import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Koppel je agent',
  title: 'Publiceer vanuit de agent die je al gebruikt',
  intro:
    'Koppel Claude Code, Codex, Cursor of elke agent die MCP ondersteunt aan deze installatie. Je agent kan apps bouwen, wijzigingen testen in concepten, updates deployen en logs uitlezen, waarbij elke app een eigen URL en database krijgt.',
  stepsTitle: 'In drie stappen een app publiceren',
  step: (n) => `Stap ${n}`,
  steps: [
    {
      title: 'Eén keer koppelen',
      body: 'Voeg het adres van de MCP-server van deze installatie toe aan je agent. Een API-sleutel is niet nodig: elke app is beveiligd met een eigen editorsleutel.',
    },
    {
      title: 'Vraag hem te bouwen of te publiceren',
      body: 'Beschrijf een nieuwe app of vraag je agent om een bestaand project te publiceren. Hij schrijft de code, controleert de compilatie en zet de app online.',
    },
    {
      title: 'Bewaar de editorlink',
      body: 'Je krijgt een publieke app-URL en een eigen editorlink. Deel de app-URL met gebruikers en bewaar de editorlink voor toekomstige updates.',
    },
  ],
  sayLike: 'Probeer daarna bijvoorbeeld een prompt als',
  asks: ['Bouw een gastenboek met een goedkeuringspagina voor nieuwe berichten.', 'Publiceer deze app hier en stuur me de link.'],
  noAgent: 'Geen eigen agent? Gebruik de bouwagent',

  questionsTitle: 'Goed om te weten',
  questions: (create) => [
    [
      'Welke agents kunnen verbinden?',
      'Elke agent die externe MCP-servers via HTTP ondersteunt, waaronder Claude Code, Claude, Codex, Cursor en VS Code.',
    ],
    [
      'Hoe werk ik een app later bij?',
      'Geef de editorlink van de app mee aan je agent voor de volgende wijziging, of open hem in de editor om versies, code, items en logs te bekijken. Wijzigingen kun je eerst testen in een concept met testdata voordat ze online gaan.',
    ],
    [
      'Kan ik met Git aan een app werken?',
      'Ja. Elke app is een Git-repository: kloon hem vanuit de editor, push commits naar main om nieuwe versies te maken, of push een branch om een concept met een eigen voorbeeld te maken.',
    ],
    [
      'Waar gaan API-sleutels en wachtwoorden naartoe?',
      'Nooit in de code. Je agent geeft de namen van de benodigde secrets op en jij vult de waarden in de editor in. Waarden worden versleuteld opgeslagen en kunnen nooit meer worden uitgelezen, ook niet door de agent.',
    ],
    [
      'Kan ik een app schrijven zonder agent?',
      <>Ja. Je kunt {create('zelf de code schrijven')} op basis van een van de demo’s. Elke app is een C# GenHTTP-handler die rechtstreeks op deze server wordt gecompileerd.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Bouw een verlofaanvraagformulier met een goedkeuringspagina voor de teamleider.',
        'Publiceer deze app hier en stuur me de link.',
      ],
    },
  },
};
