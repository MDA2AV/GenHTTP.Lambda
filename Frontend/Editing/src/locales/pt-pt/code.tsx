import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Código',
  version: (version) => `versão ${version}`,
  edited: ', editada',
  loadFailed: 'Não foi possível carregar esta versão.',
  compiles: 'Compila sem erros.',
  notYet: 'Ainda não compila.',
  checkFailed: 'Não foi possível verificar o código.',
  saved: (version) => `Guardado como versão ${version}.`,
  featureSaved: 'Guardado no rascunho.',
  featureLoadFailed: 'Não foi possível carregar este rascunho.',
  previewOnline: 'Guardado. Pré-visualização atualizada.',
  previewRefused: 'Guardado, mas o código ainda não compila. A pré-visualização continua a mostrar a última versão que compilou; consulta a saída do compilador abaixo.',
  isOnline: (version) => `A versão ${version} está agora online.`,
  notOnline: 'Não foi possível fazer deploy. Consulta a saída do compilador abaixo.',
  failed: 'Algo correu mal.',
  unchanged: 'Sem alterações desde a última vez que guardaste.',
  demo: 'Demo só de leitura. Cria a tua própria cópia a partir dela para fazeres alterações.',
  hint: (b) => (
    <>
      Ficheiros desta versão. {b('Código')} contém os ficheiros C# (compilados a partir de qualquer pasta), bem como
      ficheiros de apoio — documentação, testes ou código-fonte de frontend — que ficam guardados com a versão sem serem
      compilados nem servidos. {b('Recursos')} contém os ficheiros servidos e migrações (HTML, scripts, estilos, imagens,
      migrações SQL). Guardar cria uma nova versão sem afetar o que está online; usa um rascunho para testares primeiro
      as alterações. Prime Ctrl-S para guardar ou F12 para ir para uma definição.
    </>
  ),
  hintFeature: (b) => (
    <>
      Ficheiros deste rascunho: {b('Código')} (ficheiros C# compilados a partir de qualquer pasta, mais documentação e
      testes guardados) e {b('Recursos')} (ficheiros servidos e migrações). Guardar atualiza o rascunho e o respetivo
      link de pré-visualização sem afetar os visitantes.
    </>
  ),
  inFeature: (name) => `em «${name}»`,
  changedElsewhere: 'Este rascunho foi atualizado noutro sítio (por exemplo, por um agente) desde que o abriste. Recarrega a versão mais recente antes de guardar para não sobrepor alterações.',
  readAgain: 'Recarregar versão guardada',
  newer: (version) => `A versão ${version} é mais recente do que a versão atualmente aberta.`,
  check: 'Verificar',
  save: 'Guardar',
  deploy: 'Fazer deploy',
  deployPreviewTitle: 'Guardar e atualizar a pré-visualização do rascunho',
  binary: (size) => `Não é possível editar este ficheiro binário aqui (${size}).`,
  saveAndDeploy: 'Guardar e fazer deploy',
  saveVersion: 'Guardar nova versão',
  fromOlder: (version, newest) =>
    `Estás a editar a versão ${version}, mas a versão ${newest} é mais recente. Guardar cria uma nova versão mais recente sem as alterações feitas após a versão ${version}.`,
  featureInstead: (start) => (
    <>
      Queres testar primeiro? {start('Guarda antes como rascunho')} para teres um link de pré-visualização separado antes de pores algo
      online.
    </>
  ),
  cancel: 'Cancelar',
  what: 'O que mudou? Opcional; aparece no histórico de versões.',
  placeholder: 'Adicionar um formulário de contacto',
  goToDefinition: 'Ir para a definição',
  versionLabel: 'Versão',
  shown: (version, online, newest) =>
    `Versão ${version}${online ? ', online' : newest ? ', mais recente' : ''}`,
  optionOnline: ' (online)',
  switchUnsaved: 'Tens alterações por guardar. Mudar de versão mesmo assim?',
  noVersion: 'Ainda não há versões disponíveis.',
  label: 'Ficheiros',
  codeGroup: 'Código',
  codeWhy: 'Não são servidos publicamente. Todos os ficheiros .cs são compilados; os restantes ficheiros são guardados com a versão.',
  resources: 'Recursos',
  resourcesPublic: 'Públicos: servidos por esta versão através de Resources.',
  resourcesPrivate: 'Incluídos nesta versão, mas não são servidos diretamente.',
  noResources: 'Sem recursos nesta versão.',
  count: (files) => (files === 1 ? '1 ficheiro' : `${files} ficheiros`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `A usar ${used} dos ${of} permitidos para esta versão (código e recursos em conjunto).`,
  scope: (database, workspace, secrets) => (
    <>
      Os dados de execução ({database('base de dados')}, {workspace('espaço de trabalho')} e {secrets('segredos')}) são partilhados por todas as
      versões.
    </>
  ),
  download: 'Transferir',
  newIn: (group) => `Novo ficheiro em ${group}`,
  uploadIn: (group) => `Carregar para ${group}`,
  pick: 'Seleciona um ficheiro para o ver ou editar.',
};
