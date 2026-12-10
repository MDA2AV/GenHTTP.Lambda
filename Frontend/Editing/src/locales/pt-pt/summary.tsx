import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'A carregar vista geral…',
  readDocs: 'Ler documentação',
  hint: (since, kept, retention, tier) =>
    `O tráfego é contado desde o último arranque do servidor (${since}). ` +
    (kept
      ? `Esta lambda fica online enquanto tiver atividade e é removida após ${retention} dias sem visitas nem alterações.`
      : `Esta lambda está no nível ${tier}, por isso mantém-se online e guardada independentemente da atividade.`),
  onlineFor: (duration, version) => (
    <>
      Online há {duration('algum tempo')}, a servir a versão {version}.
    </>
  ),
  offline: 'Offline. Faz deploy de uma versão para começar a servir pedidos.',
  nothing: 'Ainda não há código guardado.',
  requestsToday: 'pedidos hoje',
  lastHour: (count) => `${count} na última hora`,
  hourly: 'Pedidos por hora (últimas 24 horas)',
  failed: 'com erro',
  failedTitle: (failed, rejected) =>
    `${failed} erros de servidor e ${rejected} pedidos não encontrados ou recusados nas últimas 24 horas`,
  average: 'tempo médio de resposta',
  noneYet: 'ainda nenhuma',
  lastVisit: 'última visita',
  problems: 'Erros recentes detetados',
  openLog: 'Abrir logs',
  latest: 'Última versão',
  allVersions: 'Todas as versões',
  noDescription: 'Sem descrição',
  version: (version) => `Versão ${version}`,
  notOnline: 'ainda não está online',
  wanted: 'Pedido',
  noVersions: 'Ainda não há versões.',
  inProgress: 'Em curso',
  allFeatures: 'Todos os rascunhos',
  previewOnline: 'Pré-visualização em execução',
  previewOffline: 'Pré-visualização offline',
  behind: 'desatualizado',
  storage: 'Armazenamento',
  versionAllowance: 'Código e recursos',
  data: 'Dados',
};
