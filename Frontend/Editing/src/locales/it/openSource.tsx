import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Caricamento…',
  loadFailed: 'Impossibile caricare lo stato open source.',
  hint: (tool) => (
    <>
      Con la pubblicazione, ogni versione del codice di questa lambda diventa pubblicamente leggibile, può ricevere
      stelle ed è scaricabile con la licenza che scegli. I dati di esecuzione non sono mai inclusi. Solo chi ha la
      chiave di modifica (o un agente tramite {tool}) può pubblicarla o ritirarla.
    </>
  ),
  hintSimple:
    'Con la pubblicazione, chiunque può vedere com’è fatta la tua app e riutilizzarla secondo la licenza che scegli. I dati dell’app restano privati e puoi ritirarla in qualsiasi momento.',
  open: 'Apri la pagina del codice',
  switch: 'Pubblica il codice',
  publishedNow: (license) => `Pubblicato con licenza ${license}. Chiunque può esplorare e scaricare il codice.`,
  off: 'Privato. Nessuno può vedere il codice finché non lo pubblichi.',
  keptStars: (stars) =>
    stars === 1
      ? 'La tua stella viene conservata se in seguito pubblicherai di nuovo.'
      : `Le tue ${stars} stelle vengono conservate se in seguito pubblicherai di nuovo.`,
  published: 'Pubblicato. Il codice ora è pubblico.',
  saved: 'Salvato.',
  saveFailed: 'Impossibile pubblicare il codice.',
  withdrawn: 'Ritirato. La pagina pubblica del codice è stata rimossa.',
  withdrawFailed: 'Impossibile ritirare il codice.',
  whatTitle: 'Cosa viene pubblicato',
  what: [
    'Il codice della tua app, inclusi tutti gli stati precedenti',
    'Pagine, stili e immagini serviti dall’app',
    'Descrizione dell’app e note sui test',
    'La breve nota di ogni modifica',
  ],
  neverTitle: 'Cosa resta privato',
  never: [
    'Voci, file salvati, chiavi e password',
    'I tuoi prompt originali nella chat',
    'Statistiche sui visitatori e log delle attività',
    'Il tuo link di modifica',
  ],
  careful:
    'Tutto il codice diventa pubblico, compresi gli stati precedenti. Non inserire mai password o chiavi API direttamente nel codice: salvale tra chiavi e password perché restino private.',
  licenseLabel: 'Licenza',
  licenseHint:
    'Definisce cosa possono fare gli altri con il tuo codice. MIT è la scelta più comune e consente il riutilizzo purché venga mantenuta l’attribuzione.',
  readLicense: 'Leggi il testo della licenza',
  authorLabel: 'Nome dell’autore',
  optional: 'facoltativo',
  authorPlaceholder: (key) => `Gli autori di ${key}`,
  authorHint:
    'Il tuo nome o la tua organizzazione, mostrato nella pagina del codice e nel file della licenza. Se lasciato vuoto, indica gli autori dell’app.',
  publish: 'Pubblica',
  save: 'Salva le modifiche',
  allSaved: 'Tutte le modifiche salvate.',
  takeDown: 'Ritira',
  confirm: 'Ritirare il codice?',
  confirmText:
    'La pagina pubblica del codice e i download verranno rimossi subito. Chi ha già scaricato il codice può continuare a usarlo secondo la sua licenza. Le stelle esistenti vengono conservate se in seguito pubblicherai di nuovo.',
  keep: 'Mantieni pubblicato',
  stars: (count) => (count === 1 ? '1 stella' : `${count} stelle`),
  sidebar: 'Codice sorgente',
};
