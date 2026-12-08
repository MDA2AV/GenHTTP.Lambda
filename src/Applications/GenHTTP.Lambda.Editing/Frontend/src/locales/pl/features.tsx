import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Szkic pozwala wypróbować zmiany pod osobnym linkiem podglądu z danymi testowymi, zanim zobaczy je ktokolwiek inny. Odwiedzający nadal korzystają z działającej aplikacji, dopóki nie udostępnisz szkicu.',
  newFeature: 'Nowy szkic',
  full: (limit) => `Osiągnięto limit aktywnych szkiców (${limit}). Najpierw udostępnij jeden z nich albo go usuń.`,
  emptyTitle: 'Brak aktywnych szkiców',
  emptyText:
    'Szkice pozwalają bezpiecznie podejrzeć zmiany przed ich udostępnieniem. Gdy agent przygotuje zmiany do sprawdzenia, pojawią się tutaj.',
  start: 'Nowy szkic',
  askAgentNew: 'Poproś agenta o zmianę',
  noChange: 'Brak opisu zmiany',
  behindTitle: 'Twoja aplikacja zmieniła się od utworzenia tego szkicu',
  behind: () => 'nieaktualny',
  branchTitle: 'Gałąź Git dla tego szkicu',
  previewOnline: 'podgląd działa',
  previewOutdated: 'podgląd nieaktualny',
  previewOffline: 'podgląd offline',
  changed: 'zaktualizowano',
  openPreview: 'Wypróbuj',
  openPreviewTitle: 'Otwórz podgląd w nowej karcie',
  count: (open, limit) => `${open} z ${limit} szkiców`,
  loading: 'Ładowanie szkicu…',
  readFailed: 'Nie udało się wczytać tego szkicu.',

  newTitle: 'Nowy szkic',
  newText:
    'Tworzy osobną kopię podglądu twojej aplikacji z danymi testowymi. Testuj ją swobodnie bez wpływu na odwiedzających.',
  newTextFiles:
    'Twoje niezapisane zmiany zostaną zapisane w tym szkicu, dzięki czemu sprawdzisz je przed udostępnieniem.',
  name: 'Nazwa',
  namePlaceholder: 'Ranking',
  wanted: 'Co ma robić?',
  wantedPlaceholder: 'Opcjonalnie. Zapisuj dziesięć najlepszych wyników i pokazuj je po każdej grze.',
  olderBase: (newest) =>
    `Rozpoczęcie od starszej wersji sprawia, że ten szkic jest od razu nieaktualny. Przed udostępnieniem trzeba do niego dołączyć zmiany do wersji ${newest}.`,
  create: 'Utwórz szkic',
  createFailed: 'Nie udało się utworzyć szkicu.',
  retry: 'Spróbuj ponownie',
  madeNotSaved: (name) =>
    `Utworzono szkic „${name}”, ale nie udało się jeszcze zapisać w nim twoich zmian. Spróbuj ponownie albo zamknij to okno i otwórz szkic w sekcji Szkice.`,
  created: (name) => `Utworzono szkic „${name}”.`,
  cancel: 'Anuluj',

  featureHint:
    'Kopia podglądu twojej aplikacji z danymi testowymi. Odwiedzający nie zobaczą tych zmian, dopóki nie udostępnisz szkicu.',
  askAgent: 'Poproś agenta',
  askCatchUp: 'Poproś agenta o aktualizację szkicu',
  catchUp: 'Zaktualizuj ten szkic o najnowsze zmiany z wersji online, zachowując jego własne zmiany.',
  editCode: 'Edytuj kod',
  deployPreview: 'Uruchom podgląd',
  updatePreview: 'Zaktualizuj podgląd',
  previewDeployed: 'Podgląd działa.',
  previewFailed: 'Nie udało się uruchomić podglądu.',
  previewStopped: 'Podgląd został zatrzymany.',
  previewRejected: 'Podgląd nie został zaktualizowany',
  previewNotCompiling: 'Kod się nie kompiluje, więc podgląd nadal pokazuje ostatnią kompilującą się wersję.',
  started: 'Utworzono',
  changes: () => 'Zmienione pliki',
  noChanges: () => 'Na razie brak zmian.',
  editNotes: 'Nazwa i notatki',
  what: 'Co zmienia?',
  whatPlaceholder: 'Dodaje ranking z dziesięcioma najlepszymi wynikami',
  missed: () => 'Zmiany w twojej aplikacji od utworzenia tego szkicu',
  missedNothing: 'Brak zmian w plikach.',

  behindText: (_base, newest) =>
    `Wersja ${newest} została zapisana po utworzeniu tego szkicu. Udostępnienie szkicu teraz nadpisałoby tamte zmiany, więc najpierw go zaktualizuj (agent może to zrobić za ciebie).`,
  moveBase: 'Oznacz jako aktualny',
  close: 'Zamknij',
  mergeTitle: (name) => `Udostępnij „${name}”`,
  mergeTitleShort: 'Zapisz jako nową wersję i udostępnij',
  leaks: (path, files) =>
    `W ${files} znajdują się bezpośrednie linki do ${path}, czyli do działającej aplikacji. W podglądzie te linki będą odczytywać i modyfikować prawdziwe dane zamiast danych testowych. Poproś agenta o użycie ścieżek względnych (np. „api/items”).`,
  mergeButton: 'Udostępnij',
  saveFirst: 'Najpierw zapisz zmiany. Zarówno podgląd, jak i udostępnianie korzystają z zapisanych plików.',
  mergeAndDeploy: () => 'Udostępnij',
  mergeText: (version) =>
    `Zapisuje ten szkic jako wersję ${version} i go udostępnia. Dane działającej aplikacji pozostają bez zmian.`,
  deployTooNote: (active) => `Wersja ${active} pozostaje dostępna w historii wersji.`,
  deployTooOffline: 'Twoja aplikacja jest obecnie offline — w ten sposób ją udostępnisz.',
  notCompiling: 'Kod się nie kompiluje, więc szkic nie został udostępniony. Najpierw popraw błędy w szkicu.',
  mergeFailed: 'Nie udało się udostępnić tego szkicu.',
  merged: (version) => `Zapisano jako wersję ${version}.`,
  mergedOnline: (version) => `Wersja ${version} jest już online.`,

  notesTitle: 'Nazwa i notatki',
  save: 'Zapisz',
  saveFailed: 'Nie udało się zapisać zmian.',

  baseTitle: 'Oznaczyć szkic jako aktualny?',
  baseText: () =>
    'Przed udostępnieniem szkic musi zawierać wszystkie zmiany z najnowszej wersji. Oznacz go jako aktualny tylko wtedy, gdy ty lub agent wprowadziliście już te zmiany.',
  moveTo: () => 'Oznacz jako aktualny',
  baseWarning: 'Nie jest to sprawdzane automatycznie. Jeśli nowsze zmiany nie znalazły się w tym szkicu, jego udostępnienie je nadpisze.',

  deleteTitle: (name) => `Odrzucić „${name}”?`,
  deleteText: 'Jego kod, podgląd i dane testowe zostaną trwale usunięte. Działająca aplikacja i zapisane wersje pozostaną nienaruszone.',
  keep: 'Zachowaj szkic',
  deleteForGood: 'Odrzuć',
  deleteFailed: 'Nie udało się odrzucić szkicu.',
  deleted: (name) => `Odrzucono szkic „${name}”.`,

  all: 'Wszystkie szkice',
  actions: 'Akcje szkicu',
  download: 'Pobierz ZIP',
  stopPreview: 'Zatrzymaj podgląd',
  delete: 'Odrzuć szkic',
  viewsLabel: 'Sekcje szkicu',
  views: {
    overview: 'Szkic',
    docs: 'Dokumentacja',
    code: 'Kod',
    tests: 'Testy',
    data: 'Dane testowe',
    logs: 'Logi',
  },
  missingTitle: 'Ten szkic już nie istnieje',
  missingText: 'Został udostępniony albo odrzucony. Udostępnione zmiany sprawdzisz w historii wersji.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Krok zatwierdzania',
      wantedPlaceholder: 'Opcjonalnie. Niech lider zespołu zatwierdza każdy wniosek przed realizacją.',
      whatPlaceholder: 'Dodaje etap zatwierdzania przez lidera zespołu',
    },
  },
};
