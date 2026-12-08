import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community edition',
  headline: 'A plataforma onde seus agentes criam apps.',
  headlineAccent: 'Código aberto, no seu próprio servidor.',
  intro:
    'Descreva um app para o agente de criação integrado ou conecte o Claude Code, o Codex ou o Cursor via MCP. Cada app é um handler GenHTTP em C# compilado neste servidor e no ar em segundos, com banco de dados próprio, segredos, versões e repositório Git.',
  describe: 'Criar um app',
  connect: 'Conectar seu agente',
  write: 'Escrever o código por conta própria',

  featuresTitle: 'Incluído em todo app',
  features: [
    { title: 'URL dedicada', text: 'Todo app recebe uma URL própria neste servidor baseada na sua chave pública e pode usar um domínio próprio quando for movido para produção.' },
    { title: 'Banco de dados', text: 'Um banco de dados SQLite ou PostgreSQL isolado, com migrações de esquema e suporte ao Entity Framework Core.' },
    { title: 'Arquivos do workspace', text: 'Um diretório dedicado para os arquivos que o app cria, como uploads, exportações e anexos.' },
    { title: 'Segredos', text: 'Criptografados no servidor. Os agentes solicitam as chaves pelo nome, você informa os valores e eles nunca mais podem ser lidos de volta.' },
    { title: 'Rascunhos e versões', text: 'Teste mudanças em um rascunho com dados de teste copiados antes de colocá-las no ar. As versões anteriores ficam disponíveis para reversão com um clique.' },
    { title: 'Acesso via Git', text: 'Todo app é um repositório Git. Clone-o, faça push para main para salvar uma versão (adicione -o deploy para colocá-la no ar) ou faça push de um branch para criar um rascunho.' },
    { title: 'Analytics', text: 'Visualizações de página, origens de tráfego e países dos visitantes contados no servidor, sem cookies, assim que ativado.' },
    { title: 'Código exportável', text: 'Baixe qualquer app como um projeto .NET independente para executar em qualquer lugar ou publique o seu código-fonte.' },
  ],

  runsTitle: 'Como funciona',
  runs: [
    { title: 'Processo único', text: 'O servidor, o editor, a API e os apps hospedados rodam em um único processo e guardam tudo em um único diretório de dados. O agente de criação opcional roda ao lado.' },
    {
      title: 'Roteamento por caminho ou subdomínio',
      text: 'Os apps rodam sob /lambda/ no endereço desta instalação, ou em subdomínios próprios quando há um domínio de hospedagem configurado.',
    },
    {
      title: 'Modelo de código confiável',
      text: 'Os apps são compilados diretamente no processo do servidor. Verificações estáticas bloqueiam padrões inseguros comuns, mas não se trata de um sandbox; portanto, execute apenas código em que você confia.',
    },
    { title: 'Código aberto', text: 'Distribuído sob a licença MIT: inspecione, modifique e execute em qualquer lugar.' },
  ],
  repository: 'Ver código-fonte no GitHub',

  aroundTitle: 'Explore esta instalação',
  around: {
    demos: { title: 'Comece por uma demo', text: 'Templates funcionais que incluem uma API de banco de dados, fluxo de login, atualizações em tempo real e um jogo para copiar e personalizar.' },
    showcase: { title: 'Vitrine', text: 'Apps no ar que os seus donos escolheram destacar aqui.' },
    api: { title: 'API REST', text: 'API HTTP completa equivalente às ferramentas MCP, documentada em OpenAPI.' },
    sources: { title: 'Códigos-fonte publicados', text: 'Apps cujos donos publicaram o código-fonte para consulta e download.' },
    admin: { title: 'Administração', text: 'Gerencie apps, limites, bloqueios e logs do servidor com o seu token de administrador.' },
    reference: { title: 'Referência', text: 'Documentação de configuração, rotas e operação no GitHub.' },
  },
};
