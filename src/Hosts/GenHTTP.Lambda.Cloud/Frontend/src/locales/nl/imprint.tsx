import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Colofon',
  intro:
    'Gegevens van de beheerder van deze site zoals vereist volgens de Duitse wet (§ 5 DDG).',
  sections: {
    providerTitle: 'Aanbieder',
    contactTitle: 'Contact',
    contact: (mail, abuse) => (
      <>
        E-mail: {mail}. Wil je misbruik of een schadelijke lambda melden, schrijf dan naar {abuse}.
      </>
    ),
    editorialTitle: 'Verantwoordelijk voor de inhoud',
    editorial:
      'Verantwoordelijk voor de pagina’s van deze site volgens § 18 lid 2 MStV (dit geldt niet voor lambda’s van gebruikers, die door hun eigenaren worden gemaakt en beheerd):',
    dsaTitle: 'Contactpunt volgens de digitaledienstenverordening',
    dsa: (mail) => (
      <>
        Autoriteiten, de Europese Commissie en gebruikers van deze dienst kunnen ons bereiken via {mail}, in het Duits of
        Engels (art. 11 en 12 DSA).
      </>
    ),
  },
};
