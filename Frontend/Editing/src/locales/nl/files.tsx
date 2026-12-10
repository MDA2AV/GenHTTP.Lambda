import type { EditorMessages } from '../en';
import { many } from './language';

export const files: EditorMessages['files'] = {
  version: 'Versie',
  shown: (version, online, newest) => `Versie ${version}${online ? ', online' : newest ? ', nieuwste' : ''}`,
  optionOnline: ' (online)',
  count: (files) => many(files, 'bestand', 'bestanden'),
  usage: (files, used, of) => `${files}, ${used} van ${of}`,
  dataPublic: 'Openbaar: wordt door de online versie geserveerd via Workspace.',
  dataPrivate: 'Privé voor deze lambda en geen onderdeel van een versie.',
  uploadFailed: (path) => `${path} kon niet worden geüpload.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `${path} en ${held === 1 ? '1 bestand' : `${held} bestanden`} erin verwijderen?`
      : `Map ${path} verwijderen?`,
  deleteFile: (path) => `${path} verwijderen? Je lambda kan het bestand dan niet meer lezen.`,
  deleteFailed: 'Het item kon niet worden verwijderd.',
  full: 'Opslaglimiet bereikt',
  uploadInto: (folder) => `Uploaden naar ${folder}`,
  upload: 'Uploaden',
  reading: 'Laden…',
  noData: 'Nog geen bestanden. Bestanden die je lambda tijdens het uitvoeren opslaat, verschijnen hier.',
  delete: (path) => `${path} verwijderen`,
  deleteShort: 'Verwijderen',
  fileFailed: 'Het bestand kon niet worden gelezen.',
  pick: 'Selecteer een bestand om het te bekijken.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) is te groot om hier te bekijken.
    </>
  ),
  download: 'Downloaden',
  readingFile: (name) => `${name} laden…`,
  missing: (name) => `Deze versie bevat geen bestand met de naam ${name}.`,
  saved: 'opgeslagen',
  notText: 'Binair bestand. Download het om de inhoud te bekijken.',
};
