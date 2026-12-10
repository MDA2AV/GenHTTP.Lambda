import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Um rascunho permite testar mudanças em um link de prévia separado, com dados de teste, antes que qualquer outra pessoa as veja. Os visitantes continuam usando o seu app no ar até você colocar o rascunho no ar.',
  newFeature: 'Novo rascunho',
  full: (limit) => `Você atingiu o limite de ${limit} rascunhos ativos. Coloque um no ar ou descarte um primeiro.`,
  emptyTitle: 'Nenhum rascunho ativo',
  emptyText:
    'Rascunhos permitem testar mudanças com segurança na prévia antes de colocá-las no ar. Quando o agente preparar mudanças para você revisar, elas aparecem aqui.',
  start: 'Novo rascunho',
  askAgentNew: 'Pedir uma mudança ao agente',
  noChange: 'Sem descrição da mudança ainda',
  behindTitle: 'Seu app mudou depois que este rascunho foi criado',
  behind: () => 'desatualizado',
  branchTitle: 'Branch Git deste rascunho',
  previewOnline: 'prévia no ar',
  previewOutdated: 'prévia desatualizada',
  previewOffline: 'prévia fora do ar',
  changed: 'atualizado',
  openPreview: 'Testar',
  openPreviewTitle: 'Abrir prévia em uma nova aba',
  count: (open, limit) => `${open} de ${limit} rascunhos`,
  loading: 'Carregando rascunho…',
  readFailed: 'Não foi possível carregar este rascunho.',

  newTitle: 'Novo rascunho',
  newText:
    'Cria uma cópia de prévia separada do seu app com dados de teste. Teste à vontade aqui sem afetar os visitantes.',
  newTextFiles:
    'Suas edições não salvas serão salvas neste rascunho para que você possa vê-las na prévia antes de colocá-las no ar.',
  name: 'Nome',
  namePlaceholder: 'Ranking',
  wanted: 'O que ele deve fazer?',
  wantedPlaceholder: 'Opcional. Guarde as dez melhores pontuações e exiba-as após cada partida.',
  olderBase: (newest) =>
    `Começar de uma versão mais antiga já deixa este rascunho desatualizado desde o início. As mudanças até a versão ${newest} precisam ser incorporadas antes que ele possa ir ao ar.`,
  create: 'Criar rascunho',
  createFailed: 'Não foi possível criar o rascunho.',
  retry: 'Tentar de novo',
  madeNotSaved: (name) =>
    `O rascunho “${name}” foi criado, mas ainda não foi possível salvar suas edições nele. Tente novamente ou feche esta janela e abra-o em Rascunhos.`,
  created: (name) => `Rascunho “${name}” criado.`,
  cancel: 'Cancelar',

  featureHint:
    'Uma cópia de prévia do seu app usando dados de teste. Os visitantes no ar não verão essas mudanças até você colocar o rascunho no ar.',
  askAgent: 'Pedir ao agente',
  askCatchUp: 'Pedir ao agente para atualizar o rascunho',
  catchUp: 'Atualize este rascunho com as mudanças mais recentes que estão no ar, mantendo as mudanças dele.',
  editCode: 'Editar código',
  deployPreview: 'Iniciar prévia',
  updatePreview: 'Atualizar prévia',
  previewDeployed: 'A prévia está no ar.',
  previewFailed: 'Não foi possível iniciar a prévia.',
  previewStopped: 'Prévia fora do ar.',
  previewRejected: 'A prévia não foi atualizada',
  previewNotCompiling: 'O código não compila, então a prévia continua mostrando a última versão que compilou.',
  started: 'Criado',
  changes: () => 'Arquivos alterados',
  noChanges: () => 'Nenhuma mudança ainda.',
  editNotes: 'Nome e notas',
  what: 'O que ele muda?',
  whatPlaceholder: 'Adiciona um ranking com as dez melhores pontuações',
  missed: () => 'Mudanças feitas no seu app desde o início deste rascunho',
  missedNothing: 'Nenhuma alteração nos arquivos.',

  behindText: (_base, newest) =>
    `A versão ${newest} foi salva depois que este rascunho começou. Colocar este rascunho no ar agora sobrescreveria essas mudanças, então atualize-o primeiro (o agente pode fazer isso para você).`,
  moveBase: 'Marcar como atualizado',
  close: 'Fechar',
  mergeTitle: (name) => `Colocar “${name}” no ar`,
  mergeTitleShort: 'Salvar como nova versão e colocar no ar',
  leaks: (path, files) =>
    `${files} apontam diretamente para ${path}, que é o seu app no ar. Na prévia, esses links vão ler e alterar os dados reais em vez dos dados de teste. Peça ao agente para usar caminhos relativos (como “api/items”).`,
  mergeButton: 'Colocar no ar',
  saveFirst: 'Salve suas mudanças primeiro. Tanto a prévia quanto a publicação usam os arquivos salvos.',
  mergeAndDeploy: () => 'Colocar no ar',
  mergeText: (version) =>
    `Salva este rascunho como a versão ${version} e o coloca no ar. Os dados do seu app no ar permanecem intactos.`,
  deployTooNote: (active) => `A versão ${active} continua disponível no histórico de versões.`,
  deployTooOffline: 'Seu app está fora do ar no momento; isto o colocará no ar.',
  notCompiling: 'O código não compila, por isso não foi colocado no ar. Corrija os erros no rascunho primeiro.',
  mergeFailed: 'Não foi possível colocar este rascunho no ar.',
  merged: (version) => `Salvo como versão ${version}.`,
  mergedOnline: (version) => `A versão ${version} está no ar.`,

  notesTitle: 'Nome e notas',
  save: 'Salvar',
  saveFailed: 'Não foi possível salvar as mudanças.',

  baseTitle: 'Marcar o rascunho como atualizado?',
  baseText: () =>
    'Um rascunho precisa incluir todas as mudanças da versão mais recente antes de ir ao ar. Só o marque como atualizado se você ou o agente já tiverem trazido essas mudanças para cá.',
  moveTo: () => 'Marcar como atualizado',
  baseWarning: 'Isso não é verificado automaticamente. Se as mudanças mais recentes não estiverem neste rascunho, colocá-lo no ar vai sobrescrevê-las.',

  deleteTitle: (name) => `Descartar “${name}”?`,
  deleteText:
    'O código, a prévia e os dados de teste dele serão excluídos permanentemente. Seu app no ar e as versões salvas não são afetados.',
  keep: 'Manter rascunho',
  deleteForGood: 'Descartar',
  deleteFailed: 'Não foi possível descartar o rascunho.',
  deleted: (name) => `Rascunho “${name}” descartado.`,

  all: 'Todos os rascunhos',
  actions: 'Ações do rascunho',
  download: 'Baixar ZIP',
  stopPreview: 'Parar prévia',
  delete: 'Descartar rascunho',
  viewsLabel: 'Seções do rascunho',
  views: {
    overview: 'Rascunho',
    docs: 'Documentação',
    code: 'Código',
    tests: 'Testes',
    data: 'Dados de teste',
    logs: 'Logs',
  },
  missingTitle: 'Este rascunho não existe mais',
  missingText: 'Ele foi colocado no ar ou descartado. Veja o histórico de versões para conferir as mudanças publicadas.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Etapa de aprovação',
      wantedPlaceholder: 'Opcional. Permita que o líder da equipe aprove cada solicitação antes de ela ser concluída.',
      whatPlaceholder: 'Adiciona uma etapa de aprovação pelo líder da equipe',
    },
  },
};
