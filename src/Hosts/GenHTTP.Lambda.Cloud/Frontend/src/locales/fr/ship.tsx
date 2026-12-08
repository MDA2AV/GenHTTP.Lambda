import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hébergement gratuit pour le vibe coding',
  title: 'De localhost à un lien en ligne',
  intro:
    'Vous avez créé une application avec Claude Code, Codex ou Cursor qui ne tourne qu’en local ? Connectez votre agent et demandez-lui de la publier ici. En quelques minutes, elle est en ligne à une URL publique avec sa propre base de données et des mises à jour en temps réel pour chaque visiteur.',
  facts: ['Gratuit', 'Sans inscription', 'Sans carte bancaire', 'Rien à installer'],

  stepsTitle: 'De localhost à un lien public en trois étapes',
  step: (n) => `Étape ${n}`,
  steps: [
    {
      title: 'Connectez votre agent une seule fois',
      body: 'Ajoutez l’adresse de notre serveur MCP distant à Claude Code, Codex, Cursor ou tout autre agent compatible. La configuration prend moins d’une minute et ne se fait qu’une seule fois.',
    },
    {
      title: 'Demandez-lui de publier',
      body: 'Demandez à votre agent de mettre l’application en ligne ici. Il l’adapte, la déploie et vérifie qu’elle répond, sans dépôt GitHub, pipeline CI ni configuration Docker.',
    },
    {
      title: 'Partagez le lien',
      body: 'Vous obtenez une URL publique et un lien d’édition privé. Partagez le lien public avec qui vous voulez et conservez le lien d’édition pour vos futures mises à jour.',
    },
  ],

  togetherTitle: 'Bien plus qu’un hébergement statique : base de données et multijoueur intégrés',
  together:
    'Les hébergeurs statiques servent une copie isolée à chaque navigateur : tout ce qui est enregistré dans localStorage reste sur un seul appareil. Ici, chaque application dispose de sa propre base de données et de mises à jour serveur en temps réel. Les actions s’affichent instantanément pour tout le monde et les données persistent d’une visite à l’autre.',
  sayLike: 'Ensuite, dans votre projet, essayez une instruction comme',
  asks: [
    'Publie cette app sur GenHTTP Lambda et envoie-moi le lien.',
    'Partage les meilleurs scores pour que tout le monde voie le même classement en direct.',
  ],

  questionsTitle: 'Avant la mise en ligne',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'Est-ce vraiment gratuit ?',
      <>
        Oui, sans inscription, sans carte bancaire et sans période d’essai. Votre application reste en ligne tant qu’elle
        est utilisée. Après {offline} jours sans visite ni mise à jour, elle est mise hors ligne, et après {removed} jours,
        elle est supprimée.
      </>,
    ],
    [
      'Claude Code, Codex ou Cursor peuvent-ils déployer mon application ici ?',
      'Oui, ainsi que tout autre agent prenant en charge les serveurs MCP distants. Ajoutez l’adresse MCP une seule fois, puis demandez-lui de publier. Votre agent déploie l’application, vérifie qu’elle fonctionne et vous renvoie le lien.',
    ],
    [
      'Pourquoi mes amis ne peuvent-ils pas ouvrir mon lien localhost ?',
      'Parce que localhost pointe uniquement vers votre propre ordinateur, et seulement tant que l’application tourne. Les tunnels cessent de fonctionner dès que vous fermez votre ordinateur portable. En publiant ici, l’application est hébergée sur nos serveurs et le lien reste accessible en permanence.',
    ],
    [
      'Ai-je besoin d’un serveur, d’un backend ou de Supabase ?',
      'Non. Chaque application inclut d’emblée sa propre base de données, son stockage de fichiers et des mises à jour en temps réel, sans aucun service backend supplémentaire à configurer ni à payer.',
    ],
    [
      'Puis-je rendre mon jeu multijoueur sans gérer de serveur ?',
      'Oui. Comme chaque application dispose d’un véritable backend sur nos serveurs, il vous suffit de demander à votre agent de rendre votre jeu multijoueur pour synchroniser les coups et les scores entre tous les navigateurs ouverts.',
    ],
    [
      'Mon application doit-elle utiliser un framework ou une structure spécifique ?',
      'Non. Votre agent se charge de l’adaptation : les pages, styles et images du frontend sont envoyés tels quels, et toute logique côté serveur est adaptée pour tourner sur GenHTTP Lambda.',
    ],
    [
      'Comment la mettre à jour plus tard ?',
      'Conservez le lien d’édition renvoyé lors de la publication. Transmettez-le à votre agent pour vos modifications suivantes, ou ouvrez-le dans votre navigateur. Chaque mise à jour crée une nouvelle version à la même URL, et vous pouvez revenir en arrière à tout moment.',
    ],
    [
      'Puis-je pousser des modifications avec Git ?',
      'Oui. Chaque application est aussi un dépôt Git. Copiez l’URL de clonage depuis l’éditeur, effectuez vos modifications en local puis poussez : les commits sur main créent de nouvelles versions, et pousser une branche crée un brouillon doté de sa propre URL d’aperçu.',
    ],
    [
      'Où vont mes clés API ?',
      'Jamais dans votre code. Votre agent déclare le nom de la clé dont il a besoin, et vous saisissez sa valeur dans l’éditeur. Les valeurs sont stockées de façon chiffrée et ne peuvent jamais être relues, ni par l’éditeur ni par l’agent.',
    ],
    [
      'Puis-je exporter mon code plus tard ?',
      'Oui, le code vous appartient. Téléchargez à tout moment un projet autonome avec sa base de données depuis l’éditeur, ou clonez l’historique Git complet.',
    ],
    [
      'Puis-je plutôt l’héberger sur mon propre serveur ?',
      <>
        Oui. GenHTTP Lambda est open source, et l’édition Community exécute la même plateforme dans un seul conteneur
        Docker sur votre propre serveur. Consultez {selfHosting('Cloud ou auto-hébergement')} pour en savoir plus.
      </>,
    ],
    [
      'Qui peut voir mon application ?',
      <>
        Toute personne disposant du lien. Votre application n’est pas répertoriée publiquement, sauf si vous l’ajoutez à
        la {showcase('vitrine')}.
      </>,
    ],
    [
      'Y a-t-il des restrictions sur ce que je peux publier ?',
      <>
        Les règles de sécurité habituelles s’appliquent : pas de phishing, de logiciels malveillants ni de contenus
        abusifs. Nos {terms('conditions d’utilisation')} sont courtes et claires.
      </>,
    ],
  ],
  noAgent: 'Vous n’avez pas d’agent ? Créez votre application ici',

};
