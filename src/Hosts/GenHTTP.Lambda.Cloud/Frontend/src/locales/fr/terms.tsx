import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Conditions d’utilisation',
  binding: (english) => (
    <>Cette traduction est fournie à titre d’information. Seule la {english('version anglaise')} fait foi.</>
  ),
  intro:
    'Cette plateforme gratuite permet de créer et de tester des applications web sur une infrastructure partagée. Pour qu’elle reste ouverte et fiable, chacun doit respecter quelques règles simples.',
  sections: {
    forbiddenTitle: 'Usages interdits',
    forbidden: [
      'N’hébergez pas de logiciels malveillants, de pages de phishing ni de mineurs de cryptomonnaie. N’exécutez rien qui attaque, scanne, sature ou perturbe d’autres systèmes, qui harcèle des personnes, ou qui utilise du code, des textes, des images ou des marques que vous n’avez pas le droit de publier.',
      'N’utilisez pas une lambda pour collecter, stocker ou transmettre des données personnelles concernant d’autres personnes. Les liens publics ne sont pas privés et cette plateforme n’est pas conçue pour protéger des données personnelles.',
    ],
    actionTitle: 'Application des règles',
    action:
      'Nous pouvons mettre hors ligne ou supprimer toute lambda à tout moment, sans préavis ni justification. En pratique, cela survient lorsqu’une application enfreint ces règles, menace la stabilité de l’infrastructure partagée ou fait l’objet d’un signalement d’abus avéré. Nous pouvons également bloquer une lambda afin qu’elle reste hors ligne et en lecture seule, et bloquer sur l’ensemble du site pendant deux semaines les adresses IP utilisées pour la modifier.',
    lastingTitle: 'Conservation et disponibilité',
    lasting: (hours, days) =>
      `Un déploiement reste actif environ ${hours} heures sans trafic, et une lambda inutilisée ainsi que toutes ses versions sont supprimées environ ${days} jours après la dernière visite ou modification. Enregistrer ou déployer réinitialise ce délai. Cette plateforme n’est pas un service de sauvegarde : conservez toujours votre propre copie du code auquel vous tenez.`,
    keyTitle: 'Votre lien d’édition est votre clé d’accès',
    key: 'Toute personne disposant du lien d’édition d’une lambda peut la consulter et la modifier ; il n’existe ni compte ni mot de passe distinct. Traitez ce lien comme un mot de passe : si vous le partagez publiquement, n’importe qui pourra modifier votre application, et un lien perdu ne peut pas être récupéré.',
    warrantyTitle: 'Aucune garantie',
    warranty:
      'Ce service est fourni en l’état, sans aucune garantie de disponibilité, de bon fonctionnement ou de conservation des données. Il peut être redémarré, modifié ou interrompu à tout moment. Ne l’utilisez pas pour des usages critiques ou sensibles.',
    reportTitle: 'Signaler un abus',
    report: (mailbox, front) => (
      <>
        Si une lambda hébergée ici enfreint ces conditions, veuillez écrire à {mailbox} en indiquant son adresse. Consultez{' '}
        {front('la page d’accueil')} pour savoir quelles informations fournir.
      </>
    ),
  },
  change: 'Nous pouvons modifier ces conditions à tout moment. La version en vigueur publiée sur cette page s’applique.',
};
