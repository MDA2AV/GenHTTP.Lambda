import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community edition',
  headline: 'A plataforma onde os teus agentes criam apps.',
  headlineAccent: 'Código aberto, no teu próprio servidor.',
  intro:
    'Descreve uma app ao agente de criação integrado ou liga o Claude Code, o Codex ou o Cursor por MCP. Cada app é um handler GenHTTP em C# compilado neste servidor e disponível em segundos, com base de dados própria, segredos, versões e repositório Git.',
  describe: 'Criar uma app',
  connect: 'Ligar o teu agente',
  write: 'Escrever código tu mesmo',

  featuresTitle: 'Incluído em cada app',
  features: [
    { title: 'URL dedicado', text: 'Cada app recebe um URL próprio neste servidor com base na sua chave pública, e pode usar um domínio próprio quando passar para produção.' },
    { title: 'Base de dados', text: 'Uma base de dados SQLite ou PostgreSQL isolada, com migrações de esquema e suporte para Entity Framework Core.' },
    { title: 'Ficheiros do espaço de trabalho', text: 'Uma pasta dedicada aos ficheiros criados pela app, como carregamentos, exportações e anexos.' },
    { title: 'Segredos', text: 'Cifrados no servidor. Os agentes pedem as chaves pelo nome, tu introduces os valores e nunca mais podem ser lidos.' },
    { title: 'Rascunhos e versões', text: 'Testa alterações num rascunho com dados de teste copiados antes de as pôr online. As versões anteriores ficam disponíveis para reverter com um clique.' },
    { title: 'Acesso Git', text: 'Cada app é um repositório Git. Clona-o, faz push para main para guardar uma versão (adiciona -o deploy para a pôr online) ou faz push de um ramo para criar um rascunho.' },
    { title: 'Análise de visitas', text: 'Visualizações de página, origens de tráfego e países dos visitantes contados no servidor, sem cookies, assim que ativado.' },
    { title: 'Código exportável', text: 'Descarrega qualquer app como um projeto .NET autónomo para executar em qualquer lugar, ou publica o seu código-fonte.' },
  ],

  runsTitle: 'Como funciona',
  runs: [
    { title: 'Processo único', text: 'O servidor, o editor, a API e as apps alojadas correm num único processo e guardam tudo numa só pasta de dados. O agente de criação opcional corre ao lado.' },
    {
      title: 'Encaminhamento por caminho ou subdomínio',
      text: 'As apps correm em /lambda/ no endereço desta instalação, ou nos seus próprios subdomínios quando existe um domínio de alojamento configurado.',
    },
    {
      title: 'Modelo de código de confiança',
      text: 'As apps são compiladas diretamente no processo do servidor. Verificações estáticas bloqueiam padrões inseguros comuns, mas não é uma sandbox, por isso executa apenas código em que confias.',
    },
    { title: 'Código aberto', text: 'Publicado sob a licença MIT: inspeciona, modifica e executa em qualquer lugar.' },
  ],
  repository: 'Ver código-fonte no GitHub',

  aroundTitle: 'Explora esta instalação',
  around: {
    demos: { title: 'Começar por uma demonstração', text: 'Modelos funcionais, incluindo uma API com base de dados, início de sessão, atualizações em direto e um jogo que podes copiar e personalizar.' },
    showcase: { title: 'Montra', text: 'Apps em funcionamento que os respetivos donos escolheram destacar aqui.' },
    api: { title: 'API REST', text: 'API HTTP completa equivalente às ferramentas MCP, documentada com OpenAPI.' },
    sources: { title: 'Códigos publicados', text: 'Apps cujos donos publicaram o código-fonte para consultar e descarregar.' },
    admin: { title: 'Administração', text: 'Gere apps, limites, bloqueios e registos do servidor com o teu token de administração.' },
    reference: { title: 'Referência', text: 'Documentação de configuração, rotas e operações no GitHub.' },
  },
};
