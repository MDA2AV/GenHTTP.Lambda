import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Kod',
  version: (version) => `wersja ${version}`,
  edited: ', edytowana',
  loadFailed: 'Nie udało się wczytać tej wersji.',
  compiles: 'Kompiluje się bez błędów.',
  notYet: 'Jeszcze się nie kompiluje.',
  checkFailed: 'Nie udało się sprawdzić kodu.',
  saved: (version) => `Zapisano jako wersję ${version}.`,
  featureSaved: 'Zapisano w szkicu.',
  featureLoadFailed: 'Nie udało się wczytać tego szkicu.',
  previewOnline: 'Zapisano. Zaktualizowano podgląd.',
  previewRefused: 'Zapisano, ale kod jeszcze się nie kompiluje. Podgląd nadal pokazuje ostatnią kompilującą się wersję – sprawdź komunikaty kompilatora poniżej.',
  isOnline: (version) => `Wersja ${version} jest już online.`,
  notOnline: 'Nie udało się wdrożyć. Sprawdź komunikaty kompilatora poniżej.',
  failed: 'Coś poszło nie tak.',
  unchanged: 'Brak zmian od ostatniego zapisu.',
  demo: 'Demo tylko do odczytu. Utwórz na jego podstawie własną kopię, żeby wprowadzać zmiany.',
  hint: (b) => (
    <>
      Pliki tej wersji. {b('Kod')} zawiera pliki C# (kompilowane z dowolnego folderu) oraz pliki pomocnicze –
      dokumentację, testy czy źródła frontendu – przechowywane z wersją bez kompilowania i serwowania.{' '}
      {b('Zasoby')} zawierają serwowane pliki i migracje (HTML, skrypty, style, obrazy, migracje SQL). Zapisanie tworzy
      nową wersję i nie wpływa na wersję online; użyj szkicu, żeby najpierw przetestować zmiany. Naciśnij Ctrl-S, aby
      zapisać, lub F12, aby przejść do definicji.
    </>
  ),
  hintFeature: (b) => (
    <>
      Pliki tego szkicu: {b('Kod')} (pliki C# kompilowane z dowolnego folderu oraz przechowywana dokumentacja i testy) oraz{' '}
      {b('Zasoby')} (serwowane pliki i migracje). Zapisanie aktualizuje szkic i jego link podglądu bez wpływu na
      odwiedzających.
    </>
  ),
  inFeature: (name) => `szkic „${name}”`,
  changedElsewhere: 'Ten szkic został zaktualizowany w innym miejscu (na przykład przez agenta) od chwili jego otwarcia. Wczytaj najnowszą wersję przed zapisaniem, żeby nie nadpisać zmian.',
  readAgain: 'Wczytaj zapisaną wersję',
  newer: (version) => `Wersja ${version} jest nowsza niż obecnie otwarta.`,
  check: 'Sprawdź',
  save: 'Zapisz',
  deploy: 'Wdróż',
  deployPreviewTitle: 'Zapisz i zaktualizuj podgląd szkicu',
  binary: (size) => `Pliku binarnego nie można tu edytować (${size}).`,
  saveAndDeploy: 'Zapisz i wdróż',
  saveVersion: 'Zapisz nową wersję',
  fromOlder: (version, newest) =>
    `Edytujesz wersję ${version}, podczas gdy wersja ${newest} jest nowsza. Zapisanie utworzy nową najnowszą wersję bez zmian wprowadzonych po wersji ${version}.`,
  featureInstead: (start) => (
    <>
      Chcesz najpierw przetestować? {start('Zapisz jako szkic')}, żeby uzyskać osobny link podglądu, zanim cokolwiek
      udostępnisz.
    </>
  ),
  cancel: 'Anuluj',
  what: 'Co się zmieniło? Opcjonalnie – wyświetlane w historii wersji.',
  placeholder: 'Dodaj formularz kontaktowy',
  goToDefinition: 'Przejdź do definicji',
  versionLabel: 'Wersja',
  shown: (version, online, newest) =>
    `Wersja ${version}${online ? ', online' : newest ? ', najnowsza' : ''}`,
  optionOnline: ' (online)',
  switchUnsaved: 'Masz niezapisane zmiany. Mimo to przełączyć wersję?',
  noVersion: 'Nie ma jeszcze dostępnych wersji.',
  label: 'Pliki',
  codeGroup: 'Kod',
  codeWhy: 'Nie jest serwowany publicznie. Wszystkie pliki .cs są kompilowane, a pozostałe pliki są przechowywane razem z wersją.',
  resources: 'Zasoby',
  resourcesPublic: 'Publiczne: serwowane przez tę wersję za pomocą Resources.',
  resourcesPrivate: 'Dołączone do tej wersji, ale nie są serwowane bezpośrednio.',
  noResources: 'Brak zasobów w tej wersji.',
  count: (files) => (files === 1 ? '1 plik' : files % 10 >= 2 && files % 10 <= 4 && (files % 100 < 12 || files % 100 > 14) ? `${files} pliki` : `${files} plików`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `Wykorzystano ${used} z ${of} limitu dla tej wersji (kod i zasoby łącznie).`,
  scope: (database, workspace, secrets) => (
    <>
      Dane czasu wykonania ({database('baza danych')}, {workspace('przestrzeń robocza')} i {secrets('sekrety')}) są
      wspólne dla wszystkich wersji.
    </>
  ),
  download: 'Pobierz',
  newIn: (group) => `Nowy plik w: ${group}`,
  uploadIn: (group) => `Prześlij do: ${group}`,
  pick: 'Wybierz plik, aby go wyświetlić lub edytować.',
};
