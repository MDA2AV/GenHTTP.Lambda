import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Documentação',
    titleSimple: 'Sobre a tua aplicação',
    hint: 'Descreve o que a aplicação faz, a quem se destina e as principais decisões técnicas. Os agentes atualizam esta documentação a cada alteração e guardam-na por versão para que os regressos a versões anteriores se mantenham rigorosos.',
    hintSimple: 'Um resumo em linguagem simples do que a tua aplicação faz, mantido atualizado pelo agente a cada alteração.',
    inDraft: 'Documentação deste rascunho. Substitui a documentação ativa quando puseres o rascunho online.',
    pages: { product: 'Produto', decisions: 'Decisões' },
    emptyTitle: 'Ainda sem documentação',
    emptyText: (code) => (
      <>
        Os agentes guardam a documentação de produto em {code('docs/product.md')} e as decisões técnicas em{' '}
        {code('decisions.md')} mesmo ao lado do teu código em cada versão.
      </>
    ),
    emptySimpleTitle: 'Ainda sem descrição',
    emptySimple: 'Pede ao agente para resumir o que a tua aplicação faz. Ele vai manter esta página atualizada à medida que a tua aplicação mudar.',
    ask: 'Pedir ao agente que escreva a documentação',
    describe: 'Pedir ao agente que resuma',
    writePrompt: 'Escreve a documentação desta aplicação: o que faz, a quem se destina e as principais decisões técnicas por trás dela.',
    describePrompt: 'Escreve um resumo em linguagem simples do que esta aplicação faz para a secção Sobre.',
    decisionsPrompt: 'Documenta as principais decisões técnicas por trás desta aplicação e porque foram tomadas.',
    missingProduct: 'Ainda sem visão geral do produto',
    missingProductText: 'Explica o que a aplicação faz, quem a usa e as suas principais funcionalidades em linguagem simples.',
    missingDecisions: 'Ainda não há decisões técnicas registadas',
    missingDecisionsText: 'Explica como a aplicação está construída, como guarda os dados, as principais dependências e os compromissos para alterações futuras.',
    correctText: 'O agente escreve e atualiza este resumo a partir dos teus pedidos. Notas algo em falta ou incorreto?',
    correct: 'Pedir ao agente que atualize',
    correctPrompt: 'Atualiza a descrição da aplicação: ',
    placeholder: 'Explica porque é que as entradas são guardadas durante um ano',
  },
  tests: {
    title: 'Testes',
    hint: 'Instruções de verificação automática, scripts e dados de teste guardados com cada versão. Os agentes mantêm tudo atualizado e executam-nos antes de concluir as alterações.',
    inDraft: 'Testes deste rascunho. Executa-os na pré-visualização do rascunho antes de o pores online.',
    pages: { testing: 'Guia de testes' },
    emptyTitle: 'Ainda não há testes',
    emptyText: (code) => (
      <>
        As listas de verificação e os comandos de teste ficam em {code('tests/README.md')}, juntamente com eventuais scripts de verificação e dados de
        teste.
      </>
    ),
    ask: 'Pedir ao agente que escreva testes',
    writePrompt: 'Escreve testes automáticos para esta aplicação, incluindo o que tem de continuar a funcionar e um script de teste que possa ser executado na pré-visualização.',
    missing: 'Ainda sem guia de testes',
    missingText: 'Documenta o que tem de continuar a funcionar, como verificá-lo e como executar os scripts de teste.',
    placeholder: 'Verifica se uma lista cheia rejeita novas entradas',
  },
  files: 'Ficheiros',
  noFiles: 'Sem ficheiros adicionais.',
  none: 'em falta',
  missingPill: 'Ainda por escrever',
  changedIn: (version) => `Atualizada na versão ${version}`,
  changedInDraft: 'Atualizada neste rascunho',
  showChanges: 'Mostrar diferenças',
  hideChanges: 'Ocultar diferenças',
  noChanges: 'Sem alterações.',
  edit: 'Editar',
  olderVersion: 'As versões guardadas são só de leitura. Edita a documentação na versão mais recente ou num rascunho.',
  writeIt: 'Escrever manualmente',
  askPage: 'Pedir ao agente que escreva',
  editInCode: 'Abrir no Código',
  cancel: 'Cancelar',
  save: 'Guardar',
  write: 'Escrever',
  preview: 'Pré-visualizar',
  writeOrPreview: 'Escrever ou pré-visualizar',
  discard: 'Descartar as tuas alterações por guardar nesta página?',
  reading: 'A carregar…',
  readFailed: 'Não foi possível carregar esta página.',
  saveFailed: 'Não foi possível guardar as alterações.',
  savedDraft: 'Guardado no rascunho.',
  savedVersion: (version) => `Guardado como versão ${version}.`,
  savedOnline: (version) => `Guardado como versão ${version} e com deploy feito.`,
  savedNotOnline: (version) => `Guardado como versão ${version}, mas não foi feito deploy.`,
  saveTitle: 'Guardar como nova versão',
  saveText: (newest) =>
    `As versões são imutáveis, por isso guardar cria uma nova versão com base na versão ${newest}, atualizando apenas esta página.`,
  clash: (version) => `A versão ${version} foi guardada depois de começares a editar e também modificou esta página. Guardar irá substituir essas alterações.`,
  alsoOnline: 'Também fazer deploy como versão online',
  alsoOnlineNote: 'Apenas a documentação mudou, por isso o comportamento em funcionamento mantém-se idêntico, mantendo a versão mais recente online.',
  skeleton: {
    product: '# Nome da app\n\nBreve resumo do que esta app faz.\n\n## Público-alvo\n\n## Fluxos principais\n\n## Funcionalidades principais\n\n## Fora do âmbito\n',
    decisions: '# Decisões\n\n## Título da decisão\n\nO que foi decidido, porquê, e o que alterações futuras devem ter em conta.\n',
    testing: '# Testes\n\nComo correr os testes e contra que URL.\n\n## Comportamento esperado\n\n| Comportamento | Pedido | Esperado |\n|---|---|---|\n| | | |\n',
  },
};
