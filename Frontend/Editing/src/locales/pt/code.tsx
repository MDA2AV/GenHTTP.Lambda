import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Código',
  version: (version) => `versão ${version}`,
  edited: ', editada',
  loadFailed: 'Não foi possível carregar esta versão.',
  compiles: 'Compila sem erros.',
  notYet: 'Ainda não compila.',
  checkFailed: 'Não foi possível verificar o código.',
  saved: (version) => `Salvo como versão ${version}.`,
  featureSaved: 'Salvo no rascunho.',
  featureLoadFailed: 'Não foi possível carregar este rascunho.',
  previewOnline: 'Salvo. Prévia atualizada.',
  previewRefused: 'Salvo, mas o código ainda não compila. A prévia continua mostrando a última versão que compilou; veja a saída do compilador abaixo.',
  isOnline: (version) => `A versão ${version} já está no ar.`,
  notOnline: 'Não foi possível fazer deploy. Veja a saída do compilador abaixo.',
  failed: 'Algo deu errado.',
  unchanged: 'Nenhuma alteração desde o último salvamento.',
  demo: 'Demo somente leitura. Crie sua própria cópia a partir dela para fazer alterações.',
  hint: (b) => (
    <>
      Arquivos desta versão. {b('Código')} reúne os arquivos C# (compilados de qualquer pasta) e arquivos de apoio, como
      documentação, testes ou código-fonte de frontend, que ficam guardados com a versão sem serem compilados nem
      servidos. {b('Recursos')} reúne os arquivos servidos e as migrações (HTML, scripts, estilos, imagens, migrações
      SQL). Salvar cria uma nova versão sem afetar o que está no ar; use um rascunho para testar mudanças antes.
      Pressione Ctrl-S para salvar ou F12 para ir para uma definição.
    </>
  ),
  hintFeature: (b) => (
    <>
      Arquivos deste rascunho: {b('Código')} (arquivos C# compilados de qualquer pasta, além de documentação e testes
      armazenados) e {b('Recursos')} (arquivos servidos e migrações). Salvar atualiza o rascunho e o link da prévia sem
      afetar quem visita a versão no ar.
    </>
  ),
  inFeature: (name) => `em “${name}”`,
  changedElsewhere: 'Este rascunho foi atualizado em outro lugar (por exemplo, por um agente) depois que você o abriu. Recarregue a versão mais recente antes de salvar para não sobrescrever alterações.',
  readAgain: 'Recarregar versão salva',
  newer: (version) => `A versão ${version} é mais recente do que a versão aberta no momento.`,
  check: 'Verificar',
  save: 'Salvar',
  deploy: 'Fazer deploy',
  deployPreviewTitle: 'Salvar e atualizar a prévia do rascunho',
  binary: (size) => `Arquivos binários não podem ser editados aqui (${size}).`,
  saveAndDeploy: 'Salvar e fazer deploy',
  saveVersion: 'Salvar nova versão',
  fromOlder: (version, newest) =>
    `Você está editando a versão ${version}, mas a versão ${newest} é mais recente. Salvar cria uma nova versão mais recente sem as alterações feitas depois da versão ${version}.`,
  featureInstead: (start) => (
    <>
      Quer testar antes? {start('Salve como rascunho')} para gerar um link de prévia separado antes de colocar qualquer
      coisa no ar.
    </>
  ),
  cancel: 'Cancelar',
  what: 'O que mudou? Opcional; aparece no histórico de versões.',
  placeholder: 'Adicionar formulário de contato',
  goToDefinition: 'Ir para a definição',
  versionLabel: 'Versão',
  shown: (version, online, newest) =>
    `Versão ${version}${online ? ', no ar' : newest ? ', mais recente' : ''}`,
  optionOnline: ' (no ar)',
  switchUnsaved: 'Você tem alterações não salvas. Trocar de versão mesmo assim?',
  noVersion: 'Nenhuma versão disponível ainda.',
  label: 'Arquivos',
  codeGroup: 'Código',
  codeWhy: 'Não são servidos publicamente. Todos os arquivos .cs são compilados; os demais arquivos ficam guardados com a versão.',
  resources: 'Recursos',
  resourcesPublic: 'Públicos: servidos por esta versão via Resources.',
  resourcesPrivate: 'Incluídos nesta versão, mas não servidos diretamente.',
  noResources: 'Nenhum recurso nesta versão.',
  count: (files) => (files === 1 ? '1 arquivo' : `${files} arquivos`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `Usando ${used} de ${of} permitidos para esta versão (código e recursos juntos).`,
  scope: (database, workspace, secrets) => (
    <>
      Os dados de execução ({database('banco de dados')}, {workspace('workspace')} e {secrets('segredos')}) são
      compartilhados entre todas as versões.
    </>
  ),
  download: 'Baixar',
  newIn: (group) => `Novo arquivo em ${group}`,
  uploadIn: (group) => `Enviar para ${group}`,
  pick: 'Selecione um arquivo para visualizar ou editar.',
};
