import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Impressum',
  intro:
    'Angaben zum Betreiber dieser Website gemäß § 5 DDG.',
  sections: {
    providerTitle: 'Angaben gemäß § 5 DDG',
    contactTitle: 'Kontakt',
    contact: (mail, abuse) => (
      <>
        E-Mail: {mail}. Um ein missbräuchliches oder schädliches Lambda zu melden, schreiben Sie bitte an {abuse}.
      </>
    ),
    editorialTitle: 'Verantwortlich für den Inhalt',
    editorial:
      'Verantwortlich für die Seiten dieser Website nach § 18 Abs. 2 MStV (dies gilt nicht für von Nutzern gehostete Lambdas, die von ihren jeweiligen Eigentümern erstellt und betrieben werden):',
    dsaTitle: 'Kontaktstelle nach dem Gesetz über digitale Dienste',
    dsa: (mail) => (
      <>
        Behörden, die Europäische Kommission sowie Nutzer dieses Dienstes erreichen uns unter {mail} auf Deutsch oder Englisch (Art. 11 und 12 DSA).
      </>
    ),
  },
};
