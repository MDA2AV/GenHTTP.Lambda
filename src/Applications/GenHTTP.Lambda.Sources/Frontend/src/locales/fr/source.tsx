import type { SourceMessages } from '../en/source';

/** Un nombre et son nom, au singulier pour 0 et 1 comme on le dit en français. */
const count = (value: number, one: string, many: string) => `${value} ${Math.abs(value) < 2 ? one : many}`;

/**
 * Les textes des pages du code publié, /source et chaque projet en dessous, en français. Les espaces
 * insécables avant : ; ? ! et dans « » sont écrites   (&nbsp; dans le JSX).
 */
export const source: SourceMessages = {
  shell: {
    section: 'Open source',
    home: (platform) => `${platform}, page d’accueil`,
  },

  lambda: {
    label: 'Qu’est-ce qu’une lambda ?',
    text: (platform) =>
      `Une application web hébergée sur ${platform} : décrivez ce dont vous avez besoin, un agent IA l’écrit en C#, et elle est en ligne à sa propre adresse en quelques minutes, avec tout l’historique de ses versions.`,
    build: 'Créer la vôtre',
  },

  catalog: {
    eyebrow: 'Open source',
    title: 'Explorer les applications open source',
    intro:
      'Des applications dont les auteurs ont publié le code source, avec l’historique complet des versions, la documentation et les tests. Parcourez le code en ligne ou téléchargez un projet .NET autonome.',
    searchLabel: 'Rechercher des projets',
    searchPlaceholder: 'Rechercher par nom ou description',
    orderLabel: 'Trier par',
    orders: {
      stars: 'Les plus étoilés',
      updated: 'Mis à jour récemment',
      published: 'Publiés récemment',
    },
    counted: (total) => count(total, 'projet', 'projets'),
    failed: 'Impossible de charger les projets.',
    loadingMore: 'Chargement de la suite…',
    showMore: 'Afficher plus',
    nothingTitle: 'Aucun projet publié pour le moment',
    nothing: (tab) => (
      <>
        Vous avez créé quelque chose dont d’autres peuvent s’inspirer ? Ouvrez l’éditeur de votre application,
        accédez à {tab('Open source')}, choisissez une licence et publiez son code ici.
      </>
    ),
    noMatchTitle: 'Aucun projet correspondant',
    noMatch: (query) => `Aucun projet publié ne correspond à « ${query} ».`,
    clear: 'Afficher tous les projets',
    yoursTitle: 'Publiez votre projet',
    yours: (tab) => (
      <>
        Ouvrez l’éditeur de votre application et accédez à {tab('Open source')}, ou demandez à votre agent de la
        publier. Seule une personne disposant de la clé d’édition peut publier le code sous la licence de son choix,
        et les données de l’application (entrées, fichiers et secrets) ne sont jamais incluses.
      </>
    ),
    build: 'Créer une application',
    online: 'En ligne',
    offline: 'Hors ligne',
    changed: (ago) => `mis à jour ${ago}`,
    stars: (value) => count(value, 'étoile', 'étoiles'),
  },

  project: {
    loading: 'Chargement du code source…',
    failed: 'Impossible de charger le code source.',
    missingTitle: 'Aucun code source publié',
    missing: 'Son auteur l’a peut-être retiré, ou aucune lambda n’existe à cette adresse.',
    all: 'Tous les projets',
    by: (name) => `par ${name}`,
    versions: (value) => count(value, 'version', 'versions'),
    onlineAt: (address) => <>En ligne à l’adresse {address}</>,
    offline: 'Actuellement hors ligne',
    openApp: 'Ouvrir l’application',
    opens: (address) => `Ouvre ${address} dans un nouvel onglet`,
    published: (ago) => `Publié ${ago}`,
    changed: (ago) => `Mis à jour ${ago}`,
    picture: (name) => `Capture d’écran de ${name}`,
    tabsLabel: 'Sections du projet',
    tabs: {
      code: 'Code',
      docs: 'Documentation',
      tests: 'Tests',
      changes: 'Modifications',
    },
  },

  versions: {
    label: 'Version',
    choose: 'Changer de version',
    newest: 'dernière',
    online: 'en ligne',
    older: (version, ago, newest) =>
      `Vous consultez la version ${version}, enregistrée ${ago}. La dernière est la version ${newest}.`,
    toNewest: 'Voir la dernière',
    noChange: 'Aucune note de modification',
  },

  star: {
    star: 'Étoile',
    add: 'Donner une étoile à ce projet',
    remove: 'Retirer l’étoile',
    count: (value) => count(value, 'étoile', 'étoiles'),
    failed: 'Impossible de mettre à jour l’étoile.',
  },
  clone: {
    button: 'Code',
    title: 'Cloner avec Git',
    what: (oldest, newest) =>
      oldest === newest
        ? `Inclut la version actuelle sur main, avec le tag v${newest}.`
        : `Inclut toutes les versions sur main, avec les tags v${oldest} à v${newest}, main pointant sur la dernière.`,
    readOnly:
      'Dépôt en lecture seule. Pour vous en servir comme base, créez votre propre lambda et copiez-y ces fichiers (consultez AGENTS.md dans le dépôt et vérifiez la licence).',
  },

  download: {
    title: (version) => `Télécharger la version ${version}`,
    what:
      'Un projet .NET 10 autonome avec un Dockerfile, la documentation, les tests et la licence. Les données de l’application (entrées, fichiers enregistrés et secrets) ne sont jamais incluses.',
    zip: 'Télécharger le ZIP',
    preparing: 'Préparation du téléchargement…',
    slow: 'Lors du premier téléchargement, la version est empaquetée à la demande, ce qui peut prendre un moment.',
    failed: 'Impossible de préparer le téléchargement du projet. Veuillez réessayer.',
    run: 'Lancer en local',
    local: 'Avec le SDK .NET 10 :',
    container: 'Ou avec Docker :',
    agent: 'Ou ouvrez le dossier avec votre agent de code pour le faire évoluer, dans le respect de sa licence.',
    copy: 'Copier',
    copied: 'Copié',
  },

  tree: {
    label: 'Fichiers',
    files: (value) => count(value, 'fichier', 'fichiers'),
    packing: 'Chargement des fichiers de la version…',
    packingSlow: 'À la première ouverture, la version est empaquetée à la demande, ce qui peut prendre un moment pour les projets volumineux.',
    failed: 'Impossible de charger les fichiers de cette version.',
    legend: 'Catégories de fichiers',
    kinds: {
      code: 'Code C# de la lambda et fichiers sources associés',
      resource: 'Ressources servies et migrations : pages, scripts, styles, images et migrations de base de données',
      docs: 'Présentation du produit et choix de conception',
      tests: 'Documentation et scripts de test',
      platform: 'Adaptateurs locaux de la plateforme pour l’exécution autonome',
      project: 'Point d’entrée de l’hôte, fichier projet, Dockerfile et licence',
    },
    short: {
      code: 'Code',
      resource: 'Ressources',
      docs: 'Docs',
      tests: 'Tests',
      platform: 'Plateforme',
      project: 'Projet',
    },
  },

  file: {
    loading: 'Chargement…',
    failed: 'Impossible de charger ce fichier.',
    missing: (path) => `${path} n’existe pas dans cette version.`,
    binary: 'Impossible d’afficher ce fichier binaire.',
    tooLarge: 'Ce fichier est trop volumineux pour être affiché ici.',
    download: 'Télécharger',
    raw: 'Brut',
    rawTitle: 'Ouvrir le fichier brut',
    copy: 'Copier',
    copied: 'Copié',
    lines: (value) => count(value, 'ligne', 'lignes'),
    plain: 'Coloration syntaxique désactivée pour les fichiers volumineux.',
    line: (line) => `Ligne ${line}`,
  },

  docs: {
    pages: 'Pages',
    product: 'Présentation',
    decisions: 'Décisions',
    loading: 'Chargement…',
    failed: 'Impossible de charger cette page.',
    noneTitle: 'Aucune documentation dans cette version',
    none: 'La documentation se trouve dans docs/ et explique ce que fait l’application, à qui elle s’adresse et les principaux choix de conception.',
  },

  tests: {
    files: 'Scripts et données',
    noneTitle: 'Aucune note de test dans cette version',
    none: 'Les instructions de test se trouvent dans tests/README.md, aux côtés des éventuels scripts de test.',
  },

  changes: {
    title: 'Historique des versions',
    intro: 'Les versions enregistrées sont immuables. Chaque entrée décrit ce qui a changé dans cette version.',
    agent: 'Créé par un agent',
    online: 'en ligne',
    browse: 'Parcourir le code',
    noChange: 'Pas de note',
  },
};
