import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Um rascunho permite-te testar alterações num link de pré-visualização separado, com dados de teste, antes de mais alguém as ver. Os visitantes continuam a usar a tua app ativa até pores o rascunho online.',
  newFeature: 'Novo rascunho',
  full: (limit) => `Atingiste o limite de ${limit} rascunhos ativos. Põe um online ou descarta um primeiro.`,
  emptyTitle: 'Sem rascunhos ativos',
  emptyText:
    'Os rascunhos permitem-te pré-visualizar alterações em segurança antes de as pores online. Quando o agente preparar alterações para reveres, aparecem aqui.',
  start: 'Novo rascunho',
  askAgentNew: 'Pedir uma alteração ao agente',
  noChange: 'Ainda sem descrição da alteração',
  behindTitle: 'A tua app mudou desde que este rascunho foi criado',
  behind: () => 'desatualizado',
  branchTitle: 'Ramo Git deste rascunho',
  previewOnline: 'pré-visualização a correr',
  previewOutdated: 'pré-visualização desatualizada',
  previewOffline: 'pré-visualização offline',
  changed: 'atualizado',
  openPreview: 'Experimentar',
  openPreviewTitle: 'Abrir pré-visualização num novo separador',
  count: (open, limit) => `${open} de ${limit} rascunhos`,
  loading: 'A carregar o rascunho…',
  readFailed: 'Não foi possível carregar este rascunho.',

  newTitle: 'Novo rascunho',
  newText:
    'Cria uma cópia de pré-visualização separada da tua app com dados de teste. Testa aqui à vontade sem afetar os visitantes atuais.',
  newTextFiles:
    'As tuas edições por guardar serão guardadas neste rascunho para as poderes pré-visualizar antes de as pores online.',
  name: 'Nome',
  namePlaceholder: 'Ranking',
  wanted: 'O que deve fazer?',
  wantedPlaceholder: 'Opcional. Guardar as dez melhores pontuações e mostrá-las no fim de cada jogo.',
  olderBase: (newest) =>
    `Partir de uma versão mais antiga torna este rascunho logo desatualizado. É preciso trazer as alterações até à versão ${newest} antes de poder ficar online.`,
  create: 'Criar rascunho',
  createFailed: 'Não foi possível criar o rascunho.',
  retry: 'Tentar novamente',
  madeNotSaved: (name) =>
    `O rascunho «${name}» foi criado, mas ainda não foi possível guardar nele as tuas edições. Tenta novamente ou fecha esta janela e abre-o em Rascunhos.`,
  created: (name) => `Rascunho «${name}» criado.`,
  cancel: 'Cancelar',

  featureHint:
    'Uma cópia de pré-visualização da tua app com dados de teste. Os visitantes não verão estas alterações até pores o rascunho online.',
  askAgent: 'Pedir ao agente',
  askCatchUp: 'Pedir ao agente para atualizar o rascunho',
  catchUp: 'Atualiza este rascunho com as alterações mais recentes online, mantendo as suas próprias alterações.',
  editCode: 'Editar código',
  deployPreview: 'Iniciar pré-visualização',
  updatePreview: 'Atualizar pré-visualização',
  previewDeployed: 'Pré-visualização em execução.',
  previewFailed: 'Não foi possível iniciar a pré-visualização.',
  previewStopped: 'Pré-visualização parada.',
  previewRejected: 'A pré-visualização não foi atualizada',
  previewNotCompiling: 'O código não compila, por isso a pré-visualização continua a mostrar a última versão que compilou.',
  started: 'Criado',
  changes: () => 'Ficheiros alterados',
  noChanges: () => 'Ainda sem alterações.',
  editNotes: 'Nome e notas',
  what: 'O que é que altera?',
  whatPlaceholder: 'Adiciona uma tabela de classificação com as dez melhores pontuações',
  missed: () => 'Alterações feitas na tua app desde o início deste rascunho',
  missedNothing: 'Sem alterações nos ficheiros.',

  behindText: (_base, newest) =>
    `A versão ${newest} foi guardada depois de este rascunho ter começado. Pôr este rascunho online agora iria substituir essas alterações, por isso atualiza-o primeiro (o agente pode fazê-lo por ti).`,
  moveBase: 'Marcar como atualizado',
  close: 'Fechar',
  mergeTitle: (name) => `Pôr «${name}» online`,
  mergeTitleShort: 'Guardar como nova versão e pôr online',
  leaks: (path, files) =>
    `${files} têm ligações diretas para ${path}, que aponta para a tua app online. Na pré-visualização, essas ligações vão ler e modificar os dados reais em vez dos dados de teste. Pede ao agente para usar caminhos relativos (como «api/items»).`,
  mergeButton: 'Pôr online',
  saveFirst: 'Guarda primeiro as alterações. Tanto a pré-visualização como a publicação usam os ficheiros guardados.',
  mergeAndDeploy: () => 'Pôr online',
  mergeText: (version) =>
    `Guarda este rascunho como versão ${version} e põe-no online. Os dados reais da tua app mantêm-se inalterados.`,
  deployTooNote: (active) => `A versão ${active} continua disponível no histórico de versões.`,
  deployTooOffline: 'A tua app está offline de momento; isto irá pô-la online.',
  notCompiling: 'O código não compila, por isso não foi posto online. Corrige primeiro os erros no rascunho.',
  mergeFailed: 'Não foi possível pôr este rascunho online.',
  merged: (version) => `Guardado como versão ${version}.`,
  mergedOnline: (version) => `A versão ${version} está agora online.`,

  notesTitle: 'Nome e notas',
  save: 'Guardar',
  saveFailed: 'Não foi possível guardar as alterações.',

  baseTitle: 'Marcar o rascunho como atualizado?',
  baseText: () =>
    'Um rascunho tem de incluir todas as alterações da versão mais recente antes de ser posto online. Marca-o como atualizado apenas se tu ou o agente já tiverem integrado essas alterações.',
  moveTo: () => 'Marcar como atualizado',
  baseWarning: 'Isto não é verificado automaticamente. Se as alterações mais recentes não estiverem incluídas neste rascunho, pô-lo online irá substituí-las.',

  deleteTitle: (name) => `Eliminar «${name}»?`,
  deleteText:
    'O código, a pré-visualização e os dados de teste serão eliminados permanentemente. A tua app online e as versões guardadas não são afetadas.',
  keep: 'Manter rascunho',
  deleteForGood: 'Eliminar de vez',
  deleteFailed: 'Não foi possível eliminar o rascunho.',
  deleted: (name) => `Rascunho «${name}» eliminado.`,

  all: 'Todos os rascunhos',
  actions: 'Ações do rascunho',
  download: 'Transferir ZIP',
  stopPreview: 'Parar pré-visualização',
  delete: 'Eliminar rascunho',
  viewsLabel: 'Secções do rascunho',
  views: {
    overview: 'Rascunho',
    docs: 'Documentação',
    code: 'Código',
    tests: 'Testes',
    data: 'Dados de teste',
    logs: 'Logs',
  },
  missingTitle: 'Este rascunho já não existe',
  missingText: 'Foi posto online ou eliminado. Consulta o histórico de versões para veres as alterações publicadas.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Passo de aprovação',
      wantedPlaceholder: 'Opcional. Permite que o responsável de equipa aprove cada pedido antes de ser finalizado.',
      whatPlaceholder: 'Adiciona um passo de aprovação pelo responsável de equipa',
    },
  },
};
