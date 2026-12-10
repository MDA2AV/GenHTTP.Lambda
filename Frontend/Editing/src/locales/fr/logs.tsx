import type { EditorMessages } from '../en';
import { count } from './language';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Impossible de charger les logs.',
  hint: (capturing, memory) =>
    'Flux en direct des requêtes, de la sortie console et des erreurs.' +
    (capturing ? '' : ' La capture de la sortie console est désactivée sur cette installation : seules les requêtes et les erreurs sont affichées.') +
    (memory ? ' Les logs sont conservés en mémoire dans un tampon circulaire partagé (de quelques minutes à quelques heures d’historique) et vidés au redémarrage du serveur.' : '') +
    ' Les adresses IP des visiteurs sont masquées.',
  featureHint: (capturing, memory) =>
    'Flux en direct des requêtes, des sorties et des erreurs de l’aperçu de ce brouillon.' +
    (capturing ? '' : ' La capture de la sortie console est désactivée sur cette installation : seules les requêtes et les erreurs sont affichées.') +
    ' Ces logs restent séparés de ceux de votre application en ligne.' +
    (memory ? ' Ils sont conservés en mémoire et couvrent de quelques minutes à quelques heures.' : ''),
  elsewhere:
    'Cette installation transfère ses logs vers un service de journalisation externe ; ils ne sont donc pas visibles ici. Testez votre application directement ou contactez l’opérateur si vous avez besoin des détails d’une erreur.',
  nothingPreview: 'Aucune ligne de log pour l’instant. Ouvrez l’aperçu du brouillon pour voir les requêtes apparaître ici.',
  search: 'Rechercher',
  searchLabel: 'Rechercher dans les logs',
  resume: 'Reprendre le flux en direct',
  pause: 'Mettre en pause le flux en direct',
  paused: 'En pause',
  live: 'En direct',
  show: 'Filtrer',
  all: 'Tout',
  requests: 'Requêtes',
  output: 'Sortie',
  problems: 'Erreurs',
  reading: 'Chargement des logs…',
  noProblems: 'Aucune erreur récente dans les logs.',
  nothing: 'Aucune ligne de log pour l’instant. Ouvrez l’adresse de votre lambda pour voir les requêtes apparaître ici.',
  noMatch: 'Aucune ligne de log correspondante.',
  identical: (value) => count(value, 'ligne identique', 'lignes identiques'),
  at: (domain) => `, sur ${domain}`,
  from: (country) => `, pays : ${country}`,
};
