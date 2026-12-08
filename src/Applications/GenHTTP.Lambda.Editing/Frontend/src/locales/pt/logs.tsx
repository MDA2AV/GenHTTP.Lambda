import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Não foi possível carregar os logs.',
  hint: (capturing, memory) =>
    'Fluxo em tempo real de requisições, saída do console e erros.' +
    (capturing ? '' : ' A captura da saída do console está desativada nesta instalação, então apenas requisições e erros são mostrados.') +
    (memory ? ' Armazenado em um buffer circular compartilhado na memória, cobrindo os últimos minutos ou horas e limpo ao reiniciar o servidor.' : '') +
    ' Os endereços IP dos visitantes ficam ocultos.',
  featureHint: (capturing, memory) =>
    'Fluxo em tempo real de requisições, saída e erros da prévia deste rascunho.' +
    (capturing ? '' : ' A captura da saída do console está desativada nesta instalação, então apenas requisições e erros são mostrados.') +
    ' Mantido separado dos logs do seu app no ar.' +
    (memory ? ' Armazenado em memória, cobrindo os últimos minutos ou horas.' : ''),
  elsewhere:
    'Esta instalação encaminha os logs para um serviço de logs externo, por isso eles não ficam visíveis aqui. Teste seu app diretamente ou fale com o operador do site se precisar de detalhes de erros.',
  nothingPreview: 'Nenhuma entrada de log ainda. Abra a prévia do rascunho para ver as requisições aparecerem aqui.',
  search: 'Buscar',
  searchLabel: 'Buscar nos logs',
  resume: 'Retomar atualizações ao vivo',
  pause: 'Pausar atualizações ao vivo',
  paused: 'Pausado',
  live: 'Ao vivo',
  show: 'Filtrar',
  all: 'Tudo',
  requests: 'Requisições',
  output: 'Saída',
  problems: 'Erros',
  reading: 'Carregando logs…',
  noProblems: 'Nenhum erro recente no log.',
  nothing: 'Nenhuma entrada de log ainda. Abra o endereço da sua lambda para ver as requisições aparecerem aqui.',
  noMatch: 'Nenhuma entrada de log correspondente.',
  identical: (count) => `${count} linhas idênticas`,
  at: (domain) => `, em ${domain}`,
  from: (country) => `, de ${country}`,
};
