import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Self-hosting',

  eyebrow: 'Open source · cloud o self-hosted',
  title: 'Usala qui,',
  titleAccent: 'oppure in self-hosting',
  intro:
    'GenHTTP Lambda è una piattaforma open source per creare app con l’IA, rilasciata con licenza MIT. Puoi usare la piattaforma ospitata su genhttp.dev oppure eseguire l’edizione Community sul tuo server come singolo container Docker. Entrambe eseguono esattamente le stesse app: scegli tu dove risiedono e chi gestisce il server.',

  cloud: {
    kicker: 'Cloud',
    name: 'genhttp.dev',
    summary: 'Apri il sito e inizia a creare. Hosting, aggiornamenti e manutenzione del server li gestiamo noi.',
    points: ['Niente da installare o mantenere', 'Le app girano su un indirizzo genhttp.run', 'Agente di creazione integrato incluso'],
    action: 'Crea un’app',
  },
  community: {
    kicker: 'Self-hosted',
    name: 'Edizione Community',
    summary: 'Esegui un container Docker sul tuo server. Hosting, aggiornamenti e limiti li gestisci tu.',
    points: ['Un solo container e un volume, nessun server di database separato', 'Le app girano sul tuo indirizzo o dominio', 'Agente di creazione opzionale come container di supporto'],
    action: 'Eseguila in self-hosting',
  },

  sameTitle: 'Incluso in entrambe le edizioni',
  sameText: 'L’edizione Community offre tutte le funzionalità complete. Ogni app ha le stesse capacità in entrambe le edizioni:',
  same: [
    'Agente di creazione integrato',
    'Collega il tuo agente tramite MCP',
    'API REST completa',
    'Vista semplice e vista completa dell’editor',
    'Bozze con dati di prova',
    'Cronologia delle versioni e ripristino',
    'Voci, file, chiavi e password',
    'Analytics senza cookie',
    'Domini personalizzati',
    'Accesso Git e download dei progetti',
    'Vetrina e pubblicazione open source',
  ],

  differTitle: 'Le differenze',
  aspect: 'Aspetto',
  rows: (offline) => [
    ['Dove girano le app', 'Sui nostri server', 'Sul tuo server, in un container con un volume'],
    ['Per iniziare', 'Apri la pagina di creazione, senza account', 'Avvia l’immagine Docker e apri il suo URL'],
    ['Manutenzione del server', 'Gestita da noi', 'Gestita da te'],
    ['Costo', 'Gratis per provare; produzione per non profit su richiesta e per aziende previo accordo', 'Software gratuito; paghi solo il tuo server'],
    ['URL delle app', 'Sottodominio su genhttp.run', 'Percorso sotto il tuo URL, o sottodomini sul tuo dominio'],
    ['Dominio personalizzato', 'Disponibile per le app in produzione (registri tu il dominio)', 'Disponibile per qualsiasi app spostata in produzione'],
    ['App inattive', `Messe offline dopo ${offline} giorni senza visite o modifiche (escluse le app in produzione)`, 'Configurato da te'],
    ['Limiti e regole', 'Stabiliti da noi secondo i nostri termini di servizio', 'Stabiliti da te nel pannello di amministrazione'],
    ['Agente di creazione', 'Incluso, con una quota giornaliera di richieste', 'Facoltativo, con il tuo abbonamento Claude o la tua chiave API'],
    ['Report di utilizzo', 'Nessuno', 'Riepilogo anonimo giornaliero (versione, ambiente, impostazioni e conteggi aggregati, mai contenuti delle app o dati personali). Disattivabile.'],
  ],

  moveTitle: 'Passare da un’edizione all’altra',
  move:
    'In entrambe le edizioni girano le stesse app. Sposta un’app con Git creando un’app di destinazione e facendo push dei file, oppure scarica un progetto .NET autonomo con il database SQLite incluso.',

  pickTitle: 'Quale opzione fa al caso tuo',
  pickCloud: {
    title: 'Scegli genhttp.dev per',
    points: [
      'Mettere online un’app velocemente senza gestire un server',
      'Condividere app pubbliche con utenti ovunque si trovino',
      'Affidare a noi hosting, sicurezza e aggiornamenti',
    ],
  },
  pickCommunity: {
    title: 'Scegli l’edizione Community per',
    points: [
      'Tenere app e voci sulla tua infrastruttura',
      'Creare strumenti interni per il tuo team o la tua rete privata',
      'Avere il pieno controllo su limiti, regole e conservazione',
    ],
  },

  startTitle: 'Per iniziare',
  startCloud: {
    title: 'Su genhttp.dev',
    text: 'Descrivi un’app nella pagina di creazione oppure collega il tuo agente di programmazione. Non serve alcun account.',
  },
  startCommunity: {
    title: 'Sul tuo server',
    text: 'Avvia il container con un solo comando, apri il suo indirizzo e collega il tuo agente. Tutti i dettagli di configurazione sono nel README.',
  },
  connect: 'Collega il tuo agente',
  readme: 'Leggi il README',
  dockerHub: 'Vedi su Docker Hub',

  sourceTitle: 'Open source',
  source: (github) => (
    <>
      GenHTTP Lambda è rilasciata con licenza MIT. Codice sorgente, issue e release sono su {github('GitHub')}.
    </>
  ),
};
