import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Alojamento próprio',

  eyebrow: 'Código aberto · cloud ou alojamento próprio',
  title: 'Usa-o aqui,',
  titleAccent: 'ou aloja-o tu',
  intro:
    'O GenHTTP Lambda é um criador de apps com IA de código aberto, sob a licença MIT. Usa a plataforma alojada em genhttp.dev ou corre a edição Community no teu próprio servidor num único contentor Docker. Ambas correm exatamente as mesmas apps; só escolhes onde vivem e quem gere o servidor.',

  cloud: {
    kicker: 'Cloud',
    name: 'genhttp.dev',
    summary: 'Abre o site e começa a criar. Nós tratamos do alojamento, das atualizações e da manutenção do servidor.',
    points: ['Nada para instalar nem manter', 'As apps correm num endereço em genhttp.run', 'Agente de criação integrado incluído'],
    action: 'Criar uma app',
  },
  community: {
    kicker: 'Alojamento próprio',
    name: 'Edição Community',
    summary: 'Corre um contentor Docker no teu próprio servidor. Tu controlas o alojamento, as atualizações e os limites.',
    points: ['Um único contentor e volume, sem servidor de base de dados separado', 'As apps correm no teu próprio endereço ou domínio', 'Agente de criação opcional num contentor complementar'],
    action: 'Alojar por conta própria',
  },

  sameTitle: 'Incluído em ambas as edições',
  sameText: 'A edição Community tem todas as funcionalidades. Cada app dispõe das mesmas capacidades em ambas as edições:',
  same: [
    'Agente de criação integrado',
    'Ligar o teu próprio agente por MCP',
    'API REST completa',
    'Vistas simples e completa do editor',
    'Rascunhos com dados de teste',
    'Histórico de versões e reversão',
    'Registos, ficheiros, chaves e palavras-passe',
    'Análise de visitas sem cookies',
    'Domínios próprios',
    'Acesso Git e transferência de projetos',
    'Montra e publicação em código aberto',
  ],

  differTitle: 'Em que diferem',
  aspect: 'Aspeto',
  rows: (offline) => [
    ['Onde correm as apps', 'Nos nossos servidores alojados', 'No teu servidor, num contentor com um volume'],
    ['Como começar', 'Abre a página de criação, sem precisar de conta', 'Inicia a imagem Docker e abre o seu URL'],
    ['Manutenção do servidor', 'Gerida por nós', 'Gerida por ti'],
    ['Custo', 'Grátis para experimentar; produção para organizações sem fins lucrativos, a pedido, e para empresas, por acordo', 'Software gratuito; pagas apenas pelo teu próprio servidor'],
    ['URLs das apps', 'Subdomínio em genhttp.run', 'Caminho sob o teu URL ou subdomínios no teu próprio domínio'],
    ['Domínio próprio', 'Disponível para apps em produção (registas o domínio)', 'Disponível para qualquer app que passes a produção'],
    ['Apps inativas', `Postas offline após ${offline} dias sem visitas nem alterações (exceto apps em produção)`, 'Configurado por ti'],
    ['Limites e regras', 'Definidos por nós nos termos de utilização', 'Definidos por ti no painel de administração'],
    ['Agente de criação', 'Incluído, com um limite diário de pedidos', 'Opcional, com a tua subscrição do Claude ou chave de API'],
    ['Relatórios de utilização', 'Nenhum', 'Resumo diário anónimo (versão, ambiente, definições e contagens agregadas; nunca conteúdo da app nem dados pessoais). Pode ser desativado.'],
  ],

  moveTitle: 'Mudar de edição',
  move:
    'As mesmas apps correm em ambas as edições. Podes mover uma app com Git criando uma app de destino e fazendo push dos ficheiros, ou descarregar um projeto .NET autónomo com a base de dados SQLite incluída.',

  pickTitle: 'Qual é a opção mais adequada',
  pickCloud: {
    title: 'Escolhe o genhttp.dev para',
    points: [
      'Pôr uma app online rapidamente sem gerir um servidor',
      'Partilhar apps públicas com utilizadores em qualquer lugar',
      'Deixar o alojamento, a segurança e as atualizações connosco',
    ],
  },
  pickCommunity: {
    title: 'Escolhe a edição Community para',
    points: [
      'Manter as apps e os registos na tua própria infraestrutura',
      'Criar ferramentas internas para a tua equipa ou rede privada',
      'Ter controlo total sobre limites, regras e retenção',
    ],
  },

  startTitle: 'Começar',
  startCloud: {
    title: 'No genhttp.dev',
    text: 'Descreve uma app na página de criação ou liga o teu próprio agente de programação. Não precisas de conta.',
  },
  startCommunity: {
    title: 'No teu próprio servidor',
    text: 'Inicia o contentor com um único comando, abre o seu endereço e liga o teu agente. Os detalhes completos de configuração estão no README.',
  },
  connect: 'Liga o teu agente',
  readme: 'Ler o README',
  dockerHub: 'Ver no Docker Hub',

  sourceTitle: 'Código aberto',
  source: (github) => (
    <>
      O GenHTTP Lambda é disponibilizado sob a licença MIT. O código-fonte, os issues e os lançamentos estão no {github('GitHub')}.
    </>
  ),
};
