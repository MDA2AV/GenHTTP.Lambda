import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Crie um site com IA',
  intro:
    'Descreva o site ou app que você quer, e nós o criamos e hospedamos para você. Em poucos minutos você recebe um link no ar para compartilhar, de graça e sem cadastro.',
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
      'A IA realmente cria um site de graça para mim?',
      `Sim. Descreva o que você quer, e nossa IA cria, hospeda e entrega um link no ar. Não precisa de cadastro, cartão de crédito nem período de teste. Seu site fica no ar enquanto estiver em uso: depois de ${offline} dias sem visitas nem mudanças, ele sai do ar, e depois de ${removed} dias é removido.`,
    ],
    [
      'Preciso de hospedagem, servidor ou domínio?',
      'Não. Seu site roda em nossos servidores, com hospedagem, segurança e atualizações incluídas. Você recebe na hora um link pronto para compartilhar, então também não precisa comprar domínio.',
    ],
    [
      'Posso criar um app sem saber programar?',
      'Sim. Você não precisa mexer em código nenhum. Apenas descreva o que o seu site, app ou jogo deve fazer, e a IA cuida do resto.',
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
      'Seu site fica na sua lista nesta página, então você pode pedir alterações ou acompanhar como ele está por aqui mesmo. Para editar de outro dispositivo, use seu link de edição. Se uma mudança não ficar boa, você pode voltar para uma versão anterior a qualquer momento.',
    ],
  ],

};
