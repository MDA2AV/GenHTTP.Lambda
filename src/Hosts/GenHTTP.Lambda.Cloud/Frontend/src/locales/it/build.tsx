import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Creare un sito web con l’AI',
  intro:
    'Descriva il sito web o l’app che desidera: ci occupiamo noi di creazione e hosting. In pochi minuti riceve un link già online da condividere, gratis e senza registrazione.',
  points: [
    {
      title: 'Senza saper programmare',
      text: 'Descriva con parole semplici cosa deve fare il Suo sito. La nostra AI lo crea per Lei, senza nessuna configurazione tecnica.',
    },
    {
      title: 'Hosting gratuito incluso',
      text: 'Il Suo sito funziona sui nostri server, con sicurezza e aggiornamenti gestiti in automatico. Non servono piani di hosting, server né domini.',
    },
    {
      title: 'Online in pochi minuti',
      text: 'Condivida subito il link. Il sito salva ciò che i visitatori inviano, come iscrizioni, voti, messaggi e punteggi, così tutti vedono sempre gli stessi dati aggiornati.',
    },
  ],

  questionsTitle: 'Prima di iniziare',
  questions: (offline, removed) => [
    [
      'L’AI può davvero creare un sito web gratis per me?',
      `Sì. Descriva ciò che desidera: la nostra AI lo crea, lo ospita e Le fornisce un link già online. Non servono registrazione, carta di credito né periodi di prova. Il sito resta online finché viene usato: dopo ${offline} giorni senza visite né modifiche viene messo offline, e dopo ${removed} giorni viene eliminato.`,
    ],
    [
      'Mi servono un hosting, un server o un dominio?',
      'No. Il Suo sito funziona sui nostri server con hosting, sicurezza e aggiornamenti inclusi. Riceve subito un link pronto da condividere, quindi non serve nemmeno acquistare un dominio.',
    ],
    [
      'Posso creare un’app senza saper programmare?',
      'Sì. Non dovrà mai mettere mano al codice. Le basta descrivere cosa deve fare il sito web, l’app o il gioco, e l’AI pensa al resto.',
    ],
    [
      'I visitatori possono inviare iscrizioni, voti o messaggi?',
      'Sì. Il Suo sito salva ciò che le persone inseriscono, così chiunque apra il link vede sempre le stesse iscrizioni, gli stessi voti e gli stessi punteggi.',
    ],
    [
      'Come lo aprono le altre persone?',
      'Basta inviare loro il link. Si apre in qualsiasi browser, da telefono o computer, senza nulla da installare e senza passare da un app store.',
    ],
    [
      'Come posso modificarlo in seguito?',
      'Il Suo sito resta nell’elenco in questa pagina, così può chiedere modifiche o verificare come sta andando direttamente da qui. Per modificarlo da un altro dispositivo, usi il link di modifica. Se una modifica non La convince, può tornare a una versione precedente in qualsiasi momento.',
    ],
  ],

};
