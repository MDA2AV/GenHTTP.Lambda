import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Każda wersja to niezmienna migawka twojego kodu i zasobów wraz z opisem prośby i wprowadzonych zmian. Możesz porównać dowolne dwie wersje lub przywrócić wcześniejszą w dowolnym momencie. Starsze wersje powyżej limitu ${limit} są usuwane automatycznie, z wyjątkiem wersji aktualnie dostępnej online.`,
  none: 'Jeszcze nie ma wersji.',
  noDescription: 'Bez opisu',
  online: 'online',
  putOnline: 'Wdróż tę wersję',
  rollBackTitle: 'Przywróć tę wcześniejszą wersję',
  deploy: 'Wdróż',
  rollBack: 'Przywróć',
  readFailed: 'Nie udało się wczytać tej wersji.',
  comparing: 'Porównywanie…',
  unchanged: 'Brak różnic względem poprzedniej wersji.',
  first: 'Wersja początkowa.',
  status: { added: 'dodany', removed: 'usunięty', changed: 'zmieniony', same: 'bez zmian' },
  groups: {
    code: 'Kod',
    resources: 'Zasoby',
  },
  files: 'Przeglądaj pliki',
  docs: 'Przeczytaj dokumentację',
  feature: 'Utwórz szkic z tej wersji',
  featureTitle: 'Przetestuj zmiany na kopii tej wersji bez wpływu na to, co jest online',
  binary: 'Pliku binarnego nie można porównać linia po linii.',
  tooLarge: 'Plik jest za duży na porównanie linia po linii.',
};
