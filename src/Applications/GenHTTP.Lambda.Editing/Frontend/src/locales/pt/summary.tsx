import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'Carregando visão geral…',
  readDocs: 'Ler documentação',
  hint: (since, kept, retention, tier) =>
    `O tráfego é contado desde a última inicialização do servidor (${since}). ` +
    (kept
      ? `Esta lambda permanece no ar enquanto estiver ativa e é removida após ${retention} dias sem visitas ou mudanças.`
      : `Esta lambda está no plano ${tier}, portanto permanece no ar e armazenada independentemente da atividade.`),
  onlineFor: (duration, version) => (
    <>
      No ar há {duration('algum tempo')}, servindo a versão {version}.
    </>
  ),
  offline: 'Fora do ar. Faça deploy de uma versão para começar a atender requisições.',
  nothing: 'Nenhum código salvo ainda.',
  requestsToday: 'requisições hoje',
  lastHour: (count) => `${count} na última hora`,
  hourly: 'Requisições por hora (últimas 24 horas)',
  failed: 'com falha',
  failedTitle: (failed, rejected) =>
    `${failed} erros de servidor e ${rejected} requisições não encontradas ou recusadas nas últimas 24 horas`,
  average: 'tempo médio de resposta',
  noneYet: 'nenhuma ainda',
  lastVisit: 'última visita',
  problems: 'Erros recentes detectados',
  openLog: 'Abrir logs',
  latest: 'Última versão',
  allVersions: 'Todas as versões',
  noDescription: 'Sem descrição',
  version: (version) => `Versão ${version}`,
  notOnline: 'ainda não está no ar',
  wanted: 'Solicitação',
  noVersions: 'Nenhuma versão ainda.',
  inProgress: 'Em andamento',
  allFeatures: 'Todos os rascunhos',
  previewOnline: 'Prévia em execução',
  previewOffline: 'Prévia fora do ar',
  behind: 'desatualizado',
  storage: 'Armazenamento',
  versionAllowance: 'Código e recursos',
  data: 'Dados',
};
