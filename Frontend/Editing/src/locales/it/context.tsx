import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Documentazione',
    titleSimple: 'Informazioni sulla tua app',
    hint: 'Descrive cosa fa l’app, a chi si rivolge e le principali decisioni tecniche. Gli agenti aggiornano questa documentazione a ogni modifica e la salvano in ogni versione, così anche tornando indietro resta sempre allineata.',
    hintSimple: 'Un riepilogo chiaro e semplice di cosa fa la tua app, tenuto aggiornato dall’agente a ogni modifica.',
    inDraft: 'Documentazione di questa bozza. Sostituirà quella online quando metterai online la bozza.',
    pages: { product: 'Prodotto', decisions: 'Decisioni' },
    emptyTitle: 'Ancora nessuna documentazione',
    emptyText: (code) => (
      <>
        Gli agenti salvano la documentazione di prodotto in {code('docs/product.md')} e le decisioni tecniche in{' '}
        {code('decisions.md')}, direttamente accanto al codice in ogni versione.
      </>
    ),
    emptySimpleTitle: 'Ancora nessuna descrizione',
    emptySimple: 'Chiedi all’agente di riassumere cosa fa la tua app. Terrà questa pagina aggiornata man mano che la tua app cambia.',
    ask: 'Chiedi all’agente di scrivere la documentazione',
    describe: 'Chiedi all’agente un riepilogo',
    writePrompt: 'Scrivi la documentazione di questa app: cosa fa, a chi si rivolge e le principali decisioni tecniche che ci stanno dietro.',
    describePrompt: 'Scrivi un riepilogo chiaro e semplice di cosa fa questa app per la sezione «Informazioni».',
    decisionsPrompt: 'Documenta le principali decisioni tecniche dietro questa app e i motivi per cui sono state prese.',
    missingProduct: 'Ancora nessuna panoramica del prodotto',
    missingProductText: 'Spiega in modo chiaro e semplice cosa fa l’app, chi la usa e quali sono le sue funzionalità principali.',
    missingDecisions: 'Ancora nessuna decisione tecnica registrata',
    missingDecisionsText: 'Spiega com’è costruita l’app, come salva i dati, le dipendenze principali e i compromessi fatti per le modifiche future.',
    correctText: 'L’agente scrive e aggiorna questo riepilogo a partire dalle tue richieste. Manca qualcosa o c’è un errore?',
    correct: 'Chiedi all’agente di aggiornare',
    correctPrompt: 'Aggiorna la descrizione dell’app: ',
    placeholder: 'Spiega perché le voci vengono conservate per un anno',
  },
  tests: {
    title: 'Test',
    hint: 'Istruzioni di verifica automatica, script e dati di prova salvati con ogni versione. Gli agenti li tengono aggiornati e li eseguono prima di completare le modifiche.',
    inDraft: 'Test di questa bozza. Eseguili sull’anteprima della bozza prima di metterla online.',
    pages: { testing: 'Guida ai test' },
    emptyTitle: 'Ancora nessun test',
    emptyText: (code) => (
      <>
        Le checklist e i comandi di test si trovano in {code('tests/README.md')}, insieme agli eventuali script di
        verifica e ai dati di prova.
      </>
    ),
    ask: 'Chiedi all’agente di scrivere i test',
    writePrompt: 'Scrivi test automatici per questa app, includendo cosa deve continuare a funzionare e uno script di test eseguibile sulla sua anteprima.',
    missing: 'Ancora nessuna guida ai test',
    missingText: 'Documenta cosa deve continuare a funzionare, come verificarlo e come eseguire gli script di test.',
    placeholder: 'Verifica che una lista piena rifiuti nuove voci',
  },
  files: 'File',
  noFiles: 'Nessun altro file.',
  none: 'assente',
  missingPill: 'Non ancora scritta',
  changedIn: (version) => `Aggiornata nella versione ${version}`,
  changedInDraft: 'Aggiornata in questa bozza',
  showChanges: 'Mostra differenze',
  hideChanges: 'Nascondi differenze',
  noChanges: 'Nessuna modifica.',
  edit: 'Modifica',
  olderVersion: 'Le versioni salvate sono di sola lettura. Modifica la documentazione nella versione più recente o in una bozza.',
  writeIt: 'Scrivi manualmente',
  askPage: 'Chiedi all’agente di scrivere',
  editInCode: 'Apri in Codice',
  cancel: 'Annulla',
  save: 'Salva',
  write: 'Scrivi',
  preview: 'Anteprima',
  writeOrPreview: 'Scrittura o anteprima',
  discard: 'Scartare le modifiche non salvate a questa pagina?',
  reading: 'Caricamento…',
  readFailed: 'Impossibile caricare questa pagina.',
  saveFailed: 'Impossibile salvare le modifiche.',
  savedDraft: 'Salvato nella bozza.',
  savedVersion: (version) => `Salvata come versione ${version}.`,
  savedOnline: (version) => `Salvata come versione ${version} con deploy effettuato.`,
  savedNotOnline: (version) => `Salvata come versione ${version}, ma senza deploy.`,
  saveTitle: 'Salva come nuova versione',
  saveText: (newest) =>
    `Le versioni sono immutabili: salvando viene creata una nuova versione basata sulla versione ${newest}, aggiornando solo questa pagina.`,
  clash: (version) =>
    `La versione ${version} è stata salvata dopo l’inizio delle tue modifiche e ha cambiato anche questa pagina. Salvando sovrascriverai quelle modifiche.`,
  alsoOnline: 'Fai anche il deploy come versione online',
  alsoOnlineNote: 'È cambiata solo la documentazione: il comportamento online resta identico, mantenendo attiva la versione più recente.',
  skeleton: {
    product: '# Nome dell’app\n\nBreve descrizione di cosa fa questa app.\n\n## Destinatari\n\n## Flussi principali\n\n## Funzionalità principali\n\n## Fuori ambito\n',
    decisions: '# Decisioni\n\n## Titolo della decisione\n\nCosa è stato deciso, perché e cosa tenere a mente nelle modifiche future.\n',
    testing: '# Test\n\nCome eseguire i test e su quale URL.\n\n## Comportamento atteso\n\n| Comportamento | Richiesta | Risultato atteso |\n|---|---|---|\n| | | |\n',
  },
};
