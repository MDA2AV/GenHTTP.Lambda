import type { EditorMessages } from '../en';
import { counted } from '@genhttp-lambda/kit/locales/pl/plural';

export const files: EditorMessages['files'] = {
  version: 'Wersja',
  shown: (version, online, newest) => `Wersja ${version}${online ? ', online' : newest ? ', najnowsza' : ''}`,
  optionOnline: ' (online)',
  count: (files) => counted(files, 'plik', 'pliki', 'plików'),
  usage: (files, used, of) => `${files}, ${used} z ${of}`,
  dataPublic: 'Publiczne: serwowane przez wersję online za pośrednictwem Workspace.',
  dataPrivate: 'Prywatne dla tej lambdy; nie należą do żadnej wersji.',
  uploadFailed: (path) => `Nie udało się przesłać ${path}.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `Usunąć folder ${path} i ${counted(held, 'plik', 'pliki', 'plików')} w środku?`
      : `Usunąć folder ${path}?`,
  deleteFile: (path) => `Usunąć plik ${path}? Twoja lambda nie będzie już mogła go odczytać.`,
  deleteFailed: 'Nie udało się usunąć elementu.',
  full: 'Osiągnięto limit miejsca',
  uploadInto: (folder) => `Prześlij do ${folder}`,
  upload: 'Prześlij',
  reading: 'Ładowanie…',
  noData: 'Brak plików. Pliki zapisane przez lambdę podczas działania pojawią się tutaj.',
  delete: (path) => `Usuń ${path}`,
  deleteShort: 'Usuń',
  fileFailed: 'Nie udało się odczytać pliku.',
  pick: 'Wybierz plik, aby go podejrzeć.',
  tooLarge: (name, size) => (
    <>
      Plik {name} ({size}) jest za duży, aby go tutaj podejrzeć.
    </>
  ),
  download: 'Pobierz',
  readingFile: (name) => `Ładowanie pliku ${name}…`,
  missing: (name) => `W tej wersji nie ma pliku o nazwie ${name}.`,
  saved: 'zapisano',
  notText: 'Plik binarny. Pobierz go, aby sprawdzić jego zawartość.',
};
