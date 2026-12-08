import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Registado diretamente pela plataforma, sem cookies, sem código adicional na tua app e sem necessidade de aviso de consentimento.',
  loading: 'A carregar estatísticas de visitas…',
  loadFailed: 'Não foi possível carregar as estatísticas de visitas.',

  offTitle: 'Vê quem visita a tua app',
  offText:
    'Acompanha os visitantes diários, as páginas mais populares, os sites de origem, os países e os dispositivos a partir do momento em que ativares a análise de visitas.',
  offPrivate: 'Sem cookies nem avisos de consentimento',
  offAddresses: 'Sem guardar endereços IP, apenas totais diários',
  offKept: (days, tier) =>
    days >= 365
      ? 'Histórico completo de 12 meses guardado e visível'
      : tier
        ? `Guardado durante 12 meses: vê os últimos ${days} dias, ou o ano completo com o plano ${tier}`
        : `Guardado durante 12 meses, a mostrar os últimos ${days} dias`,
  switchOn: 'Ativar análise de visitas',
  switchedOn: 'Análise de visitas ativada. As primeiras visitas aparecerão dentro de alguns minutos.',
  switchOnFailed: 'Não foi possível ativar a análise de visitas.',
  demo: 'As visitas de uma demo não são registadas. Cria a tua própria cópia para acompanhar os visitantes.',

  range: 'Período',
  days: (days) => (days >= 365 ? '12 meses' : `${days} dias`),
  premiumRange: (tier) => `O plano ${tier} desbloqueia até 12 meses`,

  visitors: 'Visitantes',
  visitorsHint: 'Pessoas únicas que abriram uma página, contadas uma vez por dia. Motores de pesquisa e bots estão excluídos.',
  views: 'Visualizações de páginas',
  viewsHint: 'Número total de vezes que uma página foi aberta.',
  bots: 'Incluir bots',
  botsHint: 'Inclui visualizações de motores de pesquisa, crawlers de IA e ferramentas automáticas. Os visitantes únicos contam sempre apenas pessoas.',
  withBots: 'incl. bots',
  hits: 'Pedidos',
  hitsHint: 'Todos os pedidos processados pela tua app, incluindo páginas, imagens e scripts.',
  versus: (days) => `vs. ${days} dias anteriores`,
  noChange: 'sem alterações',
  inDays: (days) => (days >= 365 ? 'nos últimos 12 meses' : `nos últimos ${days} dias`),

  perDay: {
    visitors: 'Visitantes por dia',
    views: 'Visualizações de páginas por dia',
    hits: 'Pedidos por dia',
  },
  perWeek: {
    visitors: 'Visitantes por semana',
    views: 'Visualizações de páginas por semana',
    hits: 'Pedidos por semana',
  },
  showValues: 'Mostrar tabela',
  showChart: 'Mostrar gráfico',
  day: 'Dia',
  week: 'Semana de',

  nobody: 'Não foram registadas visitas neste período.',
  nobodyYet: 'Ainda não há visitas registadas desde que a análise de visitas foi ativada. As novas visitas aparecem dentro de alguns minutos.',

  pages: 'Páginas',
  pagesHint: 'As páginas mais visitadas da tua app.',
  pagesHintBots: 'As páginas mais visitadas (incluindo bots).',
  requested: 'Mais pedidos',
  requestedHint: 'Os caminhos mais pedidos à tua app.',
  sources: 'Origens',
  sourcesHint: 'Sites que enviaram visitantes para a tua app. Os motores de pesquisa indicam apenas o domínio, não o que foi pesquisado.',
  direct: 'Acesso direto, marcador ou app',
  countries: 'Países',
  countriesHint: 'País aproximado com base no registo da rede.',
  unknownCountry: 'Desconhecido',
  devices: 'Dispositivos',
  device: {
    desktop: 'Computador',
    mobile: 'Telemóvel',
    tablet: 'Tablet',
    bot: 'Bots',
    other: 'Outro',
  },
  browsers: 'Browsers',
  systems: 'Sistemas operativos',
  crawlers: 'Motores de pesquisa, IA e bots',
  crawlersHint: 'Ferramentas automáticas que visitaram a tua app. Google, Bing, OpenAI, Apple e Perplexity só aparecem pelo nome quando são verificadas através dos intervalos de IP que publicam.',
  noCrawlers: 'Nenhum motor de pesquisa, crawler de IA ou bot visitou a app neste período.',
  confirmed: (name) => `Verificado através dos intervalos de IP de crawlers publicados por ${name}`,
  crawlerKinds: {
    'search-engine': 'Motores de pesquisa',
    'ai-crawler': 'Crawlers de IA',
    'social-preview': 'Pré-visualizações de links em chats e redes sociais',
    advertising: 'Publicidade',
    seo: 'Ferramentas de SEO',
    monitoring: 'Monitorização de disponibilidade',
    'feed-reader': 'Leitores de feeds',
    archiver: 'Arquivos da web',
    academic: 'Crawlers de investigação',
    scanner: 'Verificadores de segurança',
    'browser-automation': 'Browsers automatizados',
    'http-library': 'Scripts e bibliotecas',
    other: 'Outros bots',
    unconfirmed: 'Crawler não verificado',
  },
  other: 'Outros',
  showAll: (count) => `Mostrar todos os ${count}`,
  showFewer: 'Mostrar menos',
  share: (part, whole) => `${part} de ${whole}`,
  none: 'Ainda sem dados.',

  moreKept: (since, tier) => `A registar desde ${since}. O plano ${tier} desbloqueia todo o histórico até 12 meses.`,
  premiumAsk: (tier) => `Pergunta pelo plano ${tier}`,
  premiumSubject: (tier) => `Pedido sobre o plano ${tier}`,
  premiumBody: (address) => `Olá,\n\nGostaria de desbloquear todo o histórico da análise de visitas da minha app: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1
      ? 'Os dados são agrupados por dia em UTC e atualizados a cada minuto.'
      : `Os dados são agrupados por dia em UTC e atualizados a cada ${minutes} minutos.`,
  updated: (time) => `Última atualização às ${time}.`,
  since: (date) => `A registar desde ${date}.`,

  switchOff: 'Desativar análise de visitas',
  switchOffTitle: 'Desativar análise de visitas?',
  switchOffText: 'O registo termina imediatamente e todas as estatísticas guardadas são apagadas em definitivo. Esta ação não pode ser desfeita.',
  keep: 'Manter ativa',
  switchOffConfirm: 'Desativar e apagar',
  switchedOff: 'Análise de visitas desativada e estatísticas guardadas apagadas.',
  switchOffFailed: 'Não foi possível desativar a análise de visitas.',
};
