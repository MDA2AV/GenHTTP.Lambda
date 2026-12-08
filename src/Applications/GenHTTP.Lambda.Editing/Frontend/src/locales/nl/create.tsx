import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Lambda aanmaken',
  whatTitle: 'Kies een startpunt',
  whatText:
    'Begin met een werkend template dat je kunt aanpassen, of start met een lege lambda.',
  seeIt: 'Live demo',
  startFrom: 'Template gebruiken',
  starters: {
    'demo-crud': {
      title: 'Lijsten & items',
      description: 'Een app met database waarin bezoekers items zoals taken, notities of voorraad kunnen toevoegen, bewerken en afvinken.',
    },
    'demo-registration': {
      title: 'Registratie & inloggen',
      description: 'Accountregistratie, inloggen en afgeschermde pagina’s die alleen zichtbaar zijn voor ingelogde gebruikers.',
    },
    'demo-game': {
      title: 'Multiplayergame',
      description: 'Realtime multiplayer in de browser, met live gedeelde spelstatus tussen spelers.',
    },
    'demo-files': {
      title: 'Bestanden & afbeeldingen delen',
      description: 'Upload afbeeldingen of documenten naar de workspace en deel ze met bezoekers.',
    },
    'demo-live': {
      title: 'Live updates',
      description: 'Pagina’s die automatisch realtime worden bijgewerkt zodra data verandert, zoals peilingen, scores of dashboards.',
    },
    empty: {
      title: 'Lege lambda',
      description: 'Begin met een leeg project en bouw helemaal zelf wat je wilt.',
    },
  },

  addressTitle: 'Kies een adres',
  fromDemo: (title) => (
    <>{title}: je lambda begint als een bewerkbare kopie van deze demo.</>
  ),
  fromNothing: 'Je lambda begint leeg, klaar voor je eigen code.',
  pickAgain: 'Ander template kiezen',
  publicKey: 'Publieke sleutel',
  free: (key) => `‘${key}’ is beschikbaar.`,
  keyHint: 'Minstens 3 tekens met kleine letters, cijfers en streepjes. Laat leeg voor een automatisch gegenereerde sleutel.',
  accept: 'Ik ga akkoord met de gebruiksvoorwaarden',
  fullTerms: 'Lees de volledige gebruiksvoorwaarden',
  back: 'Terug',
  creating: 'Aanmaken…',
  submit: 'Lambda aanmaken',
  keepLink: 'Op de volgende pagina zie je je editorlink. Bewaar die goed, want het is de enige manier om weer binnen te komen.',
  failed: 'De lambda kon niet worden aangemaakt.',
  termsShort:
    'Lambda’s draaien op gedeelde infrastructuur. Door er een aan te maken ga je ermee akkoord geen malware, phishingpagina’s, cryptominers of iets dat andere systemen aanvalt, scant of verstoort te hosten, en geen content te publiceren waarvoor je geen rechten hebt. Iedereen met de editorlink kan je lambda bewerken, dus behandel die als een wachtwoord. Lambda’s in de sandbox blijven online zolang ze actief zijn; ongebruikte apps gaan na een maand offline en worden twee maanden later verwijderd. Gehoste apps kunnen op elk moment worden verwijderd.',
};
