import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `I deploy restano online finché sono attivi${until ? ` (senza traffico, scadenza attuale: ${until})` : ''}. Qualsiasi visita o un nuovo deploy fa ripartire il timer.`,
  takeOffline: 'Metti offline',
  readFailed: 'Impossibile caricare la cronologia dei deploy.',
  reading: 'Caricamento della cronologia dei deploy…',
  none: 'Ancora nessun deploy.',
  noDescription: 'Nessuna descrizione',
  deployed: (when, by) => `Deploy: ${when} (${by})`,
  duration: 'Tempo online',
  online: 'online',
  short: {
    replaced: 'sostituito',
    stopped: 'messo offline',
    expired: 'scaduto',
    admin: 'fermato dal gestore',
    ended: 'terminato',
  },
  putBack: (version) => `Ripristina versione ${version}`,
  timeline: 'Versioni attive negli ultimi 7 giorni',
  block: (version, from, to) => `Versione ${version}, ${from} – ${to ?? 'ora'}`,
  weekAgo: '7 giorni fa',
  now: 'ora',
};
