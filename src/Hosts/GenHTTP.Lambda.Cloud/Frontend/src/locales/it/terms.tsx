import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Termini di servizio',
  binding: (english) => (
    <>Questa traduzione è solo informativa. Fa fede la {english('versione inglese')}.</>
  ),
  intro:
    'Questa è una piattaforma gratuita per creare e provare app web su un’infrastruttura condivisa. Per mantenerla aperta e affidabile è necessario che tutti rispettino poche semplici regole.',
  sections: {
    forbiddenTitle: 'Usi vietati',
    forbidden: [
      'Non ospitare malware, pagine di phishing o miner di criptovalute. Non eseguire nulla che attacchi, scansioni, sommerga di richieste o disturbi altri sistemi, molesti altre persone o utilizzi codice, testi, immagini o marchi che non hai il diritto di pubblicare.',
      'Non usare una lambda per raccogliere, salvare o inoltrare dati personali di altre persone. I link pubblici non sono privati e questa piattaforma non è progettata per proteggere dati personali.',
    ],
    actionTitle: 'Applicazione delle regole',
    action:
      'Possiamo mettere offline o eliminare qualsiasi lambda in qualsiasi momento senza preavviso né obbligo di spiegazione. In pratica ciò avviene quando un’app viola queste regole, mette a rischio la stabilità dell’infrastruttura condivisa o riceve una segnalazione di abuso verificata. Possiamo anche bloccare una lambda in modo che resti offline e in sola lettura, e bloccare su tutto il sito per due settimane gli indirizzi IP usati per modificarla.',
    lastingTitle: 'Durata e disponibilità',
    lasting: (hours, days) =>
      `Un deployment resta attivo per circa ${hours} ore in assenza di traffico, e una lambda inutilizzata viene eliminata insieme a tutte le sue versioni circa ${days} giorni dopo l’ultima visita o modifica. Salvare o fare il deploy azzera il contatore. Questa piattaforma non è un servizio di backup: conserva sempre una tua copia del codice a cui tieni.`,
    keyTitle: 'Il link di modifica è la tua chiave di accesso',
    key: 'Chiunque abbia il link di modifica di una lambda può visualizzarla e modificarla; non esistono un account o una password separati. Tratta questo link come una password: se lo condividi pubblicamente, chiunque potrà modificare la tua app, e i link persi non possono essere recuperati.',
    warrantyTitle: 'Nessuna garanzia',
    warranty:
      'Questo servizio è fornito così com’è, senza garanzie di alcun tipo riguardo a continuità operativa, funzionalità o conservazione dei dati. Può essere riavviato, modificato o interrotto in qualsiasi momento. Non affidarti a questo servizio per attività critiche o dati sensibili.',
    reportTitle: 'Segnalazione di abusi',
    report: (mailbox, front) => (
      <>
        Se una lambda ospitata qui viola questi termini, scrivi a {mailbox} indicando il suo indirizzo. Consulta{' '}
        {front('la home page')} per sapere quali dettagli includere.
      </>
    ),
  },
  change: 'Possiamo aggiornare questi termini in qualsiasi momento. Fa fede la versione pubblicata su questa pagina.',
};
