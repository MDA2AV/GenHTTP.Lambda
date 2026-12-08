import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'Versión',
  shown: (version, online, newest) => `Versión ${version}${online ? ', en línea' : newest ? ', última' : ''}`,
  optionOnline: ' (en línea)',
  count: (files) => (files === 1 ? '1 archivo' : `${files} archivos`),
  usage: (files, used, of) => `${files}, ${used} de ${of}`,
  dataPublic: 'Público: servido por la versión en línea mediante Workspace.',
  dataPrivate: 'Privado para esta lambda; no forma parte de ninguna versión.',
  uploadFailed: (path) => `No se pudo subir ${path}.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `¿Eliminar ${path} y ${held === 1 ? 'el archivo' : `los ${held} archivos`} que contiene?`
      : `¿Eliminar la carpeta ${path}?`,
  deleteFile: (path) => `¿Eliminar ${path}? Tu lambda ya no podrá leerlo.`,
  deleteFailed: 'No se pudo eliminar el elemento.',
  full: 'Límite de almacenamiento alcanzado',
  uploadInto: (folder) => `Subir a ${folder}`,
  upload: 'Subir',
  reading: 'Cargando…',
  noData: 'Todavía no hay archivos. Los archivos que tu lambda guarde al ejecutarse aparecerán aquí.',
  delete: (path) => `Eliminar ${path}`,
  deleteShort: 'Eliminar',
  fileFailed: 'No se pudo leer el archivo.',
  pick: 'Selecciona un archivo para ver su contenido.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) es demasiado grande para previsualizarlo aquí.
    </>
  ),
  download: 'Descargar',
  readingFile: (name) => `Cargando ${name}…`,
  missing: (name) => `No existe ningún archivo llamado ${name} en esta versión.`,
  saved: 'guardado',
  notText: 'Archivo binario. Descárgalo para ver su contenido.',
};
