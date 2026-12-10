import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Politique de confidentialité',
  binding: (english) => (
    <>
      Cette traduction est fournie à titre d’information. Seule la {english('version anglaise')} de cette politique
      fait foi.
    </>
  ),
  intro:
    'Cette politique explique quelles données ce site collecte, comment elles sont utilisées, combien de temps elles sont conservées et à qui elles sont transmises. En bref : aucun compte utilisateur, aucune publicité et aucun suivi par des tiers. Le serveur journalise les requêtes pour assurer le fonctionnement du service et prévenir les abus, et les demandes envoyées à l’agent de création intégré sont traitées par Anthropic.',
  sections: {
    whoTitle: 'Responsable du traitement',
    who: 'La personne indiquée ci-dessous exploite ce site et est responsable du traitement des données personnelles au sens du règlement général sur la protection des données (RGPD) de l’UE. Pour toute question relative à la protection des données, contactez cette adresse :',

    requestsTitle: 'Journaux de requêtes du serveur',
    requests: [
      'Chaque requête adressée à ce site et aux lambdas hébergées est enregistrée dans le journal du serveur : adresse IP source, en-tête d’adresse IP transférée (le cas échéant), agent utilisateur, URL demandée, horodatage et code de réponse. Le serveur détermine également le pays, la ville et le réseau associés à l’adresse IP à l’aide d’une base de données locale, sans solliciter aucun service externe.',
      'Nous utilisons ces journaux pour diagnostiquer les erreurs, contenir les surcharges et examiner les signalements d’abus. Les adresses IP sont également utilisées en mémoire pour limiter la fréquence des requêtes et des créations. Le traitement de ces données est nécessaire pour répondre aux requêtes et exploiter le service en toute sécurité (art. 6.1.f du RGPD).',
      'Les administrateurs peuvent consulter l’intégralité des journaux de requêtes. Le propriétaire d’une lambda voit uniquement le pays et le navigateur des requêtes adressées à sa lambda, jamais l’adresse IP des visiteurs.',
      'Les adresses IP utilisées pour créer ou modifier une lambda via son lien d’édition sont conservées avec cette lambda dans la base de données pendant 30 jours après la dernière modification effectuée depuis cette adresse. Si une lambda enfreint nos conditions d’utilisation, les administrateurs peuvent la bloquer et refuser les requêtes provenant de ces adresses IP sur l’ensemble du site pendant deux semaines, après quoi l’adresse bloquée est supprimée. Les adresses réseau internes du serveur utilisées par l’agent de création ne sont jamais enregistrées à cette fin. La base légale est notre intérêt légitime à assurer la sécurité du service (art. 6.1.f du RGPD).',
    ],
    analyticsTitle: 'Mesure d’audience facultative pour les propriétaires de lambdas',
    analytics: [
      'Le propriétaire d’une lambda peut activer la mesure d’audience pour son application. Lorsqu’elle est activée, le serveur enregistre des compteurs quotidiens agrégés : nombre de requêtes, pages vues, chemins demandés, domaines référents (le nom de domaine uniquement, pas l’URL complète), pays des visiteurs et catégories d’appareil, de navigateur et de système d’exploitation. Seuls ces compteurs agrégés sont conservés dans la base de données du serveur pendant un an ; aucune adresse IP ni aucun identifiant personnel n’est conservé. Le propriétaire de la lambda peut les consulter dans l’éditeur, et les administrateurs y ont accès.',
      'Pour compter les visiteurs uniques par jour, l’adresse IP et l’agent utilisateur sont transformés en une empreinte irréversible à l’aide d’un sel aléatoire généré chaque jour pour chaque lambda. Les empreintes et les sels n’existent qu’en mémoire et sont effacés au bout d’un jour. Aucun cookie n’est déposé et rien n’est enregistré dans le navigateur du visiteur. Si une requête indique provenir d’un robot d’exploration de Google, Bing, OpenAI, Apple ou Perplexity, son adresse IP est vérifiée en mémoire par rapport aux plages d’adresses IP qu’ils publient. Le serveur actualise une fois par jour une liste publique de robots et ces plages d’adresses IP sans envoyer aucune donnée sur les visiteurs à l’extérieur. La base légale est l’intérêt légitime du propriétaire à comprendre comment sa lambda est utilisée (art. 6.1.f du RGPD).',
    ],

    logsTitle: 'Conservation des journaux',
    logs: 'Les journaux du serveur sont conservés dans deux tampons de taille fixe : dans la mémoire du serveur (vidée au redémarrage) et dans la sortie console du serveur (effacée lors des mises à jour). Une fois pleins, les nouvelles entrées écrasent les plus anciennes ; la durée de conservation dépend donc du trafic du site. Les journaux ne sont pas archivés.',

    contentTitle: 'Applications et contenus hébergés',
    content: (days) =>
      `Une lambda se compose de son code, de ses fichiers, de ses réglages et de ses notes de version. Ces données sont stockées sur le serveur afin que l’application puisse fonctionner et être modifiée. Les lambdas en bac à sable et toutes leurs versions sont supprimées environ ${days} jours après leur dernière visite ou modification, ou immédiatement lorsqu’elles sont supprimées via le lien d’édition. Toute personne disposant du lien d’édition peut consulter et modifier la lambda, les applications publiées dans la Vitrine sont publiques et les administrateurs peuvent examiner une lambda si nécessaire pour traiter un signalement d’abus ou protéger la plateforme. La base légale est l’exécution du service demandé (art. 6.1.b du RGPD).`,

    agentTitle: 'Utilisation de l’agent de création intégré',
    agent: (policy) => (
      <>
        Les instructions que vous saisissez sur la page de création ou dans la section Modifier de l’éditeur, ainsi que les
        fichiers joints et l’historique récent de la conversation pour cette application, sont envoyés à Anthropic PBC aux
        États-Unis, qui fournit les modèles Claude. Pour répondre à vos questions ou appliquer des modifications, l’agent
        peut également lire le code de votre lambda, ses notes de version, ses journaux (qui excluent les adresses IP des
        visiteurs) ainsi que, lorsque votre demande le requiert, ses entrées et ses statistiques d’audience. L’agent peut
        aussi effectuer des recherches sur le web via le service de recherche d’Anthropic ou récupérer depuis notre serveur
        des pages web que vous mentionnez ou qu’il trouve (les sites externes voient donc l’adresse IP de notre serveur,
        pas la vôtre), puis transmettre ce contenu à Anthropic. Le traitement effectué par Anthropic est régi par{' '}
        {policy('la politique de confidentialité d’Anthropic')}. Les États-Unis n’offrent pas un niveau de protection des
        données équivalent à celui de l’UE. Votre demande y est transférée car cela est nécessaire à l’exécution de ce que
        vous avez demandé (art. 6.1.b et art. 49.1.b du RGPD) ; veuillez donc ne pas inclure de données personnelles
        sensibles dans vos instructions.
      </>
    ),
    agentKept:
      'Le serveur conserve chaque demande adressée à l’agent de création (fichiers joints, réponses, étapes effectuées et fichiers générés compris) pendant 30 jours, afin que la page de création et l’éditeur puissent afficher l’historique et conserver le contexte. Les fichiers téléversés qui ne sont jamais envoyés sont supprimés au bout d’une heure, et toutes les données d’exécution sont supprimées si l’application est supprimée. Les administrateurs peuvent consulter les demandes et les pièces jointes au même titre que les journaux du serveur. Les instructions sont aussi enregistrées intégralement dans le journal du serveur, et des extraits tronqués ainsi que les noms d’hôte des sites web consultés figurent dans le journal du service de création (tous deux de taille fixe). L’agent résume également votre demande dans les notes de version. Par ailleurs, la page de création enregistre la liste de vos applications, vos liens d’édition et l’historique des échanges dans le stockage local de votre navigateur, accessible à toute personne utilisant ce profil de navigateur. Si vous connectez votre propre agent externe (comme Claude ou Claude Code), vos instructions sont envoyées directement à son fournisseur et nous recevons uniquement le code et les métadonnées transmis par votre agent.',

    lambdasTitle: 'Responsabilité relative aux lambdas hébergées',
    lambdas:
      'Les lambdas sont créées et exploitées par leurs propriétaires, et non par nous. Les informations qu’une lambda demande à ses visiteurs de saisir et l’usage qu’elle en fait relèvent de la responsabilité de son propriétaire et ne sont pas couverts par cette politique (en dehors des journaux de requêtes du serveur et de la mesure d’audience agrégée facultative décrits ci-dessus). Nos conditions d’utilisation interdisent d’utiliser une lambda pour collecter des données personnelles auprès d’autres personnes ; merci de signaler toute application qui le ferait.',

    mailTitle: 'Demandes par e-mail',
    mail: 'Si vous nous envoyez un e-mail pour signaler un abus ou poser une question, nous utilisons votre adresse et votre message uniquement pour vous répondre et traiter votre demande, puis nous les supprimons dès qu’ils ne sont plus nécessaires (art. 6.1.f du RGPD).',

    storageTitle: 'Cookies et stockage du navigateur',
    storage:
      'Ce site dépose un seul cookie fonctionnel, lang, qui mémorise la langue choisie pendant un an. Le stockage local du navigateur enregistre votre préférence de thème, vos réglages d’interface, la liste des applications de votre page de création (y compris les liens d’édition et l’historique des échanges) ainsi que, pour les administrateurs, le jeton d’administration. Aucune de ces données ne sert au suivi ni n’est partagée avec des tiers : ce site n’utilise ni mesure d’audience tierce, ni publicité, ni ressources externes (polices comprises). Ce stockage étant strictement nécessaire aux fonctionnalités que vous demandez, aucun bandeau de consentement n’est requis (§ 25, al. 2, n° 2 de la loi allemande TDDDG).',

    hostingTitle: 'Localisation des données',
    hosting:
      'Toutes les données de la plateforme décrites sur cette page sont stockées sur des serveurs exploités par un hébergeur situé dans l’Union européenne.',

    rightsTitle: 'Vos droits',
    rights: (mailbox) => (
      <>
        En vertu du RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement et de limitation du traitement
        de vos données personnelles, ainsi que d’un droit d’opposition aux traitements fondés sur l’intérêt légitime
        (art. 15 à 21 du RGPD). Contactez {mailbox}. Comme il n’existe pas de comptes utilisateurs, merci d’indiquer
        l’adresse IP et l’heure approximative d’accès, ou l’adresse de votre lambda, afin que nous puissions retrouver les
        données concernées. Nous n’effectuons aucune prise de décision automatisée produisant des effets juridiques ou vous
        affectant de manière similaire et significative (art. 22 du RGPD).
      </>
    ),
    complaint:
      'Vous avez également le droit d’introduire une réclamation auprès d’une autorité de contrôle chargée de la protection des données, dans votre lieu de résidence ou là où nous sommes établis. Notre autorité de contrôle est le commissaire à la protection des données et à la liberté d’information du Land de Bade-Wurtemberg (LfDI Baden-Württemberg).',
  },
  change: 'Nous mettons à jour cette politique dès que le site évolue. La version publiée sur cette page est celle qui s’applique.',
  updated: 'Dernière mise à jour le 30 septembre 2026.',
};
