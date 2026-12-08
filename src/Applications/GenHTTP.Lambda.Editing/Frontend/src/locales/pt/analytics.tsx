import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Medido diretamente pela plataforma, sem cookies, sem código extra no seu app e sem necessidade de banner de consentimento.',
  loading: 'Carregando estatísticas de visitantes…',
  loadFailed: 'Não foi possível carregar as estatísticas de visitantes.',

  offTitle: 'Veja quem visita o seu app',
  offText:
    'Acompanhe visitantes diários, páginas mais acessadas, sites de origem, países e dispositivos a partir do momento em que você ativar o Analytics.',
  offPrivate: 'Sem cookies e sem necessidade de banner de consentimento',
  offAddresses: 'Nenhum endereço IP é armazenado, apenas totais diários',
  offKept: (days, tier) =>
    days >= 365
      ? 'Histórico completo de 12 meses armazenado e visível'
      : tier
        ? `Armazenado por 12 meses: veja os últimos ${days} dias, ou o ano completo com ${tier}`
        : `Armazenado por 12 meses, exibindo os últimos ${days} dias`,
  switchOn: 'Ativar Analytics',
  switchedOn: 'Analytics ativado. As primeiras visitas aparecerão em alguns minutos.',
  switchOnFailed: 'Não foi possível ativar o Analytics.',
  demo: 'O Analytics não registra visitas em demos. Crie uma cópia sua para acompanhar os visitantes.',

  range: 'Período',
  days: (days) => (days >= 365 ? '12 meses' : `${days} dias`),
  premiumRange: (tier) => `${tier} libera até 12 meses`,

  visitors: 'Visitantes',
  visitorsHint: 'Pessoas únicas que abriram uma página, contadas uma vez por dia. Mecanismos de busca e bots são excluídos.',
  views: 'Visualizações de página',
  viewsHint: 'Número total de vezes que uma página foi aberta.',
  bots: 'Incluir bots',
  botsHint: 'Inclui visualizações de mecanismos de busca, crawlers de IA e ferramentas automatizadas. Visitantes únicos contam apenas pessoas.',
  withBots: 'incl. bots',
  hits: 'Requisições',
  hitsHint: 'Todas as requisições atendidas pelo seu app, incluindo páginas, imagens e scripts.',
  versus: (days) => `vs. ${days} dias anteriores`,
  noChange: 'sem alteração',
  inDays: (days) => (days >= 365 ? 'nos últimos 12 meses' : `nos últimos ${days} dias`),

  perDay: {
    visitors: 'Visitantes por dia',
    views: 'Visualizações de página por dia',
    hits: 'Requisições por dia',
  },
  perWeek: {
    visitors: 'Visitantes por semana',
    views: 'Visualizações de página por semana',
    hits: 'Requisições por semana',
  },
  showValues: 'Mostrar tabela',
  showChart: 'Mostrar gráfico',
  day: 'Dia',
  week: 'Semana de',

  nobody: 'Nenhuma visita registrada neste período.',
  nobodyYet: 'Nenhuma visita registrada desde que o Analytics foi ativado. Novas visitas aparecem em alguns minutos.',

  pages: 'Páginas',
  pagesHint: 'Páginas mais visitadas do seu app.',
  pagesHintBots: 'Páginas mais visitadas (incluindo bots).',
  requested: 'Mais requisitados',
  requestedHint: 'Caminhos mais solicitados atendidos pelo seu app.',
  sources: 'Origens',
  sourcesHint: 'Sites que enviaram visitantes para o seu app. Mecanismos de busca informam apenas o domínio, não os termos pesquisados.',
  direct: 'Acesso direto, favorito ou app',
  countries: 'Países',
  countriesHint: 'País aproximado com base no registro da rede.',
  unknownCountry: 'Desconhecido',
  devices: 'Dispositivos',
  device: {
    desktop: 'Desktop',
    mobile: 'Celular',
    tablet: 'Tablet',
    bot: 'Bots',
    other: 'Outros',
  },
  browsers: 'Navegadores',
  systems: 'Sistemas operacionais',
  crawlers: 'Mecanismos de busca, IA e bots',
  crawlersHint: 'Ferramentas automatizadas que visitaram o seu app. Google, Bing, OpenAI, Apple e Perplexity só aparecem pelo nome quando verificados pelas faixas de IP publicadas por eles.',
  noCrawlers: 'Nenhum mecanismo de busca, crawler de IA ou bot visitou o app neste período.',
  confirmed: (name) => `Verificado pelas faixas de IP de crawlers publicadas por ${name}`,
  crawlerKinds: {
    'search-engine': 'Mecanismos de busca',
    'ai-crawler': 'Rastreadores de IA',
    'social-preview': 'Prévias de links em chats e redes sociais',
    advertising: 'Publicidade',
    seo: 'Ferramentas de SEO',
    monitoring: 'Monitoramento de disponibilidade',
    'feed-reader': 'Leitores de feeds',
    archiver: 'Arquivos da web',
    academic: 'Crawlers de pesquisa',
    scanner: 'Scanners de segurança',
    'browser-automation': 'Navegadores automatizados',
    'http-library': 'Scripts e bibliotecas',
    other: 'Outros bots',
    unconfirmed: 'Identificação de crawler não verificada',
  },
  other: 'Outros',
  showAll: (count) => `Mostrar todos os ${count}`,
  showFewer: 'Mostrar menos',
  share: (part, whole) => `${part} de ${whole}`,
  none: 'Ainda sem dados.',

  moreKept: (since, tier) => `Registrando desde ${since}. ${tier} libera o histórico completo de até 12 meses.`,
  premiumAsk: (tier) => `Perguntar sobre ${tier}`,
  premiumSubject: (tier) => `Solicitação sobre o plano ${tier}`,
  premiumBody: (address) => `Olá,\n\nGostaria de liberar o histórico completo de Analytics do meu app: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1 ? 'As contagens são agrupadas por dia em UTC e atualizadas a cada minuto.' : `As contagens são agrupadas por dia em UTC e atualizadas a cada ${minutes} minutos.`,
  updated: (time) => `Última atualização às ${time}.`,
  since: (date) => `Registrando desde ${date}.`,

  switchOff: 'Desativar Analytics',
  switchOffTitle: 'Desativar o Analytics?',
  switchOffText: 'O registro para imediatamente e todas as estatísticas salvas são excluídas permanentemente. Isso não pode ser desfeito.',
  keep: 'Manter ativado',
  switchOffConfirm: 'Desativar e excluir',
  switchedOff: 'Analytics desativado e estatísticas registradas excluídas.',
  switchOffFailed: 'Não foi possível desativar o Analytics.',
};
