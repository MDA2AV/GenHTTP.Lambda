import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'Versão',
  shown: (version, online, newest) =>
    `Versão ${version}${online ? ', online' : newest ? ', mais recente' : ''}`,
  optionOnline: ' (online)',
  count: (files) => (files === 1 ? '1 ficheiro' : `${files} ficheiros`),
  usage: (files, used, of) => `${files}, ${used} de ${of}`,
  dataPublic: 'Públicos: servidos pela versão online através de Workspace.',
  dataPrivate: 'Privados: exclusivos desta lambda e não fazem parte de nenhuma versão.',
  uploadFailed: (path) => `Não foi possível carregar ${path}.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `Eliminar ${path} e ${held === 1 ? '1 ficheiro' : `${held} ficheiros`} que contém?`
      : `Eliminar a pasta ${path}?`,
  deleteFile: (path) => `Eliminar ${path}? A tua lambda deixará de o conseguir ler.`,
  deleteFailed: 'Não foi possível eliminar o item.',
  full: 'Limite de armazenamento atingido',
  uploadInto: (folder) => `Carregar para ${folder}`,
  upload: 'Carregar',
  reading: 'A carregar…',
  noData: 'Ainda sem ficheiros. Os ficheiros escritos pela tua lambda em execução aparecem aqui.',
  delete: (path) => `Eliminar ${path}`,
  deleteShort: 'Eliminar',
  fileFailed: 'Não foi possível ler o ficheiro.',
  pick: 'Seleciona um ficheiro para o inspecionar.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) é demasiado grande para pré-visualizar aqui.
    </>
  ),
  download: 'Transferir',
  readingFile: (name) => `A carregar ${name}…`,
  missing: (name) => `Não existe nenhum ficheiro chamado ${name} nesta versão.`,
  saved: 'guardado',
  notText: 'Ficheiro binário. Transfere-o para inspecionar o conteúdo.',
};
