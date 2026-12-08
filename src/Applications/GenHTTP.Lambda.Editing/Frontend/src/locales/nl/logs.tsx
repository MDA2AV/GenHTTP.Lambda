import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'De logs konden niet worden geladen.',
  hint: (capturing, memory) =>
    'Livestream van requests, console-output en fouten.' +
    (capturing ? '' : ' Het vastleggen van console-output staat uit op deze installatie, dus je ziet alleen requests en fouten.') +
    (memory ? ' Opgeslagen in een gedeelde ringbuffer in het geheugen die de laatste minuten tot uren beslaat en bij een serverherstart wordt gewist.' : '') +
    ' IP-adressen van bezoekers worden verborgen.',
  featureHint: (capturing, memory) =>
    'Livestream van requests, output en fouten van het voorbeeld van dit concept.' +
    (capturing ? '' : ' Het vastleggen van console-output staat uit op deze installatie, dus je ziet alleen requests en fouten.') +
    ' Gescheiden gehouden van de logs van je live app.' +
    (memory ? ' Opgeslagen in het geheugen over de laatste minuten tot uren.' : ''),
  elsewhere:
    'Deze installatie stuurt logs door naar een externe logservice, waardoor ze hier niet zichtbaar zijn. Test je app rechtstreeks of vraag de beheerder van de site om foutdetails als dat nodig is.',
  nothingPreview: 'Nog geen logregels. Open het voorbeeld van het concept om requests hier te zien verschijnen.',
  search: 'Zoeken',
  searchLabel: 'Zoeken in logs',
  resume: 'Live updates hervatten',
  pause: 'Live updates pauzeren',
  paused: 'Gepauzeerd',
  live: 'Live',
  show: 'Filter',
  all: 'Alles',
  requests: 'Requests',
  output: 'Output',
  problems: 'Fouten',
  reading: 'Logs laden…',
  noProblems: 'Geen recente fouten in de logs.',
  nothing: 'Nog geen logregels. Open het adres van je lambda om requests hier te zien verschijnen.',
  noMatch: 'Geen overeenkomende logregels.',
  identical: (count) => `${count} identieke regels`,
  at: (domain) => `, op ${domain}`,
  from: (country) => `, uit ${country}`,
};
