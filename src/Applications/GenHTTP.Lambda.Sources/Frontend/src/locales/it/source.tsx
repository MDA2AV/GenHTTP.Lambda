import type { SourceMessages } from '../en/source';

/** I testi delle pagine del codice pubblicato, /source e ogni progetto, in italiano. */
export const source: SourceMessages = {
  shell: {
    section: 'Open source',
    home: (platform) => `${platform}, pagina iniziale`,
  },

  lambda: {
    label: 'Cos’è una lambda?',
    text: (platform) =>
      `Un’app web ospitata su ${platform}: descrivi cosa ti serve, un agente AI la scrive in C# e in pochi minuti è online al proprio URL, con la cronologia completa delle versioni.`,
    build: 'Crea la tua',
  },

  catalog: {
    eyebrow: 'Open source',
    title: 'Esplora le app open source',
    intro:
      'App di cui i proprietari hanno pubblicato il codice sorgente, complete di cronologia delle versioni, documentazione e test. Sfoglia il codice online o scarica un progetto .NET autonomo.',
    searchLabel: 'Cerca progetti',
    searchPlaceholder: 'Cerca per nome o descrizione',
    orderLabel: 'Ordina per',
    orders: {
      stars: 'Più stelle',
      updated: 'Aggiornati di recente',
      published: 'Pubblicati di recente',
    },
    counted: (total) => (total === 1 ? '1 progetto' : `${total} progetti`),
    failed: 'Impossibile caricare i progetti.',
    loadingMore: 'Caricamento…',
    showMore: 'Mostra altri',
    nothingTitle: 'Ancora nessun progetto pubblicato',
    nothing: (tab) => (
      <>
        Hai creato qualcosa da cui altri possono imparare? Apri l’editor della tua app, vai su {tab('Open source')},
        scegli una licenza e pubblica qui il codice.
      </>
    ),
    noMatchTitle: 'Nessun progetto corrispondente',
    noMatch: (query) => `Nessun progetto pubblicato corrisponde a «${query}».`,
    clear: 'Mostra tutti i progetti',
    yoursTitle: 'Pubblica il tuo progetto',
    yours: (tab) => (
      <>
        Apri l’editor della tua app e vai su {tab('Open source')}, oppure chiedi al tuo agente di pubblicarla. Solo chi
        possiede la chiave di modifica può pubblicare con la licenza scelta, e i dati dell’app (voci, file e segreti)
        non vengono mai inclusi.
      </>
    ),
    build: 'Crea un’app',
    online: 'Online',
    offline: 'Offline',
    changed: (ago) => `aggiornato ${ago}`,
    stars: (count) => (count === 1 ? '1 stella' : `${count} stelle`),
  },

  project: {
    loading: 'Caricamento del codice sorgente…',
    failed: 'Impossibile caricare il codice sorgente.',
    missingTitle: 'Nessun codice sorgente pubblicato',
    missing: 'Il proprietario potrebbe averlo rimosso, oppure non esiste alcuna lambda a questo indirizzo.',
    all: 'Tutti i progetti',
    by: (name) => `di ${name}`,
    versions: (count) => (count === 1 ? '1 versione' : `${count} versioni`),
    onlineAt: (address) => <>Online all’indirizzo {address}</>,
    offline: 'Attualmente offline',
    openApp: 'Apri l’app',
    opens: (address) => `Apre ${address} in una nuova scheda`,
    published: (ago) => `Pubblicato: ${ago}`,
    changed: (ago) => `Aggiornato ${ago}`,
    picture: (name) => `Screenshot di ${name}`,
    tabsLabel: 'Sezioni del progetto',
    tabs: {
      code: 'Codice',
      docs: 'Documentazione',
      tests: 'Test',
      changes: 'Modifiche',
    },
  },

  versions: {
    label: 'Versione',
    choose: 'Cambia versione',
    newest: 'più recente',
    online: 'online',
    older: (version, ago, newest) =>
      `Stai visualizzando la versione ${version}, salvata ${ago}. La più recente è la versione ${newest}.`,
    toNewest: 'Vedi la più recente',
    noChange: 'Nessuna nota sulle modifiche',
  },

  star: {
    star: 'Stella',
    add: 'Metti una stella a questo progetto',
    remove: 'Rimuovi stella',
    count: (count) => (count === 1 ? '1 stella' : `${count} stelle`),
    failed: 'Impossibile aggiornare la stella.',
  },
  clone: {
    button: 'Codice',
    title: 'Clona con Git',
    what: (oldest, newest) =>
      oldest === newest
        ? `Include la versione attuale su main, con tag v${newest}.`
        : `Include tutte le versioni su main, con tag da v${oldest} a v${newest}, con main alla più recente.`,
    readOnly:
      'Repository di sola lettura. Per svilupparci sopra, crea una tua lambda e copia questi file (vedi AGENTS.md nel repository e controlla la licenza).',
  },

  download: {
    title: (version) => `Scarica la versione ${version}`,
    what:
      'Un progetto .NET 10 autonomo con Dockerfile, documentazione, test e licenza. I dati dell’app (voci, file salvati e segreti) non sono mai inclusi.',
    zip: 'Scarica lo ZIP',
    preparing: 'Preparazione del download…',
    slow: 'Il primo download di una versione viene impacchettato su richiesta e può richiedere qualche istante.',
    failed: 'Impossibile preparare il download del progetto. Riprova.',
    run: 'Esegui in locale',
    local: 'Con l’SDK di .NET 10:',
    container: 'Oppure con Docker:',
    agent: 'Oppure apri la cartella con il tuo agente di programmazione per svilupparci sopra nel rispetto della licenza.',
    copy: 'Copia',
    copied: 'Copiato',
  },

  tree: {
    label: 'File',
    files: (count) => (count === 1 ? '1 file' : `${count} file`),
    packing: 'Caricamento dei file della versione…',
    packingSlow: 'La prima volta che una versione viene aperta viene impacchettata su richiesta: per i progetti più grandi potrebbe volerci un momento.',
    failed: 'Impossibile caricare i file per questa versione.',
    legend: 'Categorie di file',
    kinds: {
      code: 'Il codice C# della lambda e i file sorgente di supporto',
      resource: 'Risorse servite e migrazioni: pagine, script, stili, immagini e migrazioni del database',
      docs: 'Panoramica del prodotto e scelte progettuali',
      tests: 'Documentazione e script dei test',
      platform: 'Adattatori locali della piattaforma per l’esecuzione autonoma',
      project: 'Punto di ingresso dell’host, file di progetto, Dockerfile e licenza',
    },
    short: {
      code: 'Codice',
      resource: 'Risorse',
      docs: 'Doc',
      tests: 'Test',
      platform: 'Piattaforma',
      project: 'Progetto',
    },
  },

  file: {
    loading: 'Caricamento…',
    failed: 'Impossibile caricare questo file.',
    missing: (path) => `${path} non esiste in questa versione.`,
    binary: 'Impossibile visualizzare il file binario.',
    tooLarge: 'Questo file è troppo grande per essere visualizzato qui.',
    download: 'Scarica',
    raw: 'Raw',
    rawTitle: 'Apri file raw',
    copy: 'Copia',
    copied: 'Copiato',
    lines: (count) => (count === 1 ? '1 riga' : `${count} righe`),
    plain: 'Evidenziazione della sintassi disattivata per i file grandi.',
    line: (line) => `Riga ${line}`,
  },

  docs: {
    pages: 'Pagine',
    product: 'Panoramica',
    decisions: 'Decisioni',
    loading: 'Caricamento…',
    failed: 'Impossibile caricare questa pagina.',
    noneTitle: 'Nessuna documentazione in questa versione',
    none: 'La documentazione si trova in docs/ e spiega cosa fa l’app, a chi è rivolta e le scelte progettuali principali.',
  },

  tests: {
    files: 'Script e dati',
    noneTitle: 'Nessuna nota sui test in questa versione',
    none: 'Le istruzioni per i test si trovano in tests/README.md insieme agli eventuali script di test.',
  },

  changes: {
    title: 'Cronologia delle versioni',
    intro: 'Le versioni salvate sono immutabili. Ogni voce descrive cosa è cambiato in quella versione.',
    agent: 'Creata da un agente',
    online: 'online',
    browse: 'Sfoglia il codice',
    noChange: 'Nessuna nota',
  },
};
