import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Namen von C#-Dateien dürfen Buchstaben, Ziffern, Bindestriche, Unterstriche und Punkte enthalten, müssen mit einem Buchstaben beginnen, auf .cs enden und dürfen höchstens 40 Zeichen lang sein.',
  name: 'Verwenden Sie Buchstaben, Ziffern sowie - _ . + @ ( ) [ ] { } $ ~, Schrägstriche für Ordner, keine Leerzeichen und keine Punkte am Ende.',
  taken: 'Dieser Name auf oberster Ebene ist für exportierte und geklonte Projekte reserviert. Verschieben Sie es in einen Ordner oder wählen Sie einen anderen Namen.',
  lambda: 'Der Ordner .lambda/ wird nicht mehr verwendet. Legen Sie Dokumentation in docs/ und Tests in tests/ ab.',
  assets: 'Ausgelieferte Dateien gehören in die Ressourcen statt in assets/. Fügen Sie die Datei stattdessen unter Ressourcen hinzu.',
  resourceName: 'Verwenden Sie Buchstaben, Ziffern, Bindestriche, Unterstriche und Punkte, maximal sechs Ordner tief, mit einer Dateiendung, damit die Datei mit dem richtigen Content-Type ausgeliefert wird.',
  exists: 'Eine Datei mit diesem Namen existiert bereits.',
  remove: (name) => `${name} entfernen? Der Inhalt geht dabei verloren.`,
  removeFolder: (name, files) => `${name} und ${files === 1 ? '1 Datei' : `${files} Dateien`} darin entfernen?`,
  there: (name) => `${name} existiert bereits.`,
  entry: 'Einstiegspunkt: gibt den Handler zurück, der Anfragen verarbeitet',
  errors: 'hat Fehler',
  removeFile: (name) => `${name} entfernen`,
  removeTitle: 'Entfernen',
  codePlaceholder: 'Store.cs, models/Item.cs oder docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Datei hochladen',
};
