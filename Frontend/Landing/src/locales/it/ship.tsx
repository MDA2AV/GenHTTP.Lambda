import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Collega il tuo agente',
  title: 'Pubblica dall’agente che usi già',
  intro:
    'Collega Claude Code, Codex, Cursor o qualsiasi agente compatibile con MCP a questa installazione. Il tuo agente può creare app, provare modifiche in bozza, fare il deploy degli aggiornamenti e leggere i log; ogni app ottiene il proprio URL e database.',
  stepsTitle: 'Tre passaggi per pubblicare un’app',
  step: (n) => `Passo ${n}`,
  steps: [
    {
      title: 'Collega una volta sola',
      body: 'Aggiungi l’indirizzo del server MCP di questa installazione al tuo agente. Non serve alcuna chiave API: ogni app è protetta dalla propria chiave di modifica.',
    },
    {
      title: 'Chiedigli di creare o pubblicare',
      body: 'Descrivi una nuova app o chiedi al tuo agente di pubblicare un progetto esistente. L’agente scrive il codice, verifica la compilazione e mette online l’app.',
    },
    {
      title: 'Salva il link di modifica',
      body: 'Ricevi un URL pubblico per l’app e un link di modifica privato. Condividi l’URL dell’app con gli utenti e conserva il link di modifica per gli aggiornamenti futuri.',
    },
  ],
  sayLike: 'Poi prova un prompt come',
  asks: ['Crea un guestbook con una pagina di approvazione per i nuovi messaggi.', 'Pubblica qui questa app e mandami il link.'],
  noAgent: 'Non hai un tuo agente? Usa l’agente di creazione',

  questionsTitle: 'Da sapere',
  questions: (create) => [
    [
      'Quali agenti possono collegarsi?',
      'Qualsiasi agente che supporti i server MCP remoti via HTTP, tra cui Claude Code, Claude, Codex, Cursor e VS Code.',
    ],
    [
      'Come aggiorno un’app in seguito?',
      'Passa al tuo agente il link di modifica dell’app per la modifica successiva, oppure aprila nell’editor per vedere versioni, codice, voci e log. Puoi provare le modifiche in una bozza con dati di prova prima di metterle online.',
    ],
    [
      'Posso lavorare su un’app con Git?',
      'Sì. Ogni app è un repository Git: clonalo dall’editor, fai push dei commit su main per creare nuove versioni, oppure fai push di un branch per creare una bozza con la propria anteprima.',
    ],
    [
      'Dove vanno le chiavi API e le password?',
      'Mai nel codice. Il tuo agente dichiara i nomi dei segreti di cui ha bisogno e tu inserisci i valori nell’editor. I valori sono salvati in forma cifrata e non possono mai essere riletti, nemmeno dall’agente.',
    ],
    [
      'Posso scrivere un’app senza un agente?',
      <>Sì. Puoi {create('scrivere il codice da te')} partendo da una delle demo. Ogni app è un handler GenHTTP in C# compilato direttamente su questo server.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Crea un modulo per la richiesta di ferie con una pagina di approvazione per il responsabile.',
        'Pubblica qui questa app e mandami il link.',
      ],
    },
  },
};
