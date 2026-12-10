import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Créez un site gratuit avec l’IA',
  intro:
    'Décrivez le site web ou l’application que vous voulez : notre IA le crée et l’héberge pour vous. En quelques minutes, vous obtenez un lien à partager, gratuitement et sans inscription.',
  points: [
    {
      title: 'Sans savoir coder',
      text: 'Expliquez avec des mots simples ce que votre site doit faire. Notre IA le crée pour vous, sans aucune configuration technique.',
    },
    {
      title: 'Hébergement gratuit inclus',
      text: 'Votre site fonctionne sur nos serveurs, avec la sécurité et les mises à jour gérées automatiquement. Pas besoin d’hébergement, de serveur ni de nom de domaine.',
    },
    {
      title: 'En ligne en quelques minutes',
      text: 'Partagez votre lien immédiatement. Votre site enregistre ce que vos visiteurs saisissent (inscriptions, votes, messages, scores) pour que tout le monde voie les mêmes données en temps réel.',
    },
  ],

  questionsTitle: 'Avant de commencer',
  questions: (offline, removed) => [
    [
      'L’IA peut-elle créer un site gratuit pour moi ?',
      'Oui. Décrivez ce que vous voulez : notre IA le crée, l’héberge et vous fournit un lien en ligne. Aucune inscription, carte bancaire ou période d’essai n’est requise.',
    ],
    [
      'Quel type de site web puis-je créer ?',
      'Un site qui rend service à ceux qui l’ouvrent : une page de réservation de terrains ou de salles, un sondage, une feuille d’inscription, un quiz, un classement, une page d’événement ou un jeu entre amis. Décrivez-le avec vos propres mots, comme vous l’expliqueriez à quelqu’un.',
    ],
    [
      'Puis-je créer une application sans savoir coder ?',
      'Oui. Vous n’avez jamais besoin de toucher au code. Décrivez simplement ce que votre site web, votre application ou votre jeu doit faire, et l’IA s’occupe du reste.',
    ],
    [
      'Ai-je besoin d’un hébergement, d’un serveur ou d’un nom de domaine ?',
      'Non. Votre site fonctionne sur nos serveurs : l’hébergement, la sécurité et les mises à jour sont inclus. Vous recevez aussitôt un lien prêt à partager, vous n’avez donc pas non plus besoin d’acheter un nom de domaine.',
    ],
    [
      'Est-ce gratuit pour toujours ?',
      `Votre site reste gratuit et en ligne tant qu’il est utilisé. Après ${offline} jours sans visite ni modification, il est mis hors ligne, puis supprimé après ${removed} jours. Les organisations à but non lucratif, comme les clubs, les associations et les projets open source, peuvent nous demander de garder leur site en ligne en permanence, même s’il est peu visité, et de le servir sur un domaine qui leur est propre, qu’elles apportent et configurent elles-mêmes.`,
    ],
    [
      'Puis-je utiliser mon propre nom de domaine ?',
      'Votre site démarre à une adresse qui lui est propre sur notre domaine. Un domaine personnalisé est disponible sur demande pour les organisations à but non lucratif, comme les clubs et les projets open source, et sur accord pour les entreprises.',
    ],
    [
      'Mon site affichera-t-il de la publicité ?',
      'Non, nous n’affichons aucune publicité. L’IA ajoute en bas de page une petite ligne indiquant où le site a été créé, et la retire si vous le demandez.',
    ],
    [
      'Les visiteurs peuvent-ils s’inscrire, voter ou laisser un message ?',
      'Oui. Votre site enregistre ce que les visiteurs saisissent, afin que toute personne ouvrant le lien voie les mêmes entrées, votes et scores.',
    ],
    [
      'Comment les autres peuvent-ils l’ouvrir ?',
      'Il suffit de leur envoyer le lien. Il s’ouvre dans n’importe quel navigateur sur téléphone ou ordinateur, sans rien à installer ni boutique d’applications.',
    ],
    [
      'Comment le modifier plus tard ?',
      'Votre site reste dans votre liste sur cette page : vous pouvez demander des modifications ou vérifier où il en est directement ici. Pour le modifier depuis un autre appareil, utilisez votre lien d’édition. Si une modification ne vous convient pas, vous pouvez revenir à une version précédente à tout moment.',
    ],
  ],

};
