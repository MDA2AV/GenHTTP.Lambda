import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Documentation',
    titleSimple: 'À propos de votre application',
    hint: 'Décrit ce que fait l’application, à qui elle s’adresse et les principales décisions techniques. Les agents mettent cette documentation à jour à chaque modification et la conservent par version afin que les retours en arrière restent fidèles.',
    hintSimple: 'Un résumé clair de ce que fait votre application, tenu à jour par l’agent à chaque modification.',
    inDraft: 'Documentation de ce brouillon. Elle remplacera la documentation en ligne lorsque vous mettrez le brouillon en ligne.',
    pages: { product: 'Produit', decisions: 'Décisions' },
    emptyTitle: 'Aucune documentation pour le moment',
    emptyText: (code) => (
      <>
        Les agents enregistrent la documentation produit dans {code('docs/product.md')} et les décisions techniques dans{' '}
        {code('decisions.md')}, directement à côté de votre code dans chaque version.
      </>
    ),
    emptySimpleTitle: 'Aucune description pour le moment',
    emptySimple: 'Demandez à l’agent de résumer ce que fait votre application. Il tiendra cette page à jour au fil des modifications.',
    ask: 'Demander à l’agent de rédiger la documentation',
    describe: 'Demander à l’agent de résumer',
    writePrompt: 'Rédigez la documentation de cette application : ce qu’elle fait, à qui elle s’adresse et les principales décisions techniques qui la sous-tendent.',
    describePrompt: 'Rédigez un résumé simple et clair de ce que fait cette application pour la section « À propos ».',
    decisionsPrompt: 'Documentez les principales décisions techniques derrière cette application et les raisons de ces choix.',
    missingProduct: 'Aucune présentation produit pour le moment',
    missingProductText: 'Explique en termes simples ce que fait l’application, à qui elle s’adresse et ses principales fonctionnalités.',
    missingDecisions: 'Aucune décision technique consignée pour le moment',
    missingDecisionsText: 'Explique comment l’application est construite, comment elle stocke ses données, ses principales dépendances et les compromis retenus pour les futures évolutions.',
    correctText: 'L’agent rédige et met à jour ce résumé à partir de vos demandes. Quelque chose manque ou vous semble inexact ?',
    correct: 'Demander à l’agent de mettre à jour',
    correctPrompt: 'Mettez à jour la description de l’application : ',
    placeholder: 'Expliquer pourquoi les entrées sont conservées un an',
  },
  tests: {
    title: 'Tests',
    hint: 'Instructions de vérification automatisée, scripts et données de test conservés avec chaque version. Les agents les tiennent à jour et les exécutent avant de terminer leurs modifications.',
    inDraft: 'Tests de ce brouillon. Exécutez-les sur l’aperçu du brouillon avant de le mettre en ligne.',
    pages: { testing: 'Guide de test' },
    emptyTitle: 'Pas encore de tests',
    emptyText: (code) => (
      <>
        Les listes de contrôle et commandes de test se trouvent dans {code('tests/README.md')}, à côté des scripts de
        vérification et des données de test.
      </>
    ),
    ask: 'Demander à l’agent d’écrire des tests',
    writePrompt: 'Écrivez des tests automatisés pour cette application, en précisant ce qui doit continuer à fonctionner, avec un script de test exécutable sur son aperçu.',
    missing: 'Aucun guide de test pour le moment',
    missingText: 'Indique ce qui doit continuer à fonctionner, comment le vérifier et comment lancer les scripts de test.',
    placeholder: 'Vérifier qu’une liste pleine refuse les nouvelles entrées',
  },
  files: 'Fichiers',
  noFiles: 'Aucun fichier supplémentaire.',
  none: 'à écrire',
  missingPill: 'Pas encore rédigée',
  changedIn: (version) => `Mise à jour dans la version ${version}`,
  changedInDraft: 'Mise à jour dans ce brouillon',
  showChanges: 'Afficher les différences',
  hideChanges: 'Masquer les différences',
  noChanges: 'Aucune modification.',
  edit: 'Modifier',
  olderVersion: 'Les versions enregistrées sont en lecture seule. Modifiez la documentation sur la version la plus récente ou dans un brouillon.',
  writeIt: 'Rédiger manuellement',
  askPage: 'Demander à l’agent de rédiger',
  editInCode: 'Ouvrir dans Code',
  cancel: 'Annuler',
  save: 'Enregistrer',
  write: 'Écrire',
  preview: 'Aperçu',
  writeOrPreview: 'Écriture ou aperçu',
  discard: 'Abandonner vos modifications non enregistrées sur cette page ?',
  reading: 'Chargement…',
  readFailed: 'Impossible de charger cette page.',
  saveFailed: 'Impossible d’enregistrer les modifications.',
  savedDraft: 'Enregistré dans le brouillon.',
  savedVersion: (version) => `Enregistré en version ${version}.`,
  savedOnline: (version) => `Enregistré en version ${version} et déployé.`,
  savedNotOnline: (version) => `Enregistré en version ${version}, mais non déployé.`,
  saveTitle: 'Enregistrer en nouvelle version',
  saveText: (newest) =>
    `Les versions sont immuables : l’enregistrement crée une nouvelle version à partir de la version ${newest}, en ne mettant à jour que cette page.`,
  clash: (version) => `La version ${version} a été enregistrée après le début de votre édition et a aussi modifié cette page. L’enregistrement écrasera ces modifications.`,
  alsoOnline: 'Déployer aussi comme version en ligne',
  alsoOnlineNote: 'Seule la documentation a changé : le comportement reste identique, tout en gardant la dernière version en ligne.',
  skeleton: {
    product: '# Nom de l’application\n\nCourt résumé de ce que fait cette application.\n\n## Public cible\n\n## Parcours principaux\n\n## Fonctionnalités clés\n\n## Hors périmètre\n',
    decisions: '# Décisions\n\n## Titre de la décision\n\nCe qui a été décidé, pourquoi, et ce dont les futures modifications devront tenir compte.\n',
    testing: '# Tests\n\nComment lancer les tests et sur quelle URL.\n\n## Comportement attendu\n\n| Comportement | Requête | Résultat attendu |\n|---|---|---|\n| | | |\n',
  },
};
