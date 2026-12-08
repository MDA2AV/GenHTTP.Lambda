import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'I nomi dei file C# possono contenere lettere, cifre, trattini, underscore e punti, devono iniziare con una lettera, terminare con .cs ed essere lunghi al massimo 40 caratteri.',
  name: 'Usa lettere, cifre e - _ . + @ ( ) [ ] { } $ ~, separati da barre per le cartelle, senza spazi né punti finali.',
  taken: 'Questo nome al livello principale è riservato ai progetti esportati e clonati. Spostalo in una cartella o scegli un altro nome.',
  lambda: 'La cartella .lambda/ non è più usata. Inserisci la documentazione in docs/ e i test in tests/.',
  assets: 'I file serviti vanno in risorse anziché in assets/. Aggiungilo invece in risorse.',
  resourceName: 'Usa lettere, cifre, trattini, underscore e punti, fino a sei cartelle di profondità, con un’estensione di file in modo che venga servito con il tipo di contenuto corretto.',
  exists: 'Esiste già un file con questo nome.',
  remove: (name) => `Rimuovere ${name}? Il suo contenuto andrà perso.`,
  removeFolder: (name, files) => `Rimuovere ${name} e ${files === 1 ? '1 file' : `${files} file`} al suo interno?`,
  there: (name) => `${name} esiste già.`,
  entry: 'Punto di ingresso: restituisce l’handler che serve le richieste',
  errors: 'contiene errori',
  removeFile: (name) => `Rimuovi ${name}`,
  removeTitle: 'Rimuovi',
  codePlaceholder: 'Store.cs, models/Item.cs o docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Carica file',
};
