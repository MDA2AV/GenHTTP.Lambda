import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Deployments blijven online zolang er activiteit is${until ? ` (zonder verkeer tot ${until})` : ''}. Elk bezoek of elke nieuwe deployment reset deze timer.`,
  takeOffline: 'Offline halen',
  readFailed: 'Kon deploymentgeschiedenis niet laden.',
  reading: 'Deploymentgeschiedenis laden…',
  none: 'Nog geen deployments.',
  noDescription: 'Geen beschrijving',
  deployed: (when, by) => `Gedeployd op ${when} (${by})`,
  duration: 'Tijd online',
  online: 'online',
  short: {
    replaced: 'vervangen',
    stopped: 'offline gehaald',
    expired: 'verlopen',
    admin: 'gestopt door beheerder',
    ended: 'beëindigd',
  },
  putBack: (version) => `Versie ${version} terugzetten`,
  timeline: 'Actieve versies in de afgelopen 7 dagen',
  block: (version, from, to) => `Versie ${version}, ${from} tot ${to ?? 'nu'}`,
  weekAgo: '7 dagen geleden',
  now: 'nu',
};
