import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Connectez votre agent',
  title: 'Publiez depuis l’agent que vous utilisez déjà',
  intro:
    'Connectez Claude Code, Codex, Cursor ou tout agent compatible MCP à cette installation. Votre agent peut créer des applications, tester des modifications dans des brouillons, déployer des mises à jour et lire les journaux, chaque application bénéficiant de sa propre URL et de sa propre base de données.',
  stepsTitle: 'Trois étapes pour publier une application',
  step: (n) => `Étape ${n}`,
  steps: [
    {
      title: 'Connectez-vous une fois',
      body: 'Ajoutez l’adresse du serveur MCP de cette installation à votre agent. Aucune clé API n’est requise : chaque application est protégée par sa propre clé d’édition.',
    },
    {
      title: 'Demandez-lui de créer ou de publier',
      body: 'Décrivez une nouvelle application ou demandez à votre agent de publier un projet existant. Il écrit le code, vérifie la compilation et met l’application en ligne.',
    },
    {
      title: 'Conservez le lien d’édition',
      body: 'Vous recevez une URL publique pour l’application et un lien d’édition privé. Partagez l’URL avec vos utilisateurs et conservez le lien d’édition pour vos futures mises à jour.',
    },
  ],
  sayLike: 'Essayez ensuite une demande comme',
  asks: ['Créez un livre d’or avec une page de validation pour les nouvelles entrées.', 'Publie cette app ici et envoie-moi le lien.'],
  noAgent: 'Vous n’avez pas votre propre agent ? Utilisez l’agent de création',

  questionsTitle: 'Bon à savoir',
  questions: (create) => [
    [
      'Quels agents peuvent se connecter ?',
      'Tout agent compatible avec les serveurs MCP distants en HTTP, notamment Claude Code, Claude, Codex, Cursor et VS Code.',
    ],
    [
      'Comment mettre à jour une application par la suite ?',
      'Transmettez le lien d’édition de l’application à votre agent pour la prochaine modification, ou ouvrez-le dans l’éditeur pour consulter les versions, le code, les entrées et les journaux. Les modifications peuvent être testées dans un brouillon avec des données de test avant leur mise en ligne.',
    ],
    [
      'Puis-je travailler sur une application avec Git ?',
      'Oui. Chaque application est un dépôt Git : clonez-le depuis l’éditeur, poussez des commits sur main pour créer de nouvelles versions, ou poussez une branche pour créer un brouillon doté de son propre aperçu.',
    ],
    [
      'Où stocker les clés d’API et les mots de passe ?',
      'Jamais dans le code. Votre agent déclare le nom des secrets dont il a besoin, et vous saisissez leurs valeurs dans l’éditeur. Elles sont stockées de façon chiffrée et ne peuvent plus jamais être relues, pas même par l’agent.',
    ],
    [
      'Puis-je écrire une application sans agent ?',
      <>Oui. Vous pouvez {create('écrire le code vous-même')} en partant d’une des démos. Chaque application est un handler GenHTTP en C# compilé directement sur ce serveur.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Créez un formulaire de demande de congés avec une page de validation pour le responsable d’équipe.',
        'Publie cette app ici et envoie-moi le lien.',
      ],
    },
  },
};
