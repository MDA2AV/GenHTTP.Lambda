import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'Overzicht laden…',
  readDocs: 'Documentatie lezen',
  hint: (since, kept, retention, tier) =>
    `Verkeer wordt geteld sinds de laatste start van de server (${since}). ` +
    (kept
      ? `Deze lambda blijft online zolang hij actief is en wordt verwijderd na ${retention} dagen zonder bezoeken of wijzigingen.`
      : `Deze lambda zit in de ${tier}-tier en blijft daarom altijd online en bewaard, ongeacht activiteit.`),
  onlineFor: (duration, version) => (
    <>
      Al {duration('een tijdje')} online, met versie {version}.
    </>
  ),
  offline: 'Offline. Deploy een versie om verzoeken te verwerken.',
  nothing: 'Nog geen code opgeslagen.',
  requestsToday: 'requests vandaag',
  lastHour: (count) => `${count} in het afgelopen uur`,
  hourly: 'Verzoeken per uur (afgelopen 24 uur)',
  failed: 'mislukt',
  failedTitle: (failed, rejected) =>
    `${failed === 1 ? '1 serverfout' : `${failed} serverfouten`} en ${rejected} niet-gevonden of geweigerde verzoeken in de afgelopen 24 uur`,
  average: 'gemiddelde responstijd',
  noneYet: 'nog geen',
  lastVisit: 'laatste bezoek',
  problems: 'Recente fouten gedetecteerd',
  openLog: 'Logs openen',
  latest: 'Nieuwste versie',
  allVersions: 'Alle versies',
  noDescription: 'Geen beschrijving',
  version: (version) => `Versie ${version}`,
  notOnline: 'nog niet online',
  wanted: 'Verzoek',
  noVersions: 'Nog geen versies.',
  inProgress: 'In de maak',
  allFeatures: 'Alle concepten',
  previewOnline: 'Voorbeeld draait',
  previewOffline: 'Voorbeeld offline',
  behind: 'verouderd',
  storage: 'Opslag',
  versionAllowance: 'Code en resources',
  data: 'Data',
};
