import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Sklonuj',
  title: 'Sklonuj przez Git',
  intro:
    'Pracuj nad tą lambdą lokalnie we własnym edytorze lub z własnym agentem kodującym. Każdy commit na main staje się wersją, a każda gałąź – szkicem.',
  keyWarning: 'Ten adres URL zawiera twój klucz edytora. Każdy, kto go ma, może modyfikować aplikację, więc zachowaj go dla siebie.',
  draft: (branch) => <>Ten szkic odpowiada gałęzi {branch}.</>,
  pushing: 'Wypychanie',
  toMain: (deploy) => <>Wypchnięcie na main zapisuje nową wersję bez jej wdrażania. Dodaj {deploy}, żeby od razu ją udostępnić.</>,
  toBranch: 'Wypchnięcie gałęzi tworzy lub aktualizuje szkic z własnym adresem podglądu.',
  agents: (file) => <>Instrukcje dla agenta znajdziesz w pliku {file} w repozytorium.</>,
  readOnly: 'Dema są tylko do odczytu. Sklonuj je, żeby przejrzeć lokalnie, lub utwórz własną kopię, żeby wprowadzać zmiany.',
  copy: 'Kopiuj',
  copied: 'Skopiowano',
};
