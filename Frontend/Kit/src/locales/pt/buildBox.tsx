import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Descreva o app que você quer…',
  password: 'Senha',
  unlimited:
    'Esta opção exige a senha do site e tem limites maiores de tempo e etapas.',
  ideas: [
    'Uma página de inscrição em eventos para o nosso clube',
    'Uma lista de confraternização para ninguém levar o mesmo prato',
    'Um livro de visitas para o nosso casamento',
    'Uma enquete ao vivo em que as pessoas votam e veem os resultados',
    'Um ranking para a nossa noite semanal de quiz',
    'Uma página de aniversário onde os amigos podem deixar felicitações',
  ],
  ahead: (waiting) =>
    waiting === 1 ? '1 app na frente do seu. O seu é o próximo.' : `${waiting} apps na frente do seu.`,
  starting: 'Começando…',
  online: 'Seu app está no ar',
  notOnline: 'Seu app foi criado, mas ainda não está no ar.',
  open: 'Abrir o seu app',
  steps: {
    guide: 'Preparando tudo',
    examples: 'Analisando exemplos',
    create: 'Configurando um endereço',
    write: 'Criando seu app',
    improve: 'Aprimorando seu app',
    check: 'Verificando se há problemas',
    online: 'Colocando no ar',
    trying: 'Testando',
    looking: 'Revisando seu app',
    forRecords: 'Configurando os registros',
    forKeys: 'Configurando chaves e senhas',
    forFiles: 'Configurando o armazenamento de arquivos',
    records: 'Verificando os registros',
    keys: 'Verificando chaves e senhas necessárias',
    addFile: 'Adicionando um arquivo',
    removeFile: 'Removendo um arquivo',
    files: 'Verificando os arquivos salvos',
    services: 'Solicitando acesso a serviços externos',
    site: (site) => `Lendo ${site}`,
    search: 'Pesquisando na web',
    attachment: 'Lendo o arquivo anexado',
    showcase: 'Adicionando à vitrine',
    file: 'Criando um arquivo para você',
  },
  further: 'Seu link de edição',
  keep:
    'Salve este link em um local seguro. Ele é a única maneira de editar seu app em outro dispositivo e não pode ser recuperado se for perdido.',
  copyLink: 'Copiar link de edição',
  lifetime: (offline, removed) =>
    `Seu app permanece no ar enquanto estiver em uso. Após ${offline} dias sem visitas ou mudanças, ele sai do ar e, após ${removed} dias, é removido. Você pode colocá-lo no ar novamente aqui ou no editor.`,

  failedToStart: 'Não foi possível iniciar a criação. Tente novamente.',
  noAnswer: 'O agente finalizou sem retornar uma resposta.',
  failed: 'Algo deu errado ao criar seu app.',
  profiles: {
    enterprise: {
      placeholder: 'Descreva a ferramenta que sua equipe precisa…',
      ideas: [
        'Um formulário de solicitação de folga com aprovação do líder da equipe',
        'Um calendário de reservas para nossas salas de reunião',
        'Um checklist de integração para novos membros da equipe',
        'Um inventário de equipamentos indicando quem está com cada item',
        'Um controle de solicitações de suporte abertas e seus responsáveis',
        'Um formulário de feedback para nossos treinamentos',
      ],
    },
  },
};
