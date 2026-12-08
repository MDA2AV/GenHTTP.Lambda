import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Vetrina',
  title: 'Nate qui, online adesso',
  intro:
    'App pubbliche condivise da chi le ha create. Ogni voce è online, quindi cliccando su una scheda si apre l’app funzionante. In cima compaiono quelle attive più di recente.',
  counted: (total) => (total === 1 ? '1 lambda' : `${total} lambda`),
  failed: 'Impossibile caricare la vetrina.',
  loadingMore: 'Caricamento…',
  showMore: 'Mostra altre',
  nothingTitle: 'Ancora niente in vetrina',
  nothing: (tab) => (
    <>
      Hai creato qualcosa che vale la pena condividere? Apri l’editor della tua app, vai su {tab('Vetrina')} e
      aggiungi un titolo, una breve descrizione e uno screenshot. Comparirà qui finché resta online.
    </>
  ),
  buildOne: 'Crea un’app',
  yoursTitle: 'Vuoi mettere in vetrina la tua app?',
  yours: (tab) => (
    <>
      Apri l’editor della tua app e vai su {tab('Vetrina')}, oppure chiedi al tuo agente di inserirla. Solo chi ha la
      chiave di modifica può pubblicarla in vetrina, e puoi rimuoverla in qualsiasi momento.
    </>
  ),
  buildSomething: 'Crea un’app',
};

export const card: KitMessages['card'] = {
  noPicture: 'Ancora nessuna immagine',
  title: 'Titolo',
  description: 'Breve descrizione di cosa fa l’app.',
  opens: (title, address) => `${title}, apre ${address} in una nuova scheda`,
};
