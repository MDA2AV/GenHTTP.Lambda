import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Mentions légales',
  intro:
    'Informations sur l’opérateur de ce site, conformément au droit allemand (§ 5 DDG).',
  sections: {
    providerTitle: 'Éditeur du site',
    contactTitle: 'Contact',
    contact: (mail, abuse) => (
      <>
        E-mail : {mail}. Pour signaler une lambda abusive ou préjudiciable, veuillez écrire à {abuse}.
      </>
    ),
    editorialTitle: 'Responsable du contenu',
    editorial:
      'Responsable des pages de ce site conformément au § 18, al. 2 MStV (cela ne couvre pas les lambdas hébergées par les utilisateurs, qui sont créées et exploitées par leurs propriétaires respectifs) :',
    dsaTitle: 'Point de contact au titre du règlement sur les services numériques',
    dsa: (mail) => (
      <>
        Les autorités, la Commission européenne et les utilisateurs de ce service peuvent nous contacter à l’adresse {mail}, en allemand ou en anglais (art. 11 et 12 du DSA).
      </>
    ),
  },
};
