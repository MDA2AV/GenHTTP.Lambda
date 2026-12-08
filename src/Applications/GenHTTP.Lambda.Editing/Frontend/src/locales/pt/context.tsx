import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Documentação',
    titleSimple: 'Sobre o seu app',
    hint: 'Descreve o que o app faz, para quem ele é e as principais decisões técnicas. Os agentes atualizam esta documentação a cada mudança e a guardam por versão para que reversões continuem precisas.',
    hintSimple: 'Um resumo em linguagem simples do que o seu app faz, mantido atualizado pelo agente a cada mudança.',
    inDraft: 'Documentação deste rascunho. Ela substitui a atual quando você colocar o rascunho no ar.',
    pages: { product: 'Produto', decisions: 'Decisões' },
    emptyTitle: 'Nenhuma documentação ainda',
    emptyText: (code) => (
      <>
        Os agentes guardam a documentação de produto em {code('docs/product.md')} e as decisões técnicas em{' '}
        {code('decisions.md')} junto ao seu código em cada versão.
      </>
    ),
    emptySimpleTitle: 'Nenhuma descrição ainda',
    emptySimple: 'Peça ao agente para resumir o que o seu app faz. Ele manterá esta página atualizada conforme o seu app mudar.',
    ask: 'Pedir ao agente para documentar',
    describe: 'Pedir ao agente para resumir',
    writePrompt: 'Escreva a documentação deste app: o que ele faz, para quem é e as principais decisões técnicas por trás dele.',
    describePrompt: 'Escreva um resumo em linguagem simples do que este app faz para a seção Sobre.',
    decisionsPrompt: 'Documente as principais decisões técnicas por trás deste app e o motivo de cada uma.',
    missingProduct: 'Ainda não há visão geral do produto',
    missingProductText: 'Explica o que o app faz, quem o usa e suas principais funcionalidades em linguagem simples.',
    missingDecisions: 'Nenhuma decisão técnica registrada ainda',
    missingDecisionsText: 'Explica como o app é construído, como armazena dados, principais dependências e escolhas feitas para futuras mudanças.',
    correctText: 'O agente escreve e atualiza este resumo com base nos seus pedidos. Notou algo faltando ou incorreto?',
    correct: 'Pedir ao agente para atualizar',
    correctPrompt: 'Atualize a descrição do app: ',
    placeholder: 'Explique por que as entradas são mantidas por um ano',
  },
  tests: {
    title: 'Testes',
    hint: 'Instruções de verificação automatizada, scripts e dados de teste guardados com cada versão. Os agentes mantêm tudo atualizado e executam os testes antes de concluir as mudanças.',
    inDraft: 'Testes deste rascunho. Execute-os na prévia do rascunho antes de colocá-lo no ar.',
    pages: { testing: 'Guia de testes' },
    emptyTitle: 'Nenhum teste ainda',
    emptyText: (code) => (
      <>
        Os checklists e comandos de teste ficam em {code('tests/README.md')}, junto com os scripts de verificação e
        dados de teste.
      </>
    ),
    ask: 'Pedir ao agente para escrever testes',
    writePrompt: 'Escreva testes automatizados para este app, incluindo o que precisa continuar funcionando e um script de teste que possa rodar na prévia dele.',
    missing: 'Nenhum guia de testes ainda',
    missingText: 'Documenta o que precisa continuar funcionando, como verificar e como executar os scripts de teste.',
    placeholder: 'Verificar se uma lista cheia rejeita novas entradas',
  },
  files: 'Arquivos',
  noFiles: 'Nenhum arquivo adicional.',
  none: 'faltando',
  missingPill: 'Ainda não foi escrita',
  changedIn: (version) => `Atualizado na versão ${version}`,
  changedInDraft: 'Atualizado neste rascunho',
  showChanges: 'Mostrar diff',
  hideChanges: 'Ocultar diff',
  noChanges: 'Sem alterações.',
  edit: 'Editar',
  olderVersion: 'Versões salvas são somente leitura. Edite a documentação na versão mais recente ou em um rascunho.',
  writeIt: 'Escrever manualmente',
  askPage: 'Pedir ao agente para escrever',
  editInCode: 'Abrir em Código',
  cancel: 'Cancelar',
  save: 'Salvar',
  write: 'Escrever',
  preview: 'Visualizar',
  writeOrPreview: 'Escrever ou visualizar',
  discard: 'Descartar suas edições não salvas nesta página?',
  reading: 'Carregando…',
  readFailed: 'Não foi possível carregar esta página.',
  saveFailed: 'Não foi possível salvar as alterações.',
  savedDraft: 'Salvo no rascunho.',
  savedVersion: (version) => `Salvo como versão ${version}.`,
  savedOnline: (version) => `Salvo como versão ${version} com deploy realizado.`,
  savedNotOnline: (version) => `Salvo como versão ${version}, mas sem deploy.`,
  saveTitle: 'Salvar como nova versão',
  saveText: (newest) =>
    `Versões são imutáveis, então salvar cria uma nova versão baseada na versão ${newest}, atualizando apenas esta página.`,
  clash: (version) => `A versão ${version} foi salva depois que você começou a editar e também modificou esta página. Salvar irá sobrescrever essas alterações.`,
  alsoOnline: 'Também fazer deploy como versão no ar',
  alsoOnlineNote: 'Apenas a documentação mudou, então o funcionamento no ar permanece idêntico enquanto a versão mais recente fica no ar.',
  skeleton: {
    product: '# Nome do app\n\nBreve resumo do que este app faz.\n\n## Público-alvo\n\n## Fluxos principais\n\n## Funcionalidades principais\n\n## Fora de escopo\n',
    decisions: '# Decisões\n\n## Título da decisão\n\nO que foi decidido, por quê, e o que mudanças futuras devem levar em conta.\n',
    testing: '# Testes\n\nComo rodar os testes e em qual URL.\n\n## Comportamento esperado\n\n| Comportamento | Requisição | Esperado |\n|---|---|---|\n| | | |\n',
  },
};
