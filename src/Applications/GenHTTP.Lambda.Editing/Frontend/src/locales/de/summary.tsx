import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'Übersicht wird geladen …',
  readDocs: 'Dokumentation lesen',
  hint: (since, kept, retention, tier) =>
    `Der Traffic wird seit dem letzten Serverstart (${since}) gezählt. ` +
    (kept
      ? `Dieses Lambda bleibt online, solange es genutzt wird, und wird nach ${retention} Tagen ohne Besuche oder Änderungen gelöscht.`
      : `Dieses Lambda ist im Tarif ${tier} und bleibt unabhängig von der Aktivität online und gespeichert.`),
  onlineFor: (duration, version) => (
    <>
      Seit {duration('einer Weile')} online, liefert Version {version} aus.
    </>
  ),
  offline: 'Offline. Deployen Sie eine Version, um Anfragen zu beantworten.',
  nothing: 'Noch kein Code gespeichert.',
  requestsToday: 'Requests heute',
  lastHour: (count) => `${count} in der letzten Stunde`,
  hourly: 'Anfragen pro Stunde (letzte 24 Stunden)',
  failed: 'fehlgeschlagen',
  failedTitle: (failed, rejected) =>
    `${failed} Serverfehler und ${rejected} nicht gefundene oder abgelehnte Anfragen in den letzten 24 Stunden`,
  average: 'Antwortzeit im Schnitt',
  noneYet: 'noch keiner',
  lastVisit: 'letzter Besuch',
  problems: 'Kürzlich Fehler aufgetreten',
  openLog: 'Logs öffnen',
  latest: 'Neueste Version',
  allVersions: 'Alle Versionen',
  noDescription: 'Keine Beschreibung',
  version: (version) => `Version ${version}`,
  notOnline: 'noch nicht online',
  wanted: 'Anfrage',
  noVersions: 'Noch keine Versionen.',
  inProgress: 'In Arbeit',
  allFeatures: 'Alle Entwürfe',
  previewOnline: 'Vorschau läuft',
  previewOffline: 'Vorschau offline',
  behind: 'nicht aktuell',
  storage: 'Speicher',
  versionAllowance: 'Code und Ressourcen',
  data: 'Daten',
};
