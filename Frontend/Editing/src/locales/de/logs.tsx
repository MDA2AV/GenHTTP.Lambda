import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Logs konnten nicht geladen werden.',
  hint: (capturing, memory) =>
    'Live-Stream von Requests, Konsolenausgaben und Fehlern.' +
    (capturing ? '' : ' Die Erfassung von Konsolenausgaben ist auf dieser Installation deaktiviert, daher werden nur Requests und Fehler angezeigt.') +
    (memory ? ' Gespeichert in einem gemeinsamen Ringpuffer im Arbeitsspeicher für die letzten Minuten bis Stunden; bei einem Serverneustart wird er geleert.' : '') +
    ' IP-Adressen von Besuchern werden nicht angezeigt.',
  featureHint: (capturing, memory) =>
    'Live-Stream von Requests, Ausgaben und Fehlern aus der Vorschau dieses Entwurfs.' +
    (capturing ? '' : ' Die Erfassung von Konsolenausgaben ist auf dieser Installation deaktiviert, daher werden nur Requests und Fehler angezeigt.') +
    ' Getrennt von den Logs Ihrer laufenden App.' +
    (memory ? ' Im Arbeitsspeicher für die letzten Minuten bis Stunden vorgehalten.' : ''),
  elsewhere:
    'Diese Installation leitet Logs an einen externen Logging-Dienst weiter, sodass sie hier nicht sichtbar sind. Testen Sie Ihre App direkt oder fragen Sie den Betreiber, wenn Sie Fehlerdetails benötigen.',
  nothingPreview: 'Noch keine Log-Einträge. Öffnen Sie die Vorschau des Entwurfs, damit Requests hier erscheinen.',
  search: 'Suchen',
  searchLabel: 'Logs durchsuchen',
  resume: 'Live-Aktualisierung fortsetzen',
  pause: 'Live-Aktualisierung pausieren',
  paused: 'Pausiert',
  live: 'Live',
  show: 'Filter',
  all: 'Alle',
  requests: 'Requests',
  output: 'Ausgaben',
  problems: 'Fehler',
  reading: 'Logs werden geladen …',
  noProblems: 'Keine aktuellen Fehler im Log.',
  nothing: 'Noch keine Log-Einträge. Öffnen Sie die Adresse Ihres Lambdas, damit Requests hier erscheinen.',
  noMatch: 'Keine passenden Log-Einträge.',
  identical: (count) => `${count} identische Zeilen`,
  at: (domain) => `, über ${domain}`,
  from: (country) => `, aus ${country}`,
};
