import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Mit einem Entwurf testen Sie Änderungen über einen eigenen Vorschaulink mit Testdaten, bevor sie für andere sichtbar sind. Besucher nutzen weiter Ihre aktive App, bis Sie den Entwurf online stellen.',
  newFeature: 'Neuer Entwurf',
  full: (limit) => `Sie haben das Limit von ${limit} aktiven Entwürfen erreicht. Stellen Sie zuerst einen Entwurf online oder verwerfen Sie ihn.`,
  emptyTitle: 'Keine aktiven Entwürfe',
  emptyText:
    'Mit Entwürfen prüfen Sie Änderungen sicher in der Vorschau, bevor Sie sie online stellen. Wenn der Agent Änderungen für Sie vorbereitet, erscheinen sie hier.',
  start: 'Neuer Entwurf',
  askAgentNew: 'Den Agenten um eine Änderung bitten',
  noChange: 'Noch keine Beschreibung der Änderung',
  behindTitle: 'Ihre App hat sich seit dem Erstellen dieses Entwurfs geändert',
  behind: () => 'nicht aktuell',
  branchTitle: 'Git-Branch für diesen Entwurf',
  previewOnline: 'Vorschau läuft',
  previewOutdated: 'Vorschau veraltet',
  previewOffline: 'Vorschau offline',
  changed: 'aktualisiert',
  openPreview: 'Ausprobieren',
  openPreviewTitle: 'Vorschau in neuem Tab öffnen',
  count: (open, limit) => `${open} von ${limit} Entwürfen`,
  loading: 'Entwurf wird geladen …',
  readFailed: 'Dieser Entwurf konnte nicht geladen werden.',

  newTitle: 'Neuer Entwurf',
  newText:
    'Erstellt eine separate Vorschaukopie Ihrer App mit Testdaten. Hier können Sie frei testen, ohne Besucher Ihrer App zu beeinträchtigen.',
  newTextFiles:
    'Ihre ungespeicherten Änderungen werden in diesen Entwurf übernommen, damit Sie sie vor dem Online-Stellen in der Vorschau prüfen können.',
  name: 'Name',
  namePlaceholder: 'Bestenliste',
  wanted: 'Was soll er tun?',
  wantedPlaceholder: 'Optional. Die zehn besten Punktestände speichern und nach jedem Spiel anzeigen.',
  olderBase: (newest) =>
    `Da dieser Entwurf auf einer älteren Version basiert, ist er von Anfang an nicht aktuell. Änderungen bis Version ${newest} müssen zuerst übernommen werden, bevor er online gestellt werden kann.`,
  create: 'Entwurf erstellen',
  createFailed: 'Der Entwurf konnte nicht erstellt werden.',
  retry: 'Noch einmal versuchen',
  madeNotSaved: (name) =>
    `Der Entwurf „${name}“ wurde erstellt, Ihre Änderungen konnten jedoch noch nicht darin gespeichert werden. Versuchen Sie es erneut oder schließen Sie diesen Dialog und öffnen Sie den Entwurf unter „Entwürfe“.`,
  created: (name) => `Entwurf „${name}“ wurde erstellt.`,
  cancel: 'Abbrechen',

  featureHint:
    'Eine Vorschaukopie Ihrer App mit Testdaten. Besucher sehen diese Änderungen erst, wenn Sie den Entwurf online stellen.',
  askAgent: 'Den Agenten fragen',
  askCatchUp: 'Entwurf vom Agenten aktualisieren lassen',
  catchUp: 'Aktualisieren Sie diesen Entwurf mit den neuesten Online-Änderungen und behalten Sie seine eigenen Änderungen bei.',
  editCode: 'Code bearbeiten',
  deployPreview: 'Vorschau starten',
  updatePreview: 'Vorschau aktualisieren',
  previewDeployed: 'Vorschau läuft.',
  previewFailed: 'Die Vorschau konnte nicht gestartet werden.',
  previewStopped: 'Vorschau gestoppt.',
  previewRejected: 'Vorschau wurde nicht aktualisiert',
  previewNotCompiling: 'Der Code lässt sich nicht kompilieren. Die Vorschau zeigt daher weiterhin die letzte kompilierbare Version.',
  started: 'Erstellt',
  changes: () => 'Geänderte Dateien',
  noChanges: () => 'Noch keine Änderungen.',
  editNotes: 'Name und Notizen',
  what: 'Was ändert er?',
  whatPlaceholder: 'Fügt eine Bestenliste mit den zehn besten Punkteständen hinzu',
  missed: () => 'Änderungen an Ihrer App seit dem Erstellen dieses Entwurfs',
  missedNothing: 'Keine Dateiänderungen.',

  behindText: (_base, newest) =>
    `Version ${newest} wurde gespeichert, nachdem dieser Entwurf erstellt wurde. Wenn Sie den Entwurf jetzt online stellen, würden diese Änderungen überschrieben. Aktualisieren Sie ihn daher zuerst – der Agent kann das für Sie erledigen.`,
  moveBase: 'Als aktuell markieren',
  close: 'Schließen',
  mergeTitle: (name) => `„${name}“ online stellen`,
  mergeTitleShort: 'Als neue Version speichern und online stellen',
  leaks: (path, files) =>
    `${files} verweisen direkt auf ${path} und damit auf Ihre aktive App. In der Vorschau lesen und ändern diese Links echte Daten statt Testdaten. Bitten Sie den Agenten, relative Pfade zu verwenden (z. B. „api/items“).`,
  mergeButton: 'Online stellen',
  saveFirst: 'Speichern Sie zuerst Ihre Änderungen. Sowohl die Vorschau als auch das Online-Stellen verwenden die gespeicherten Dateien.',
  mergeAndDeploy: () => 'Online stellen',
  mergeText: (version) =>
    `Speichert diesen Entwurf als Version ${version} und stellt ihn online. Die echten Daten Ihrer App bleiben unverändert.`,
  deployTooNote: (active) => `Version ${active} bleibt im Versionsverlauf verfügbar.`,
  deployTooOffline: 'Ihre App ist derzeit offline; damit wird sie online gestellt.',
  notCompiling: 'Der Code lässt sich nicht kompilieren und wurde daher nicht online gestellt. Beheben Sie die Fehler zuerst im Entwurf.',
  mergeFailed: 'Dieser Entwurf konnte nicht online gestellt werden.',
  merged: (version) => `Als Version ${version} gespeichert.`,
  mergedOnline: (version) => `Version ${version} ist jetzt online.`,

  notesTitle: 'Name und Notizen',
  save: 'Speichern',
  saveFailed: 'Änderungen konnten nicht gespeichert werden.',

  baseTitle: 'Entwurf als aktuell markieren?',
  baseText: () =>
    'Ein Entwurf muss alle Änderungen der neuesten Version enthalten, bevor er online gehen kann. Markieren Sie ihn nur als aktuell, wenn Sie oder der Agent diese Änderungen bereits übernommen haben.',
  moveTo: () => 'Als aktuell markieren',
  baseWarning: 'Dies wird nicht automatisch geprüft. Sind neuere Änderungen nicht im Entwurf enthalten, werden sie beim Online-Stellen überschrieben.',

  deleteTitle: (name) => `„${name}“ verwerfen?`,
  deleteText:
    'Code, Vorschau und Testdaten werden endgültig gelöscht. Ihre aktive App und gespeicherte Versionen bleiben unberührt.',
  keep: 'Entwurf behalten',
  deleteForGood: 'Verwerfen',
  deleteFailed: 'Der Entwurf konnte nicht verworfen werden.',
  deleted: (name) => `Entwurf „${name}“ wurde verworfen.`,

  all: 'Alle Entwürfe',
  actions: 'Entwurfsaktionen',
  download: 'ZIP herunterladen',
  stopPreview: 'Vorschau stoppen',
  delete: 'Entwurf verwerfen',
  viewsLabel: 'Entwurfsbereiche',
  views: {
    overview: 'Entwurf',
    docs: 'Dokumentation',
    code: 'Code',
    tests: 'Tests',
    data: 'Testdaten',
    logs: 'Logs',
  },
  missingTitle: 'Dieser Entwurf existiert nicht mehr',
  missingText: 'Er wurde entweder online gestellt oder verworfen. Veröffentlichte Änderungen finden Sie im Versionsverlauf.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Freigabeschritt',
      wantedPlaceholder: 'Optional. Die Teamleitung gibt jeden Antrag frei, bevor er abgeschlossen wird.',
      whatPlaceholder: 'Fügt einen Freigabeschritt für die Teamleitung hinzu',
    },
  },
};
