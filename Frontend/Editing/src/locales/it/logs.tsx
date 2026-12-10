import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Impossibile caricare i log.',
  hint: (capturing, memory) =>
    'Flusso in tempo reale di richieste, output della console ed errori.' +
    (capturing ? '' : ' La registrazione dell’output della console è disattivata su questa installazione, quindi vengono mostrati solo richieste ed errori.') +
    (memory ? ' I log sono conservati in un buffer circolare condiviso in memoria che copre dagli ultimi minuti alle ultime ore e si svuota al riavvio del server.' : '') +
    ' Gli indirizzi IP dei visitatori sono nascosti.',
  featureHint: (capturing, memory) =>
    'Flusso in tempo reale di richieste, output ed errori dall’anteprima di questa bozza.' +
    (capturing ? '' : ' La registrazione dell’output della console è disattivata su questa installazione, quindi vengono mostrati solo richieste ed errori.') +
    ' È separato dai log della tua app online.' +
    (memory ? ' È conservato in memoria e copre dagli ultimi minuti alle ultime ore.' : ''),
  elsewhere:
    'Questa installazione inoltra i log a un servizio esterno, quindi non sono visibili qui. Prova direttamente la tua app oppure chiedi al gestore del sito se ti servono dettagli sugli errori.',
  nothingPreview: 'Ancora nessuna riga di log. Apri l’anteprima della bozza per vedere comparire qui le richieste.',
  search: 'Cerca',
  searchLabel: 'Cerca nei log',
  resume: 'Riprendi gli aggiornamenti in tempo reale',
  pause: 'Metti in pausa gli aggiornamenti in tempo reale',
  paused: 'In pausa',
  live: 'Live',
  show: 'Filtra',
  all: 'Tutto',
  requests: 'Richieste',
  output: 'Output',
  problems: 'Errori',
  reading: 'Caricamento dei log…',
  noProblems: 'Nessun errore recente nel log.',
  nothing: 'Ancora nessuna riga di log. Apri l’indirizzo della tua lambda per vedere comparire qui le richieste.',
  noMatch: 'Nessuna riga di log corrispondente.',
  identical: (count) => `${count} righe identiche`,
  at: (domain) => `, su ${domain}`,
  from: (country) => `, paese: ${country}`,
};
