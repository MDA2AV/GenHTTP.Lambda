import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'Versão',
  shown: (version, online, newest) => `Versão ${version}${online ? ', no ar' : newest ? ', mais recente' : ''}`,
  optionOnline: ' (no ar)',
  count: (files) => (files === 1 ? '1 arquivo' : `${files} arquivos`),
  usage: (files, used, of) => `${files}, ${used} de ${of}`,
  dataPublic: 'Público: servido pela versão no ar via Workspace.',
  dataPrivate: 'Privado desta lambda e não faz parte de nenhuma versão.',
  uploadFailed: (path) => `Não foi possível enviar ${path}.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `Excluir ${path} e ${held === 1 ? '1 arquivo' : `${held} arquivos`} dentro?`
      : `Excluir a pasta ${path}?`,
  deleteFile: (path) => `Excluir ${path}? Sua lambda não conseguirá mais ler esse arquivo.`,
  deleteFailed: 'Não foi possível excluir o item.',
  full: 'Limite de armazenamento atingido',
  uploadInto: (folder) => `Enviar para ${folder}`,
  upload: 'Enviar',
  reading: 'Carregando…',
  noData: 'Nenhum arquivo ainda. Os arquivos gravados pela sua lambda em execução aparecem aqui.',
  delete: (path) => `Excluir ${path}`,
  deleteShort: 'Excluir',
  fileFailed: 'Não foi possível ler o arquivo.',
  pick: 'Selecione um arquivo para inspecionar.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) é grande demais para visualizar aqui.
    </>
  ),
  download: 'Baixar',
  readingFile: (name) => `Carregando ${name}…`,
  missing: (name) => `Não existe nenhum arquivo chamado ${name} nesta versão.`,
  saved: 'salvo',
  notText: 'Arquivo binário. Baixe para ver o conteúdo.',
};
