import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Termos de uso',
  binding: (english) => (
    <>Esta tradução é apenas informativa. O texto que vale é a {english('versão em inglês')}.</>
  ),
  intro:
    'Esta é uma plataforma gratuita para criar e experimentar apps web em infraestrutura compartilhada. Mantê-la aberta e confiável exige que todos sigam algumas regras simples.',
  sections: {
    forbiddenTitle: 'Uso proibido',
    forbidden: [
      'Não hospede malware, páginas de phishing nem mineradores de criptomoedas. Não execute nada que ataque, escaneie, sobrecarregue ou prejudique outros sistemas, assedie pessoas ou utilize código, textos, imagens ou marcas que você não tenha direito de publicar.',
      'Não use uma lambda para coletar, armazenar ou encaminhar dados pessoais de terceiros. Links públicos não são privados, e esta plataforma não foi projetada para proteger dados pessoais.',
    ],
    actionTitle: 'Aplicação das regras',
    action:
      'Podemos tirar do ar ou excluir qualquer lambda a qualquer momento, sem aviso prévio nem obrigação de justificativa. Na prática, isso ocorre quando um app viola estas regras, ameaça a estabilidade da infraestrutura compartilhada ou recebe uma denúncia de abuso confirmada. Também podemos bloquear uma lambda para que ela permaneça fora do ar e em modo somente leitura, além de bloquear em todo o site, por duas semanas, os endereços IP usados para modificá-la.',
    lastingTitle: 'Retenção e disponibilidade',
    lasting: (hours, days) =>
      `Um deploy permanece ativo por aproximadamente ${hours} horas sem tráfego, e uma lambda sem uso, junto com todas as suas versões, é excluída cerca de ${days} dias após a última visita ou edição. Salvar ou fazer deploy reinicia essa contagem. Esta plataforma não é um serviço de backup, portanto mantenha sempre sua própria cópia de qualquer código importante para você.`,
    keyTitle: 'Seu link de edição é a sua chave de acesso',
    key: 'Qualquer pessoa que tenha o link de edição de uma lambda pode visualizá-la e modificá-la; não há conta nem senha separada. Trate o link como uma senha: se você o compartilhar publicamente, qualquer pessoa poderá editar seu app, e links perdidos não podem ser recuperados.',
    warrantyTitle: 'Sem garantia',
    warranty:
      'Este serviço é fornecido no estado em que se encontra, sem garantias de qualquer tipo quanto à disponibilidade, ao funcionamento ou à retenção de dados. Ele pode ser reiniciado, modificado ou descontinuado a qualquer momento. Não dependa dele para cargas de trabalho críticas ou sensíveis.',
    reportTitle: 'Denúncia de abuso',
    report: (mailbox, front) => (
      <>
        Se uma lambda hospedada aqui violar estes termos, envie um e-mail para {mailbox} com o endereço dela. Veja na{' '}
        {front('página inicial')} quais informações incluir.
      </>
    ),
  },
  change: 'Podemos atualizar estes termos a qualquer momento. Aplica-se a versão vigente publicada nesta página.',
};
