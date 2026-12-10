import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'App per il Suo team',
  headline: 'Descriva lo strumento che serve al Suo team.',
  headlineAccent: 'Un agente IA lo realizza e lo ospita qui.',
  intro:
    'Moduli, calendari di prenotazione o elenchi per il team: descriva ciò che Le serve con parole semplici. In pochi minuti avrà un link da condividere con i colleghi e potrà aggiornare l’app in seguito allo stesso modo, senza scrivere codice.',
  describe: 'Creare un’app',
  own: 'Usare il proprio agente IA',

  examplesTitle: 'Che cosa realizzano i team qui',
  examples: [
    { title: 'Moduli e approvazioni', text: 'Richieste di ferie, acquisti e moduli di feedback con flussi di approvazione chiari.' },
    { title: 'Prenotazioni', text: 'Sale riunioni, scrivanie condivise e calendari per le attrezzature, così tutti vedono ciò che è disponibile.' },
    { title: 'Elenchi e monitoraggi', text: 'Richieste di supporto, inventari e checklist di inserimento con responsabili ben definiti.' },
    { title: 'Pagine per il team', text: 'Orari, manuali e comunicazioni in un unico link che tutti nel team possono aprire.' },
  ],

  stepsTitle: 'Come funziona',
  steps: [
    {
      title: 'Descriva ciò che Le serve',
      text: 'Spieghi che cosa deve fare l’app come farebbe con un collega, oppure scelga una delle idee di partenza sotto il campo di testo.',
    },
    {
      title: 'Condivida il link',
      text: 'In pochi minuti la Sua app è online qui. Condivida il link dell’app con il team e conservi il link di modifica per aggiornarla in seguito.',
    },
    {
      title: 'Aggiorni quando vuole',
      text: 'Torni nella stessa chat per aggiungere funzioni, fare aggiustamenti o chiedere informazioni sull’utilizzo e sui dati inviati. Le versioni precedenti restano salvate, così può sempre tornare indietro.',
    },
  ],

  questionsTitle: 'Da sapere',
  questions: (showcase) => [
    ['Devo saper programmare?', 'No. Descriva che cosa deve fare la Sua app e l’agente si occupa di tutto. Non dovrà mai guardare il codice.'],
    ['Chi può aprire la mia app?', 'Chiunque abbia il link e possa accedere a questo sito. Lo condivida con i colleghi che ne hanno bisogno.'],
    ['Dove vengono salvati i dati inviati?', 'Ogni app conserva le proprie voci direttamente su questa installazione gestita dalla Sua organizzazione.'],
    [
      'Come ritrovo la mia app in seguito?',
      'Questo browser salva le app che crea nella barra laterale della pagina di creazione. Per aprire un’app su un altro dispositivo, usi il Suo link di modifica e lo conservi al sicuro, perché non è recuperabile.',
    ],
    [
      'E se qualcosa smette di funzionare?',
      'Spieghi all’agente che cosa non va nella stessa chat. Se una modifica recente ha causato un problema, può mettere di nuovo online la versione precedente dall’editor dell’app.',
    ],
    ['Posso vedere che cosa hanno realizzato i colleghi?', <>Esplori le app interne condivise nella {showcase('Vetrina')}.</>],
  ],
};
