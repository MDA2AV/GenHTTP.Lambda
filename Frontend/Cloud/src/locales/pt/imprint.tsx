import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Aviso legal',
  intro:
    'Dados do operador deste site, conforme exigido pela legislação alemã (§ 5 DDG).',
  sections: {
    providerTitle: 'Provedor do serviço',
    contactTitle: 'Contato',
    contact: (mail, abuse) => (
      <>
        E-mail: {mail}. Para denunciar uma lambda abusiva ou prejudicial, escreva para {abuse}.
      </>
    ),
    editorialTitle: 'Responsável pelo conteúdo',
    editorial:
      'Responsável pelas páginas deste site nos termos do § 18(2) da MStV (não abrange as lambdas hospedadas por usuários, que são criadas e operadas por seus respectivos proprietários):',
    dsaTitle: 'Ponto de contato segundo o Regulamento dos Serviços Digitais',
    dsa: (mail) => (
      <>
        Autoridades, a Comissão Europeia e usuários deste serviço podem entrar em contato conosco pelo endereço {mail}, em alemão ou inglês (arts. 11 e 12 do DSA).
      </>
    ),
  },
};
