import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Laden…',
  loadFailed: 'De status van open source kon niet worden geladen.',
  hint: (tool) => (
    <>
      Door te publiceren wordt elke versie van de code van deze lambda openbaar leesbaar, te waarderen met een ster en te
      downloaden onder de gekozen licentie. Gegevens die tijdens het uitvoeren worden opgeslagen, worden nooit meegenomen.
      Alleen iemand met de editorsleutel (of een agent met {tool}) kan de lambda publiceren of weer intrekken.
    </>
  ),
  hintSimple:
    'Als je de code publiceert, kan iedereen bekijken hoe je app is opgebouwd en hem hergebruiken onder de licentie die je kiest. De gegevens van je app blijven privé en je kunt de publicatie op elk moment intrekken.',
  open: 'Broncodepagina openen',
  switch: 'Broncode publiceren',
  publishedNow: (license) => `Gepubliceerd onder ${license}. Iedereen kan de code bekijken en downloaden.`,
  off: 'Privé. Niemand kan de code zien totdat je hem publiceert.',
  keptStars: (stars) =>
    stars === 1
      ? 'Je 1 ster blijft bewaard als je later opnieuw publiceert.'
      : `Je ${stars} sterren blijven bewaard als je later opnieuw publiceert.`,
  published: 'Gepubliceerd. De broncode is nu openbaar.',
  saved: 'Opgeslagen.',
  saveFailed: 'De broncode kon niet worden gepubliceerd.',
  withdrawn: 'Publicatie ingetrokken. De openbare broncodepagina is verwijderd.',
  withdrawFailed: 'De publicatie van de broncode kon niet worden ingetrokken.',
  whatTitle: 'Wat er gepubliceerd wordt',
  what: [
    'De code van je app, inclusief alle eerdere standen',
    'Pagina’s, stijlen en afbeeldingen die je app toont',
    'Beschrijving van de app en testnotities',
    'De korte toelichting bij elke wijziging',
  ],
  neverTitle: 'Wat privé blijft',
  never: [
    'Items, opgeslagen bestanden en sleutels en wachtwoorden',
    'Je oorspronkelijke chatprompts',
    'Bezoekersstatistieken en activiteitenlogs',
    'Je editorlink',
  ],
  careful:
    'Alle code wordt openbaar, inclusief eerdere standen. Zet wachtwoorden of API-sleutels nooit rechtstreeks in de code, maar bewaar ze bij sleutels en wachtwoorden zodat ze privé blijven.',
  licenseLabel: 'Licentie',
  licenseHint:
    'Bepaalt hoe anderen je code mogen gebruiken. MIT is de meest gekozen optie en staat hergebruik toe bij naamsvermelding.',
  readLicense: 'Licentietekst lezen',
  authorLabel: 'Auteursnaam',
  optional: 'optioneel',
  authorPlaceholder: (key) => `De auteurs van ${key}`,
  authorHint:
    'Je naam of organisatie, getoond op de broncodepagina en in het licentiebestand. Laat je dit leeg, dan worden standaard de auteurs van de app vermeld.',
  publish: 'Publiceren',
  save: 'Wijzigingen opslaan',
  allSaved: 'Alle wijzigingen opgeslagen.',
  takeDown: 'Publicatie intrekken',
  confirm: 'Publicatie van broncode intrekken?',
  confirmText:
    'De openbare broncodepagina en downloads worden direct verwijderd. Wie de code al heeft gedownload, mag deze blijven gebruiken onder de bijbehorende licentie. Bestaande sterren blijven bewaard als je later opnieuw publiceert.',
  keep: 'Gepubliceerd houden',
  stars: (count) => (count === 1 ? '1 ster' : `${count} sterren`),
  sidebar: 'Broncode',
};
