import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Termos de utilização',
  binding: (english) => (
    <>Esta tradução é apenas informativa. Só a {english('versão em inglês')} é vinculativa.</>
  ),
  intro:
    'Esta é uma plataforma gratuita para criar e experimentar apps web numa infraestrutura partilhada. Mantê-la aberta e fiável exige que todos cumpram algumas regras simples.',
  sections: {
    forbiddenTitle: 'Utilização proibida',
    forbidden: [
      'Não alojes malware, páginas de phishing nem mineradores de criptomoedas. Não corras nada que ataque, faça scans, sobrecarregue ou perturbe outros sistemas, assedie pessoas ou utilize código, texto, imagens ou marcas que não tenhas o direito de publicar.',
      'Não uses uma lambda para recolher, guardar ou reencaminhar dados pessoais de outras pessoas. Os links públicos não são privados e esta plataforma não foi concebida para proteger dados pessoais.',
    ],
    actionTitle: 'Aplicação das regras',
    action:
      'Podemos pôr qualquer lambda offline ou eliminá-la a qualquer momento, sem aviso prévio nem explicação. Na prática, isto acontece quando uma app viola estas regras, ameaça a estabilidade da infraestrutura partilhada ou recebe uma denúncia de abuso verificada. Também podemos bloquear uma lambda para que permaneça offline e só de leitura, e bloquear em todo o site, durante duas semanas, os endereços IP usados para a alterar.',
    lastingTitle: 'Retenção e disponibilidade',
    lasting: (hours, days) =>
      `Um deploy permanece ativo durante cerca de ${hours} horas sem tráfego, e uma lambda sem utilização, juntamente com todas as suas versões, é eliminada cerca de ${days} dias após a última visita ou alteração. Guardar ou fazer deploy reinicia a contagem. Esta plataforma não é um serviço de cópias de segurança, por isso guarda sempre a tua própria cópia do código que te importa.`,
    keyTitle: 'O teu link de edição é a tua chave de acesso',
    key: 'Quem tiver o link de edição de uma lambda pode vê-la e alterá-la; não existe conta nem palavra-passe separada. Trata o link como uma palavra-passe: se o partilhares publicamente, qualquer pessoa pode editar a tua app, e os links perdidos não podem ser recuperados.',
    warrantyTitle: 'Sem garantia',
    warranty:
      'Este serviço é fornecido «tal como está», sem garantias de qualquer tipo quanto a disponibilidade, funcionamento ou retenção de dados. Pode ser reiniciado, alterado ou descontinuado a qualquer momento. Não dependas dele para cargas de trabalho críticas ou sensíveis.',
    reportTitle: 'Denunciar abuso',
    report: (mailbox, front) => (
      <>
        Se uma lambda alojada violar estes termos, envia um e-mail para {mailbox} com o respetivo endereço. Consulta{' '}
        {front('a página inicial')} para saberes que detalhes incluir.
      </>
    ),
  },
  change: 'Podemos atualizar estes termos a qualquer momento. Aplica-se a versão atual publicada nesta página.',
};
