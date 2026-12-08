import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Não foi possível carregar os logs.',
  hint: (capturing, memory) =>
    'Fluxo em tempo real de pedidos, saída da consola e erros.' +
    (capturing ? '' : ' A captura da saída da consola está desativada nesta instalação, por isso só são mostrados pedidos e erros.') +
    (memory ? ' Guardado num buffer circular em memória partilhado que abrange os últimos minutos a horas, limpo ao reiniciar o servidor.' : '') +
    ' Os endereços IP dos visitantes são ocultados.',
  featureHint: (capturing, memory) =>
    'Fluxo em tempo real de pedidos, saída e erros da pré-visualização deste rascunho.' +
    (capturing ? '' : ' A captura da saída da consola está desativada nesta instalação, por isso só são mostrados pedidos e erros.') +
    ' Mantido separado dos logs da tua app online.' +
    (memory ? ' Guardado em memória, abrangendo os últimos minutos a horas.' : ''),
  elsewhere:
    'Esta instalação encaminha os logs para um serviço de logs externo, pelo que não estão visíveis aqui. Testa a tua app diretamente ou pergunta ao operador do site se precisares de detalhes sobre erros.',
  nothingPreview: 'Ainda sem entradas no log. Abre a pré-visualização do rascunho para veres os pedidos aparecerem aqui.',
  search: 'Pesquisar',
  searchLabel: 'Pesquisar nos logs',
  resume: 'Retomar atualizações em tempo real',
  pause: 'Pausar atualizações em tempo real',
  paused: 'Em pausa',
  live: 'Em direto',
  show: 'Filtrar',
  all: 'Tudo',
  requests: 'Pedidos',
  output: 'Saída',
  problems: 'Erros',
  reading: 'A carregar os logs…',
  noProblems: 'Sem erros recentes no log.',
  nothing: 'Ainda sem entradas no log. Abre o endereço da tua lambda para veres os pedidos aparecerem aqui.',
  noMatch: 'Nenhuma entrada de log correspondente.',
  identical: (count) => `${count} linhas idênticas`,
  at: (domain) => `, em ${domain}`,
  from: (country) => `, de ${country}`,
};
