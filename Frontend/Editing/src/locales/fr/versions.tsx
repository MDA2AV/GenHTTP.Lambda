import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Chaque version est un instantané immuable de votre code et de vos ressources, accompagné de ce qui a été demandé et modifié. Vous pouvez comparer deux versions ou revenir en arrière à tout moment. Au-delà de ${limit} versions, les plus anciennes sont supprimées automatiquement, à l’exception de celle actuellement en ligne.`,
  none: 'Aucune version pour l’instant.',
  noDescription: 'Sans description',
  online: 'en ligne',
  putOnline: 'Déployer cette version',
  rollBackTitle: 'Restaurer cette version antérieure',
  deploy: 'Déployer',
  rollBack: 'Restaurer',
  readFailed: 'Impossible de charger cette version.',
  comparing: 'Comparaison…',
  unchanged: 'Aucune différence par rapport à la version précédente.',
  first: 'Version initiale.',
  status: { added: 'ajouté', removed: 'supprimé', changed: 'modifié', same: 'inchangé' },
  groups: {
    code: 'Code',
    resources: 'Ressources',
  },
  files: 'Parcourir les fichiers',
  docs: 'Lire la documentation',
  feature: 'Créer un brouillon à partir d’ici',
  featureTitle:
    'Tester des modifications sur une copie de cette version sans toucher à ce qui est en ligne',
  binary: 'Un fichier binaire ne peut pas être comparé ligne par ligne.',
  tooLarge: 'Le fichier est trop volumineux pour une comparaison ligne par ligne.',
};
