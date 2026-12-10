import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Gebruiksvoorwaarden',
  binding: (english) => (
    <>Deze vertaling is alleen ter informatie. Juridisch geldt de {english('Engelse versie')}.</>
  ),
  intro:
    'Dit is een gratis platform om webapps te bouwen en uit te proberen op gedeelde infrastructuur. Om het open en betrouwbaar te houden, moet iedereen zich aan een paar duidelijke regels houden.',
  sections: {
    forbiddenTitle: 'Verboden gebruik',
    forbidden: [
      'Host geen malware, phishingpagina’s of cryptominers. Draai niets wat andere systemen aanvalt, scant, overbelast of verstoort, mensen lastigvalt, of gebruikmaakt van code, teksten, afbeeldingen of merken die je niet mag publiceren.',
      'Gebruik een lambda niet om persoonsgegevens van anderen te verzamelen, op te slaan of door te sturen. Openbare links zijn niet privé, en dit platform is niet ontworpen om persoonsgegevens te beschermen.',
    ],
    actionTitle: 'Handhaving',
    action:
      'We kunnen elke lambda op elk moment en zonder voorafgaande melding of uitleg offline halen of verwijderen. In de praktijk gebeurt dit wanneer een app deze regels overtreedt, de stabiliteit van de gedeelde infrastructuur bedreigt of na een gegronde melding van misbruik. We kunnen een lambda ook blokkeren zodat deze offline en alleen-lezen blijft, en de IP-adressen waarmee deze is aangepast twee weken lang op de hele site blokkeren.',
    lastingTitle: 'Bewaartermijn en beschikbaarheid',
    lasting: (hours, days) =>
      `Een deployment blijft ongeveer ${hours} uur actief zonder verkeer, en een ongebruikte lambda wordt samen met alle versies ongeveer ${days} dagen na het laatste bezoek of de laatste bewerking verwijderd. Opslaan of deployen zet de teller terug op nul. Dit platform is geen back-updienst, dus bewaar altijd zelf een kopie van code die belangrijk voor je is.`,
    keyTitle: 'Je editorlink is je toegangssleutel',
    key: 'Iedereen die de editorlink van een lambda heeft, kan deze bekijken en aanpassen; er is geen apart account of wachtwoord. Behandel de link als een wachtwoord: als je hem openbaar deelt, kan iedereen je app bewerken, en verloren links kunnen niet worden hersteld.',
    warrantyTitle: 'Geen garantie',
    warranty:
      'Deze dienst wordt geleverd zoals hij is, zonder enige garantie op uptime, werking of gegevensbehoud. De dienst kan op elk moment worden herstart, aangepast of stopgezet. Gebruik hem niet voor bedrijfskritische of gevoelige toepassingen.',
    reportTitle: 'Misbruik melden',
    report: (mailbox, front) => (
      <>
        Als een gehoste lambda deze voorwaarden overtreedt, mail dan het adres ervan naar {mailbox}. Zie{' '}
        {front('de startpagina')} voor welke gegevens je moet meesturen.
      </>
    ),
  },
  change: 'We kunnen deze voorwaarden op elk moment bijwerken. De actuele versie die op deze pagina staat is van toepassing.',
};
