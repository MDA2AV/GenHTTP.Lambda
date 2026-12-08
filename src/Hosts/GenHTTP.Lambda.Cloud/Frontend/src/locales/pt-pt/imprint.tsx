import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Aviso legal',
  intro:
    'Dados do operador deste site, conforme exigido pela lei alemã (§ 5 DDG).',
  sections: {
    providerTitle: 'Prestador do serviço',
    contactTitle: 'Contacto',
    contact: (mail, abuse) => (
      <>
        E-mail: {mail}. Para denunciar uma lambda abusiva ou prejudicial, escreve para {abuse}.
      </>
    ),
    editorialTitle: 'Responsável pelo conteúdo',
    editorial:
      'Responsável pelas páginas deste site nos termos do § 18(2) da MStV (não abrange as lambdas alojadas pelos utilizadores, que são criadas e geridas pelos respetivos proprietários):',
    dsaTitle: 'Ponto de contacto ao abrigo do Regulamento dos Serviços Digitais',
    dsa: (mail) => (
      <>
        As autoridades, a Comissão Europeia e os utilizadores deste serviço podem contactar-nos através de {mail} em
        alemão ou inglês (artigos 11.º e 12.º do DSA).
      </>
    ),
  },
};
