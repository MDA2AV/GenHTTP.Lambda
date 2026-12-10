import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Informativa sulla privacy',
  binding: (english) => (
    <>Questa traduzione è solo informativa. Fa fede la {english('versione inglese')} di questa pagina.</>
  ),
  intro:
    'Questa informativa spiega quali dati raccoglie questo sito, come vengono utilizzati, per quanto tempo vengono conservati e chi li riceve. In breve: non ci sono account utente, pubblicità né tracciamento di terze parti. Il server registra le richieste per mantenere attivo il servizio e prevenire abusi, mentre i prompt inviati all’agente di creazione integrato vengono elaborati da Anthropic.',
  sections: {
    whoTitle: 'Titolare del trattamento',
    who: 'La persona indicata di seguito gestisce questo sito ed è responsabile del trattamento dei dati personali ai sensi del Regolamento generale sulla protezione dei dati dell’UE (GDPR). Per qualsiasi domanda sulla privacy, contatta questo indirizzo:',

    requestsTitle: 'Log delle richieste del server',
    requests: [
      'Ogni richiesta a questo sito e alle lambda ospitate viene registrata nel log del server: indirizzo IP di origine, header IP inoltrato (se presente), user agent, URL richiesto, data e ora e stato della risposta. Il server ricava inoltre paese, città e rete dell’indirizzo IP tramite un database locale, senza contattare servizi esterni.',
      'Usiamo questi log per diagnosticare gli errori, gestire i sovraccarichi ed esaminare le segnalazioni di abuso. Gli indirizzi IP vengono utilizzati anche in memoria per applicare i limiti di frequenza alle richieste e alle creazioni di app. Il trattamento di questi dati è necessario per rispondere alle richieste e garantire il funzionamento sicuro del servizio (art. 6, par. 1, lett. f) GDPR).',
      'Gli amministratori possono consultare i log completi delle richieste. Il proprietario di una lambda può vedere soltanto il paese e il browser delle richieste dirette alla propria lambda, mai l’indirizzo IP dei visitatori.',
      'Gli indirizzi IP usati per creare o modificare una lambda tramite il suo link di modifica vengono conservati insieme a quella lambda nel database per 30 giorni dall’ultima modifica effettuata da quell’indirizzo. Se una lambda viola i nostri termini, gli amministratori possono bloccarla e respingere su tutto il sito le richieste provenienti da quegli indirizzi IP per due settimane, trascorse le quali l’indirizzo bloccato viene eliminato. Gli indirizzi delle reti interne del server usati dall’agente di creazione non vengono mai salvati per questo scopo. La base giuridica è il nostro legittimo interesse a mantenere sicuro il servizio (art. 6, par. 1, lett. f) GDPR).',
    ],
    analyticsTitle: 'Statistiche di visita facoltative per i proprietari di lambda',
    analytics: [
      'Il proprietario di una lambda può attivare Analytics per la propria app. Quando è attivo, il server registra conteggi giornalieri aggregati: richieste, visualizzazioni di pagina, percorsi richiesti, domini di provenienza (solo il nome del dominio, non l’URL completo), paesi dei visitatori e categorie di dispositivo, browser e sistema operativo. Nel database del server vengono conservati per un anno solo questi conteggi aggregati; non viene salvato alcun indirizzo IP né altro dato identificativo personale. Il proprietario della lambda può consultarli nell’editor e gli amministratori possono accedervi.',
      'Per contare i visitatori unici giornalieri, l’indirizzo IP e lo user agent vengono trasformati in un hash irreversibile utilizzando un salt casuale generato ogni giorno per ciascuna lambda. Gli hash e i salt esistono solo in memoria e vengono eliminati dopo un giorno. Non viene impostato alcun cookie e nulla viene memorizzato nel browser del visitatore. Se una richiesta dichiara di provenire dai crawler di Google, Bing, OpenAI, Apple o Perplexity, il relativo indirizzo IP viene verificato in memoria confrontandolo con gli intervalli IP pubblicati da questi servizi. Il server aggiorna una volta al giorno un elenco pubblico di crawler e tali intervalli IP senza inviare alcun dato sui visitatori all’esterno. La base giuridica è il legittimo interesse del proprietario a comprendere come viene utilizzata la propria lambda (art. 6, par. 1, lett. f) GDPR).',
    ],

    logsTitle: 'Conservazione dei log',
    logs: 'I log del server si trovano in due buffer a dimensione fissa: nella memoria del server (svuotata a ogni riavvio) e nell’output della console del server (cancellato a ogni aggiornamento). Una volta pieni, le nuove registrazioni sovrascrivono quelle più vecchie, quindi il periodo di conservazione dipende dal traffico del sito. I log non vengono archiviati.',

    contentTitle: 'App e contenuti ospitati',
    content: (days) =>
      `Una lambda è composta dal proprio codice, dai file, dalle impostazioni e dalle note di versione. Questi dati sono conservati sul server per consentire l’esecuzione e la modifica dell’app. Le lambda in sandbox e tutte le relative versioni vengono eliminate circa ${days} giorni dopo l’ultima visita o modifica, oppure immediatamente quando vengono eliminate tramite il link di modifica. Chiunque disponga del link di modifica può visualizzare e modificare la lambda, le app pubblicate in Vetrina sono visibili a tutti e gli amministratori possono esaminare una lambda quando necessario per gestire segnalazioni di abuso o proteggere la piattaforma. La base giuridica è l’esecuzione del servizio richiesto (art. 6, par. 1, lett. b) GDPR).`,

    agentTitle: 'Uso dell’agente di creazione integrato',
    agent: (policy) => (
      <>
        Le richieste che inserisci nella pagina di creazione o nella sezione Modifica dell’editor, insieme ai file
        allegati e alla cronologia recente della conversazione per quell’app, vengono inviate ad Anthropic PBC negli Stati
        Uniti, che fornisce i modelli Claude. Per rispondere alle domande o applicare aggiornamenti, l’agente può anche
        leggere il codice della tua lambda, le note di versione, i log (che non includono gli indirizzi IP dei
        visitatori) e, quando pertinente alla richiesta, le voci e le statistiche dei visitatori. L’agente può inoltre
        effettuare ricerche sul web tramite il servizio di ricerca di Anthropic o recuperare pagine web che hai indicato
        o che ha trovato dal nostro server (così i siti esterni vedono l’IP del nostro server e non il tuo), trasmettendo
        anche tali contenuti ad Anthropic. Il trattamento da parte di Anthropic è disciplinato
        dall’{policy('informativa sulla privacy di Anthropic')}. Gli Stati Uniti non garantiscono un livello di
        protezione dei dati equivalente a quello dell’UE. La tua richiesta viene trasferita perché necessaria per eseguire
        ciò che hai richiesto (art. 6, par. 1, lett. b) e art. 49, par. 1, lett. b) GDPR), quindi ti invitiamo a non
        inserire dati personali sensibili nelle tue richieste.
      </>
    ),
    agentKept:
      'Il server conserva ogni richiesta inviata all’agente di creazione (inclusi i file allegati, le risposte, i passaggi eseguiti e i file generati) per 30 giorni, in modo che la pagina di creazione e l’editor possano mostrare la cronologia e mantenere il contesto. I file caricati ma mai inviati vengono eliminati dopo un’ora e tutti i dati di esecuzione vengono eliminati se l’app viene cancellata. Gli amministratori possono consultare le richieste e gli allegati allo stesso modo dei log del server. Le richieste vengono inoltre registrate per intero nel log del server, mentre estratti troncati e i nomi host dei siti web visitati compaiono nel log del servizio di creazione (entrambi a dimensione fissa). L’agente riassume anche la tua richiesta nelle note di versione. Inoltre, la pagina di creazione salva l’elenco delle tue app, i link di modifica e la cronologia della chat nella memoria locale del browser, accessibile a chiunque utilizzi quel profilo browser. Se colleghi un tuo agente esterno (come Claude o Claude Code), le tue richieste vengono inviate direttamente a quel fornitore e noi riceviamo soltanto il codice e i metadati trasmessi dal tuo agente.',

    lambdasTitle: 'Responsabilità per le lambda ospitate',
    lambdas:
      'Le lambda sono create e gestite dai rispettivi proprietari, non da noi. Ciò che una lambda chiede di inserire ai visitatori e il modo in cui utilizza tali dati rientrano nella responsabilità del proprietario e non sono coperti dalla presente informativa (fatta eccezione per i log delle richieste del server e per le statistiche aggregate facoltative descritte sopra). I nostri termini vietano di usare le lambda per raccogliere dati personali di altre persone; ti preghiamo di segnalare qualsiasi app che lo faccia.',

    mailTitle: 'Richieste via email',
    mail: 'Se ci scrivi via email per segnalare un abuso o porre una domanda, utilizziamo il tuo indirizzo e il tuo messaggio esclusivamente per risponderti e gestire la richiesta, eliminandoli quando non sono più necessari (art. 6, par. 1, lett. f) GDPR).',

    storageTitle: 'Cookie e memoria del browser',
    storage:
      'Questo sito imposta un solo cookie funzionale, lang, che ricorda la lingua scelta per un anno. La memoria locale del browser salva la preferenza del tema, le impostazioni dell’interfaccia, l’elenco delle tue app nella pagina di creazione (inclusi i link di modifica e la cronologia della chat) e (per gli amministratori) il token di amministrazione. Nessuno di questi dati viene utilizzato per il tracciamento o condiviso con terze parti: questo sito non usa strumenti di analisi di terze parti, pubblicità o risorse esterne (inclusi i font). Poiché questa memorizzazione è strettamente necessaria per le funzionalità che richiedi, non è necessario alcun banner di consenso (§ 25, par. 2, n. 2 TDDDG).',

    hostingTitle: 'Ubicazione dei dati',
    hosting:
      'Tutti i dati della piattaforma descritti in questa pagina sono conservati su server gestiti da un fornitore di hosting all’interno dell’Unione europea.',

    rightsTitle: 'I tuoi diritti',
    rights: (mailbox) => (
      <>
        Ai sensi del GDPR, hai il diritto di accedere ai tuoi dati personali, chiederne la rettifica, la cancellazione
        o la limitazione del trattamento, nonché di opporti al trattamento basato sul legittimo interesse (artt. da 15 a
        21 GDPR). Contatta {mailbox}. Poiché non esistono account utente, indica l’indirizzo IP e l’orario
        approssimativo di accesso, oppure l’indirizzo della tua lambda, così da permetterci di individuare i dati
        pertinenti. Non effettuiamo processi decisionali automatizzati che producano effetti giuridici o incidano in modo
        analogo significativamente sulla tua persona (art. 22 GDPR).
      </>
    ),
    complaint:
      'Hai inoltre il diritto di proporre reclamo a un’autorità di controllo per la protezione dei dati nel luogo in cui vivi o in cui operiamo. La nostra autorità di controllo competente è il Commissario statale per la protezione dei dati e la libertà d’informazione del Baden-Württemberg (LfDI Baden-Württemberg).',
  },
  change: 'Aggiorniamo questa informativa ogni volta che il sito cambia. Fa sempre fede la versione attuale pubblicata in questa pagina.',
  updated: 'Ultimo aggiornamento: 30 settembre 2026.',
};
