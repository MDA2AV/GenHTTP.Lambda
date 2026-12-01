import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Não foi possível ler o log.',
  hint: (capturing, memory) =>
    'Pedidos, o que a lambda escreveu na consola e o que correu mal, em tempo real.' +
    (capturing ? '' : ' Esta instalação não guarda o que as lambdas escrevem na consola, por isso só aparecem pedidos e erros.') +
    (memory ? ' Fica em memória e é partilhado por todas as lambdas daqui, por isso recua entre alguns minutos e algumas horas, e fica vazio depois de um reinício.' : '') +
    ' Os endereços dos visitantes não são mostrados.',
  featureHint: (capturing, memory) =>
    'O que a pré-visualização deste rascunho respondeu, escreveu na consola e lançou, em tempo real.' +
    (capturing ? '' : ' Esta instalação não guarda o que as lambdas escrevem na consola, por isso só aparecem pedidos e erros.') +
    ' Fica separado do log da própria lambda, que nunca mostra a pré-visualização.' +
    (memory ? ' Fica em memória, por isso recua entre alguns minutos e algumas horas.' : ''),
  elsewhere:
    'Esta instalação envia o seu log para um sistema de logs próprio, por isso não pode ser lido aqui: quem gere a instalação lê-o lá. Para ver se a tua app funciona, abre-a - e pergunta a essa pessoa quando algo correr mal.',
  nothingPreview: 'Ainda nada. Abre a pré-visualização do rascunho e os pedidos aparecem aqui.',
  search: 'Pesquisar',
  searchLabel: 'Pesquisar no log',
  resume: 'Mostrar as novas linhas à medida que chegam',
  pause: 'Parar de acrescentar linhas enquanto lês',
  paused: 'Em pausa',
  live: 'Em direto',
  show: 'Mostrar',
  all: 'Tudo',
  requests: 'Pedidos',
  output: 'Consola',
  problems: 'Problemas',
  reading: 'A ler o log…',
  noProblems: 'Nada correu mal, pelo menos que o log ainda se lembre.',
  nothing: 'Ainda nada. Abre o endereço da lambda e os pedidos aparecem aqui.',
  noMatch: 'Nenhum resultado.',
  identical: (count) => `${count} linhas idênticas`,
  at: (domain) => `, em ${domain}`,
  from: (country) => `, de ${country}`,
};
