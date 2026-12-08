import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Rilevato direttamente dalla piattaforma senza cookie, senza codice aggiuntivo nella tua app e senza bisogno di banner per il consenso.',
  loading: 'Caricamento delle statistiche dei visitatori…',
  loadFailed: 'Impossibile caricare le statistiche dei visitatori.',

  offTitle: 'Scopri chi visita la tua app',
  offText:
    'Monitora i visitatori giornalieri, le pagine più viste, i siti di provenienza, i paesi e i dispositivi dal momento in cui attivi Analytics.',
  offPrivate: 'Niente cookie e nessun banner per il consenso',
  offAddresses: 'Nessun indirizzo IP salvato, solo i totali giornalieri',
  offKept: (days, tier) =>
    days >= 365
      ? 'Storico completo di 12 mesi salvato e visibile'
      : tier
        ? `Dati conservati per 12 mesi: vedi gli ultimi ${days} giorni, oppure l’intero anno con ${tier}`
        : `Dati conservati per 12 mesi, con gli ultimi ${days} giorni visibili`,
  switchOn: 'Attiva Analytics',
  switchedOn: 'Analytics attivato. Le prime visite compariranno entro pochi minuti.',
  switchOnFailed: 'Impossibile attivare Analytics.',
  demo: 'Analytics non registra le visite per le demo. Crea una copia tutta tua per monitorare i visitatori.',

  range: 'Intervallo di tempo',
  days: (days) => (days >= 365 ? '12 mesi' : `${days} giorni`),
  premiumRange: (tier) => `${tier} sblocca fino a 12 mesi`,

  visitors: 'Visitatori',
  visitorsHint: 'Persone uniche che hanno aperto una pagina, contate una volta al giorno. Motori di ricerca e bot sono esclusi.',
  views: 'Visualizzazioni di pagina',
  viewsHint: 'Numero totale di volte in cui una pagina è stata aperta.',
  bots: 'Includi i bot',
  botsHint: 'Includi le visualizzazioni di pagina da motori di ricerca, crawler IA e strumenti automatici. I visitatori unici contano sempre e solo persone.',
  withBots: 'bot inclusi',
  hits: 'Richieste',
  hitsHint: 'Tutte le richieste gestite dalla tua app, incluse pagine, immagini e script.',
  versus: (days) => `rispetto ai ${days} giorni precedenti`,
  noChange: 'nessuna variazione',
  inDays: (days) => (days >= 365 ? 'negli ultimi 12 mesi' : `negli ultimi ${days} giorni`),

  perDay: {
    visitors: 'Visitatori al giorno',
    views: 'Visualizzazioni di pagina al giorno',
    hits: 'Richieste al giorno',
  },
  perWeek: {
    visitors: 'Visitatori a settimana',
    views: 'Visualizzazioni di pagina a settimana',
    hits: 'Richieste a settimana',
  },
  showValues: 'Mostra tabella',
  showChart: 'Mostra grafico',
  day: 'Giorno',
  week: 'Settimana del',

  nobody: 'Nessuna visita registrata in questo periodo.',
  nobodyYet: 'Nessuna visita registrata dall’attivazione di Analytics. Le nuove visite compaiono entro pochi minuti.',

  pages: 'Pagine',
  pagesHint: 'Le pagine più visitate della tua app.',
  pagesHintBots: 'Le pagine più visitate (inclusi i bot).',
  requested: 'Più richieste',
  requestedHint: 'I percorsi più richiesti gestiti dalla tua app.',
  sources: 'Siti di provenienza',
  sourcesHint: 'I siti web che hanno inviato visitatori alla tua app. I motori di ricerca segnalano solo il proprio dominio, non i termini cercati.',
  direct: 'Accesso diretto, segnalibro o app',
  countries: 'Paesi',
  countriesHint: 'Paese approssimativo in base alla registrazione della rete.',
  unknownCountry: 'Sconosciuto',
  devices: 'Dispositivi',
  device: {
    desktop: 'Desktop',
    mobile: 'Telefono',
    tablet: 'Tablet',
    bot: 'Bot',
    other: 'Altro',
  },
  browsers: 'Browser',
  systems: 'Sistemi operativi',
  crawlers: 'Motori di ricerca, IA e bot',
  crawlersHint: 'Strumenti automatici che hanno visitato la tua app. Google, Bing, OpenAI, Apple e Perplexity vengono indicati per nome solo quando verificati tramite gli intervalli IP che pubblicano.',
  noCrawlers: 'Nessun motore di ricerca, crawler IA o bot ha visitato l’app in questo periodo.',
  confirmed: (name) => `Verificato tramite gli intervalli IP pubblicati da ${name} per i suoi crawler`,
  crawlerKinds: {
    'search-engine': 'Motori di ricerca',
    'ai-crawler': 'Crawler IA',
    'social-preview': 'Anteprime di link in chat e social',
    advertising: 'Pubblicità',
    seo: 'Strumenti SEO',
    monitoring: 'Monitoraggio uptime',
    'feed-reader': 'Lettori di feed',
    archiver: 'Archivi web',
    academic: 'Crawler per la ricerca',
    scanner: 'Scanner di sicurezza',
    'browser-automation': 'Browser automatizzati',
    'http-library': 'Script e librerie',
    other: 'Altri bot',
    unconfirmed: 'Crawler dichiarato ma non verificato',
  },
  other: 'Altro',
  showAll: (count) => `Mostra tutti (${count})`,
  showFewer: 'Mostra meno',
  share: (part, whole) => `${part} su ${whole}`,
  none: 'Ancora nessun dato.',

  moreKept: (since, tier) => `Dati registrati dal ${since}. ${tier} sblocca lo storico completo fino a 12 mesi.`,
  premiumAsk: (tier) => `Chiedi di ${tier}`,
  premiumSubject: (tier) => `Richiesta per il piano ${tier}`,
  premiumBody: (address) => `Salve,\n\nvorrei sbloccare lo storico completo delle statistiche per la mia app: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1
      ? 'I conteggi sono raggruppati per giorno UTC e aggiornati ogni minuto.'
      : `I conteggi sono raggruppati per giorno UTC e aggiornati ogni ${minutes} minuti.`,
  updated: (time) => `Ultimo aggiornamento alle ${time}.`,
  since: (date) => `Registrazione attiva dal ${date}.`,

  switchOff: 'Disattiva Analytics',
  switchOffTitle: 'Disattivare Analytics?',
  switchOffText: 'Il rilevamento si interrompe subito e tutte le statistiche registrate vengono eliminate in modo definitivo. L’operazione non può essere annullata.',
  keep: 'Mantieni attivo',
  switchOffConfirm: 'Disattiva ed elimina',
  switchedOff: 'Analytics disattivato e statistiche registrate eliminate.',
  switchOffFailed: 'Impossibile disattivare Analytics.',
};
