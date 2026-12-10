import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Controlla se il codice C# lato server può effettuare connessioni di rete in uscita (richieste HTTP, socket, SMTP). Poiché le lambda condividono lo stesso server, la connettività in uscita viene abilitata per singola lambda tramite il suo piano o su approvazione del gestore.',

  included: (tier) => `Inclusa in ${tier}`,
  includedText: (tier) => `Le connessioni in uscita sono abilitate automaticamente con il piano ${tier}.`,
  allowed: 'Consentito',
  allowedText: (ago) => <>Approvata dal gestore del sito {ago}. Il codice lato server può connettersi a servizi esterni.</>,
  requested: 'In attesa di approvazione',
  requestedText: (ago) => (
    <>Richiesta inviata {ago}. Il codice che effettua connessioni in uscita verrà compilato non appena il gestore del sito approverà la richiesta.</>
  ),
  declined: 'Rifiutato',
  declinedText: (ago) => <>Rifiutata dal gestore del sito {ago}. Puoi inviare una nuova richiesta descrivendo meglio di cosa ha bisogno la tua app.</>,
  none: 'Non consentito',
  noneText:
    'Le connessioni in uscita lato server sono bloccate: il codice che chiama API esterne, apre socket o invia e-mail non viene compilato. Invia una richiesta qui sotto se questa lambda ha bisogno di accesso in uscita.',
  operatorSaid: 'Nota del gestore',
  purposeSaid: 'Motivo della richiesta',

  connects: 'Il tuo codice effettua connessioni in uscita, non ancora consentite per questa lambda. La compilazione non andrà a buon fine finché non saranno approvate.',
  connectsWaiting: 'Il tuo codice effettua connessioni in uscita e verrà compilato non appena il gestore approverà la tua richiesta.',

  askTitle: 'Richiedi connettività',
  askAgainTitle: 'Richiedi di nuovo',
  editTitle: 'Modifica richiesta',
  purpose: 'A quali servizi si connette e perché?',
  purposeHint: 'Indica le API o gli host esterni e cosa ci fa la tua lambda. Questa descrizione verrà esaminata dal gestore del sito.',
  purposeExample: 'api.open-meteo.com per recuperare le previsioni meteo per la home page',
  send: 'Invia richiesta',
  save: 'Salva',
  cancel: 'Annulla',
  edit: 'Modifica motivo',
  asked: 'Richiesta inviata. Il gestore del sito la esaminerà.',
  askFailed: 'Impossibile inviare la richiesta.',
  withdraw: 'Ritira richiesta',
  withdrawn: 'Richiesta ritirata.',
  giveUp: 'Revoca connettività',
  givenUp: 'Connettività in uscita disabilitata.',
  giveUpTitle: 'Disabilitare la connettività in uscita?',
  giveUpText:
    'Le connessioni in uscita lato server verranno bloccate subito e le funzionalità che ne dipendono smetteranno di funzionare. Potrai richiedere nuovamente l’accesso in seguito.',
  keep: 'Mantieni attiva',
  failed: 'Qualcosa è andato storto.',

  coversTitle: 'API interessate',
  covers: ['HttpClient e WebRequest', 'Socket e client WebSocket', 'E-mail (SmtpClient)', 'Risoluzione DNS e ping', 'Caricamento di XML remoto'],
  notCovered:
    'Le richieste lato browser non hanno limitazioni: il tuo frontend può chiamare API pubbliche direttamente dal browser, e le richieste in ingresso, i webhook e i WebSocket funzionano sempre. Per le API pubbliche che supportano CORS, preferisci le chiamate lato browser.',

  refused: 'Connettività in uscita necessaria',
  refusedText: 'Questo codice si connette a server esterni e richiede l’approvazione del gestore per questa lambda.',
  openConnectivity: 'Richiedi connettività',
};
