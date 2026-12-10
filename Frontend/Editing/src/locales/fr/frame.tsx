import type { EditorMessages } from '../en';

export const frame: EditorMessages['frame'] = {
  title: 'Éditeur',
  sections: {
    overview: 'Vue d’ensemble',
    docs: 'Documentation',
    tests: 'Tests',
    change: 'Modifier',
    features: 'Brouillons',
    showcase: 'Vitrine',
    source: 'Open source',
    domain: 'Domaine',
    versions: 'Versions',
    history: 'Historique',
    deployments: 'Déploiements',
    stats: 'Stats',
    analytics: 'Audience',
    logs: 'Logs',
    connectivity: 'Connectivité',
    code: 'Code',
  },
  sectionsLabel: 'Sections',
  groups: {
    develop: 'Développer',
    program: 'Programme et données',
    run: 'Fonctionnement',
    sharing: 'Partage',
  },
  loadFailed: 'Impossible de charger cette lambda.',
  online: (version) => `La version ${version} est en ligne.`,
  deployFailed: 'Impossible de déployer cette lambda.',
  offline: 'Mise hors ligne. Votre code reste enregistré.',
  offlineFailed: 'Impossible de mettre cette lambda hors ligne.',
  leave: 'Vous avez des modifications non enregistrées. Quitter quand même ?',
  nothingTitle: 'Lien d’édition invalide',
  createNew: 'Créer une nouvelle lambda',
  loading: 'Chargement de la lambda…',
  moreActions: 'Plus d’actions',
  redeploy: (version) => `Redéployer la version ${version}`,
  takeOffline: 'Mettre hors ligne',
  copyLink: 'Copier le lien de l’application',
  copyPrivate: 'Copier le lien d’édition',
  privateLink: 'Toute personne disposant de ce lien peut modifier la lambda. Gardez-le privé.',
  rename: 'Modifier l’adresse',
  download: 'Télécharger le projet .NET',
  delete: 'Supprimer la lambda',
  deploy: (version) => `Déployer la version ${version}`,
  problems: 'Erreurs récentes détectées',
  demoTitle: 'Démo en lecture seule maintenue par cette installation.',
  demo: (start) => (
    <>
      Explorez son code, son historique, ses données et ses journaux. Pour la modifier ou la personnaliser,{' '}
      {start('créez votre propre copie')}.
    </>
  ),
  blockedTitle: 'Bloquée par l’opérateur du site.',
  blockedReason: (reason) => `Motif : « ${reason} »`,
  blocked: (write) => (
    <>
      Cette application est hors ligne et ne peut plus être modifiée ni mise en ligne. Vous pouvez toujours consulter et
      télécharger son code et ses données. Si vous pensez qu’il s’agit d’une erreur, {write('contactez-nous')}.
    </>
  ),
  keep: 'Conservez ce lien. C’est le seul moyen de revenir à cette lambda.',
  gotIt: 'Compris',
  rejected: (version) => `La version ${version} n’a pas pu être déployée`,
  refused: 'Déploiement refusé',
  openCode: 'Ouvrir le code',
  close: 'Fermer',
  notCompiling: 'Le code ne compile pas. La version précédente reste en ligne.',
  moved: (path) => `Adresse mise à jour : ${path}.`,
  deleteTitle: 'Supprimer cette lambda ?',
  cancel: 'Annuler',
  deleteForGood: 'Supprimer définitivement',
  deleteFailed: 'Impossible de supprimer cette lambda.',
  deleteText: (key) => (
    <>Toutes les versions, les données, l’historique et l’adresse {key} seront définitivement supprimés. Cette action est irréversible.</>
  ),
  openInTab: 'Ouvrir dans un nouvel onglet',
  open: (address) => `Ouvrir ${address} dans un nouvel onglet`,
  copyAddress: 'Copier l’adresse',
  renameFailed: 'Impossible de modifier l’adresse.',
  moveIt: 'Mettre à jour l’adresse',
  renameText: 'L’ancienne adresse cesse de fonctionner immédiatement : pensez à mettre à jour les liens qui pointent vers elle.',
  changing: 'L’agent met à jour cette lambda',
  waiting: 'Mise à jour en attente de l’agent',
  follow: 'Voir la progression',
  changeRunning: 'Une mise à jour est en cours',
  changeEnded: 'Mise à jour terminée',
};
