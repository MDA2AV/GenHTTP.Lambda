import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Cloner',
  title: 'Cloner avec Git',
  intro:
    'Travaillez sur cette lambda en local avec votre propre éditeur ou agent de code. Chaque commit sur main devient une version et chaque branche devient un brouillon.',
  keyWarning:
    'Cette URL contient votre clé d’édition. Toute personne qui la possède peut modifier votre application : gardez-la privée.',
  draft: (branch) => <>Ce brouillon correspond à la branche {branch}.</>,
  pushing: 'Pousser',
  toMain: (deploy) => <>Pousser sur main enregistre une nouvelle version sans la déployer. Ajoutez {deploy} pour la mettre en ligne immédiatement.</>,
  toBranch: 'Pousser une branche crée ou met à jour un brouillon disposant de sa propre URL d’aperçu.',
  agents: (file) => <>Consultez {file} dans le dépôt pour les instructions destinées aux agents.</>,
  readOnly:
    'Les démos sont en lecture seule. Clonez-la pour l’explorer en local, ou créez votre propre copie pour y apporter des modifications.',
  copy: 'Copier',
  copied: 'Copié',
};
