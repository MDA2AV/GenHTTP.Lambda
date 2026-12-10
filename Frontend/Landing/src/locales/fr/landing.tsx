import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Édition Community',
  headline: 'La plateforme sur laquelle vos agents créent des applications.',
  headlineAccent: 'Open source, sur votre propre serveur.',
  intro:
    'Décrivez une application à l’agent de création intégré, ou connectez Claude Code, Codex ou Cursor via MCP. Chaque application est un handler GenHTTP en C#, compilé sur ce serveur et en ligne en quelques secondes, avec sa propre base de données, ses secrets, ses versions et son dépôt Git.',
  describe: 'Créer une application',
  connect: 'Connecter votre agent',
  write: 'Écrire le code vous-même',

  featuresTitle: 'Inclus avec chaque application',
  features: [
    { title: 'URL dédiée', text: 'Chaque application dispose de sa propre URL sur ce serveur, basée sur sa clé publique, et peut utiliser un domaine personnalisé une fois passée en production.' },
    { title: 'Base de données', text: 'Une base de données SQLite ou PostgreSQL isolée, avec migrations de schéma et prise en charge d’Entity Framework Core.' },
    { title: 'Fichiers de l’espace de travail', text: 'Un répertoire dédié aux fichiers créés par l’application : téléversements, exports et pièces jointes.' },
    { title: 'Secrets', text: 'Chiffrés sur le serveur. Les agents demandent les clés par leur nom, vous saisissez les valeurs et elles ne peuvent plus jamais être relues.' },
    { title: 'Brouillons et versions', text: 'Testez vos modifications dans un brouillon avec une copie des données de test avant de les mettre en ligne. Les versions précédentes restent disponibles pour revenir en arrière en un clic.' },
    { title: 'Accès Git', text: 'Chaque application est un dépôt Git. Clonez-le, poussez sur main pour enregistrer une version (ajoutez -o deploy pour la mettre en ligne) ou poussez une branche pour créer un brouillon.' },
    { title: 'Audience', text: 'Pages vues, sources de trafic et pays des visiteurs mesurés côté serveur, sans cookies, dès l’activation.' },
    { title: 'Code exportable', text: 'Téléchargez n’importe quelle application sous forme de projet .NET autonome à exécuter où vous voulez, ou publiez son code source.' },
  ],

  runsTitle: 'Comment elle fonctionne',
  runs: [
    { title: 'Processus unique', text: 'Le serveur, l’éditeur, l’API et les applications hébergées tournent dans un seul processus et stockent tout dans un unique répertoire de données. L’agent de création, en option, fonctionne à côté.' },
    {
      title: 'Routage par chemin ou sous-domaine',
      text: 'Les applications fonctionnent sous /lambda/ à l’adresse de cette installation, ou sur leur propre sous-domaine lorsqu’un domaine d’hébergement est configuré.',
    },
    {
      title: 'Modèle de code de confiance',
      text: 'Les applications sont compilées directement dans le processus du serveur. Des vérifications statiques bloquent les pratiques dangereuses courantes, mais il ne s’agit pas d’un bac à sable : n’exécutez que du code de confiance.',
    },
    { title: 'Open source', text: 'Publié sous licence MIT : consultez, modifiez et exécutez le code où vous le souhaitez.' },
  ],
  repository: 'Voir le code source sur GitHub',

  aroundTitle: 'Explorer cette installation',
  around: {
    demos: { title: 'Partir d’une démo', text: 'Des modèles prêts à l’emploi : API sur base de données, connexion, mises à jour en direct et jeu, à copier et personnaliser.' },
    showcase: { title: 'Vitrine', text: 'Les applications en ligne que leurs propriétaires ont choisi de présenter ici.' },
    api: { title: 'API REST', text: 'Une API HTTP complète correspondant aux outils MCP, documentée avec OpenAPI.' },
    sources: { title: 'Sources publiées', text: 'Les applications dont les propriétaires ont publié le code source, à consulter et télécharger.' },
    admin: { title: 'Administration', text: 'Gérez les applications, les limites, les blocages et les journaux du serveur avec votre jeton d’administration.' },
    reference: { title: 'Référence', text: 'Documentation sur la configuration, les routes et l’exploitation sur GitHub.' },
  },
};
