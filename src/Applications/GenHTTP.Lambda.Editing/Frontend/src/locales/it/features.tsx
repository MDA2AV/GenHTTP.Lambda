import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Una bozza ti permette di provare le modifiche su un link di anteprima separato con dati di prova prima che le veda qualcun altro. I visitatori continuano a usare la tua app online finché non metti online la bozza.',
  newFeature: 'Nuova bozza',
  full: (limit) => `Hai raggiunto il limite di ${limit} bozze attive. Prima metti online o scarta una bozza.`,
  emptyTitle: 'Nessuna bozza attiva',
  emptyText:
    'Le bozze ti permettono di provare le modifiche in anteprima in tutta sicurezza prima di metterle online. Quando l’agente prepara delle modifiche da controllare, le trovi qui.',
  start: 'Nuova bozza',
  askAgentNew: 'Chiedi una modifica all’agente',
  noChange: 'Nessuna descrizione della modifica',
  behindTitle: 'La tua app è cambiata da quando è stata creata questa bozza',
  behind: () => 'non aggiornata',
  branchTitle: 'Branch git di questa bozza',
  previewOnline: 'anteprima online',
  previewOutdated: 'anteprima non aggiornata',
  previewOffline: 'anteprima offline',
  changed: 'aggiornata',
  openPreview: 'Provala',
  openPreviewTitle: 'Apri l’anteprima in una nuova scheda',
  count: (open, limit) => `${open} di ${limit} bozze`,
  loading: 'Caricamento della bozza…',
  readFailed: 'Impossibile caricare questa bozza.',

  newTitle: 'Nuova bozza',
  newText:
    'Crea una copia in anteprima separata della tua app con dati di prova. Qui puoi testare liberamente senza influire sui visitatori online.',
  newTextFiles:
    'Le modifiche non salvate verranno salvate in questa bozza, così potrai provarle in anteprima prima di metterle online.',
  name: 'Nome',
  namePlaceholder: 'Classifica',
  wanted: 'Cosa deve fare?',
  wantedPlaceholder: 'Facoltativo. Tieni i dieci punteggi migliori e mostrali dopo ogni partita.',
  olderBase: (newest) =>
    `Partendo da una versione precedente, questa bozza nasce già non aggiornata. Prima che possa andare online, vanno integrate le modifiche fino alla versione ${newest}.`,
  create: 'Crea bozza',
  createFailed: 'Impossibile creare la bozza.',
  retry: 'Riprova',
  madeNotSaved: (name) =>
    `La bozza «${name}» è stata creata, ma non è stato ancora possibile salvarci le tue modifiche. Riprova, oppure chiudi questa finestra e aprila da Bozze.`,
  created: (name) => `Bozza «${name}» creata.`,
  cancel: 'Annulla',

  featureHint:
    'Una copia in anteprima della tua app con dati di prova. I visitatori online non vedranno queste modifiche finché non metterai online la bozza.',
  askAgent: 'Chiedi all’agente',
  askCatchUp: 'Chiedi all’agente di aggiornare la bozza',
  catchUp: 'Aggiorna questa bozza con le ultime modifiche online mantenendo le sue.',
  editCode: 'Modifica codice',
  deployPreview: 'Avvia anteprima',
  updatePreview: 'Aggiorna anteprima',
  previewDeployed: 'L’anteprima è in esecuzione.',
  previewFailed: 'Impossibile avviare l’anteprima.',
  previewStopped: 'L’anteprima è ferma.',
  previewRejected: 'L’anteprima non è stata aggiornata',
  previewNotCompiling: 'Il codice non compila, quindi l’anteprima mostra ancora l’ultima versione che compilava.',
  started: 'Creata',
  changes: () => 'File modificati',
  noChanges: () => 'Ancora nessuna modifica.',
  editNotes: 'Nome e note',
  what: 'Cosa cambia?',
  whatPlaceholder: 'Aggiunge una classifica con i dieci punteggi migliori',
  missed: () => 'Modifiche alla tua app da quando è iniziata questa bozza',
  missedNothing: 'Nessuna modifica ai file.',

  behindText: (_base, newest) =>
    `La versione ${newest} è stata salvata dopo l’avvio di questa bozza. Mettere online questa bozza ora sovrascriverebbe quelle modifiche, quindi aggiornala prima (può farlo l’agente per te).`,
  moveBase: 'Segna come aggiornata',
  close: 'Chiudi',
  mergeTitle: (name) => `Metti online «${name}»`,
  mergeTitleShort: 'Salva come nuova versione e mettila online',
  leaks: (path, files) =>
    `${files} puntano direttamente a ${path}, cioè alla tua app online. Nell’anteprima, quei link leggeranno e modificheranno i dati reali invece dei dati di prova. Chiedi all’agente di usare percorsi relativi (come «api/items»).`,
  mergeButton: 'Metti online',
  saveFirst: 'Prima salva le modifiche. Sia l’anteprima che la messa online usano i file salvati.',
  mergeAndDeploy: () => 'Metti online',
  mergeText: (version) =>
    `Salva questa bozza come versione ${version} e la mette online. I dati della tua app online restano invariati.`,
  deployTooNote: (active) => `La versione ${active} resta disponibile nella cronologia delle versioni.`,
  deployTooOffline: 'La tua app al momento è offline; così verrà messa online.',
  notCompiling: 'Il codice non compila, quindi non è stata messa online. Correggi prima gli errori nella bozza.',
  mergeFailed: 'Impossibile mettere online questa bozza.',
  merged: (version) => `Salvata come versione ${version}.`,
  mergedOnline: (version) => `La versione ${version} è ora online.`,

  notesTitle: 'Nome e note',
  save: 'Salva',
  saveFailed: 'Impossibile salvare le modifiche.',

  baseTitle: 'Segnare la bozza come aggiornata?',
  baseText: () =>
    'Prima di andare online, una bozza deve includere tutte le modifiche dell’ultima versione. Segnala come aggiornata solo se tu o l’agente avete già integrato quelle modifiche.',
  moveTo: () => 'Segna come aggiornata',
  baseWarning: 'Questo controllo non avviene in automatico. Se la bozza non include le modifiche più recenti, metterla online le sovrascriverà.',

  deleteTitle: (name) => `Scartare «${name}»?`,
  deleteText:
    'Il codice, l’anteprima e i dati di prova verranno eliminati per sempre. La tua app online e le versioni salvate non verranno toccate.',
  keep: 'Tieni la bozza',
  deleteForGood: 'Scarta',
  deleteFailed: 'Impossibile scartare la bozza.',
  deleted: (name) => `Bozza «${name}» scartata.`,

  all: 'Tutte le bozze',
  actions: 'Azioni bozza',
  download: 'Scarica ZIP',
  stopPreview: 'Ferma anteprima',
  delete: 'Scarta bozza',
  viewsLabel: 'Sezioni della bozza',
  views: {
    overview: 'Bozza',
    docs: 'Documentazione',
    code: 'Codice',
    tests: 'Test',
    data: 'Dati di prova',
    logs: 'Log',
  },
  missingTitle: 'Questa bozza non esiste più',
  missingText: 'È stata messa online o scartata. Controlla la cronologia delle versioni per vedere le modifiche pubblicate.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Passaggio di approvazione',
      wantedPlaceholder: 'Facoltativo. Fai approvare ogni richiesta al responsabile prima che venga finalizzata.',
      whatPlaceholder: 'Aggiunge un passaggio di approvazione del responsabile',
    },
  },
};
