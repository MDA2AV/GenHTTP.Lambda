import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Suivi directement par la plateforme, sans cookies, sans code à ajouter à votre application et sans bannière de consentement.',
  loading: 'Chargement des statistiques de visite…',
  loadFailed: 'Impossible de charger les statistiques de visite.',

  offTitle: 'Voyez qui visite votre application',
  offText:
    'Suivez les visiteurs quotidiens, les pages les plus consultées, les sites référents, les pays et les appareils dès l’activation de la mesure d’audience.',
  offPrivate: 'Aucun cookie et aucune bannière de consentement nécessaire',
  offAddresses: 'Aucune adresse IP conservée, uniquement des totaux quotidiens',
  offKept: (days, tier) =>
    days >= 365
      ? 'Historique complet sur 12 mois conservé et visible'
      : tier
        ? `Conservé pendant 12 mois : consultez les ${days} derniers jours, ou l’année complète avec ${tier}`
        : `Conservé pendant 12 mois, avec affichage des ${days} derniers jours`,
  switchOn: 'Activer la mesure d’audience',
  switchedOn: 'Mesure d’audience activée. Les premières visites apparaîtront d’ici quelques minutes.',
  switchOnFailed: 'Impossible d’activer la mesure d’audience.',
  demo: 'La mesure d’audience n’est pas enregistrée pour les démos. Créez votre propre copie pour suivre les visites.',

  range: 'Période',
  days: (days) => (days >= 365 ? '12 mois' : `${days} jours`),
  premiumRange: (tier) => `${tier} débloque jusqu’à 12 mois d’historique`,

  visitors: 'Visiteurs',
  visitorsHint: 'Personnes uniques ayant ouvert une page, comptées une fois par jour. Les moteurs de recherche et les robots sont exclus.',
  views: 'Pages vues',
  viewsHint: 'Nombre total d’ouvertures de pages.',
  bots: 'Inclure les robots',
  botsHint: 'Inclure les pages vues par les moteurs de recherche, les robots d’IA et les outils automatisés. Les visiteurs uniques ne comptent toujours que les humains.',
  withBots: 'robots inclus',
  hits: 'Requêtes',
  hitsHint: 'Toutes les requêtes traitées par votre application, y compris les pages, les images et les scripts.',
  versus: (days) => `par rapport aux ${days} jours précédents`,
  noChange: 'sans changement',
  inDays: (days) => (days >= 365 ? 'sur les 12 derniers mois' : `sur les ${days} derniers jours`),

  perDay: {
    visitors: 'Visiteurs par jour',
    views: 'Pages vues par jour',
    hits: 'Requêtes par jour',
  },
  perWeek: {
    visitors: 'Visiteurs par semaine',
    views: 'Pages vues par semaine',
    hits: 'Requêtes par semaine',
  },
  showValues: 'Afficher le tableau',
  showChart: 'Afficher le graphique',
  day: 'Jour',
  week: 'Semaine du',

  nobody: 'Aucune visite enregistrée sur cette période.',
  nobodyYet: 'Aucune visite enregistrée depuis l’activation de la mesure d’audience. Les nouvelles visites apparaissent d’ici quelques minutes.',

  pages: 'Pages',
  pagesHint: 'Pages les plus consultées de votre application.',
  pagesHintBots: 'Pages les plus consultées (robots inclus).',
  requested: 'Les plus demandées',
  requestedHint: 'Chemins les plus demandés à votre application.',
  sources: 'Sites référents',
  sourcesHint: 'Sites qui ont redirigé des visiteurs vers votre application. Les moteurs de recherche n’indiquent que leur domaine, jamais les termes recherchés.',
  direct: 'Accès direct, favori ou application',
  countries: 'Pays',
  countriesHint: 'Pays approximatif déterminé d’après l’enregistrement réseau.',
  unknownCountry: 'Inconnu',
  devices: 'Appareils',
  device: {
    desktop: 'Ordinateur',
    mobile: 'Téléphone',
    tablet: 'Tablette',
    bot: 'Robots',
    other: 'Autre',
  },
  browsers: 'Navigateurs',
  systems: 'Systèmes d’exploitation',
  crawlers: 'Moteurs de recherche, IA et robots',
  crawlersHint: 'Outils automatisés ayant visité votre application. Google, Bing, OpenAI, Apple et Perplexity ne sont nommés que si leur visite est vérifiée par rapport aux plages IP qu’ils publient.',
  noCrawlers: 'Aucun moteur de recherche, robot d’IA ni autre robot n’a visité votre application sur cette période.',
  confirmed: (name) => `Vérifié d’après les plages IP publiées par ${name} pour ses robots`,
  crawlerKinds: {
    'search-engine': 'Moteurs de recherche',
    'ai-crawler': 'Robots d’exploration IA',
    'social-preview': 'Aperçus de liens sur messageries et réseaux sociaux',
    advertising: 'Publicité',
    seo: 'Outils SEO',
    monitoring: 'Surveillance de disponibilité',
    'feed-reader': 'Lecteurs de flux',
    archiver: 'Archives du web',
    academic: 'Robots de recherche',
    scanner: 'Scanners de sécurité',
    'browser-automation': 'Navigateurs automatisés',
    'http-library': 'Scripts et bibliothèques',
    other: 'Autres robots',
    unconfirmed: 'Identité de robot non vérifiée',
  },
  other: 'Autres',
  showAll: (count) => `Tout afficher (${count})`,
  showFewer: 'Afficher moins',
  share: (part, whole) => `${part} sur ${whole}`,
  none: 'Aucune donnée pour le moment.',

  moreKept: (since, tier) => `Enregistrement depuis le ${since}. ${tier} débloque l’historique complet jusqu’à 12 mois.`,
  premiumAsk: (tier) => `Se renseigner sur ${tier}`,
  premiumSubject: (tier) => `Demande concernant l’offre ${tier}`,
  premiumBody: (address) => `Bonjour,\n\nJe souhaiterais débloquer l’historique complet de mesure d’audience pour mon application : ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1
      ? 'Les visites sont regroupées par jour UTC et actualisées chaque minute.'
      : `Les visites sont regroupées par jour UTC et actualisées toutes les ${minutes} minutes.`,
  updated: (time) => `Dernière mise à jour à ${time}.`,
  since: (date) => `Enregistrement depuis le ${date}.`,

  switchOff: 'Désactiver la mesure d’audience',
  switchOffTitle: 'Désactiver la mesure d’audience ?',
  switchOffText: 'Le suivi s’arrête immédiatement et toutes les statistiques enregistrées sont définitivement supprimées. Cette action est irréversible.',
  keep: 'Laisser activée',
  switchOffConfirm: 'Désactiver et supprimer',
  switchedOff: 'Mesure d’audience désactivée et statistiques enregistrées supprimées.',
  switchOffFailed: 'Impossible de désactiver la mesure d’audience.',
};
