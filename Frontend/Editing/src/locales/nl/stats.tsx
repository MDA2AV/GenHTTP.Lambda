import type { EditorMessages } from '../en';
import { many } from './language';

export const stats: EditorMessages['stats'] = {
  readFailed: 'Kon statistieken niet laden.',
  range: 'Periode',
  lastHour: 'Afgelopen uur',
  lastDay: 'Afgelopen 24 uur',
  hint: (since) =>
    `Gemeten in het geheugen sinds de laatste start van de server (${since}). Tellingen worden bij een herstart van de server gereset.`,
  reading: 'Statistieken laden…',
  requests: 'requests',
  websockets: (count) => `en ${count === 1 ? '1 WebSocket-verbinding' : `${count} WebSocket-verbindingen`}`,
  failed: 'mislukt',
  serverErrors: (count) => many(count, 'serverfout', 'serverfouten'),
  rejected: 'niet gevonden of geweigerd',
  average: 'gemiddelde responstijd',
  sent: (amount) => `${amount} verzonden`,
  nobody: (hour) => (hour ? 'Geen verzoeken in het afgelopen uur.' : 'Geen verzoeken in de afgelopen 24 uur.'),
  requestsTitle: 'Requests',
  per: (hour) => (hour ? 'Per minuut.' : 'Per 15 minuten.'),
  answered: 'Geslaagd',
  rejectedSeries: 'Niet gevonden of geweigerd',
  failedSeries: 'Mislukt',
  timeTitle: 'Responstijd',
  averagePer: (hour) => (hour ? 'Gemiddelde per minuut.' : 'Gemiddelde per 15 minuten.'),
  averageSeries: 'Gemiddeld',
  mostAsked: 'Meest opgevraagde paden',
  path: 'Pad',
  requestsColumn: 'Requests',
  failedColumn: 'Mislukt',
  averageColumn: 'Gemiddeld',
  since: 'Sinds de start van de server.',
};
