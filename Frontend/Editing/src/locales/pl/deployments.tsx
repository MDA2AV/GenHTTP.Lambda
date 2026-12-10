import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Wdrożenia pozostają online, dopóki są używane${until ? ` (obecnie do ${until} bez ruchu)` : ''}. Każda wizyta lub nowe wdrożenie resetuje ten licznik.`,
  takeOffline: 'Wyłącz',
  readFailed: 'Nie udało się wczytać historii wdrożeń.',
  reading: 'Ładowanie historii wdrożeń…',
  none: 'Nie ma jeszcze żadnych wdrożeń.',
  noDescription: 'Bez opisu',
  deployed: (when, by) => `Wdrożono ${when} (${by})`,
  duration: 'Czas online',
  online: 'online',
  short: {
    replaced: 'zastąpione',
    stopped: 'wyłączone',
    expired: 'wygasłe',
    admin: 'zatrzymane przez operatora',
    ended: 'zakończone',
  },
  putBack: (version) => `Przywróć wersję ${version}`,
  timeline: 'Aktywne wersje w ciągu ostatnich 7 dni',
  block: (version, from, to) => `Wersja ${version}, od ${from} do ${to ?? 'teraz'}`,
  weekAgo: '7 dni temu',
  now: 'teraz',
};
