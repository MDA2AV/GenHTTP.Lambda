import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Code',
  version: (version) => `version ${version}`,
  edited: ', modifiée',
  loadFailed: 'Impossible de charger cette version.',
  compiles: 'Compile sans erreur.',
  notYet: 'Ne compile pas encore.',
  checkFailed: 'Impossible de vérifier le code.',
  saved: (version) => `Enregistré en version ${version}.`,
  featureSaved: 'Enregistré dans le brouillon.',
  featureLoadFailed: 'Impossible de charger ce brouillon.',
  previewOnline: 'Enregistré. Aperçu mis à jour.',
  previewRefused: 'Enregistré, mais le code ne compile pas encore. L’aperçu affiche toujours la dernière version qui compile ; consultez la sortie du compilateur ci-dessous.',
  isOnline: (version) => `La version ${version} est maintenant en ligne.`,
  notOnline: 'Impossible de déployer. Consultez la sortie du compilateur ci-dessous.',
  failed: 'Une erreur est survenue.',
  unchanged: 'Aucune modification depuis le dernier enregistrement.',
  demo: 'Démo en lecture seule. Créez votre propre copie à partir de celle-ci pour la modifier.',
  hint: (b) => (
    <>
      Fichiers de cette version. {b('Code')} contient les fichiers C# (compilés depuis n’importe quel dossier) ainsi que
      les fichiers annexes (documentation, tests ou sources front-end) conservés avec la version sans être compilés ni
      servis. {b('Ressources')} regroupe les fichiers servis et les migrations (HTML, scripts, styles, images, migrations
      SQL). Enregistrer crée une nouvelle version sans toucher à ce qui est en ligne ; utilisez un brouillon pour tester
      vos modifications d’abord. Appuyez sur Ctrl-S pour enregistrer ou F12 pour aller à une définition.
    </>
  ),
  hintFeature: (b) => (
    <>
      Fichiers de ce brouillon : {b('Code')} (fichiers C# compilés depuis n’importe quel dossier, plus la documentation
      et les tests conservés) et {b('Ressources')} (fichiers servis et migrations). Enregistrer met à jour le brouillon et
      son lien d’aperçu sans affecter vos visiteurs.
    </>
  ),
  inFeature: (name) => `dans « ${name} »`,
  changedElsewhere:
    'Ce brouillon a été mis à jour ailleurs (par exemple par un agent) depuis son ouverture. Rechargez la dernière version avant d’enregistrer pour ne pas écraser ces modifications.',
  readAgain: 'Recharger la version enregistrée',
  newer: (version) => `La version ${version} est plus récente que celle actuellement ouverte.`,
  check: 'Vérifier',
  save: 'Enregistrer',
  deploy: 'Déployer',
  deployPreviewTitle: 'Enregistrer et mettre à jour l’aperçu du brouillon',
  binary: (size) => `Ce fichier binaire ne peut pas être modifié ici (${size}).`,
  saveAndDeploy: 'Enregistrer et déployer',
  saveVersion: 'Enregistrer une nouvelle version',
  fromOlder: (version, newest) =>
    `Vous modifiez la version ${version}, alors que la version ${newest} est plus récente. Enregistrer en fera la dernière version, sans les modifications apportées après la version ${version}.`,
  featureInstead: (start) => (
    <>
      Vous souhaitez tester d’abord ? {start('Enregistrez plutôt un brouillon')} pour disposer d’un lien d’aperçu distinct
      avant toute mise en ligne.
    </>
  ),
  cancel: 'Annuler',
  what: 'Qu’est-ce qui a changé ? Facultatif ; affiché dans l’historique des versions.',
  placeholder: 'Ajouter un formulaire de contact',
  goToDefinition: 'Atteindre la définition',
  versionLabel: 'Version',
  shown: (version, online, newest) =>
    `Version ${version}${online ? ', en ligne' : newest ? ', la plus récente' : ''}`,
  optionOnline: ' (en ligne)',
  switchUnsaved: 'Vous avez des modifications non enregistrées. Changer de version quand même ?',
  noVersion: 'Aucune version disponible pour le moment.',
  label: 'Fichiers',
  codeGroup: 'Code',
  codeWhy: 'Non servi publiquement. Tous les fichiers .cs sont compilés ; les autres fichiers sont conservés avec la version.',
  resources: 'Ressources',
  resourcesPublic: 'Publiques : servies par cette version via Resources.',
  resourcesPrivate: 'Incluses dans cette version, mais non servies directement.',
  noResources: 'Aucune ressource dans cette version.',
  count: (files) => (files === 1 ? '1 fichier' : `${files} fichiers`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `${used} utilisés sur ${of} autorisés pour cette version (code et ressources réunis).`,
  scope: (database, workspace, secrets) => (
    <>
      Les données d’exécution ({database('base de données')}, {workspace('espace de travail')} et {secrets('secrets')})
      sont partagées entre toutes les versions.
    </>
  ),
  download: 'Télécharger',
  newIn: (group) => `Nouveau fichier dans ${group}`,
  uploadIn: (group) => `Importer dans ${group}`,
  pick: 'Sélectionnez un fichier pour le consulter ou le modifier.',
};
