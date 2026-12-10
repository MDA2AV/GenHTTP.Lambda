import type { SourceMessages } from '../en/source';

/** Os textos das páginas de código aberto, /source e cada projeto abaixo dela, em português europeu. */
export const source: SourceMessages = {
  shell: {
    section: 'Código aberto',
    home: (platform) => `${platform}, página inicial`,
  },

  lambda: {
    label: 'O que é uma lambda?',
    text: (platform) =>
      `Uma app web alojada em ${platform}: descreve o que precisas, um agente de IA escreve-a em C# e fica online no seu próprio URL em minutos, com o histórico completo de versões.`,
    build: 'Cria a tua app',
  },

  catalog: {
    eyebrow: 'Código aberto',
    title: 'Explora apps de código aberto',
    intro:
      'Apps cujos donos publicaram o código-fonte, completo com histórico de versões, documentação e testes. Explora o código online ou transfere um projeto .NET autónomo.',
    searchLabel: 'Pesquisar projetos',
    searchPlaceholder: 'Pesquisar por nome ou descrição',
    orderLabel: 'Ordenar por',
    orders: {
      stars: 'Mais estrelas',
      updated: 'Atualizados recentemente',
      published: 'Publicados recentemente',
    },
    counted: (total) => (total === 1 ? '1 projeto' : `${total} projetos`),
    failed: 'Não foi possível carregar os projetos.',
    loadingMore: 'A carregar mais…',
    showMore: 'Mostrar mais',
    nothingTitle: 'Ainda não há projetos publicados',
    nothing: (tab) => (
      <>
        Criaste algo com que outros possam aprender? Abre o editor da tua app, vai a {tab('Código aberto')}, escolhe uma
        licença e publica o código aqui.
      </>
    ),
    noMatchTitle: 'Nenhum projeto correspondente',
    noMatch: (query) => `Nenhum projeto publicado corresponde a «${query}».`,
    clear: 'Mostrar todos os projetos',
    yoursTitle: 'Publica o teu projeto',
    yours: (tab) => (
      <>
        Abre o editor da tua app e vai a {tab('Código aberto')}, ou pede ao teu agente para o publicar. Só quem tem a
        chave de edição pode publicar sob a licença escolhida, e os dados da app (registos, ficheiros e segredos) nunca
        são incluídos.
      </>
    ),
    build: 'Criar uma app',
    online: 'Online',
    offline: 'Offline',
    changed: (ago) => `atualizado ${ago}`,
    stars: (count) => (count === 1 ? '1 estrela' : `${count} estrelas`),
  },

  project: {
    loading: 'A carregar o código-fonte…',
    failed: 'Não foi possível carregar o código-fonte.',
    missingTitle: 'Nenhum código-fonte publicado encontrado',
    missing: 'O dono pode ter retirado a publicação, ou não existe nenhuma lambda neste endereço.',
    all: 'Todos os projetos',
    by: (name) => `por ${name}`,
    versions: (count) => (count === 1 ? '1 versão' : `${count} versões`),
    onlineAt: (address) => <>Online em {address}</>,
    offline: 'Atualmente offline',
    openApp: 'Abrir app',
    opens: (address) => `Abre ${address} num novo separador`,
    published: (ago) => `Publicado ${ago}`,
    changed: (ago) => `Atualizado ${ago}`,
    picture: (name) => `Captura de ecrã de ${name}`,
    tabsLabel: 'Secções do projeto',
    tabs: {
      code: 'Código',
      docs: 'Documentação',
      tests: 'Testes',
      changes: 'Alterações',
    },
  },

  versions: {
    label: 'Versão',
    choose: 'Mudar de versão',
    newest: 'mais recente',
    online: 'online',
    older: (version, ago, newest) =>
      `A ver a versão ${version}, guardada ${ago}. A mais recente é a versão ${newest}.`,
    toNewest: 'Ver a mais recente',
    noChange: 'Sem nota de alteração',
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
        ? `Inclui a versão atual em main, com a etiqueta v${newest}.`
        : `Inclui todas as versões em main, com as etiquetas v${oldest} a v${newest}, estando main na mais recente.`,
    readOnly:
      'Repositório só de leitura. Para construir a partir dele, cria a tua própria lambda e copia estes ficheiros (consulta o AGENTS.md no repositório e verifica a licença).',
  },

  download: {
    title: (version) => `Transferir versão ${version}`,
    what:
      'Um projeto .NET 10 autónomo com Dockerfile, documentação, testes e licença. Os dados da app (registos, ficheiros guardados e segredos) nunca são incluídos.',
    zip: 'Transferir ZIP',
    preparing: 'A preparar a transferência…',
    slow: 'A primeira transferência de uma versão é empacotada no momento e pode demorar um pouco.',
    failed: 'Não foi possível preparar a transferência do projeto. Tenta novamente.',
    run: 'Correr localmente',
    local: 'Com o SDK do .NET 10:',
    container: 'Ou com Docker:',
    agent: 'Ou abre a pasta com o teu agente de programação para continuar a partir dela, respeitando a licença.',
    copy: 'Copiar',
    copied: 'Copiado',
  },

  tree: {
    label: 'Ficheiros',
    files: (count) => (count === 1 ? '1 ficheiro' : `${count} ficheiros`),
    packing: 'A carregar os ficheiros da versão…',
    packingSlow: 'Da primeira vez que uma versão é aberta, é empacotada no momento, o que pode demorar um pouco em projetos maiores.',
    failed: 'Não foi possível carregar os ficheiros desta versão.',
    legend: 'Categorias de ficheiros',
    kinds: {
      code: 'O código C# da lambda e os ficheiros de suporte',
      resource: 'Recursos servidos e migrações: páginas, scripts, estilos, imagens e migrações da base de dados',
      docs: 'Visão geral do produto e decisões de arquitetura',
      tests: 'Documentação e scripts de testes',
      platform: 'Adaptações locais da plataforma para execução autónoma',
      project: 'Ponto de entrada do host, ficheiro do projeto, Dockerfile e licença',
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
    loading: 'A carregar…',
    failed: 'Não foi possível carregar este ficheiro.',
    missing: (path) => `${path} não existe nesta versão.`,
    binary: 'Não é possível mostrar ficheiros binários.',
    tooLarge: 'Este ficheiro é demasiado grande para ser mostrado aqui.',
    download: 'Transferir',
    raw: 'Original',
    rawTitle: 'Abrir ficheiro original',
    copy: 'Copiar',
    copied: 'Copiado',
    lines: (count) => (count === 1 ? '1 linha' : `${count} linhas`),
    plain: 'Realce de sintaxe desativado em ficheiros grandes.',
    line: (line) => `Linha ${line}`,
  },

  docs: {
    pages: 'Páginas',
    product: 'Visão geral',
    decisions: 'Decisões',
    loading: 'A carregar…',
    failed: 'Não foi possível carregar esta página.',
    noneTitle: 'Sem documentação nesta versão',
    none: 'A documentação fica em docs/ e explica o que a app faz, a quem se destina e as principais decisões de arquitetura.',
  },

  tests: {
    files: 'Scripts e dados',
    noneTitle: 'Sem notas de testes nesta versão',
    none: 'As instruções de testes ficam em tests/README.md, juntamente com os scripts de teste.',
  },

  changes: {
    title: 'Histórico de versões',
    intro: 'As versões guardadas são imutáveis. Cada entrada descreve o que mudou nessa versão.',
    agent: 'Criado por um agente',
    online: 'online',
    browse: 'Explorar código',
    noChange: 'Sem nota',
  },
};
