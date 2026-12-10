import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Showcase',
  title: 'Hier gebaut, jetzt live',
  intro:
    'Öffentliche Apps, von ihren Erstellern geteilt. Jeder Eintrag ist live – ein Klick auf eine Karte öffnet die laufende App. Zuletzt aktive Apps stehen zuerst.',
  counted: (total) => (total === 1 ? '1 Lambda' : `${total} Lambdas`),
  failed: 'Der Showcase konnte nicht geladen werden.',
  loadingMore: 'Lädt weitere …',
  showMore: 'Mehr anzeigen',
  nothingTitle: 'Noch nichts im Showcase',
  nothing: (tab) => (
    <>
      Haben Sie etwas gebaut, das Sie teilen möchten? Öffnen Sie den Editor Ihrer App, gehen Sie zu {tab('Showcase')} und
      fügen Sie einen Titel, eine kurze Beschreibung und einen Screenshot hinzu. Solange die App online ist, erscheint sie
      hier.
    </>
  ),
  buildOne: 'App bauen',
  yoursTitle: 'Ihre App im Showcase zeigen?',
  yours: (tab) => (
    <>
      Öffnen Sie den Editor Ihrer App und gehen Sie zu {tab('Showcase')}, oder bitten Sie Ihren Agenten, sie
      einzutragen. Nur wer den Editor-Schlüssel hat, kann einen Eintrag veröffentlichen – und Sie können ihn jederzeit
      wieder entfernen.
    </>
  ),
  buildSomething: 'App erstellen',
};

export const card: KitMessages['card'] = {
  noPicture: 'Noch kein Bild',
  title: 'Titel',
  description: 'Kurze Beschreibung, was die App kann.',
  opens: (title, address) => `${title}, öffnet ${address} in einem neuen Tab`,
};
