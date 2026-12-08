import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'Version',
  shown: (version, online, newest) => `Version ${version}${online ? ', online' : newest ? ', neueste' : ''}`,
  optionOnline: ' (online)',
  count: (files) => (files === 1 ? '1 Datei' : `${files} Dateien`),
  usage: (files, used, of) => `${files}, ${used} von ${of}`,
  dataPublic: 'Öffentlich: wird von der Online-Version über Workspace ausgeliefert.',
  dataPrivate: 'Privat für dieses Lambda und nicht Teil einer Version.',
  uploadFailed: (path) => `${path} konnte nicht hochgeladen werden.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `${path} und ${held === 1 ? '1 Datei' : `${held} Dateien`} darin löschen?`
      : `Ordner ${path} löschen?`,
  deleteFile: (path) => `${path} löschen? Ihr Lambda kann die Datei dann nicht mehr lesen.`,
  deleteFailed: 'Element konnte nicht gelöscht werden.',
  full: 'Speicherlimit erreicht',
  uploadInto: (folder) => `In ${folder} hochladen`,
  upload: 'Hochladen',
  reading: 'Wird geladen …',
  noData: 'Noch keine Dateien. Dateien, die Ihr Lambda zur Laufzeit speichert, erscheinen hier.',
  delete: (path) => `${path} löschen`,
  deleteShort: 'Löschen',
  fileFailed: 'Datei konnte nicht gelesen werden.',
  pick: 'Wählen Sie eine Datei aus, um sie anzuzeigen.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) ist für die Vorschau hier zu groß.
    </>
  ),
  download: 'Herunterladen',
  readingFile: (name) => `${name} wird geladen …`,
  missing: (name) => `In dieser Version existiert keine Datei namens ${name}.`,
  saved: 'gespeichert',
  notText: 'Binärdatei. Laden Sie sie herunter, um den Inhalt anzusehen.',
};
