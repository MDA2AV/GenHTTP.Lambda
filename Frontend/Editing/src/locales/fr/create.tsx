import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Créer une lambda',
  whatTitle: 'Choisissez un point de départ',
  whatText:
    'Partez d’un modèle prêt à l’emploi que vous pourrez personnaliser, ou commencez avec une lambda vide.',
  seeIt: 'Démo en direct',
  startFrom: 'Utiliser ce modèle',
  starters: {
    'demo-crud': {
      title: 'Listes et entrées',
      description: 'Une application avec base de données où vos visiteurs peuvent ajouter, modifier et cocher des éléments : tâches, notes ou inventaire.',
    },
    'demo-registration': {
      title: 'Inscription et connexion',
      description: 'Création de compte, connexion et pages protégées réservées aux utilisateurs connectés.',
    },
    'demo-game': {
      title: 'Jeu multijoueur',
      description: 'Jeu multijoueur en temps réel dans le navigateur, avec état partagé en direct entre les joueurs.',
    },
    'demo-files': {
      title: 'Partage de fichiers et d’images',
      description: 'Importez des images ou des documents dans l’espace de travail et partagez-les avec vos visiteurs.',
    },
    'demo-live': {
      title: 'Mises à jour en direct',
      description: 'Des pages qui s’actualisent automatiquement en temps réel lorsque les données changent : sondages, scores ou tableaux de bord.',
    },
    empty: {
      title: 'Lambda vide',
      description: 'Partez d’un projet vide et créez ce que vous souhaitez de zéro.',
    },
  },

  addressTitle: 'Choisissez une adresse',
  fromDemo: (title) => (
    <>{title} : votre lambda démarre comme une copie modifiable de cette démo.</>
  ),
  fromNothing: 'Votre lambda démarre vide, prête à recevoir votre code.',
  pickAgain: 'Choisir un autre modèle',
  publicKey: 'Clé publique',
  free: (key) => `« ${key} » est disponible.`,
  keyHint: 'Au moins 3 caractères : lettres minuscules, chiffres et tirets. Laissez vide pour générer une clé automatiquement.',
  accept: 'J’accepte les conditions d’utilisation',
  fullTerms: 'Lire les conditions d’utilisation complètes',
  back: 'Retour',
  creating: 'Création…',
  submit: 'Créer la lambda',
  keepLink: 'La page suivante affiche votre lien d’édition. Conservez-le en lieu sûr : c’est le seul moyen d’y accéder de nouveau.',
  failed: 'Impossible de créer la lambda.',
  termsShort:
    'Les lambdas fonctionnent sur une infrastructure partagée. En créant une lambda, vous vous engagez à ne pas héberger de logiciels malveillants, de pages d’hameçonnage, de mineurs de cryptomonnaies ni quoi que ce soit qui attaque, scanne ou perturbe d’autres systèmes, et à ne pas publier de contenu que vous n’avez pas le droit d’utiliser. Toute personne disposant du lien d’édition peut modifier votre lambda : traitez-le comme un mot de passe. Les lambdas en bac à sable restent en ligne tant qu’elles sont actives ; les applications inactives sont mises hors ligne après un mois, puis supprimées deux mois plus tard. Les applications hébergées peuvent être supprimées à tout moment.',
};
