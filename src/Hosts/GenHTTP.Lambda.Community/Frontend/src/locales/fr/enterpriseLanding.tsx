import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Des applications pour votre équipe',
  headline: 'Décrivez l’outil dont votre équipe a besoin.',
  headlineAccent: 'Un agent IA le crée et l’héberge ici.',
  intro:
    'Formulaires, calendriers de réservation ou tableaux de suivi : décrivez vos besoins en langage courant. En quelques minutes, vous obtenez un lien à partager avec vos collègues, et vous pouvez faire évoluer l’outil de la même façon par la suite, sans écrire de code.',
  describe: 'Créer une application',
  own: 'Utiliser votre propre agent IA',

  examplesTitle: 'Ce que les équipes créent ici',
  examples: [
    { title: 'Formulaires et validations', text: 'Demandes de congés, achats et retours d’expérience avec des circuits de validation clairs.' },
    { title: 'Réservations', text: 'Plannings de salles de réunion, bureaux partagés et matériel pour que chacun voie ce qui est disponible.' },
    { title: 'Listes et suivis', text: 'Demandes d’assistance, inventaires et listes d’intégration avec des responsables clairement identifiés.' },
    { title: 'Pages d’équipe', text: 'Plannings, guides internes et annonces réunis sous un lien unique accessible à toute l’équipe.' },
  ],

  stepsTitle: 'Comment ça marche',
  steps: [
    {
      title: 'Décrivez votre besoin',
      text: 'Expliquez ce que l’application doit faire comme vous le feriez à un collègue, ou choisissez l’une des idées proposées sous le champ de saisie.',
    },
    {
      title: 'Partager le lien',
      text: 'En quelques minutes, votre application est en ligne ici. Partagez son lien avec votre équipe et conservez votre lien d’édition pour y apporter des modifications plus tard.',
    },
    {
      title: 'Modifiez à tout moment',
      text: 'Revenez dans la même conversation pour ajouter des fonctionnalités, apporter des ajustements ou consulter l’utilisation et les entrées soumises. Les versions précédentes restent enregistrées pour revenir en arrière à tout moment.',
    },
  ],

  questionsTitle: 'Bon à savoir',
  questions: (showcase) => [
    ['Dois-je savoir programmer ?', 'Non. Décrivez ce que votre application doit faire et l’agent s’occupe de tout. Vous n’avez jamais besoin de regarder le code.'],
    ['Qui peut ouvrir mon application ?', 'Toute personne disposant du lien et ayant accès à ce site. Partagez-le avec les collègues qui en ont besoin.'],
    ['Où sont stockées les données saisies ?', 'Chaque application enregistre ses propres entrées directement sur cette installation gérée par votre organisation.'],
    [
      'Comment retrouver mon application plus tard ?',
      'Ce navigateur conserve les applications que vous créez dans le panneau latéral de la page de création. Pour ouvrir une application sur un autre appareil, utilisez votre lien d’édition et gardez-le en lieu sûr, car il ne peut pas être récupéré.',
    ],
    [
      'Que faire si quelque chose ne fonctionne plus ?',
      'Expliquez le problème à l’agent dans la même conversation. Si une modification récente a provoqué une erreur, vous pouvez remettre en ligne la version précédente depuis l’éditeur de l’application.',
    ],
    ['Puis-je voir ce que mes collègues ont créé ?', <>Parcourez les applications internes partagées dans la {showcase('vitrine')}.</>],
  ],
};
