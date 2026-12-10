import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hosting gratuito con database per il vibe coding',
  title: 'Da localhost a un link pubblico',
  intro:
    'Hai creato un’app con Claude Code, Codex o Cursor che gira solo in locale? Collega il tuo agente tramite MCP e digli di fare il deploy dell’app qui. In pochi minuti sarà online a un URL pubblico, con un backend gratuito: un suo database e aggiornamenti in tempo reale per ogni visitatore.',
  facts: ['Gratis', 'Senza registrazione', 'Senza carta di credito', 'Niente da installare'],

  stepsTitle: 'Fai il deploy da Claude Code, Codex o Cursor in tre passi',
  step: (n) => `Passo ${n}`,
  steps: [
    {
      title: 'Collega il tuo agente una sola volta',
      body: 'Aggiungi l’indirizzo del nostro server MCP remoto a Claude Code, Codex, Cursor o a qualsiasi agente compatibile. La configurazione richiede meno di un minuto e si fa una sola volta.',
    },
    {
      title: 'Chiedigli di pubblicare',
      body: 'Di’ al tuo agente di mettere online l’app qui. Adatta l’app, ne fa il deploy e verifica che risponda, senza repository GitHub, pipeline CI o configurazione Docker.',
    },
    {
      title: 'Condividi il link',
      body: 'Ricevi un URL pubblico e un link di modifica privato. Condividi il link pubblico con chi vuoi e conserva il link di modifica per aggiornare l’app in seguito.',
    },
  ],

  togetherTitle: 'Più di un hosting statico: un backend gratuito con database e multiplayer',
  together:
    'Gli hosting statici servono una copia isolata a ogni browser, quindi tutto ciò che viene salvato in localStorage resta su un solo dispositivo. Qui ogni app dispone del proprio database e di aggiornamenti push dal server in tempo reale: le azioni appaiono subito a tutti e i dati restano salvati tra una visita e l’altra.',
  sayLike: 'Poi, nel tuo progetto, prova un prompt come',
  asks: [
    'Pubblica questa app su GenHTTP Lambda e mandami il link.',
    'Rendi condivisi i punteggi migliori così tutti vedono la stessa classifica in tempo reale.',
  ],

  questionsTitle: 'Prima di pubblicare',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'È davvero gratis?',
      <>
        Sì, senza registrazione, carta di credito né periodo di prova. La tua app resta online finché viene usata. Dopo{' '}
        {offline} giorni senza visite o aggiornamenti va offline, e dopo {removed} giorni viene eliminata. Le
        organizzazioni senza scopo di lucro, come progetti open source, associazioni e circoli, possono chiederci di
        mantenere online la propria app in modo permanente, anche senza traffico regolare, e di farla girare su un
        dominio personalizzato che portano e configurano loro.
      </>,
    ],
    [
      'Come pubblico un’app creata con Claude Code, Codex o Cursor?',
      'Aggiungi una sola volta l’indirizzo del server MCP al tuo agente, poi chiedigli di fare il deploy della tua app. L’agente la pubblica, verifica che sia attiva e ti restituisce il link pubblico. Qualsiasi altro agente che supporti i server MCP remoti funziona allo stesso modo.',
    ],
    [
      'Come condivido un’app che gira su localhost?',
      'Non puoi condividere localhost in sé: punta solo al tuo computer e solo mentre l’app è in esecuzione, e un tunnel smette di funzionare appena chiudi il portatile. Pubblicandola qui, l’app gira sui nostri server e il suo link pubblico resta attivo 24 ore su 24.',
    ],
    [
      'Posso condividere un artifact di Claude o una pagina HTML con un link pubblico?',
      'Sì. Aggiungi l’indirizzo del server MCP a Claude come connettore personalizzato, oppure al tuo agente di programmazione, e chiedigli di pubblicare qui la pagina. Chiunque può aprire il link senza account, e la pagina può salvare ciò che i visitatori inviano nel proprio database.',
    ],
    [
      'Esiste un hosting backend gratuito con database?',
      'Sì. Ogni app include un proprio database, spazio per i file e aggiornamenti in tempo reale, senza server, Supabase, Firebase o altri servizi backend da configurare o pagare.',
    ],
    [
      'Posso rendere multiplayer il mio gioco senza gestire un server?',
      'Sì. Poiché ogni app gira con un vero backend sui nostri server, ti basta chiedere al tuo agente di rendere il gioco multiplayer così mosse e punteggi si sincronizzano su tutti i browser aperti.',
    ],
    [
      'La mia app deve avere un framework o una struttura specifica?',
      'No. Della conversione si occupa il tuo agente: pagine frontend, stili e immagini vengono caricati così come sono, mentre eventuale logica server viene adattata per girare su GenHTTP Lambda.',
    ],
    [
      'Come la aggiorno in seguito?',
      'Conserva il link di modifica restituito alla pubblicazione. Passalo al tuo agente per le modifiche successive, oppure aprilo nel browser. Ogni aggiornamento crea una nuova versione allo stesso URL, e puoi tornare indietro in qualsiasi momento.',
    ],
    [
      'Posso fare push delle modifiche con Git?',
      'Sì. Ogni app è anche un repository Git. Copia l’URL per clonare dall’editor, apporta le modifiche in locale e fai push: i commit su main creano nuove versioni, mentre il push di un branch crea una bozza con un proprio URL di anteprima.',
    ],
    [
      'Dove vanno le mie chiavi API?',
      'Mai nel codice. Il tuo agente dichiara il nome della chiave di cui ha bisogno e tu inserisci il valore nell’editor. I valori vengono salvati cifrati e non possono più essere letti né dall’editor né dall’agente.',
    ],
    [
      'Posso esportare il mio codice in seguito?',
      'Sì, il codice è tuo. Scarica in qualsiasi momento dall’editor un progetto autonomo con il suo database, oppure clona l’intera cronologia Git.',
    ],
    [
      'Posso ospitarla invece sul mio server?',
      <>
        Sì. GenHTTP Lambda è open source, e l’edizione Community esegue la stessa piattaforma in un singolo container
        Docker sul tuo server. Consulta {selfHosting('Cloud o self-hosted')} per i dettagli.
      </>,
    ],
    [
      'Chi può vedere la mia app?',
      <>
        Chiunque abbia il link. La tua app non viene elencata pubblicamente a meno che tu non la aggiunga alla{' '}
        {showcase('vetrina')}.
      </>,
    ],
    [
      'Ci sono limiti a ciò che posso pubblicare?',
      <>
        Si applicano le normali regole di sicurezza: niente phishing, malware o contenuti illeciti. I nostri{' '}
        {terms('termini di servizio')} sono brevi e chiari.
      </>,
    ],
  ],
  noAgent: 'Non hai un tuo agente? Creala qui',

};
