import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Creare app con l’AI gratis, con hosting',
  title: 'Crea un’app con l’AI in pochi minuti.',
  titleAccent: 'Tutto il resto è già incluso.',
  intro:
    'Descrivi un’app al nostro agente AI, oppure collega Claude Code, Codex o Cursor. Va online in pochi minuti con hosting gratuito e un link da condividere, con un proprio database, cronologia delle versioni, analytics e dominio personalizzato già integrati.',
  build: 'Crea un’app',
  ownAgent: 'Usa il tuo agente',
  free: 'Gratis da provare, senza registrazione né carta di credito.',
  heroAlt: 'Un circolo di tennis richiede un sito per prenotare i campi e l’agente conferma che è online, con un link per aprirlo e il link di modifica da salvare',
  example: 'Ogni schermata in questa pagina mostra la stessa app di esempio: un sito di prenotazione campi per un circolo di tennis.',
  stats: {
    live: 'In tempo reale su questa istanza',
    note: 'Tutte ospitate su un unico server GenHTTP',
    apps: 'App ospitate',
    appsSub: 'su questa istanza',
    requests: 'Richieste al giorno',
    requestsSub: 'traffico giornaliero tipico',
    memory: 'Memoria in uso',
    memorySub: 'RAM totale del processo',
    cpu: 'Utilizzo CPU',
    cpuSub: 'su tutti i core',
  },

  contents: 'In questa pagina',

  makeTitle: 'Crea e aggiorna in parole semplici',
  makeText: 'Descrivi ciò che ti serve e chiedi modifiche ogni volta che vuoi. Non devi mai scrivere né leggere codice.',

  behindTitle: 'Database, cronologia delle versioni e analytics per ogni app',
  behindText:
    'Tutto ciò che serve per gestire una vera app è già integrato e semplice da usare, anche se non leggi il codice.',

  yoursTitle: 'Pieno controllo quando ti serve',
  yoursText: 'Pensata anche per gli sviluppatori e per chiunque voglia mantenere la piena proprietà della propria app.',

  features: {
    build: {
      name: 'Crea',
      title: 'Descrivila e vai online',
      text: 'Spiega al nostro agente cosa ti serve, oppure usa Claude Code, Codex o Cursor. In pochi minuti la tua app è online al suo link dedicato, senza server, database o account da configurare.',
      points: ['Usa il nostro agente integrato o collega il tuo tramite MCP', 'Ottieni un link da condividere in pochi minuti', 'Gratis per iniziare, senza registrazione'],
      alt: 'La pagina di prenotazione con quattro campi suddivisi per ora e le fasce già prenotate etichettate',
    },
    change: {
      name: 'Modifica',
      title: 'Fai domande e chiedi modifiche',
      text: 'Le tue app restano nel tuo elenco nella pagina di creazione, ciascuna con la propria chat. Chiedi informazioni su visitatori, voci inviate o problemi, oppure descrivi cosa vuoi cambiare. Puoi anche condividere il link di modifica con il tuo agente.',
      points: ['Chiedi informazioni su visitatori, voci ed errori', 'Metti online automaticamente le modifiche funzionanti o provale prima in bozza', 'Il codice resta nascosto finché non decidi di esaminarlo'],
      alt: 'La pagina di creazione con una domanda sulle prenotazioni settimanali dei campi, la risposta dell’agente e una bozza pronta da provare',
    },
    drafts: {
      name: 'Bozze',
      title: 'Prova le modifiche in anteprima prima che qualcuno le veda',
      text: 'Le modifiche più grandi partono in una bozza: un’anteprima separata della tua app che gira su una copia delle tue voci. Puoi fare prove liberamente senza toccare i dati reali, poi metterla online con un clic.',
      points: ['Link di anteprima separato per test e feedback', 'Dati di prova copiati dalle tue voci reali', 'Mettila online quando è pronta, oppure scartala'],
      alt: 'Un’anteprima in bozza della pagina di prenotazione campi con le lezioni dell’allenatore in viola usando dati di prova',
    },
    history: {
      name: 'Cronologia',
      title: 'Ogni modifica salvata, ripristino in un clic',
      text: 'Ogni aggiornamento crea una nuova versione con una nota chiara di ciò che è cambiato. Se qualcosa va storto, torni a una versione precedente con un clic allo stesso link, mantenendo intatte tutte le tue voci.',
      points: ['Riepilogo chiaro di ciò che è stato chiesto e modificato', 'Torna a qualsiasi versione precedente con un clic', 'Le voci restano condivise tra le versioni, così non perdi nulla'],
      alt: 'La cronologia dell’app con le versioni elencate in ordine e la più recente indicata come online',
    },
    about: {
      name: 'Informazioni',
      title: 'Documentazione integrata, sempre aggiornata',
      text: 'A ogni aggiornamento, l’agente annota cosa fa la tua app, chi la usa e perché funziona così. Puoi leggerlo in un linguaggio semplice, e gli aggiornamenti futuri partono da questo contesto invece di andare per tentativi.',
      points: ['Riepilogo in linguaggio semplice di cosa fa l’app', 'Scelte chiave salvate per le modifiche future', 'Note di verifica salvate con ogni versione'],
      alt: 'Vista Informazioni che descrive in linguaggio semplice l’app di prenotazione dei campi, i suoi utenti e le sue funzioni',
    },
    records: {
      name: 'Voci',
      title: 'Database integrato e archiviazione file',
      text: 'Prenotazioni, iscrizioni e punteggi vengono salvati nel database dedicato della tua app e restano al sicuro a ogni aggiornamento. Consulta ogni tabella direttamente nell’editor, accanto ai file salvati dalla tua app.',
      points: ['Un database dedicato per ogni app che ne ha bisogno', 'Consulta le tabelle direttamente nell’editor', 'I file salvati elencati accanto alle tue voci'],
      alt: 'Vista Voci con prenotazioni e soci organizzati tabella per tabella',
    },
    keys: {
      name: 'Chiavi e password',
      title: 'Chiavi e password restano private',
      text: 'Quando la tua app ha bisogno di una password o della chiave di un servizio esterno, l’agente la chiede per nome. Inserisci il valore nell’editor, dove viene cifrato e non viene mai più mostrato. Solo la tua app può leggerlo.',
      points: ['L’agente non vede mai i tuoi valori', 'Salvati in forma cifrata e mai più mostrati', 'Aggiorna o sostituisci i valori in qualsiasi momento'],
      alt: 'Vista Chiavi e password con una password della reception configurata e il suo valore nascosto',
    },
    analytics: {
      name: 'Analytics',
      title: 'Statistiche visite rispettose della privacy, senza cookie',
      text: 'Attiva Analytics per vedere il numero di visitatori, le visualizzazioni di pagina, la provenienza e i tipi di dispositivo. Tutto viene conteggiato sul server, senza cookie né script di tracciamento.',
      points: ['Visitatori, visualizzazioni di pagina e provenienza', 'Nessun cookie e nessun tracciamento personale', 'Disattivato finché non lo attivi'],
      alt: 'Grafico Analytics con il numero giornaliero di visitatori negli ultimi 30 giorni',
    },
    domain: {
      name: 'Dominio',
      title: 'Usa il tuo dominio',
      text: 'Ogni app parte con un link pronto all’uso. Quando è il momento di crescere, spostala sul tuo dominio mantenendo la stessa app, lo stesso editor e le stesse voci. Le visite al vecchio link vengono reindirizzate automaticamente.',
      points: ['Disponibile per le non profit su richiesta e per le aziende previo accordo', 'Mantieni la stessa app, lo stesso editor e le stesse voci', 'I vecchi link reindirizzano automaticamente'],
      alt: 'Indirizzo dell’app che passa da un link su genhttp.run al dominio personalizzato del circolo di tennis',
    },
    code: {
      name: 'Codice e Git',
      title: 'Esplora, clona o esporta il tuo codice quando vuoi',
      text: 'Passa alla vista completa dell’editor per esaminare codice, log e metriche di ogni versione. Clona il repository con Git e fai push degli aggiornamenti, oppure scarica un progetto .NET autonomo da eseguire ovunque.',
      points: ['Confronta i file tra le diverse versioni', 'Flusso Git: i commit su main creano versioni, i branch creano bozze', 'Scarica un progetto autonomo completo di database'],
      alt: 'Vista completa dell’editor con i file e il codice sorgente dell’app',
    },
    publish: {
      name: 'Vetrina e codice sorgente',
      title: 'Metti in vetrina la tua app o condividi il codice',
      text: 'Inserisci la tua app nella Vetrina perché altri possano provarla, oppure pubblica il codice con una licenza open source così chiunque può leggerlo, aggiungere una stella e scaricarlo. Le tue voci, i file e le chiavi non vengono mai inclusi.',
      points: ['In Vetrina con uno screenshot e un riepilogo', 'Pubblica il codice con licenza MIT o un’altra licenza open source', 'Voci, chiavi e dati dei visitatori restano sempre privati'],
      alt: 'Vista del codice pubblicato dell’app di prenotazione dei campi con file, documentazione, versioni e licenza MIT',
    },
  },

  draftBadge: 'Bozza',
  domainOwn: 'Produzione',
  domainSubject: 'Richiesta dominio personalizzato',
  domainAsk: 'Chiedi informazioni su un dominio',
  zoom: 'Ingrandisci',
  close: 'Chiudi',

  closeTitle: 'Provare è gratis.',
  closeAccent: 'Non serve registrarsi.',
  closeBuild: 'Crea un’app',
  closeShip: 'Pubblica la tua app',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda è open source. Usala qui oppure {selfHosting('eseguila in self-hosting sul tuo server')}. Il codice è su{' '}
      {github('GitHub')}.
    </>
  ),
};
