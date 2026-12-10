import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Apps para a tua equipa',
  headline: 'Descreve a ferramenta de que a tua equipa precisa.',
  headlineAccent: 'Um agente de IA cria-a e aloja-a aqui.',
  intro:
    'Formulários, calendários de reservas ou listas para a tua equipa: descreve o que precisas em linguagem simples. Em poucos minutos recebes um link para partilhar com os colegas e podes atualizá-la da mesma forma mais tarde, sem precisar de programar.',
  describe: 'Criar uma app',
  own: 'Usar o teu próprio agente de IA',

  examplesTitle: 'O que as equipas criam aqui',
  examples: [
    { title: 'Formulários e aprovações', text: 'Pedidos de férias, compras e formulários de feedback com processos de aprovação claros.' },
    { title: 'Reservas', text: 'Salas de reunião, secretárias partilhadas e reservas de equipamento para que todos vejam o que está disponível.' },
    { title: 'Listas e acompanhamento', text: 'Pedidos de apoio, inventários e listas de integração com responsáveis bem definidos.' },
    { title: 'Páginas de equipa', text: 'Horários, manuais e comunicados num único link que qualquer pessoa da equipa pode abrir.' },
  ],

  stepsTitle: 'Como funciona',
  steps: [
    {
      title: 'Descreve o que precisas',
      text: 'Explica o que a app deve fazer como explicarias a um colega, ou escolhe uma das ideias iniciais por baixo da caixa de texto.',
    },
    {
      title: 'Partilha o link',
      text: 'Em poucos minutos a tua app fica online aqui. Partilha o link da app com a tua equipa e guarda o link de edição para fazeres alterações mais tarde.',
    },
    {
      title: 'Melhora a qualquer momento',
      text: 'Volta à mesma conversa para adicionar funcionalidades, fazer ajustes ou perguntar sobre a utilização e os registos submetidos. As versões anteriores ficam guardadas, por isso podes sempre voltar atrás.',
    },
  ],

  questionsTitle: 'Bom saber',
  questions: (showcase) => [
    ['Preciso de saber programar?', 'Não. Descreve o que a app deve fazer e o agente trata de tudo. Nunca tens de ver código.'],
    ['Quem pode abrir a minha app?', 'Qualquer pessoa com o link que tenha acesso a este site. Partilha-o com os colegas que precisarem dele.'],
    ['Onde ficam guardados os dados submetidos?', 'Cada app guarda os seus próprios registos diretamente nesta instalação gerida pela tua organização.'],
    [
      'Como encontro a minha app mais tarde?',
      'Este navegador guarda as apps que crias na barra lateral da página de criação. Para abrir uma app noutro dispositivo, usa o link de edição e guarda-o num local seguro, pois não pode ser recuperado.',
    ],
    [
      'E se algo deixar de funcionar?',
      'Diz ao agente o que correu mal na mesma conversa. Se uma alteração recente causou algum problema, podes voltar a pôr online a versão anterior no editor da app.',
    ],
    ['Posso ver o que os colegas criaram?', <>Explora as apps internas partilhadas na {showcase('Montra')}.</>],
  ],
};
