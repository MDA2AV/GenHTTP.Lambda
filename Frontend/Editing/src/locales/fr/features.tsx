import type { EditorMessages } from '../en';
import { count } from './language';

export const features: EditorMessages['features'] = {
  hint:
    'Un brouillon vous permet de tester des modifications via un lien d’aperçu dédié, avec des données de test, avant que quiconque les voie. Les visiteurs continuent d’utiliser votre application actuelle tant que vous ne mettez pas le brouillon en ligne.',
  newFeature: 'Nouveau brouillon',
  full: (limit) =>
    `Vous avez atteint la limite de ${count(limit, 'brouillon actif', 'brouillons actifs')}. Mettez-en un en ligne ou supprimez-en un d’abord.`,
  emptyTitle: 'Aucun brouillon actif',
  emptyText:
    'Les brouillons vous permettent de prévisualiser vos modifications en toute sécurité avant de les mettre en ligne. Lorsque l’agent prépare des modifications à vérifier, elles apparaissent ici.',
  start: 'Nouveau brouillon',
  askAgentNew: 'Demander une modification à l’agent',
  noChange: 'Aucune description de modification pour l’instant',
  behindTitle: 'Votre application a changé depuis la création de ce brouillon',
  behind: () => 'pas à jour',
  branchTitle: 'Branche Git de ce brouillon',
  previewOnline: 'aperçu actif',
  previewOutdated: 'aperçu obsolète',
  previewOffline: 'aperçu hors ligne',
  changed: 'mis à jour',
  openPreview: 'Essayer',
  openPreviewTitle: 'Ouvrir l’aperçu dans un nouvel onglet',
  count: (open, limit) => `${open} sur ${limit} brouillons`,
  loading: 'Chargement du brouillon…',
  readFailed: 'Impossible de charger ce brouillon.',

  newTitle: 'Nouveau brouillon',
  newText:
    'Crée une copie d’aperçu distincte de votre application avec des données de test. Testez librement sans affecter les visiteurs.',
  newTextFiles:
    'Vos modifications non sauvegardées seront enregistrées dans ce brouillon afin que vous puissiez les prévisualiser avant de les mettre en ligne.',
  name: 'Nom',
  namePlaceholder: 'Classement',
  wanted: 'Que doit-il faire ?',
  wantedPlaceholder: 'Facultatif. Conserver les dix meilleurs scores et les afficher après chaque partie.',
  olderBase: (newest) =>
    `Comme ce brouillon part d’une version antérieure, il n’est pas à jour dès sa création. Les modifications jusqu’à la version ${newest} devront y être intégrées avant sa mise en ligne.`,
  create: 'Créer le brouillon',
  createFailed: 'Impossible de créer le brouillon.',
  retry: 'Réessayer',
  madeNotSaved: (name) =>
    `Le brouillon « ${name} » a été créé, mais vos modifications n’ont pas encore pu y être enregistrées. Réessayez, ou fermez cette fenêtre et ouvrez-le dans Brouillons.`,
  created: (name) => `Brouillon « ${name} » créé.`,
  cancel: 'Annuler',

  featureHint:
    'Une copie d’aperçu de votre application utilisant des données de test. Les visiteurs ne verront pas ces modifications tant que vous ne mettrez pas le brouillon en ligne.',
  askAgent: 'Demander à l’agent',
  askCatchUp: 'Demander à l’agent de mettre le brouillon à jour',
  catchUp: 'Mettez à jour ce brouillon avec les dernières modifications en ligne tout en conservant ses propres modifications.',
  editCode: 'Modifier le code',
  deployPreview: 'Démarrer l’aperçu',
  updatePreview: 'Mettre à jour l’aperçu',
  previewDeployed: 'L’aperçu est actif.',
  previewFailed: 'Impossible de démarrer l’aperçu.',
  previewStopped: 'Aperçu arrêté.',
  previewRejected: 'L’aperçu n’a pas été mis à jour',
  previewNotCompiling: 'Le code ne compile pas : l’aperçu affiche donc toujours la dernière version qui compilait.',
  started: 'Créé',
  changes: () => 'Fichiers modifiés',
  noChanges: () => 'Aucune modification pour l’instant.',
  editNotes: 'Nom et notes',
  what: 'Qu’est-ce qu’il change ?',
  whatPlaceholder: 'Ajoute un classement affichant les dix meilleurs scores',
  missed: () => 'Modifications apportées à votre application depuis la création de ce brouillon',
  missedNothing: 'Aucune modification de fichier.',

  behindText: (_base, newest) =>
    `La version ${newest} a été enregistrée après la création de ce brouillon. Le mettre en ligne maintenant écraserait ces modifications ; mettez-le d’abord à jour (l’agent peut s’en charger pour vous).`,
  moveBase: 'Marquer comme à jour',
  close: 'Fermer',
  mergeTitle: (name) => `Mettre « ${name} » en ligne`,
  mergeTitleShort: 'Enregistrer comme nouvelle version et mettre en ligne',
  leaks: (path, files) =>
    `Dans ${files}, des liens pointent directement vers ${path}, l’adresse de votre application en ligne. Dans l’aperçu, ces liens liront et modifieront les données réelles au lieu des données de test. Demandez à l’agent d’utiliser des chemins relatifs (comme « api/items »).`,
  mergeButton: 'Mettre en ligne',
  saveFirst: 'Enregistrez d’abord vos modifications. L’aperçu et la mise en ligne utilisent les fichiers enregistrés.',
  mergeAndDeploy: () => 'Mettre en ligne',
  mergeText: (version) =>
    `Enregistre ce brouillon comme version ${version} et le met en ligne. Les données de votre application en ligne restent intactes.`,
  deployTooNote: (active) => `La version ${active} reste disponible dans l’historique des versions.`,
  deployTooOffline: 'Votre application est actuellement hors ligne ; cette action la mettra en ligne.',
  notCompiling: 'Le code ne compile pas et n’a donc pas été mis en ligne. Corrigez d’abord les erreurs dans le brouillon.',
  mergeFailed: 'Impossible de mettre ce brouillon en ligne.',
  merged: (version) => `Enregistré en version ${version}.`,
  mergedOnline: (version) => `La version ${version} est maintenant en ligne.`,

  notesTitle: 'Nom et notes',
  save: 'Enregistrer',
  saveFailed: 'Impossible d’enregistrer les modifications.',

  baseTitle: 'Marquer le brouillon comme à jour ?',
  baseText: () =>
    'Un brouillon doit inclure toutes les modifications de la dernière version avant d’être mis en ligne. Marquez-le comme à jour uniquement si vous ou l’agent avez déjà intégré ces modifications.',
  moveTo: () => 'Marquer comme à jour',
  baseWarning:
    'Cela n’est pas vérifié automatiquement. Si les modifications récentes ne sont pas incluses dans ce brouillon, sa mise en ligne les écrasera.',

  deleteTitle: (name) => `Supprimer « ${name} » ?`,
  deleteText:
    'Son code, son aperçu et ses données de test seront définitivement supprimés. Votre application en ligne et vos versions enregistrées ne sont pas affectées.',
  keep: 'Conserver le brouillon',
  deleteForGood: 'Supprimer définitivement',
  deleteFailed: 'Impossible de supprimer le brouillon.',
  deleted: (name) => `Brouillon « ${name} » supprimé.`,

  all: 'Tous les brouillons',
  actions: 'Actions du brouillon',
  download: 'Télécharger en ZIP',
  stopPreview: 'Arrêter l’aperçu',
  delete: 'Supprimer le brouillon',
  viewsLabel: 'Sections du brouillon',
  views: {
    overview: 'Brouillon',
    docs: 'Documentation',
    code: 'Code',
    tests: 'Tests',
    data: 'Données de test',
    logs: 'Logs',
  },
  missingTitle: 'Ce brouillon n’existe plus',
  missingText: 'Il a été mis en ligne ou supprimé. Consultez l’historique des versions pour voir les modifications publiées.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Étape d’approbation',
      wantedPlaceholder: 'Facultatif. Permettre au responsable d’équipe d’approuver chaque demande avant sa validation.',
      whatPlaceholder: 'Ajoute une étape d’approbation par le responsable d’équipe',
    },
  },
};
