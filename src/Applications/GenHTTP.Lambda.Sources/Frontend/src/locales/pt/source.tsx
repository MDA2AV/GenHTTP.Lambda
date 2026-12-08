import type { SourceMessages } from '../en/source';

/** Os textos das páginas de código aberto, /source e cada projeto abaixo dela, em português. */
export const source: SourceMessages = {
  shell: {
    section: 'Código aberto',
    home: (platform) => `${platform}, página inicial`,
  },

  lambda: {
    label: 'O que é uma lambda?',
    text: (platform) =>
      `Um app web hospedado em ${platform}: descreva o que você precisa, um agente de IA o escreve em C# e ele fica no ar em minutos, com URL própria e histórico completo de versões.`,
    build: 'Criar o seu',
  },

  catalog: {
    eyebrow: 'Código aberto',
    title: 'Explore apps de código aberto',
    intro:
      'Apps cujos donos publicaram o código-fonte, com histórico de versões, documentação e testes. Explore o código online ou baixe um projeto .NET independente.',
    searchLabel: 'Buscar projetos',
    searchPlaceholder: 'Busque por nome ou descrição',
    orderLabel: 'Ordenar por',
    orders: {
      stars: 'Mais estrelas',
      updated: 'Atualizados recentemente',
      published: 'Publicados recentemente',
    },
    counted: (total) => (total === 1 ? '1 projeto' : `${total} projetos`),
    failed: 'Não foi possível carregar os projetos.',
    loadingMore: 'Carregando mais…',
    showMore: 'Mostrar mais',
    nothingTitle: 'Nenhum projeto publicado ainda',
    nothing: (tab) => (
      <>
        Criou algo com que outras pessoas podem aprender? Abra o editor do seu app, acesse {tab('Código aberto')}, escolha
        uma licença e publique o código aqui.
      </>
    ),
    noMatchTitle: 'Nenhum projeto encontrado',
    noMatch: (query) => `Nenhum projeto publicado corresponde a “${query}”.`,
    clear: 'Mostrar todos os projetos',
    yoursTitle: 'Publique seu projeto',
    yours: (tab) => (
      <>
        Abra o editor do seu app e acesse {tab('Código aberto')}, ou peça ao seu agente para publicá-lo. Só quem tem a chave
        de edição pode publicar sob a licença escolhida, e os dados do app (registros, arquivos e segredos) nunca são
        incluídos.
      </>
    ),
    build: 'Criar um app',
    online: 'No ar',
    offline: 'Fora do ar',
    changed: (ago) => `atualizado ${ago}`,
    stars: (count) => (count === 1 ? '1 estrela' : `${count} estrelas`),
  },

  project: {
    loading: 'Carregando código-fonte…',
    failed: 'Não foi possível carregar o código-fonte.',
    missingTitle: 'Código-fonte publicado não encontrado',
    missing: 'O dono pode ter removido a publicação, ou não existe nenhuma lambda neste endereço.',
    all: 'Todos os projetos',
    by: (name) => `por ${name}`,
    versions: (count) => (count === 1 ? '1 versão' : `${count} versões`),
    onlineAt: (address) => <>No ar em {address}</>,
    offline: 'Fora do ar no momento',
    openApp: 'Abrir app',
    opens: (address) => `Abre ${address} em uma nova aba`,
    published: (ago) => `Publicado ${ago}`,
    changed: (ago) => `Atualizado ${ago}`,
    picture: (name) => `Captura de tela de ${name}`,
    tabsLabel: 'Seções do projeto',
    tabs: {
      code: 'Código',
      docs: 'Documentação',
      tests: 'Testes',
      changes: 'Mudanças',
    },
  },

  versions: {
    label: 'Versão',
    choose: 'Trocar versão',
    newest: 'mais recente',
    online: 'no ar',
    older: (version, ago, newest) =>
      `Você está vendo a versão ${version}, salva ${ago}. A mais recente é a versão ${newest}.`,
    toNewest: 'Ver a mais recente',
    noChange: 'Nenhuma nota sobre a mudança',
  },

  star: {
    star: 'Estrela',
    add: 'Dar uma estrela a este projeto',
    remove: 'Remover estrela',
    count: (count) => (count === 1 ? '1 estrela' : `${count} estrelas`),
    failed: 'Não foi possível atualizar a estrela.',
  },
  clone: {
    button: 'Código',
    title: 'Clonar com Git',
    what: (oldest, newest) =>
      oldest === newest
        ? `Inclui a versão atual em main, com a tag v${newest}.`
        : `Inclui todas as versões em main, com tags de v${oldest} a v${newest}, com main na mais recente.`,
    readOnly:
      'Repositório somente leitura. Para desenvolver a partir dele, crie a sua própria lambda e copie esses arquivos para lá (veja o AGENTS.md no repositório e confira a licença).',
  },

  download: {
    title: (version) => `Baixar versão ${version}`,
    what:
      'Um projeto .NET 10 independente com Dockerfile, documentação, testes e licença. Os dados do app (registros, arquivos salvos e segredos) nunca são incluídos.',
    zip: 'Baixar ZIP',
    preparing: 'Preparando download…',
    slow: 'O primeiro download de uma versão é empacotado sob demanda e pode levar um instante.',
    failed: 'Não foi possível preparar o download do projeto. Tente novamente.',
    run: 'Rodar localmente',
    local: 'Com o SDK do .NET 10:',
    container: 'Ou com Docker:',
    agent: 'Ou abra a pasta com o seu agente de programação para continuar o projeto respeitando a licença.',
    copy: 'Copiar',
    copied: 'Copiado',
  },

  tree: {
    label: 'Arquivos',
    files: (count) => (count === 1 ? '1 arquivo' : `${count} arquivos`),
    packing: 'Carregando arquivos da versão…',
    packingSlow: 'Na primeira vez que uma versão é aberta, ela é empacotada sob demanda, o que pode levar um instante em projetos maiores.',
    failed: 'Não foi possível carregar os arquivos desta versão.',
    legend: 'Categorias de arquivos',
    kinds: {
      code: 'O código C# da lambda e os arquivos-fonte auxiliares',
      resource: 'Recursos servidos e migrações: páginas, scripts, estilos, imagens e migrações do banco de dados',
      docs: 'Visão geral do produto e decisões de design',
      tests: 'Documentação e scripts de teste',
      platform: 'Adaptações locais da plataforma para execução independente',
      project: 'Ponto de entrada do host, arquivo de projeto, Dockerfile e licença',
    },
    short: {
      code: 'Código',
      resource: 'Recursos',
      docs: 'Docs',
      tests: 'Testes',
      platform: 'Plataforma',
      project: 'Projeto',
    },
  },

  file: {
    loading: 'Carregando…',
    failed: 'Não foi possível carregar este arquivo.',
    missing: (path) => `${path} não existe nesta versão.`,
    binary: 'Arquivo binário não pode ser exibido.',
    tooLarge: 'Este arquivo é grande demais para ser exibido aqui.',
    download: 'Baixar',
    raw: 'Original',
    rawTitle: 'Abrir arquivo bruto',
    copy: 'Copiar',
    copied: 'Copiado',
    lines: (count) => (count === 1 ? '1 linha' : `${count} linhas`),
    plain: 'Destaque de sintaxe desativado para arquivos grandes.',
    line: (line) => `Linha ${line}`,
  },

  docs: {
    pages: 'Páginas',
    product: 'Visão geral',
    decisions: 'Decisões',
    loading: 'Carregando…',
    failed: 'Não foi possível carregar esta página.',
    noneTitle: 'Sem documentação nesta versão',
    none: 'A documentação fica em docs/ e explica o que o app faz, para quem é e as principais decisões de design.',
  },

  tests: {
    files: 'Scripts e dados',
    noneTitle: 'Sem notas de teste nesta versão',
    none: 'As instruções de teste ficam em tests/README.md junto com os scripts de teste.',
  },

  changes: {
    title: 'Histórico de versões',
    intro: 'Versões salvas são imutáveis. Cada item descreve o que mudou naquela versão.',
    agent: 'Criado por um agente',
    online: 'no ar',
    browse: 'Explorar código',
    noChange: 'Sem nota',
  },
};
