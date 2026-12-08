import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Auto-hospedagem',

  eyebrow: 'Código aberto · nuvem ou auto-hospedado',
  title: 'Use aqui,',
  titleAccent: 'ou hospede você mesmo',
  intro:
    'O GenHTTP Lambda é uma plataforma de código aberto para criar apps com IA sob a licença MIT. Use a plataforma hospedada em genhttp.dev ou rode a edição Community em seu próprio servidor como um único container Docker. Ambas executam exatamente os mesmos apps; você só escolhe onde eles ficam e quem gerencia o servidor.',

  cloud: {
    kicker: 'Nuvem',
    name: 'genhttp.dev',
    summary: 'Abra o site e comece a criar. Nós cuidamos da hospedagem, das atualizações e da manutenção do servidor.',
    points: ['Nada para instalar nem manter', 'Os apps rodam em um endereço genhttp.run', 'Agente de criação integrado incluído'],
    action: 'Criar um app',
  },
  community: {
    kicker: 'Auto-hospedado',
    name: 'Edição Community',
    summary: 'Rode um container Docker no seu próprio servidor. Você controla a hospedagem, as atualizações e os limites.',
    points: ['Um único container e um volume, sem servidor de banco de dados separado', 'Os apps rodam no seu próprio endereço ou domínio', 'Agente de criação opcional como container complementar'],
    action: 'Hospedar por conta própria',
  },

  sameTitle: 'Incluído nas duas edições',
  sameText: 'A edição Community conta com o conjunto completo de funcionalidades. Todo app recebe os mesmos recursos nas duas edições:',
  same: [
    'Agente de criação integrado',
    'Conecte seu próprio agente via MCP',
    'API REST completa',
    'Visualizações simples e completa do editor',
    'Rascunhos com dados de teste',
    'Histórico de versões e reversão',
    'Registros, arquivos, chaves e senhas',
    'Analytics sem cookies',
    'Domínios próprios',
    'Acesso via Git e download de projetos',
    'Vitrine e publicação em código aberto',
  ],

  differTitle: 'Como elas se diferenciam',
  aspect: 'Aspecto',
  rows: (offline) => [
    ['Onde os apps rodam', 'Em nossos servidores hospedados', 'No seu servidor, em um container com um volume'],
    ['Como começar', 'Abra a página de criação, sem precisar de conta', 'Inicie a imagem Docker e abra a URL dela'],
    ['Manutenção do servidor', 'Gerenciada por nós', 'Gerenciada por você'],
    ['Custo', 'Grátis para testar; produção disponível para organizações sem fins lucrativos sob consulta e para empresas mediante acordo', 'Software gratuito; você paga apenas pelo seu próprio servidor'],
    ['URLs dos apps', 'Subdomínio em genhttp.run', 'Caminho na sua URL ou subdomínios no seu próprio domínio'],
    ['Domínio próprio', 'Disponível para apps em produção (você registra o domínio)', 'Disponível para qualquer app que você mover para produção'],
    ['Apps inativos', `Tirados do ar após ${offline} dias sem visitas ou mudanças (exceto apps em produção)`, 'Configurado por você'],
    ['Limites e regras', 'Definidos por nós nos termos de uso', 'Definidos por você no painel de administração'],
    ['Agente de criação', 'Incluído com uma cota diária de solicitações', 'Opcional, usando sua própria assinatura do Claude ou chave de API'],
    ['Relatórios de uso', 'Nenhum', 'Resumo diário anônimo (versão, ambiente, configurações e contagens agregadas, nunca conteúdo dos apps ou dados pessoais). Pode ser desativado.'],
  ],

  moveTitle: 'Migrando entre edições',
  move:
    'Os mesmos apps rodam nas duas edições. Mova um app com Git criando um app de destino e fazendo push dos arquivos para lá, ou baixe um projeto .NET independente com o banco de dados SQLite incluído.',

  pickTitle: 'Qual opção se encaixa melhor',
  pickCloud: {
    title: 'Escolha genhttp.dev para',
    points: [
      'Colocar um app no ar rapidamente sem manter um servidor',
      'Compartilhar apps públicos com usuários em qualquer lugar',
      'Deixar hospedagem, segurança e atualizações por nossa conta',
    ],
  },
  pickCommunity: {
    title: 'Escolha a edição Community para',
    points: [
      'Manter apps e registros na sua própria infraestrutura',
      'Criar ferramentas internas para sua equipe ou rede privada',
      'Ter controle total sobre limites, regras e retenção',
    ],
  },

  startTitle: 'Primeiros passos',
  startCloud: {
    title: 'No genhttp.dev',
    text: 'Descreva um app na página de criação ou conecte o seu próprio agente de programação. Não é preciso criar conta.',
  },
  startCommunity: {
    title: 'No seu próprio servidor',
    text: 'Inicie o container com um único comando, abra o endereço dele e conecte seu agente. Os detalhes completos de configuração estão no README.',
  },
  connect: 'Conectar seu agente',
  readme: 'Ler o README',
  dockerHub: 'Ver no Docker Hub',

  sourceTitle: 'Código aberto',
  source: (github) => (
    <>
      O GenHTTP Lambda é distribuído sob a licença MIT. O código-fonte, as issues e os releases estão no{' '}
      {github('GitHub')}.
    </>
  ),
};
