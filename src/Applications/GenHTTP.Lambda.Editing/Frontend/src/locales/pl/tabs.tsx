import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Nazwa pliku C# może zawierać litery, cyfry, myślniki, podkreślenia i kropki, musi zaczynać się od litery, kończyć na .cs i mieć najwyżej 40 znaków.',
  name: 'Użyj liter, cyfr oraz znaków - _ . + @ ( ) [ ] { } $ ~, oddzielając foldery ukośnikami, bez spacji i kropki na końcu nazwy.',
  taken: 'Ta nazwa na najwyższym poziomie jest zarezerwowana dla eksportowanych i klonowanych projektów. Przenieś plik do folderu albo wybierz inną nazwę.',
  lambda: 'Folder .lambda/ nie jest już używany. Umieść dokumentację w docs/, a testy w tests/.',
  assets: 'Serwowane pliki należą do zasobów, a nie do assets/. Dodaj ten plik w zasobach.',
  resourceName: 'Użyj liter, cyfr, myślników, podkreśleń i kropek, maksymalnie sześć folderów w głąb, z rozszerzeniem pliku, aby był serwowany z właściwym typem zawartości.',
  exists: 'Plik o tej nazwie już istnieje.',
  remove: (name) => `Usunąć ${name}? Zawartość zostanie utracona.`,
  removeFolder: (name, files) => `Usunąć folder ${name} oraz ${files === 1 ? '1 plik' : files % 10 >= 2 && files % 10 <= 4 && (files % 100 < 12 || files % 100 > 14) ? `${files} pliki` : `${files} plików`} w środku?`,
  there: (name) => `${name} już istnieje.`,
  entry: 'Punkt wejścia: zwraca handler obsługujący żądania',
  errors: 'zawiera błędy',
  removeFile: (name) => `Usuń plik ${name}`,
  removeTitle: 'Usuń',
  codePlaceholder: 'Store.cs, models/Item.cs lub docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Prześlij plik',
};
