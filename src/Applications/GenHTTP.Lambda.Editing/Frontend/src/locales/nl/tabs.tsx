import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Namen van C#-bestanden mogen letters, cijfers, koppeltekens, underscores en punten bevatten, moeten beginnen met een letter, eindigen op .cs en mogen maximaal 40 tekens lang zijn.',
  name: 'Gebruik letters, cijfers en - _ . + @ ( ) [ ] { } $ ~, gescheiden door slashes voor mappen, zonder spaties of een punt aan het einde.',
  taken: 'Die naam op het hoogste niveau is gereserveerd voor geëxporteerde en gekloonde projecten. Zet het bestand in een map of kies een andere naam.',
  lambda: 'De map .lambda/ wordt niet meer gebruikt. Zet documentatie in docs/ en tests in tests/.',
  assets: 'Bestanden die worden geserveerd horen in resources in plaats van assets/. Voeg het bestand daarom toe onder resources.',
  resourceName: 'Gebruik letters, cijfers, koppeltekens, underscores en punten, maximaal zes mappen diep, met een bestandsextensie zodat het met het juiste contenttype wordt geserveerd.',
  exists: 'Er bestaat al een bestand met die naam.',
  remove: (name) => `${name} verwijderen? De inhoud gaat dan verloren.`,
  removeFolder: (name, files) => `${name} en ${files === 1 ? '1 bestand' : `${files} bestanden`} daarin verwijderen?`,
  there: (name) => `${name} bestaat al.`,
  entry: 'Startpunt: geeft de handler terug die verzoeken afhandelt',
  errors: 'bevat fouten',
  removeFile: (name) => `${name} verwijderen`,
  removeTitle: 'Verwijderen',
  codePlaceholder: 'Store.cs, models/Item.cs of docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Bestand uploaden',
};
