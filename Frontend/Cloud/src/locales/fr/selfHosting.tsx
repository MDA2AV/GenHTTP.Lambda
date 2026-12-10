import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Auto-hébergement',

  eyebrow: 'Open source · cloud ou auto-hébergé',
  title: 'Utilisez-la ici,',
  titleAccent: 'ou hébergez-la vous-même',
  intro:
    'GenHTTP Lambda est une plateforme open source de création d’applications par IA sous licence MIT. Utilisez le service hébergé sur genhttp.dev ou lancez l’édition Community sur votre propre serveur dans un seul conteneur Docker. Les deux font tourner exactement les mêmes applications ; vous choisissez simplement où elles sont hébergées et qui gère le serveur.',

  cloud: {
    kicker: 'Cloud',
    name: 'genhttp.dev',
    summary: 'Ouvrez le site et commencez à créer. Nous gérons l’hébergement, les mises à jour et la maintenance du serveur.',
    points: ['Rien à installer ni à maintenir', 'Les applications tournent à une adresse genhttp.run', 'Agent de création intégré inclus'],
    action: 'Créer une application',
  },
  community: {
    kicker: 'Auto-hébergé',
    name: 'Édition Community',
    summary: 'Lancez un conteneur Docker sur votre propre serveur. Vous gérez l’hébergement, les mises à jour et les limites.',
    points: ['Un seul conteneur et un volume, sans serveur de base de données séparé', 'Les applications tournent sur votre propre adresse ou domaine', 'Agent de création en option dans un conteneur compagnon'],
    action: 'Auto-héberger',
  },

  sameTitle: 'Inclus dans les deux éditions',
  sameText: 'L’édition Community dispose de l’ensemble des fonctionnalités. Chaque application bénéficie des mêmes capacités dans les deux éditions :',
  same: [
    'Agent de création intégré',
    'Connexion de votre propre agent via MCP',
    'API REST complète',
    'Vues simple et complète de l’éditeur',
    'Des brouillons avec des données de test',
    'Historique des versions et retour en arrière',
    'Entrées, fichiers, clés et mots de passe',
    'Audience sans cookies',
    'Domaines personnalisés',
    'Accès Git et téléchargement du projet',
    'Vitrine et publication open source',
  ],

  differTitle: 'Ce qui les distingue',
  aspect: 'Aspect',
  rows: (offline) => [
    ['Exécution des applications', 'Sur nos serveurs', 'Sur votre serveur, dans un conteneur avec un volume'],
    ['Démarrage', 'Ouvrir la page de création, sans compte', 'Lancer l’image Docker et ouvrir son URL'],
    ['Maintenance du serveur', 'Assurée par nos soins', 'Assurée par vos soins'],
    ['Coût', 'Essai gratuit ; production sur demande pour les associations et sur accord pour les entreprises', 'Logiciel gratuit ; vous ne payez que votre propre serveur'],
    ['URL des applications', 'Sous-domaine sur genhttp.run', 'Chemin sous votre URL, ou sous-domaines sur votre propre domaine'],
    ['Domaine personnalisé', 'Disponible pour les applications en production (vous enregistrez le domaine)', 'Disponible pour toute application passée en production'],
    ['Applications inactives', `Mises hors ligne après ${offline} jours sans visite ni modification (hors applications en production)`, 'Selon votre configuration'],
    ['Limites et règles', 'Définies par nos soins selon nos conditions d’utilisation', 'Définies par vos soins dans le panneau d’administration'],
    ['Agent de création', 'Inclus avec un quota quotidien de requêtes', 'Facultatif, avec votre propre abonnement Claude ou clé API'],
    ['Rapports d’utilisation', 'Aucun', 'Synthèse anonyme quotidienne (version, environnement, réglages et totaux agrégés, jamais de contenu d’application ni de données personnelles). Désactivable.'],
  ],

  moveTitle: 'Passer d’une édition à l’autre',
  move:
    'Les mêmes applications fonctionnent sur les deux éditions. Déplacez une application avec Git en créant une application cible puis en y poussant les fichiers, ou téléchargez un projet .NET autonome incluant sa base de données SQLite.',

  pickTitle: 'Quelle option choisir',
  pickCloud: {
    title: 'Choisir genhttp.dev pour',
    points: [
      'Mettre une application en ligne rapidement, sans gérer de serveur',
      'Partager des applications publiques avec des utilisateurs où qu’ils soient',
      'Nous confier l’hébergement, la sécurité et les mises à jour',
    ],
  },
  pickCommunity: {
    title: 'Choisir l’édition Community pour',
    points: [
      'Conserver vos applications et leurs entrées sur votre propre infrastructure',
      'Créer des outils internes pour votre équipe ou votre réseau privé',
      'Garder le contrôle total sur les limites, les règles et la conservation',
    ],
  },

  startTitle: 'Démarrer',
  startCloud: {
    title: 'Sur genhttp.dev',
    text: 'Décrivez une application sur la page de création ou connectez votre propre agent de code. Aucun compte n’est requis.',
  },
  startCommunity: {
    title: 'Sur votre propre serveur',
    text: 'Lancez le conteneur avec une seule commande, ouvrez son adresse et connectez votre agent. Tous les détails d’installation figurent dans le README.',
  },
  connect: 'Connecter votre agent',
  readme: 'Lire le README',
  dockerHub: 'Voir sur Docker Hub',

  sourceTitle: 'Open source',
  source: (github) => (
    <>
      GenHTTP Lambda est publiée sous licence MIT. Le code source, les tickets et les versions sont disponibles sur{' '}
      {github('GitHub')}.
    </>
  ),
};
