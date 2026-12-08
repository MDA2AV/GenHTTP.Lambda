import type { EditorMessages } from '../en';

export const frame: EditorMessages['frame'] = {
  title: 'Editor',
  sections: {
    overview: 'Übersicht',
    docs: 'Dokumentation',
    tests: 'Tests',
    change: 'Ändern',
    features: 'Entwürfe',
    showcase: 'Showcase',
    source: 'Open Source',
    domain: 'Domain',
    versions: 'Versionen',
    history: 'Verlauf',
    deployments: 'Deployments',
    stats: 'Statistik',
    analytics: 'Analyse',
    logs: 'Logs',
    connectivity: 'Konnektivität',
    code: 'Code',
  },
  sectionsLabel: 'Bereiche',
  groups: {
    develop: 'Entwicklung',
    program: 'Programm und Daten',
    run: 'Betrieb',
    sharing: 'Teilen',
  },
  loadFailed: 'Dieses Lambda konnte nicht geladen werden.',
  online: (version) => `Version ${version} ist online.`,
  deployFailed: 'Dieses Lambda konnte nicht deployt werden.',
  offline: 'Offline genommen. Ihr Code bleibt gespeichert.',
  offlineFailed: 'Dieses Lambda konnte nicht offline genommen werden.',
  leave: 'Sie haben ungespeicherte Änderungen. Trotzdem verlassen?',
  nothingTitle: 'Ungültiger Editor-Link',
  createNew: 'Neues Lambda erstellen',
  loading: 'Lambda wird geladen …',
  moreActions: 'Weitere Aktionen',
  redeploy: (version) => `Version ${version} neu deployen`,
  takeOffline: 'Offline nehmen',
  copyLink: 'App-Link kopieren',
  copyPrivate: 'Editor-Link kopieren',
  privateLink: 'Jeder mit diesem Link kann das Lambda bearbeiten. Bewahren Sie ihn vertraulich auf.',
  rename: 'Adresse ändern',
  download: '.NET-Projekt herunterladen',
  delete: 'Lambda löschen',
  deploy: (version) => `Version ${version} deployen`,
  problems: 'Aktuelle Fehler erkannt',
  demoTitle: 'Schreibgeschützte Demo, bereitgestellt von dieser Installation.',
  demo: (start) => (
    <>
      Sehen Sie sich Code, Verlauf, Daten und Logs an. Um die Demo zu bearbeiten oder anzupassen,{' '}
      {start('erstellen Sie eine eigene Kopie')}.
    </>
  ),
  blockedTitle: 'Vom Betreiber dieser Seite gesperrt.',
  blockedReason: (reason) => `Grund: „${reason}“`,
  blocked: (write) => (
    <>
      Diese App ist offline und kann nicht mehr bearbeitet oder online gestellt werden. Code und Daten lassen sich
      weiterhin einsehen und herunterladen. Wenn Sie dies für einen Irrtum halten, {write('kontaktieren Sie uns')}.
    </>
  ),
  keep: 'Speichern Sie diesen Link. Er ist der einzige Weg zurück zu diesem Lambda.',
  gotIt: 'Verstanden',
  rejected: (version) => `Version ${version} konnte nicht deployt werden`,
  refused: 'Deployment abgelehnt',
  openCode: 'Code öffnen',
  close: 'Schließen',
  notCompiling: 'Der Code lässt sich nicht kompilieren. Die vorherige Version bleibt online.',
  moved: (path) => `Adresse aktualisiert auf ${path}.`,
  deleteTitle: 'Lambda löschen?',
  cancel: 'Abbrechen',
  deleteForGood: 'Endgültig löschen',
  deleteFailed: 'Dieses Lambda konnte nicht gelöscht werden.',
  deleteText: (key) => (
    <>Alle Versionen, alle Daten, der Verlauf und die Adresse {key} werden dauerhaft gelöscht. Das lässt sich nicht rückgängig machen.</>
  ),
  openInTab: 'In neuem Tab öffnen',
  open: (address) => `${address} in neuem Tab öffnen`,
  copyAddress: 'Adresse kopieren',
  renameFailed: 'Die Adresse konnte nicht geändert werden.',
  moveIt: 'Adresse aktualisieren',
  renameText: 'Die alte Adresse funktioniert sofort nicht mehr. Aktualisieren Sie daher alle Links, die darauf verweisen.',
  changing: 'Der Agent aktualisiert dieses Lambda',
  waiting: 'Aktualisierung wartet auf den Agenten',
  follow: 'Fortschritt anzeigen',
  changeRunning: 'Eine Aktualisierung läuft',
  changeEnded: 'Aktualisierung abgeschlossen',
};
