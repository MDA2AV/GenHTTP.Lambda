import type { EditorMessages } from '../en';
import { count } from './language';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Impossible de lire les logs.',
  hint: (capturing, memory) =>
    'Les requêtes, ce que la lambda affiche et ce qui plante, en direct.' +
    (capturing ? '' : ' Cette installation ne garde pas ce que les lambdas affichent : seules les requêtes et les erreurs apparaissent.') +
    (memory ? ' Les logs sont gardés en mémoire et partagés par toutes les lambdas de l’installation : ils remontent de quelques minutes à quelques heures, et repartent de zéro à chaque redémarrage.' : '') +
    ' Les adresses des visiteurs ne sont pas affichées.',
  featureHint: (capturing, memory) =>
    'Les réponses de l’aperçu de ce brouillon, ce qu’il affiche et ce qui plante, en direct.' +
    (capturing ? '' : ' Cette installation ne garde pas ce que les lambdas affichent : seules les requêtes et les erreurs apparaissent.') +
    ' Ces logs sont séparés de ceux de la lambda, qui ne montrent jamais l’aperçu.' +
    (memory ? ' Ils sont gardés en mémoire : ils remontent de quelques minutes à quelques heures.' : ''),
  elsewhere:
    'Cette installation envoie ses logs vers un système de journalisation qui lui est propre : ils ne peuvent donc pas être lus ici, et c’est la personne qui gère l’installation qui les consulte là-bas. Pour savoir si votre application fonctionne, ouvrez-la, et contactez cette personne en cas de problème.',
  nothingPreview: 'Rien pour l’instant. Ouvrez l’aperçu du brouillon : ses requêtes apparaîtront ici.',
  search: 'Rechercher',
  searchLabel: 'Rechercher dans les logs',
  resume: 'Afficher les nouvelles lignes au fur et à mesure',
  pause: 'Ne plus ajouter de lignes pendant que vous lisez',
  paused: 'En pause',
  live: 'En direct',
  show: 'Afficher',
  all: 'Tout',
  requests: 'Requêtes',
  output: 'Sortie',
  problems: 'Erreurs',
  reading: 'Chargement des logs…',
  noProblems: 'Aucune erreur, du moins dans ce que les logs ont gardé.',
  nothing: 'Rien pour l’instant. Ouvrez l’adresse de la lambda : ses requêtes apparaîtront ici.',
  noMatch: 'Aucun résultat.',
  identical: (value) => count(value, 'ligne identique', 'lignes identiques'),
  at: (domain) => `, sur ${domain}`,
  from: (country) => `, pays : ${country}`,
};
