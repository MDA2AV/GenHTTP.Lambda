import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Note legali',
  intro:
    'Informazioni sul gestore di questo sito ai sensi della legge tedesca (§ 5 DDG).',
  sections: {
    providerTitle: 'Fornitore del servizio',
    contactTitle: 'Contatti',
    contact: (mail, abuse) => (
      <>
        E-mail: {mail}. Per segnalare una lambda abusiva o dannosa, scrivi a {abuse}.
      </>
    ),
    editorialTitle: 'Responsabile dei contenuti',
    editorial:
      'Responsabile delle pagine di questo sito ai sensi del § 18(2) MStV (non riguarda le lambda ospitate dagli utenti, che sono create e gestite dai rispettivi proprietari):',
    dsaTitle: 'Punto di contatto ai sensi del Regolamento sui servizi digitali',
    dsa: (mail) => (
      <>
        Le autorità, la Commissione europea e gli utenti di questo servizio possono contattarci all’indirizzo {mail} in
        tedesco o in inglese (artt. 11 e 12 DSA).
      </>
    ),
  },
};
