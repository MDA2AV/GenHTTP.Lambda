import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Descriva l’app che desidera…',
  password: 'Password',
  unlimited:
    'Questa opzione richiede la password del sito e utilizza limiti estesi di tempo e passaggi.',
  ideas: [
    'Una pagina di iscrizione agli eventi per la nostra associazione',
    'Una lista per la cena condivisa, così nessuno porta lo stesso piatto',
    'Un libro degli ospiti per il nostro matrimonio',
    'Un sondaggio in tempo reale dove tutti votano e vedono i risultati',
    'Una classifica per la nostra serata quiz settimanale',
    'Una pagina di compleanno dove gli amici possono lasciare i loro auguri',
  ],
  ahead: (waiting) =>
    waiting === 1 ? '1 app prima della Sua. Poi tocca a Lei.' : `${waiting} app prima della Sua.`,
  starting: 'Avvio…',
  online: 'La Sua app è online',
  notOnline: 'La Sua app è stata creata, ma non è ancora online.',
  open: 'Apri l’app',
  steps: {
    guide: 'Preparazione',
    examples: 'Consultazione degli esempi',
    create: 'Creazione di un indirizzo',
    write: 'Creazione della Sua app',
    improve: 'Perfezionamento della Sua app',
    check: 'Verifica di eventuali problemi',
    online: 'Pubblicazione online',
    trying: 'Prova dell’app',
    looking: 'Revisione della Sua app',
    forRecords: 'Preparazione delle voci',
    forKeys: 'Preparazione di chiavi e password',
    forFiles: 'Preparazione dello spazio per i file',
    records: 'Controllo delle voci',
    keys: 'Verifica delle chiavi e password necessarie',
    addFile: 'Aggiunta di un file',
    removeFile: 'Rimozione di un file',
    files: 'Controllo dei file salvati',
    services: 'Richiesta di accesso a servizi esterni',
    site: (site) => `Lettura di ${site}`,
    search: 'Ricerca sul web',
    attachment: 'Lettura del file allegato',
    showcase: 'Aggiunta alla Vetrina',
    file: 'Creazione di un file per Lei',
  },
  further: 'Il suo link di modifica',
  keep:
    'Salvi questo link in un posto sicuro. È l’unico modo per modificare la Sua app da un altro dispositivo e, se va perso, non può essere recuperato.',
  copyLink: 'Copia il link di modifica',
  lifetime: (offline, removed) =>
    `La Sua app resta online finché viene usata. Dopo ${offline} giorni senza visite né modifiche va offline e dopo ${removed} giorni viene eliminata. Può rimetterla online qui o nell’editor.`,

  failedToStart: 'Impossibile avviare la creazione. Riprovi.',
  noAnswer: 'L’agente ha terminato senza fornire una risposta.',
  failed: 'Qualcosa è andato storto durante la creazione della Sua app.',
  profiles: {
    enterprise: {
      placeholder: 'Descriva lo strumento che serve al Suo team…',
      ideas: [
        'Un modulo di richiesta ferie con approvazione del responsabile',
        'Un calendario per prenotare le nostre sale riunioni',
        'Una checklist di inserimento per i nuovi colleghi',
        'Un inventario delle attrezzature per sapere chi ha ogni elemento',
        'Un registro delle richieste di assistenza aperte con i relativi responsabili',
        'Un modulo di feedback per i nostri corsi di formazione',
      ],
    },
  },
};
