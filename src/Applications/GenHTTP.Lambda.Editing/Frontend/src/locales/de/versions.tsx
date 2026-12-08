import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Jede Version ist ein unveränderlicher Stand von Code und Ressourcen, inklusive der jeweiligen Anfrage und Änderungen. Sie können beliebige Versionen vergleichen oder jederzeit zu einer früheren zurückkehren. Bei mehr als ${limit} Versionen werden die ältesten automatisch entfernt – ausgenommen die Version, die aktuell online ist.`,
  none: 'Noch keine Versionen.',
  noDescription: 'Keine Beschreibung',
  online: 'online',
  putOnline: 'Diese Version deployen',
  rollBackTitle: 'Diese frühere Version wiederherstellen',
  deploy: 'Deployen',
  rollBack: 'Zurückrollen',
  readFailed: 'Diese Version konnte nicht geladen werden.',
  comparing: 'Wird verglichen …',
  unchanged: 'Keine Unterschiede zur vorherigen Version.',
  first: 'Erste Version.',
  status: { added: 'neu', removed: 'entfernt', changed: 'geändert', same: 'unverändert' },
  groups: {
    code: 'Code',
    resources: 'Ressourcen',
  },
  files: 'Dateien ansehen',
  docs: 'Dokumentation lesen',
  feature: 'Entwurf ab hier erstellen',
  featureTitle:
    'Änderungen an einer Kopie dieser Version testen, ohne die online gestellte Version zu verändern',
  binary: 'Binärdateien können nicht zeilenweise verglichen werden.',
  tooLarge: 'Die Datei ist zu groß für einen zeilenweisen Vergleich.',
};
