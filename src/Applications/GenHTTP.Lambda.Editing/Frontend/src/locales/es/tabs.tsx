import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Los nombres de archivos C# pueden contener letras, números, guiones, guiones bajos y puntos; deben empezar por una letra, terminar en .cs y tener como máximo 40 caracteres.',
  name: 'Usa letras, números y - _ . + @ ( ) [ ] { } $ ~, separados por barras para carpetas, sin espacios ni puntos al final.',
  taken: 'Ese nombre en la raíz está reservado para proyectos exportados y clonados. Muévelo a una carpeta o elige otro nombre.',
  lambda: 'La carpeta .lambda/ ya no se usa. Coloca la documentación en docs/ y las pruebas en tests/.',
  assets: 'Los archivos que se sirven van en recursos, no en assets/. Añádelo en recursos.',
  resourceName: 'Usa letras, números, guiones, guiones bajos y puntos, con hasta seis carpetas de profundidad y una extensión de archivo para que se sirva con el tipo de contenido adecuado.',
  exists: 'Ya existe un archivo con ese nombre.',
  remove: (name) => `¿Eliminar ${name}? Se perderá su contenido.`,
  removeFolder: (name, files) => `¿Eliminar ${name} y ${files === 1 ? 'el archivo' : `los ${files} archivos`} que contiene?`,
  there: (name) => `${name} ya existe.`,
  entry: 'Punto de entrada: devuelve el manejador que atiende las peticiones',
  errors: 'tiene errores',
  removeFile: (name) => `Quitar ${name}`,
  removeTitle: 'Quitar',
  codePlaceholder: 'Store.cs, models/Item.cs o docs/notas.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Subir archivo',
};
