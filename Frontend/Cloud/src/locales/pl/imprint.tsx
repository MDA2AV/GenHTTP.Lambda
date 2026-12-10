import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Nota prawna',
  intro:
    'Dane operatora tego serwisu wymagane przez niemieckie prawo (§ 5 DDG).',
  sections: {
    providerTitle: 'Usługodawca',
    contactTitle: 'Kontakt',
    contact: (mail, abuse) => (
      <>
        E-mail: {mail}. Aby zgłosić nadużycie lub szkodliwą lambdę, napisz na adres {abuse}.
      </>
    ),
    editorialTitle: 'Odpowiedzialność za treść',
    editorial:
      'Osoba odpowiedzialna za strony tego serwisu zgodnie z § 18 ust. 2 MStV (nie obejmuje to lambd hostowanych przez użytkowników, które są tworzone i prowadzone przez ich właścicieli):',
    dsaTitle: 'Punkt kontaktowy zgodnie z aktem o usługach cyfrowych',
    dsa: (mail) => (
      <>
        Organy państwowe, Komisja Europejska oraz użytkownicy tej usługi mogą kontaktować się z nami pod adresem {mail} po niemiecku lub po angielsku (art. 11 i 12 DSA).
      </>
    ),
  },
};
