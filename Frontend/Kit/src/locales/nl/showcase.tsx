import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Showcase',
  title: 'Hier gebouwd, nu live',
  intro:
    'Openbare apps gedeeld door hun makers. Elke app is live, dus als je op een kaart klikt open je de werkende app. De meest recent actieve apps staan bovenaan.',
  counted: (total) => (total === 1 ? '1 lambda' : `${total} lambda's`),
  failed: 'De Showcase kon niet worden geladen.',
  loadingMore: 'Meer laden…',
  showMore: 'Meer tonen',
  nothingTitle: 'Nog niets in de Showcase',
  nothing: (tab) => (
    <>
      Iets gebouwd dat de moeite waard is om te delen? Open de editor van je app, ga naar {tab('Showcase')} en voeg een
      titel, een korte beschrijving en een screenshot toe. Zolang hij online is, verschijnt hij hier.
    </>
  ),
  buildOne: 'App bouwen',
  yoursTitle: 'Wil je jouw app hier tonen?',
  yours: (tab) => (
    <>
      Open de editor van je app en ga naar {tab('Showcase')}, of vraag je agent om hem toe te voegen. Alleen wie de
      editorsleutel heeft kan een vermelding publiceren, en je kunt hem op elk moment weer verwijderen.
    </>
  ),
  buildSomething: 'App maken',
};

export const card: KitMessages['card'] = {
  noPicture: 'Nog geen afbeelding',
  title: 'Titel',
  description: 'Korte beschrijving van wat de app doet.',
  opens: (title, address) => `${title}, opent ${address} in een nieuw tabblad`,
};
