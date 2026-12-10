import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'Versione',
  shown: (version, online, newest) => `Versione ${version}${online ? ', online' : newest ? ', più recente' : ''}`,
  optionOnline: ' (online)',
  count: (files) => (files === 1 ? '1 file' : `${files} file`),
  usage: (files, used, of) => `${files}, ${used} di ${of}`,
  dataPublic: 'Pubblici: serviti dalla versione online tramite Workspace.',
  dataPrivate: 'Privati, riservati a questa lambda e non inclusi in alcuna versione.',
  uploadFailed: (path) => `Impossibile caricare ${path}.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `Eliminare ${path} e ${held === 1 ? '1 file' : `i ${held} file`} al suo interno?`
      : `Eliminare la cartella ${path}?`,
  deleteFile: (path) => `Eliminare ${path}? La tua lambda non potrà più leggerlo.`,
  deleteFailed: 'Impossibile eliminare l’elemento.',
  full: 'Quota di archiviazione raggiunta',
  uploadInto: (folder) => `Carica in ${folder}`,
  upload: 'Carica',
  reading: 'Caricamento…',
  noData: 'Ancora nessun file. I file scritti dalla tua lambda in esecuzione compaiono qui.',
  delete: (path) => `Elimina ${path}`,
  deleteShort: 'Elimina',
  fileFailed: 'Impossibile leggere il file.',
  pick: 'Seleziona un file per esaminarlo.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) è troppo grande per l’anteprima qui.
    </>
  ),
  download: 'Scarica',
  readingFile: (name) => `Caricamento di ${name}…`,
  missing: (name) => `In questa versione non esiste alcun file chiamato ${name}.`,
  saved: 'salvato',
  notText: 'File binario. Scaricalo per vederne il contenuto.',
};
