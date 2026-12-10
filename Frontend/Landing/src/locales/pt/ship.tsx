import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Conecte seu agente',
  title: 'Publique a partir do agente que você já usa',
  intro:
    'Conecte o Claude Code, o Codex, o Cursor ou qualquer agente compatível com MCP a esta instalação. O seu agente pode criar apps, testar mudanças em rascunhos, fazer deploy de atualizações e ler logs, com cada app recebendo sua própria URL e banco de dados.',
  stepsTitle: 'Três passos para publicar um app',
  step: (n) => `Passo ${n}`,
  steps: [
    {
      title: 'Conecte uma vez',
      body: 'Adicione o endereço do servidor MCP desta instalação ao seu agente. Nenhuma chave de API é necessária: cada app é protegido por sua própria chave de edição.',
    },
    {
      title: 'Peça para criar ou publicar',
      body: 'Descreva um novo app ou peça ao seu agente para publicar um projeto existente. Ele escreve o código, verifica a compilação e coloca o app no ar.',
    },
    {
      title: 'Guarde o link de edição',
      body: 'Você recebe uma URL pública para o app e um link de edição privado. Compartilhe a URL do app com os usuários e guarde o link de edição para atualizações futuras.',
    },
  ],
  sayLike: 'Depois, experimente um prompt como',
  asks: ['Crie um livro de visitas com uma página de aprovação para novas mensagens.', 'Publique este app aqui e me envie o link.'],
  noAgent: 'Não tem um agente próprio? Use o agente de criação',

  questionsTitle: 'Bom saber',
  questions: (create) => [
    [
      'Quais agentes podem se conectar?',
      'Qualquer agente com suporte a servidores MCP remotos via HTTP, incluindo Claude Code, Claude, Codex, Cursor e VS Code.',
    ],
    [
      'Como atualizo um app depois?',
      'Informe o link de edição do app ao seu agente para a próxima mudança, ou abra-o no editor para ver versões, código, registros e logs. As mudanças podem ser testadas em um rascunho com dados de teste antes de irem ao ar.',
    ],
    [
      'Posso trabalhar em um app com Git?',
      'Sim. Todo app é um repositório Git: clone-o pelo editor, faça push de commits para main para criar novas versões ou faça push de um branch para criar um rascunho com prévia própria.',
    ],
    [
      'Onde ficam as chaves de API e as senhas?',
      'Nunca no código. O seu agente declara os nomes dos segredos de que precisa, e você informa os valores no editor. Os valores ficam armazenados criptografados e nunca podem ser lidos de volta, nem mesmo pelo agente.',
    ],
    [
      'Posso escrever um app sem um agente?',
      <>Sim. Você pode {create('escrever o código por conta própria')} a partir de uma das demos. Cada app é um handler GenHTTP em C# compilado diretamente neste servidor.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Crie um formulário para solicitar folga com uma página de aprovação para o líder da equipe.',
        'Publique este app aqui e me envie o link.',
      ],
    },
  },
};
