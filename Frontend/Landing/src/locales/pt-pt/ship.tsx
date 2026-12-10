import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Liga o teu agente',
  title: 'Publica a partir do agente que já usas',
  intro:
    'Liga o Claude Code, o Codex, o Cursor ou qualquer agente compatível com MCP a esta instalação. O teu agente pode criar apps, testar alterações em rascunhos, fazer deploy de atualizações e ler logs, com cada app a receber o seu próprio URL e base de dados.',
  stepsTitle: 'Três passos para publicar uma app',
  step: (n) => `Passo ${n}`,
  steps: [
    {
      title: 'Liga uma só vez',
      body: 'Adiciona o endereço do servidor MCP desta instalação ao teu agente. Não é necessária chave de API: cada app está protegida pela sua própria chave de edição.',
    },
    {
      title: 'Pede-lhe que crie ou publique',
      body: 'Descreve uma nova app ou pede ao teu agente para publicar um projeto existente. Ele escreve o código, verifica a compilação e põe a app online.',
    },
    {
      title: 'Guarda o link de edição',
      body: 'Recebes um URL público para a app e um link de edição privado. Partilha o URL da app com os utilizadores e guarda o link de edição para futuras atualizações.',
    },
  ],
  sayLike: 'Depois experimenta um pedido como',
  asks: ['Cria um livro de visitas com uma página de aprovação para novas entradas.', 'Publica esta app aqui e envia-me o link.'],
  noAgent: 'Não tens um agente próprio? Usa o agente de criação',

  questionsTitle: 'Bom saber',
  questions: (create) => [
    [
      'Que agentes se podem ligar?',
      'Qualquer agente que suporte servidores MCP remotos por HTTP, incluindo Claude Code, Claude, Codex, Cursor e VS Code.',
    ],
    [
      'Como atualizo uma app mais tarde?',
      'Indica o link de edição da app ao teu agente para a alteração seguinte, ou abre-o no editor para ver versões, código, registos e logs. As alterações podem ser testadas num rascunho com dados de teste antes de ficarem online.',
    ],
    [
      'Posso trabalhar numa app com Git?',
      'Sim. Cada app é um repositório Git: clona-o a partir do editor, faz push de commits para main para criar novas versões ou faz push de um ramo para criar um rascunho com pré-visualização própria.',
    ],
    [
      'Onde ficam as chaves de API e palavras-passe?',
      'Nunca no código. O teu agente declara os nomes dos segredos de que precisa e tu introduces os valores no editor. Os valores ficam guardados cifrados e nunca podem ser lidos novamente, nem mesmo pelo agente.',
    ],
    [
      'Posso escrever uma app sem agente?',
      <>Sim. Podes {create('escrever o código tu mesmo')} a partir de uma das demos. Cada app é um handler GenHTTP em C# compilado diretamente neste servidor.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Cria um formulário de pedido de férias com uma página de aprovação para o responsável de equipa.',
        'Publica esta app aqui e envia-me o link.',
      ],
    },
  },
};
