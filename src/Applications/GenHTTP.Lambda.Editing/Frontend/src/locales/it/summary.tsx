import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'Caricamento panoramica…',
  readDocs: 'Leggi la documentazione',
  hint: (since, kept, retention, tier) =>
    `Il traffico è conteggiato dall’ultimo avvio del server (${since}). ` +
    (kept
      ? `Questa lambda resta online finché è attiva e viene rimossa dopo ${retention} giorni senza visite né modifiche.`
      : `Questa lambda si trova nel piano ${tier}, quindi resta online e salvata indipendentemente dall’attività.`),
  onlineFor: (duration, version) => (
    <>
      Online da {duration('un po’')}, con la versione {version}.
    </>
  ),
  offline: 'Offline. Fai il deploy di una versione per iniziare a servire le richieste.',
  nothing: 'Nessun codice salvato.',
  requestsToday: 'richieste oggi',
  lastHour: (count) => `${count} nell’ultima ora`,
  hourly: 'Richieste all’ora (ultime 24 ore)',
  failed: 'fallite',
  failedTitle: (failed, rejected) =>
    `${failed} errori del server e ${rejected} richieste non trovate o rifiutate nelle ultime 24 ore`,
  average: 'tempo medio di risposta',
  noneYet: 'ancora nessuna',
  lastVisit: 'ultima visita',
  problems: 'Errori recenti rilevati',
  openLog: 'Apri i log',
  latest: 'Ultima versione',
  allVersions: 'Tutte le versioni',
  noDescription: 'Nessuna descrizione',
  version: (version) => `Versione ${version}`,
  notOnline: 'non ancora online',
  wanted: 'Richiesta',
  noVersions: 'Ancora nessuna versione.',
  inProgress: 'In lavorazione',
  allFeatures: 'Tutte le bozze',
  previewOnline: 'Anteprima attiva',
  previewOffline: 'Anteprima offline',
  behind: 'non aggiornata',
  storage: 'Spazio',
  versionAllowance: 'Codice e risorse',
  data: 'Dati',
};
