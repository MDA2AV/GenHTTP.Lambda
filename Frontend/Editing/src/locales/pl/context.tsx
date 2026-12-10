import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Dokumentacja',
    titleSimple: 'O twojej aplikacji',
    hint: 'Opisuje, co robi aplikacja, dla kogo jest przeznaczona oraz kluczowe decyzje techniczne. Agenci aktualizują tę dokumentację przy każdej zmianie i zapisują ją w każdej wersji, dzięki czemu po przywróceniu starszej wersji pozostaje aktualna.',
    hintSimple: 'Przystępne podsumowanie tego, co robi twoja aplikacja, aktualizowane przez agenta przy każdej zmianie.',
    inDraft: 'Dokumentacja tego szkicu. Zastąpi obecną dokumentację, gdy udostępnisz szkic.',
    pages: { product: 'Produkt', decisions: 'Decyzje' },
    emptyTitle: 'Brak dokumentacji',
    emptyText: (code) => (
      <>
        Agenci zapisują dokumentację produktu w {code('docs/product.md')}, a decyzje techniczne w{' '}
        {code('decisions.md')} – tuż obok kodu w każdej wersji.
      </>
    ),
    emptySimpleTitle: 'Brak opisu',
    emptySimple: 'Poproś agenta o podsumowanie tego, co robi twoja aplikacja. Będzie aktualizował tę stronę wraz ze zmianami w aplikacji.',
    ask: 'Poproś agenta o napisanie dokumentacji',
    describe: 'Poproś agenta o podsumowanie',
    writePrompt: 'Napisz dokumentację tej aplikacji: co robi, dla kogo jest przeznaczona oraz jakie kluczowe decyzje techniczne za nią stoją.',
    describePrompt: 'Napisz przystępne podsumowanie tego, co robi ta aplikacja, do sekcji „O aplikacji”.',
    decisionsPrompt: 'Udokumentuj kluczowe decyzje techniczne stojące za tą aplikacją i powody ich podjęcia.',
    missingProduct: 'Brak opisu produktu',
    missingProductText: 'Wyjaśnia prostym językiem, co robi aplikacja, kto z niej korzysta i jakie ma główne funkcje.',
    missingDecisions: 'Nie zapisano jeszcze decyzji technicznych',
    missingDecisionsText: 'Wyjaśnia, jak aplikacja jest zbudowana, jak przechowuje dane, od czego zależy oraz jakie kompromisy przyjęto na potrzeby przyszłych zmian.',
    correctText: 'Agent tworzy i aktualizuje to podsumowanie na podstawie twoich próśb. Czegoś brakuje albo coś się nie zgadza?',
    correct: 'Poproś agenta o aktualizację',
    correctPrompt: 'Zaktualizuj opis aplikacji: ',
    placeholder: 'Wyjaśnij, dlaczego wpisy są przechowywane przez rok',
  },
  tests: {
    title: 'Testy',
    hint: 'Instrukcje automatycznej weryfikacji, skrypty i dane testowe zapisywane w każdej wersji. Agenci dbają o ich aktualność i uruchamiają je przed zakończeniem zmian.',
    inDraft: 'Testy tego szkicu. Uruchom je na podglądzie szkicu, zanim go udostępnisz.',
    pages: { testing: 'Instrukcja testowania' },
    emptyTitle: 'Nie ma jeszcze testów',
    emptyText: (code) => (
      <>
        Listy kontrolne testów i polecenia znajdują się w {code('tests/README.md')}, obok skryptów weryfikacyjnych i
        danych testowych.
      </>
    ),
    ask: 'Poproś agenta o napisanie testów',
    writePrompt: 'Napisz automatyczne testy dla tej aplikacji, uwzględniając to, co musi nadal działać, oraz skrypt testowy do uruchomienia na jej podglądzie.',
    missing: 'Brak instrukcji testowania',
    missingText: 'Dokumentuje, co musi nadal działać, jak to zweryfikować i jak uruchamiać skrypty testowe.',
    placeholder: 'Sprawdź, czy pełna lista odrzuca nowe wpisy',
  },
  files: 'Pliki',
  noFiles: 'Brak dodatkowych plików.',
  none: 'brak',
  missingPill: 'Jeszcze nie napisano',
  changedIn: (version) => `Zaktualizowano w wersji ${version}`,
  changedInDraft: 'Zaktualizowano w tym szkicu',
  showChanges: 'Pokaż różnice',
  hideChanges: 'Ukryj różnice',
  noChanges: 'Brak zmian.',
  edit: 'Edytuj',
  olderVersion: 'Zapisane wersje są tylko do odczytu. Edytuj dokumentację w najnowszej wersji lub w szkicu.',
  writeIt: 'Napisz ręcznie',
  askPage: 'Poproś agenta o napisanie',
  editInCode: 'Otwórz w Kodzie',
  cancel: 'Anuluj',
  save: 'Zapisz',
  write: 'Pisz',
  preview: 'Podgląd',
  writeOrPreview: 'Pisanie albo podgląd',
  discard: 'Odrzucić niezapisane zmiany na tej stronie?',
  reading: 'Wczytywanie…',
  readFailed: 'Nie udało się wczytać tej strony.',
  saveFailed: 'Nie udało się zapisać zmian.',
  savedDraft: 'Zapisano w szkicu.',
  savedVersion: (version) => `Zapisano jako wersję ${version}.`,
  savedOnline: (version) => `Zapisano jako wersję ${version} i wdrożono.`,
  savedNotOnline: (version) => `Zapisano jako wersję ${version}, ale nie wdrożono.`,
  saveTitle: 'Zapisz jako nową wersję',
  saveText: (newest) =>
    `Wersje są niezmienne, więc zapis utworzy nową wersję na bazie wersji ${newest}, z zaktualizowaną wyłącznie tą stroną.`,
  clash: (version) => `Wersja ${version} została zapisana po rozpoczęciu przez ciebie edycji i również zmieniła tę stronę. Zapisanie nadpisze tamte zmiany.`,
  alsoOnline: 'Wdróż też jako wersję online',
  alsoOnlineNote: 'Zmieniła się tylko dokumentacja, więc działanie aplikacji pozostanie bez zmian, a najnowsza wersja będzie dostępna online.',
  skeleton: {
    product: '# Nazwa aplikacji\n\nKrótkie podsumowanie tego, co robi aplikacja.\n\n## Odbiorcy\n\n## Główne zastosowania\n\n## Kluczowe funkcje\n\n## Poza zakresem\n',
    decisions: '# Decyzje\n\n## Tytuł decyzji\n\nCo postanowiono, dlaczego i o czym warto pamiętać przy przyszłych zmianach.\n',
    testing: '# Testowanie\n\nJak uruchomić testy i pod jakim adresem URL.\n\n## Oczekiwane zachowanie\n\n| Zachowanie | Żądanie | Oczekiwany wynik |\n|---|---|---|\n| | | |\n',
  },
};
