import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Crea una lambda',
  whatTitle: 'Scegli un punto di partenza',
  whatText:
    'Parti da un template funzionante da personalizzare, oppure inizia da una lambda vuota.',
  seeIt: 'Demo live',
  startFrom: 'Usa template',
  starters: {
    'demo-crud': {
      title: 'Liste e voci',
      description: 'Un’app con database in cui i visitatori possono aggiungere, modificare e spuntare elementi come attività, note o inventari.',
    },
    'demo-registration': {
      title: 'Registrazione e accesso',
      description: 'Registrazione account, accesso e pagine protette visibili solo agli utenti autenticati.',
    },
    'demo-game': {
      title: 'Gioco multiplayer',
      description: 'Multiplayer in tempo reale nel browser con stato condiviso in diretta tra i giocatori.',
    },
    'demo-files': {
      title: 'Condivisione di file e immagini',
      description: 'Carica immagini o documenti nel workspace e condividili con i visitatori.',
    },
    'demo-live': {
      title: 'Aggiornamenti in tempo reale',
      description: 'Pagine che si aggiornano automaticamente in tempo reale quando i dati cambiano, come sondaggi, punteggi o dashboard.',
    },
    empty: {
      title: 'Lambda vuota',
      description: 'Parti da un progetto vuoto e costruisci da zero ciò che vuoi.',
    },
  },

  addressTitle: 'Scegli un indirizzo',
  fromDemo: (title) => <>{title}: la tua lambda parte come copia modificabile di questa demo.</>,
  fromNothing: 'La tua lambda parte vuota, pronta per il tuo codice.',
  pickAgain: 'Scegli un altro template',
  publicKey: 'Chiave pubblica',
  free: (key) => `«${key}» è disponibile.`,
  keyHint: 'Almeno 3 caratteri tra lettere minuscole, numeri e trattini. Lascia vuoto per generare una chiave automaticamente.',
  accept: 'Accetto i termini di servizio',
  fullTerms: 'Leggi i termini di servizio completi',
  back: 'Indietro',
  creating: 'Creazione…',
  submit: 'Crea lambda',
  keepLink: 'La pagina successiva mostra il tuo link di modifica. Conservalo al sicuro: è l’unico modo per rientrare.',
  failed: 'Impossibile creare la lambda.',
  termsShort:
    'Le lambda girano su un’infrastruttura condivisa. Creandone una, accetti di non ospitare malware, pagine di phishing, crypto miner o qualsiasi cosa che attacchi, scansioni o comprometta altri sistemi, e di non pubblicare contenuti che non hai il diritto di utilizzare. Chiunque abbia il link di modifica può modificare la tua lambda: trattalo come una password. Le lambda in sandbox restano online finché sono attive; le app inutilizzate vengono messe offline dopo un mese e rimosse due mesi dopo. Le app ospitate possono essere rimosse in qualsiasi momento.',
};
