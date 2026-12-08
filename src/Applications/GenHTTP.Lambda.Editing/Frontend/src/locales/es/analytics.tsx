import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'La plataforma registra las visitas directamente, sin cookies, sin código adicional en tu app y sin necesidad de aviso de consentimiento.',
  loading: 'Cargando estadísticas de visitas…',
  loadFailed: 'No se pudieron cargar las estadísticas de visitas.',

  offTitle: 'Descubre quién visita tu app',
  offText:
    'Consulta las visitas diarias, las páginas más visitadas, los sitios de origen, los países y los dispositivos desde el momento en que actives la analítica.',
  offPrivate: 'Sin cookies ni aviso de consentimiento',
  offAddresses: 'No se guardan direcciones IP, solo totales diarios',
  offKept: (days, tier) =>
    days >= 365
      ? 'Historial completo de 12 meses guardado y visible'
      : tier
        ? `Se guarda durante 12 meses: consulta los últimos ${days} días, o el año completo con ${tier}`
        : `Se guarda durante 12 meses; se muestran los últimos ${days} días`,
  switchOn: 'Activar analítica',
  switchedOn: 'Analítica activada. Las primeras visitas aparecerán en unos minutos.',
  switchOnFailed: 'No se pudo activar la analítica.',
  demo: 'Las demos no registran analítica. Crea tu propia copia para medir las visitas.',

  range: 'Periodo',
  days: (days) => (days >= 365 ? '12 meses' : `${days} días`),
  premiumRange: (tier) => `${tier} desbloquea hasta 12 meses`,

  visitors: 'Visitantes',
  visitorsHint: 'Personas únicas que abrieron una página, contadas una vez al día. No incluye buscadores ni bots.',
  views: 'Visualizaciones de página',
  viewsHint: 'Número total de veces que se abrió una página.',
  bots: 'Incluir bots',
  botsHint: 'Incluye las visitas a páginas de buscadores, rastreadores de IA y herramientas automatizadas. Los visitantes únicos siempre cuentan solo personas.',
  withBots: 'con bots',
  hits: 'Peticiones',
  hitsHint: 'Todas las solicitudes atendidas por tu app, incluidas páginas, imágenes y scripts.',
  versus: (days) => `frente a los ${days} días anteriores`,
  noChange: 'sin cambios',
  inDays: (days) => (days >= 365 ? 'en los últimos 12 meses' : `en los últimos ${days} días`),

  perDay: {
    visitors: 'Visitantes por día',
    views: 'Visualizaciones de página por día',
    hits: 'Peticiones por día',
  },
  perWeek: {
    visitors: 'Visitantes por semana',
    views: 'Visualizaciones de página por semana',
    hits: 'Peticiones por semana',
  },
  showValues: 'Mostrar tabla',
  showChart: 'Mostrar gráfico',
  day: 'Día',
  week: 'Semana del',

  nobody: 'No hay visitas registradas en este periodo.',
  nobodyYet: 'Aún no hay visitas desde que se activó la analítica. Las nuevas visitas aparecen en unos minutos.',

  pages: 'Páginas',
  pagesHint: 'Páginas más visitadas de tu app.',
  pagesHintBots: 'Páginas más visitadas (incluyendo bots).',
  requested: 'Lo más pedido',
  requestedHint: 'Rutas más solicitadas en tu app.',
  sources: 'Sitios de origen',
  sourcesHint: 'Sitios web que enviaron visitantes a tu app. Los buscadores solo informan de su dominio, no de las búsquedas realizadas.',
  direct: 'Directo, marcador o app',
  countries: 'Países',
  countriesHint: 'País aproximado según el registro de red.',
  unknownCountry: 'Desconocido',
  devices: 'Dispositivos',
  device: {
    desktop: 'Escritorio',
    mobile: 'Móvil',
    tablet: 'Tableta',
    bot: 'Bots',
    other: 'Otros',
  },
  browsers: 'Navegadores',
  systems: 'Sistemas operativos',
  crawlers: 'Buscadores, IA y bots',
  crawlersHint: 'Herramientas automatizadas que visitaron tu app. Google, Bing, OpenAI, Apple y Perplexity solo aparecen por nombre cuando se verifican con sus rangos de IP publicados.',
  noCrawlers: 'No hubo visitas de buscadores, rastreadores de IA ni bots en este periodo.',
  confirmed: (name) => `Verificado con los rangos de IP publicados por ${name} para sus rastreadores`,
  crawlerKinds: {
    'search-engine': 'Buscadores',
    'ai-crawler': 'Rastreadores de IA',
    'social-preview': 'Vistas previas de enlaces en chats y redes sociales',
    advertising: 'Publicidad',
    seo: 'Herramientas de SEO',
    monitoring: 'Monitorización de disponibilidad',
    'feed-reader': 'Lectores de feeds',
    archiver: 'Archivos web',
    academic: 'Rastreadores de investigación',
    scanner: 'Escáneres de seguridad',
    'browser-automation': 'Navegadores automatizados',
    'http-library': 'Scripts y bibliotecas',
    other: 'Otros bots',
    unconfirmed: 'Rastreador sin verificar',
  },
  other: 'Otros',
  showAll: (count) => `Mostrar los ${count}`,
  showFewer: 'Mostrar menos',
  share: (part, whole) => `${part} de ${whole}`,
  none: 'Aún no hay datos.',

  moreKept: (since, tier) => `Registrando desde ${since}. ${tier} desbloquea el historial completo de hasta 12 meses.`,
  premiumAsk: (tier) => `Preguntar por ${tier}`,
  premiumSubject: (tier) => `Consulta sobre el plan ${tier}`,
  premiumBody: (address) => `Hola:\n\nMe gustaría desbloquear el historial completo de analítica para mi app: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1
      ? 'Los datos se agrupan por día (UTC) y se actualizan cada minuto.'
      : `Los datos se agrupan por día (UTC) y se actualizan cada ${minutes} minutos.`,
  updated: (time) => `Última actualización: ${time}.`,
  since: (date) => `Registrando desde ${date}.`,

  switchOff: 'Desactivar analítica',
  switchOffTitle: '¿Desactivar la analítica?',
  switchOffText: 'El registro se detiene de inmediato y todas las estadísticas guardadas se eliminan de forma permanente. Esta acción no se puede deshacer.',
  keep: 'Mantener activada',
  switchOffConfirm: 'Desactivar y eliminar',
  switchedOff: 'Analítica desactivada y estadísticas eliminadas.',
  switchOffFailed: 'No se pudo desactivar la analítica.',
};
