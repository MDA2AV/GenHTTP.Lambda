import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Apps para a sua equipe',
  headline: 'Descreva a ferramenta de que a sua equipe precisa.',
  headlineAccent: 'Um agente de IA a cria e a hospeda aqui.',
  intro:
    'Formulários, agendas de reservas ou controles para a equipe: descreva o que você precisa em linguagem simples. Em poucos minutos você recebe um link para compartilhar com os colegas e pode atualizar tudo do mesmo jeito depois, sem precisar programar.',
  describe: 'Criar um app',
  own: 'Usar o meu próprio agente de IA',

  examplesTitle: 'O que as equipes criam aqui',
  examples: [
    { title: 'Formulários e aprovações', text: 'Pedidos de folga, compras e formulários de feedback com etapas claras de aprovação.' },
    { title: 'Reservas', text: 'Agendas de salas de reunião, mesas compartilhadas e equipamentos para que todos vejam o que está disponível.' },
    { title: 'Listas e acompanhamentos', text: 'Chamados de suporte, inventários e listas de integração de novos colegas com responsáveis bem definidos.' },
    { title: 'Páginas para a equipe', text: 'Escalas, manuais e comunicados em um único link que qualquer pessoa da equipe pode abrir.' },
  ],

  stepsTitle: 'Como funciona',
  steps: [
    {
      title: 'Descreva o que você precisa',
      text: 'Explique o que o app deve fazer como você faria a um colega, ou escolha uma das ideias iniciais abaixo do campo.',
    },
    {
      title: 'Compartilhe o link',
      text: 'Em poucos minutos, o seu app já está no ar aqui. Compartilhe o link do app com a sua equipe e guarde o link de edição para fazer mudanças depois.',
    },
    {
      title: 'Ajuste quando quiser',
      text: 'Volte à mesma conversa para adicionar funcionalidades, fazer ajustes ou perguntar sobre o uso e as informações enviadas. As versões anteriores ficam salvas para que você sempre possa voltar para uma delas.',
    },
  ],

  questionsTitle: 'Bom saber',
  questions: (showcase) => [
    ['Preciso saber programar?', 'Não. Descreva o que o seu app deve fazer e o agente cuida de tudo. Você nunca precisa olhar o código.'],
    ['Quem pode abrir o meu app?', 'Qualquer pessoa com o link que tenha acesso a este site. Compartilhe-o com os colegas que precisarem dele.'],
    ['Onde ficam guardados os dados enviados?', 'Cada app armazena os seus próprios registros diretamente nesta instalação mantida pela sua organização.'],
    [
      'Como encontro o meu app depois?',
      'Este navegador salva os apps que você cria na barra lateral da página de criação. Para abrir um app em outro dispositivo, use o seu link de edição e guarde-o em segurança, pois ele não pode ser recuperado.',
    ],
    [
      'E se algo parar de funcionar?',
      'Diga ao agente o que deu errado na mesma conversa. Se uma mudança recente causou algum problema, você pode colocar a versão anterior de volta no ar pelo editor do app.',
    ],
    ['Posso ver o que os colegas criaram?', <>Veja os apps internos compartilhados na {showcase('vitrine')}.</>],
  ],
};
