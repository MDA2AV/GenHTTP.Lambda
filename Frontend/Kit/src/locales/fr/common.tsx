import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Accueil',
  build: 'Créer une app',
  ship: 'Publier',
  showcase: 'Vitrine',
  admin: 'Admin',
  source: 'Code source',
  sourceOnGitHub: 'GenHTTP Lambda sur GitHub',
  communityOnDiscord: 'GenHTTP Lambda sur Discord',
  lightMode: 'Passer en mode clair',
  darkMode: 'Passer en mode sombre',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  language: 'Langue',
  terms: 'Conditions d’utilisation',
  privacy: 'Politique de confidentialité',
  imprint: 'Mentions légales',
  writeCode: 'Écrire le code vous-même',
  contact: 'Contact',
};

export const common: KitMessages['common'] = {
  loading: 'Chargement…',
  loadingEditor: 'Chargement de l’éditeur…',
  editorFailed: 'Impossible de charger l’éditeur',
  pageFailed: 'Impossible de charger cette page',
  editorFailedWhy: 'Le site a probablement été mis à jour pendant que cet onglet était ouvert.',
  reload: 'Recharger la page',
  backToStart: 'Retour à l’accueil',
  tryAgain: 'Réessayer',
  copy: 'Copier',
  copied: 'Copié',
  copyToClipboard: 'Copier dans le presse-papiers',
  openInNewTab: 'Ouvrir dans un nouvel onglet',
  close: 'Fermer',
  operatorCountry: 'Allemagne',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Page introuvable',
  heading: 'Cette page n’existe pas',
  text: 'Le lien est peut-être obsolète, ou la lambda vers laquelle il menait a été supprimée.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Signaler un abus',
  title: 'Signaler une lambda',
  write: 'Envoyer un signalement',
  subject: 'Signalement d’abus',
  intro:
    'Comme tout le monde peut héberger des applications ici, des abus peuvent survenir. Si une page de cette plateforme fait de l’hameçonnage, mène une attaque ou enfreint des droits d’auteur, signalez-le-nous et nous la retirerons.',
  how: (mailbox, strong, path) => (
    <>
      Écrivez à {mailbox} en indiquant {strong('l’adresse de la page')} (par exemple, {path}) ainsi qu’une courte note
      expliquant le problème. Une capture d’écran est utile. Vous n’avez pas besoin de compte pour envoyer un
      signalement.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('La suite :')} Nous examinons chaque signalement personnellement. Si la page enfreint nos{' '}
      {terms('conditions d’utilisation')}, nous la mettons hors ligne, généralement sous un jour. Nous ne communiquons
      pas l’identité de la personne qui l’a publiée et ne pouvons pas répondre à chaque message, mais tous les
      signalements sont lus.
    </>
  ),
  danger:
    'Si quelqu’un est en danger immédiat ou si une infraction est en cours, contactez également les autorités locales. Nous pouvons uniquement retirer les pages hébergées.',
};
