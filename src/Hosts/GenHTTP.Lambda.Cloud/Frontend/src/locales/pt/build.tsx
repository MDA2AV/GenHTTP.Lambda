import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Criar site com IA',
  intro:
    'Descreva o site ou app que você quer, e nossa IA o cria e hospeda para você. Em poucos minutos você recebe um link para compartilhar, de graça e sem cadastro.',
  points: [
    {
      title: 'Sem saber programar',
      text: 'Descreva em linguagem simples o que o seu site deve fazer. Nossa IA cria tudo para você, sem nenhuma configuração técnica.',
    },
    {
      title: 'Hospedagem grátis incluída',
      text: 'Seu site roda em nossos servidores, com segurança e atualizações automáticas. Não precisa de plano de hospedagem, servidor nem domínio.',
    },
    {
      title: 'No ar em minutos',
      text: 'Compartilhe seu link na hora. Seu site guarda o que os visitantes enviam, como inscrições, votos, mensagens e pontuações, para que todos vejam as mesmas informações em tempo real.',
    },
  ],

  questionsTitle: 'Antes de começar',
  questions: (offline, removed) => [
    [
      'Dá para criar um site grátis com IA?',
      'Sim. Descreva o que você quer, e nossa IA cria, hospeda e entrega um link no ar. Não precisa de cadastro, cartão de crédito nem período de teste.',
    ],
    [
      'Que tipo de site posso criar?',
      'Sites interativos e ferramentas que as pessoas podem realmente usar: uma página de reserva de quadras ou salas, uma enquete, uma lista de inscrição, um quiz, um ranking, a página de um evento ou um jogo para jogar com os amigos. Basta descrever o que você quer em linguagem simples.',
    ],
    [
      'Posso criar um app sem saber programar?',
      'Sim. Você não precisa mexer em código nenhum. Apenas descreva o que o seu site, app ou jogo deve fazer, e a IA cuida do resto.',
    ],
    [
      'Preciso de hospedagem, servidor ou domínio?',
      'Não. Seu site roda em nossos servidores, com hospedagem, segurança e atualizações incluídas. Você recebe na hora um link pronto para compartilhar, então também não precisa comprar domínio.',
    ],
    [
      'É grátis para sempre?',
      `Ele continua grátis e no ar enquanto estiver em uso. Depois de ${offline} dias sem visitas nem mudanças, ele sai do ar, e depois de ${removed} dias é removido. Organizações sem fins lucrativos, como clubes, associações e projetos de código aberto, podem pedir para manter o site no ar permanentemente, mesmo sem visitas regulares, e rodá-lo em um domínio que elas mesmas trazem e configuram.`,
    ],
    [
      'Posso usar um domínio próprio?',
      'Seu site começa com um link próprio no nosso domínio. Domínios próprios estão disponíveis sob consulta para organizações sem fins lucrativos, como clubes e projetos de código aberto, e para empresas mediante acordo.',
    ],
    [
      'Meu site vai mostrar anúncios?',
      'Não, não exibimos anúncios. A IA adiciona um pequeno crédito no rodapé mostrando onde o site foi criado e o remove se você pedir.',
    ],
    [
      'Os visitantes podem enviar inscrições, votos ou mensagens?',
      'Sim. Seu site guarda o que as pessoas enviam, para que todo mundo que abrir o link veja as mesmas inscrições, votos e pontuações.',
    ],
    [
      'Como outras pessoas abrem o site?',
      'Basta mandar o link. Ele abre em qualquer navegador, no celular ou no computador, sem precisar instalar nada nem passar por loja de apps.',
    ],
    [
      'Como faço para mudar depois?',
      'Seu site fica na sua lista nesta página, então você pode pedir mudanças ou acompanhar como ele está por aqui mesmo. Para editar de outro dispositivo, use seu link de edição. Se uma mudança não ficar boa, você pode voltar para uma versão anterior a qualquer momento.',
    ],
  ],

};
