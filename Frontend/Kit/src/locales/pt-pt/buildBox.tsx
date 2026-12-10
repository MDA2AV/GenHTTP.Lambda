import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Descreve a app que queres…',
  password: 'Palavra-passe',
  unlimited:
    'Esta opção requer a palavra-passe do site e é executada com limites alargados de tempo e passos.',
  ideas: [
    'Uma página de inscrição em eventos para o nosso clube',
    'Uma lista de inscrição para o nosso jantar partilhado, para ninguém levar o mesmo prato',
    'Um livro de visitas para o nosso casamento',
    'Uma sondagem em direto onde as pessoas votam e veem os resultados',
    'Uma tabela de classificação para a nossa noite de quiz semanal',
    'Uma página de aniversário onde os amigos podem deixar mensagens de parabéns',
  ],
  ahead: (waiting) =>
    waiting === 1 ? '1 app à frente da tua. A tua é a seguir.' : `${waiting} apps à frente da tua.`,
  starting: 'A começar…',
  online: 'A tua app está online',
  notOnline: 'A tua app foi criada, mas ainda não está online.',
  open: 'Abrir a tua app',
  steps: {
    guide: 'A preparar tudo',
    examples: 'A analisar exemplos',
    create: 'A configurar um endereço',
    write: 'A criar a tua app',
    improve: 'A aperfeiçoar a tua app',
    check: 'A verificar se há problemas',
    online: 'A pô-lo online',
    trying: 'A testar',
    looking: 'A rever a tua app',
    forRecords: 'A preparar os registos',
    forKeys: 'A preparar as chaves e palavras-passe',
    forFiles: 'A preparar o armazenamento de ficheiros',
    records: 'A verificar os registos',
    keys: 'A verificar as chaves e palavras-passe necessárias',
    addFile: 'A adicionar um ficheiro',
    removeFile: 'A remover um ficheiro',
    files: 'A verificar os ficheiros guardados',
    services: 'A pedir acesso a outros serviços',
    site: (site) => `A ler ${site}`,
    search: 'A pesquisar na web',
    attachment: 'A ler o ficheiro anexado',
    showcase: 'A adicionar à montra',
    file: 'A criar um ficheiro para ti',
  },
  further: 'O teu link de edição',
  keep:
    'Guarda este link num local seguro. É a única forma de editar a tua app noutro dispositivo e não pode ser recuperado se o perderes.',
  copyLink: 'Copiar link de edição',
  lifetime: (offline, removed) =>
    `A tua app permanece online enquanto for utilizada. Após ${offline} dias sem visitas nem alterações, fica offline e, após ${removed} dias, é removida. Podes voltar a pô-la online aqui ou no editor.`,

  failedToStart: 'Não foi possível iniciar a criação. Tenta novamente.',
  noAnswer: 'O agente terminou sem devolver uma resposta.',
  failed: 'Algo correu mal ao criar a tua app.',
  profiles: {
    enterprise: {
      placeholder: 'Descreve a ferramenta de que a tua equipa precisa…',
      ideas: [
        'Um formulário de pedido de férias com aprovação do responsável de equipa',
        'Um calendário de reservas para as nossas salas de reunião',
        'Uma lista de verificação para integrar novos membros da equipa',
        'Um inventário de equipamento com registo de quem tem cada item',
        'Um registo de pedidos de suporte em aberto e respetivos responsáveis',
        'Um formulário de feedback para as nossas sessões de formação',
      ],
    },
  },
};
