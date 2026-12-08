import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Deployments bleiben online, solange sie genutzt werden${until ? ` (derzeit bis ${until} ohne Zugriffe)` : ''}. Jeder Besuch oder ein neues Deployment setzt diese Frist zurück.`,
  takeOffline: 'Offline nehmen',
  readFailed: 'Deployment-Verlauf konnte nicht geladen werden.',
  reading: 'Deployment-Verlauf wird geladen …',
  none: 'Noch keine Deployments.',
  noDescription: 'Keine Beschreibung',
  deployed: (when, by) => `Deployt am ${when} (${by})`,
  duration: 'Online-Zeit',
  online: 'online',
  short: {
    replaced: 'ersetzt',
    stopped: 'offline genommen',
    expired: 'abgelaufen',
    admin: 'vom Betreiber gestoppt',
    ended: 'beendet',
  },
  putBack: (version) => `Version ${version} wiederherstellen`,
  timeline: 'Aktive Versionen in den letzten 7 Tagen',
  block: (version, from, to) => `Version ${version}, ${from} bis ${to ?? 'jetzt'}`,
  weekAgo: 'vor 7 Tagen',
  now: 'jetzt',
};
