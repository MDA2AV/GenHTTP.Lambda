import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Cria um site com IA',
  intro:
    'Descreve o site ou a app que queres e a nossa IA cria-o e aloja-o por ti. Recebes um link para partilhar em poucos minutos, grátis e sem registo.',
  points: [
    {
      title: 'Sem saber programar',
      text: 'Descreve em linguagem simples o que o teu site deve fazer. A nossa IA cria-o por ti, sem qualquer configuração técnica.',
    },
    {
      title: 'Alojamento grátis incluído',
      text: 'O teu site corre nos nossos servidores, com segurança e atualizações tratadas automaticamente. Não precisas de plano de alojamento, servidor nem domínio.',
    },
    {
      title: 'Online em minutos',
      text: 'Partilha logo o teu link. O teu site guarda o que os visitantes enviam, como inscrições, votos, mensagens e pontuações, para que todos vejam os mesmos dados em tempo real.',
    },
  ],

  questionsTitle: 'Antes de começares',
  questions: (offline, removed) => [
    [
      'A IA consegue criar um site grátis para mim?',
      'Sim. Descreve o que queres e a nossa IA cria-o, aloja-o e dá-te um link pronto a usar. Sem registo, sem cartão de crédito e sem período experimental.',
    ],
    [
      'Que tipo de site posso criar?',
      'Sites interativos e ferramentas que as pessoas podem mesmo usar: uma página de reservas de campos ou salas, uma votação, uma folha de inscrições, um quiz, uma tabela de classificações, uma página de evento ou um jogo para jogar com amigos. Basta descreveres o que queres em linguagem simples.',
    ],
    [
      'Posso fazer uma app sem saber programar?',
      'Sim. Nunca tens de mexer em código. Basta descreveres o que o teu site, app ou jogo deve fazer e a IA trata do resto.',
    ],
    [
      'Preciso de alojamento, de um servidor ou de um domínio?',
      'Não. O teu site corre nos nossos servidores, com alojamento, segurança e atualizações incluídos. Recebes logo um link pronto a partilhar, por isso também não precisas de comprar um domínio.',
    ],
    [
      'É grátis para sempre?',
      `Fica grátis e online enquanto for usado. Após ${offline} dias sem visitas nem alterações passa a offline, e após ${removed} dias é removido. As organizações sem fins lucrativos, como clubes, associações e projetos de código aberto, podem pedir-nos para manter o seu site online permanentemente, mesmo sem visitas regulares, e para o ter a funcionar num domínio que elas próprias tragam e configurem.`,
    ],
    [
      'Posso usar o meu próprio domínio?',
      'O teu site começa com o seu próprio link no nosso domínio. Os domínios próprios estão disponíveis a pedido para organizações sem fins lucrativos, como clubes e projetos de código aberto, e por acordo para empresas.',
    ],
    [
      'O meu site vai mostrar anúncios?',
      'Não, não mostramos anúncios. A IA acrescenta uma pequena menção no fundo a indicar onde o site foi criado e remove-a se pedires.',
    ],
    [
      'Os visitantes podem enviar inscrições, votos ou mensagens?',
      'Sim. O teu site guarda o que as pessoas introduzem, para que todos os que abrem o link vejam os mesmos registos, votos e pontuações.',
    ],
    [
      'Como é que as outras pessoas o abrem?',
      'Basta enviares-lhes o link. Abre em qualquer browser no telemóvel ou no computador, sem nada para instalar e sem precisar de loja de apps.',
    ],
    [
      'Como é que o altero mais tarde?',
      'O teu site fica guardado na tua lista nesta página, por isso podes pedir alterações ou ver como está a correr aqui mesmo. Para editar a partir de outro dispositivo, usa o teu link de edição. Se uma alteração não ficar bem, podes voltar a uma versão anterior a qualquer momento.',
    ],
  ],

};
