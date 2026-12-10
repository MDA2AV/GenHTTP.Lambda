import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Deploys ficam no ar enquanto estiverem ativos${until ? ` (atualmente até ${until} sem tráfego)` : ''}. Qualquer visita ou novo deploy reinicia essa contagem.`,
  takeOffline: 'Tirar do ar',
  readFailed: 'Não foi possível carregar o histórico de deploys.',
  reading: 'Carregando histórico de deploys…',
  none: 'Nenhum deploy ainda.',
  noDescription: 'Sem descrição',
  deployed: (when, by) => `Deploy em ${when} por ${by}`,
  duration: 'Tempo no ar',
  online: 'no ar',
  short: {
    replaced: 'substituído',
    stopped: 'tirado do ar',
    expired: 'expirou',
    admin: 'interrompido pelo operador',
    ended: 'encerrado',
  },
  putBack: (version) => `Restaurar versão ${version}`,
  timeline: 'Versões ativas nos últimos 7 dias',
  block: (version, from, to) => `Versão ${version}, de ${from} até ${to ?? 'agora'}`,
  weekAgo: 'há 7 dias',
  now: 'agora',
};
