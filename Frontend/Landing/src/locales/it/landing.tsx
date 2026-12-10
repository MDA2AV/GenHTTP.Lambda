import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community edition',
  headline: 'La piattaforma su cui i tuoi agenti creano app.',
  headlineAccent: 'Open source, sul tuo server.',
  intro:
    'Descrivi un’app all’agente di creazione integrato oppure collega Claude Code, Codex o Cursor tramite MCP. Ogni app è un handler GenHTTP in C# compilato su questo server e online in pochi secondi, con il proprio database, segreti, versioni e repository Git.',
  describe: 'Crea un’app',
  connect: 'Collega il tuo agente',
  write: 'Scrivi tu il codice',

  featuresTitle: 'Incluso in ogni app',
  features: [
    { title: 'URL dedicato', text: 'Ogni app ottiene un proprio URL su questo server basato sulla sua chiave pubblica e può usare un dominio personalizzato una volta passata in produzione.' },
    { title: 'Database', text: 'Un database SQLite o PostgreSQL isolato, con migrazioni dello schema e supporto per Entity Framework Core.' },
    { title: 'File del workspace', text: 'Una directory dedicata ai file creati dall’app, come upload, esportazioni e allegati.' },
    { title: 'Segreti', text: 'Cifrati sul server. Gli agenti richiedono le chiavi per nome, tu inserisci i valori e non sono più leggibili da nessuno.' },
    { title: 'Bozze e versioni', text: 'Prova le modifiche in una bozza con dati di prova copiati prima di metterle online. Le versioni precedenti restano disponibili per tornare indietro con un clic.' },
    { title: 'Accesso Git', text: 'Ogni app è un repository Git. Clonalo, fai push su main per salvare una versione (aggiungi -o deploy per metterla online) oppure fai push di un branch per creare una bozza.' },
    { title: 'Analytics', text: 'Conteggio lato server di visualizzazioni di pagina, referrer e paesi dei visitatori senza cookie, una volta attivato.' },
    { title: 'Codice esportabile', text: 'Scarica qualsiasi app come progetto .NET autonomo da eseguire ovunque, oppure pubblica il codice sorgente.' },
  ],

  runsTitle: 'Come funziona',
  runs: [
    { title: 'Processo unico', text: 'Server, editor, API e app ospitate girano in un unico processo e salvano tutto in una sola directory dati. L’agente di creazione opzionale gira al suo fianco.' },
    {
      title: 'Routing per percorso o sottodominio',
      text: 'Le app girano sotto /lambda/ all’indirizzo di questa installazione, oppure su sottodomini dedicati quando è configurato un dominio di hosting.',
    },
    {
      title: 'Modello di codice attendibile',
      text: 'Le app vengono compilate direttamente nel processo del server. I controlli statici bloccano i pattern non sicuri più comuni, ma non è una sandbox: esegui solo codice di cui ti fidi.',
    },
    { title: 'Open source', text: 'Rilasciato con licenza MIT: esaminalo, modificalo ed eseguilo ovunque.' },
  ],
  repository: 'Vedi il sorgente su GitHub',

  aroundTitle: 'Esplora questa installazione',
  around: {
    demos: { title: 'Parti da una demo', text: 'Template funzionanti, tra cui un’API su database, un flusso di login, aggiornamenti in tempo reale e un gioco da copiare e personalizzare.' },
    showcase: { title: 'Vetrina', text: 'App online che i proprietari hanno scelto di mostrare qui.' },
    api: { title: 'API REST', text: 'API HTTP completa corrispondente agli strumenti MCP, documentata con OpenAPI.' },
    sources: { title: 'Sorgenti pubblicati', text: 'App di cui i proprietari hanno pubblicato il codice sorgente da consultare e scaricare.' },
    admin: { title: 'Amministrazione', text: 'Gestisci app, limiti, blocchi e log del server con il tuo token di amministrazione.' },
    reference: { title: 'Riferimento', text: 'Documentazione su configurazione, route e operazioni su GitHub.' },
  },
};
