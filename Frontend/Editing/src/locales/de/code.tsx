import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Code',
  version: (version) => `Version ${version}`,
  edited: ', bearbeitet',
  loadFailed: 'Diese Version konnte nicht geladen werden.',
  compiles: 'Kompiliert fehlerfrei.',
  notYet: 'Kompiliert noch nicht.',
  checkFailed: 'Der Code konnte nicht geprüft werden.',
  saved: (version) => `Als Version ${version} gespeichert.`,
  featureSaved: 'Im Entwurf gespeichert.',
  featureLoadFailed: 'Dieser Entwurf konnte nicht geladen werden.',
  previewOnline: 'Gespeichert. Vorschau aktualisiert.',
  previewRefused: 'Gespeichert, aber der Code kompiliert noch nicht. Die Vorschau zeigt weiterhin die letzte kompilierbare Version – prüfen Sie die Compiler-Ausgabe unten.',
  isOnline: (version) => `Version ${version} ist jetzt online.`,
  notOnline: 'Konnte nicht deployt werden. Prüfen Sie die Compiler-Ausgabe unten.',
  failed: 'Etwas ist schiefgelaufen.',
  unchanged: 'Keine Änderungen seit dem letzten Speichern.',
  demo: 'Schreibgeschützte Demo. Erstellen Sie eine eigene Kopie, um Änderungen vorzunehmen.',
  hint: (b) => (
    <>
      Dateien dieser Version. {b('Code')} enthält die C#-Dateien (aus beliebigen Ordnern kompiliert) sowie Begleitdateien
      wie Dokumentation, Tests oder Frontend-Quellcode, die mit der Version gespeichert, aber weder kompiliert noch
      ausgeliefert werden. Unter {b('Ressourcen')} liegen ausgelieferte Dateien und Migrationen (HTML, Skripte, Stile,
      Bilder, SQL-Migrationen). Beim Speichern entsteht eine neue Version; was online ist, bleibt unberührt. Nutzen Sie
      einen Entwurf, um Änderungen zuerst zu testen. Strg+S speichert, F12 springt zu einer Definition.
    </>
  ),
  hintFeature: (b) => (
    <>
      Dateien in diesem Entwurf: {b('Code')} (C#-Dateien, aus beliebigen Ordnern kompiliert, sowie Dokumentation und
      Tests) und {b('Ressourcen')} (ausgelieferte Dateien und Migrationen). Beim Speichern werden der Entwurf und sein
      Vorschau-Link aktualisiert, ohne Auswirkungen auf Besucher der Live-Version.
    </>
  ),
  inFeature: (name) => `in „${name}“`,
  changedElsewhere: 'Dieser Entwurf wurde seit dem Öffnen an anderer Stelle aktualisiert (zum Beispiel durch einen Agenten). Laden Sie zuerst den aktuellen Stand neu, damit keine Änderungen überschrieben werden.',
  readAgain: 'Gespeicherten Stand neu laden',
  newer: (version) => `Version ${version} ist neuer als die aktuell geöffnete Version.`,
  check: 'Prüfen',
  save: 'Speichern',
  deploy: 'Deployen',
  deployPreviewTitle: 'Speichern und Vorschau des Entwurfs aktualisieren',
  binary: (size) => `Diese Binärdatei kann hier nicht bearbeitet werden (${size}).`,
  saveAndDeploy: 'Speichern und deployen',
  saveVersion: 'Neue Version speichern',
  fromOlder: (version, newest) =>
    `Sie bearbeiten Version ${version}, obwohl Version ${newest} neuer ist. Beim Speichern wird eine neue aktuelle Version erstellt – ohne die Änderungen nach Version ${version}.`,
  featureInstead: (start) => (
    <>
      Möchten Sie zuerst testen? {start('Stattdessen als Entwurf speichern')} – so erhalten Sie einen eigenen
      Vorschau-Link, bevor Sie etwas online stellen.
    </>
  ),
  cancel: 'Abbrechen',
  what: 'Was wurde geändert? Optional; wird im Verlauf angezeigt.',
  placeholder: 'Kontaktformular hinzufügen',
  goToDefinition: 'Zur Definition springen',
  versionLabel: 'Version',
  shown: (version, online, newest) =>
    `Version ${version}${online ? ', online' : newest ? ', neueste' : ''}`,
  optionOnline: ' (online)',
  switchUnsaved: 'Sie haben ungespeicherte Änderungen. Version trotzdem wechseln?',
  noVersion: 'Noch keine Versionen vorhanden.',
  label: 'Dateien',
  codeGroup: 'Code',
  codeWhy: 'Nicht öffentlich ausgeliefert. Alle .cs-Dateien werden kompiliert; übrige Dateien werden mit der Version gespeichert.',
  resources: 'Ressourcen',
  resourcesPublic: 'Öffentlich: von dieser Version über Resources ausgeliefert.',
  resourcesPrivate: 'In dieser Version enthalten, aber nicht direkt ausgeliefert.',
  noResources: 'Keine Ressourcen in dieser Version.',
  count: (files) => (files === 1 ? '1 Datei' : `${files} Dateien`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `${used} von ${of} für diese Version belegt (Code und Ressourcen zusammen).`,
  scope: (database, workspace, secrets) => (
    <>
      Laufzeitdaten ({database('Datenbank')}, {workspace('Workspace')} und {secrets('Secrets')}) werden von allen
      Versionen gemeinsam genutzt.
    </>
  ),
  download: 'Herunterladen',
  newIn: (group) => `Neue Datei in ${group}`,
  uploadIn: (group) => `In ${group} hochladen`,
  pick: 'Wählen Sie eine Datei zum Ansehen oder Bearbeiten.',
};
