import type { ReactNode } from 'react';

export const imprint = {
  title: 'Legal notice',
  intro:
    'Operator details for this site as required under German law (§ 5 DDG).',
  sections: {
    providerTitle: 'Provider',
    contactTitle: 'Contact',
    contact: (mail: ReactNode, abuse: ReactNode) => (
      <>
        Email: {mail}. To report an abusive or harmful lambda, please write to {abuse}.
      </>
    ),
    editorialTitle: 'Responsible for content',
    editorial:
      'Responsible for the pages of this site pursuant to § 18(2) MStV (this does not cover user-hosted lambdas, which are created and operated by their respective owners):',
    dsaTitle: 'Contact point under the Digital Services Act',
    dsa: (mail: ReactNode) => (
      <>
        Authorities, the European Commission, and users of this service can reach us at {mail} in German or English
        (Art. 11 and 12 DSA).
      </>
    ),
  },
};
