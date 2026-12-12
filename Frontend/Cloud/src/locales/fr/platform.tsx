import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Créer une application IA gratuite, hébergement compris',
  title: 'Créez une application avec l’IA en quelques minutes.',
  titleAccent: 'Tout le reste est déjà intégré.',
  intro:
    'Décrivez une application à notre agent IA, ou connectez Claude Code, Codex ou Cursor. Elle est mise en ligne en quelques minutes, avec hébergement gratuit et lien prêt à partager, et dispose de sa propre base de données, d’un historique des versions, d’une audience et d’un domaine personnalisé.',
  build: 'Créer une application',
  ownAgent: 'Utiliser votre propre agent',
  free: 'Essai gratuit, sans inscription ni carte bancaire.',
  heroAlt: 'Un club de tennis demande un site de réservation de courts, et l’agent confirme qu’il est en ligne avec un lien pour l’ouvrir et un lien d’édition à conserver',
  example: 'Chaque capture d’écran de cette page présente la même application d’exemple : le site de réservation de courts d’un club de tennis.',
  stats: {
    live: 'En direct sur cette instance',
    note: 'Le tout hébergé sur un seul serveur GenHTTP',
    apps: 'Applications hébergées',
    appsSub: 'sur cette instance',
    requests: 'Requêtes par jour',
    requestsSub: 'trafic quotidien habituel',
    memory: 'Mémoire utilisée',
    memorySub: 'RAM totale du processus',
    cpu: 'Utilisation du CPU',
    cpuSub: 'sur tous les cœurs',
  },

  contents: 'Sur cette page',

  makeTitle: 'Créez et modifiez avec des mots simples',
  makeText: 'Décrivez ce que vous voulez et demandez des modifications dès que vous en avez besoin. Vous n’avez jamais à écrire ni lire de code.',

  behindTitle: 'Base de données, historique des versions et suivi d’audience pour chaque application',
  behindText:
    'Tout ce dont vous avez besoin pour faire fonctionner une vraie application est intégré et facile à gérer, même sans savoir lire le code.',

  yoursTitle: 'Le contrôle total quand vous le souhaitez',
  yoursText: 'Pensé aussi pour les développeurs et pour quiconque souhaite garder la pleine maîtrise de son application.',

  features: {
    build: {
      name: 'Créer',
      title: 'Décrivez-la et mettez-la en ligne',
      text: 'Expliquez à notre agent ce dont vous avez besoin, ou utilisez Claude Code, Codex ou Cursor. En quelques minutes, votre application est en ligne avec son propre lien, sans serveur, base de données ni compte à configurer.',
      points: ['Utilisez notre agent intégré ou connectez le vôtre via MCP', 'Obtenez un lien prêt à partager en quelques minutes', 'Gratuit pour démarrer, sans inscription'],
      alt: 'La page de réservation affichant quatre courts heure par heure, avec les créneaux réservés indiqués',
    },
    change: {
      name: 'Modifier',
      title: 'Posez des questions et demandez des modifications',
      text: 'Vos applications restent dans votre liste sur la page de création, chacune avec sa propre conversation. Renseignez-vous sur les visiteurs, les entrées enregistrées ou d’éventuels problèmes, ou décrivez ce que vous souhaitez modifier. Vous pouvez aussi transmettre le lien d’édition à votre propre agent.',
      points: ['Posez des questions sur les visiteurs, les entrées et les erreurs', 'Mettez automatiquement en ligne les modifications qui fonctionnent, ou vérifiez-les d’abord dans un brouillon', 'Le code reste en retrait, sauf si vous souhaitez le consulter'],
      alt: 'La page de création affichant une question sur les réservations de courts de la semaine, la réponse de l’agent et un brouillon prêt à être testé',
    },
    drafts: {
      name: 'Brouillons',
      title: 'Prévisualisez vos modifications avant que quiconque les voie',
      text: 'Les modifications plus importantes commencent dans un brouillon : un aperçu distinct de votre application qui fonctionne sur une copie de vos entrées. Vous pouvez tester librement sans toucher aux données en ligne, puis le mettre en ligne en un clic.',
      points: ['Lien d’aperçu dédié pour tester et recueillir des avis', 'Données de test copiées à partir de vos entrées en ligne', 'Mettez en ligne quand c’est prêt, ou abandonnez'],
      alt: 'Aperçu d’un brouillon de la page de réservation de courts montrant les cours du coach en violet avec des données de test',
    },
    history: {
      name: 'Historique',
      title: 'Chaque modification enregistrée, retour en arrière en un clic',
      text: 'Chaque mise à jour crée une nouvelle version accompagnée d’une note claire sur ce qui a changé. En cas de problème, revenez à une version antérieure en un clic, en conservant le même lien et toutes vos entrées intactes.',
      points: ['Résumé clair de ce qui a été demandé et modifié', 'Revenez à n’importe quelle version antérieure en un clic', 'Les entrées restent partagées entre les versions pour ne rien perdre'],
      alt: 'L’historique de l’application listant les versions dans l’ordre, avec la dernière version indiquée comme en ligne',
    },
    about: {
      name: 'À propos',
      title: 'Une documentation intégrée toujours à jour',
      text: 'À chaque mise à jour, l’agent note ce que fait votre application, qui l’utilise et pourquoi elle fonctionne ainsi. Vous pouvez le lire en langage clair, et les mises à jour suivantes s’appuient sur ce contexte plutôt que de deviner.',
      points: ['Résumé en langage clair de ce que fait l’application', 'Décisions de conception conservées pour les prochaines modifications', 'Notes de test conservées avec chaque version'],
      alt: 'Vue À propos décrivant en langage clair l’application de réservation de courts, ses utilisateurs et ses fonctionnalités',
    },
    records: {
      name: 'Entrées',
      title: 'Base de données et stockage de fichiers intégrés',
      text: 'Réservations, inscriptions et scores sont stockés dans la base de données de votre application et préservés à chaque mise à jour. Parcourez chaque table directement dans l’éditeur, à côté des fichiers enregistrés par votre application.',
      points: ['Base de données dédiée pour chaque application qui en a besoin', 'Parcourez les tables directement dans l’éditeur', 'Fichiers enregistrés affichés juste à côté de vos entrées'],
      alt: 'Vue Entrées affichant les réservations et les membres organisés table par table',
    },
    keys: {
      name: 'Clés et mots de passe',
      title: 'Les clés et mots de passe restent privés',
      text: 'Lorsque votre application a besoin d’un mot de passe ou de la clé d’un service externe, l’agent en demande simplement le nom. Vous saisissez la valeur dans l’éditeur, où elle est chiffrée et n’est plus jamais réaffichée. Seule votre application peut la lire.',
      points: ['L’agent ne voit jamais vos valeurs', 'Stockées chiffrées et jamais réaffichées', 'Modifiez ou remplacez les valeurs à tout moment'],
      alt: 'Vue Clés et mots de passe montrant un mot de passe d’accueil configuré dont la valeur est masquée',
    },
    analytics: {
      name: 'Audience',
      title: 'Statistiques de visite respectueuses de la vie privée, sans cookies',
      text: 'Activez l’audience pour voir le nombre de visiteurs, les pages vues, les sites référents et les types d’appareils. Tout est comptabilisé sur le serveur, sans cookies ni script de suivi.',
      points: ['Visiteurs, pages vues et sites référents', 'Sans cookies ni suivi personnel', 'Désactivée tant que vous ne l’activez pas'],
      alt: 'Graphique d’audience indiquant le nombre quotidien de visiteurs sur les 30 derniers jours',
    },
    domain: {
      name: 'Domaine',
      title: 'Utilisez votre propre domaine',
      text: 'Chaque application démarre avec un lien hébergé. Lorsqu’elle prend de l’ampleur, passez-la sur votre propre domaine tout en conservant la même application, le même éditeur et les mêmes entrées. Les visites vers l’ancien lien sont redirigées automatiquement.',
      points: ['Disponible pour les associations sur demande et pour les entreprises sur accord', 'Conservez la même application, le même éditeur et les mêmes entrées', 'Les anciens liens redirigent automatiquement'],
      alt: 'Adresse de l’application passant d’un lien genhttp.run au domaine personnalisé du club de tennis',
    },
    code: {
      name: 'Code et Git',
      title: 'Consultez, clonez ou exportez votre code à tout moment',
      text: 'Passez l’éditeur en vue complète pour consulter le code, les journaux et les métriques de chaque version. Clonez le dépôt avec Git et poussez vos mises à jour, ou téléchargez un projet .NET autonome que vous pouvez exécuter partout.',
      points: ['Comparez les fichiers d’une version à l’autre', 'Flux Git : les commits sur main créent des versions, les branches créent des brouillons', 'Téléchargez un projet autonome incluant votre base de données'],
      alt: 'Vue complète de l’éditeur affichant les fichiers et le code source de l’application',
    },
    publish: {
      name: 'Vitrine et sources',
      title: 'Mettez votre application en avant ou partagez son code',
      text: 'Présentez votre application dans la vitrine pour que d’autres l’essaient, ou publiez son code source sous licence open source afin que chacun puisse le lire, lui mettre une étoile et le télécharger. Vos entrées, fichiers et clés ne sont jamais inclus.',
      points: ['Présentez-la dans la vitrine avec une capture d’écran et un résumé', 'Publiez le code source sous licence MIT ou une autre licence open source', 'Les entrées, clés et données de visite restent toujours privées'],
      alt: 'Vue du code source publié de l’application de réservation de courts affichant les fichiers, la documentation, les versions et la licence MIT',
    },
  },

  draftBadge: 'Brouillon',
  domainOwn: 'Production',
  domainSubject: 'Demande de domaine personnalisé',
  domainAsk: 'Se renseigner sur un domaine',
  zoom: 'Agrandir',
  close: 'Fermer',

  closeTitle: 'Gratuit à essayer.',
  closeAccent: 'Aucune inscription requise.',
  closeBuild: 'Créer une application',
  closeShip: 'Publier votre application',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda est open source. Utilisez-la ici ou {selfHosting('auto-hébergez-la sur votre propre serveur')}. Le code est sur{' '}
      {github('GitHub')}.
    </>
  ),
};
