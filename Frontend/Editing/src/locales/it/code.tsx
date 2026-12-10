import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Codice',
  version: (version) => `versione ${version}`,
  edited: ', modificata',
  loadFailed: 'Impossibile caricare questa versione.',
  compiles: 'Compila senza errori.',
  notYet: 'Non compila ancora.',
  checkFailed: 'Impossibile verificare il codice.',
  saved: (version) => `Salvata come versione ${version}.`,
  featureSaved: 'Salvato nella bozza.',
  featureLoadFailed: 'Impossibile caricare questa bozza.',
  previewOnline: 'Salvato. Anteprima aggiornata.',
  previewRefused: 'Salvato, ma il codice non compila ancora. L’anteprima mostra ancora l’ultima versione che compilava; controlla l’output del compilatore qui sotto.',
  isOnline: (version) => `La versione ${version} è ora online.`,
  notOnline: 'Impossibile fare il deploy. Controlla l’output del compilatore qui sotto.',
  failed: 'Qualcosa è andato storto.',
  unchanged: 'Nessuna modifica dall’ultimo salvataggio.',
  demo: 'Demo in sola lettura. Crea una tua copia a partire da questa per apportare modifiche.',
  hint: (b) => (
    <>
      I file di questa versione. {b('Codice')} contiene i file C# (compilati da qualsiasi cartella) più i file di supporto
      come documentazione, test o sorgenti frontend, salvati insieme alla versione senza essere compilati né serviti.{' '}
      {b('Risorse')} contiene i file serviti e le migrazioni (HTML, script, stili, immagini, migrazioni SQL). Salvare crea
      una nuova versione senza toccare quella online; usa una bozza per provare prima le modifiche. Premi Ctrl-S per
      salvare o F12 per andare a una definizione.
    </>
  ),
  hintFeature: (b) => (
    <>
      I file di questa bozza: {b('Codice')} (file C# compilati da qualsiasi cartella, più documentazione e test salvati) e{' '}
      {b('Risorse')} (file serviti e migrazioni). Salvare aggiorna la bozza e il suo link di anteprima senza alcun
      impatto sui visitatori online.
    </>
  ),
  inFeature: (name) => `in «${name}»`,
  changedElsewhere:
    'Questa bozza è stata aggiornata altrove (ad esempio da un agente) da quando l’hai aperta. Ricarica la versione più recente prima di salvare per evitare di sovrascrivere le modifiche.',
  readAgain: 'Ricarica la versione salvata',
  newer: (version) => `La versione ${version} è più recente di quella attualmente aperta.`,
  check: 'Verifica',
  save: 'Salva',
  deploy: 'Deploy',
  deployPreviewTitle: 'Salva e aggiorna l’anteprima della bozza',
  binary: (size) => `Questo file binario non può essere modificato qui (${size}).`,
  saveAndDeploy: 'Salva e fai il deploy',
  saveVersion: 'Salva nuova versione',
  fromOlder: (version, newest) =>
    `Stai modificando la versione ${version}, ma la versione ${newest} è più recente. Salvando creerai una nuova versione più recente senza le modifiche introdotte dopo la versione ${version}.`,
  featureInstead: (start) => (
    <>
      Vuoi fare una prova prima? {start('Salva invece come bozza')} per ottenere un link di anteprima separato prima di
      mettere online qualsiasi modifica.
    </>
  ),
  cancel: 'Annulla',
  what: 'Cos’è cambiato? Facoltativo; compare nella cronologia delle versioni.',
  placeholder: 'Aggiungi un modulo di contatto',
  goToDefinition: 'Vai alla definizione',
  versionLabel: 'Versione',
  shown: (version, online, newest) =>
    `Versione ${version}${online ? ', online' : newest ? ', più recente' : ''}`,
  optionOnline: ' (online)',
  switchUnsaved: 'Hai modifiche non salvate. Vuoi cambiare comunque versione?',
  noVersion: 'Nessuna versione ancora disponibile.',
  label: 'File',
  codeGroup: 'Codice',
  codeWhy: 'Non servito pubblicamente. Tutti i file .cs vengono compilati; gli altri file sono salvati con la versione.',
  resources: 'Risorse',
  resourcesPublic: 'Pubbliche: servite da questa versione tramite Resources.',
  resourcesPrivate: 'Incluse in questa versione, ma non servite direttamente.',
  noResources: 'Nessuna risorsa in questa versione.',
  count: (files) => (files === 1 ? '1 file' : `${files} file`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `In uso ${used} su ${of} consentiti per questa versione (codice e risorse insieme).`,
  scope: (database, workspace, secrets) => (
    <>
      I dati di runtime ({database('database')}, {workspace('workspace')} e {secrets('segreti')}) sono condivisi tra
      tutte le versioni.
    </>
  ),
  download: 'Scarica',
  newIn: (group) => `Nuovo file in ${group}`,
  uploadIn: (group) => `Carica in ${group}`,
  pick: 'Seleziona un file per visualizzarlo o modificarlo.',
};
