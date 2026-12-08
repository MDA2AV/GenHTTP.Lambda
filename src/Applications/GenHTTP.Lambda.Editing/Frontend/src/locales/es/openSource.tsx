import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Cargando…',
  loadFailed: 'No se pudo cargar el estado de código abierto.',
  hint: (tool) => (
    <>
      Al publicarlo, todas las versiones del código de esta lambda quedan visibles bajo la licencia que elijas para que
      cualquiera pueda leerlas, darles una estrella y descargarlas. Los datos en ejecución nunca se incluyen. Solo quien
      tenga la clave de edición (o un agente que use {tool}) puede publicarlo o retirarlo.
    </>
  ),
  hintSimple:
    'Al publicar el código, cualquiera puede ver cómo está hecha tu app y reutilizarla bajo la licencia que elijas. Los datos de tu app siguen siendo privados y puedes retirarlo en cualquier momento.',
  open: 'Abrir página del código',
  switch: 'Publicar código fuente',
  publishedNow: (license) => `Publicado bajo la licencia ${license}. Cualquiera puede explorar y descargar el código.`,
  off: 'Privado. Nadie puede ver el código hasta que lo publiques.',
  keptStars: (stars) =>
    stars === 1
      ? 'Tu estrella se conservará si vuelves a publicarlo más adelante.'
      : `Tus ${stars} estrellas se conservarán si vuelves a publicarlo más adelante.`,
  published: 'Publicado. El código fuente ya es público.',
  saved: 'Guardado.',
  saveFailed: 'No se pudo publicar el código fuente.',
  withdrawn: 'Retirado. Se ha eliminado la página pública del código.',
  withdrawFailed: 'No se pudo retirar el código fuente.',
  whatTitle: 'Qué se publica',
  what: [
    'El código de tu app, incluidos todos sus estados anteriores',
    'Las páginas, estilos e imágenes que sirve la app',
    'La descripción de la app y las notas de pruebas',
    'La breve nota de cada cambio',
  ],
  neverTitle: 'Qué sigue siendo privado',
  never: [
    'Los registros, los archivos guardados y las claves y contraseñas',
    'Tus mensajes originales en el chat',
    'Las estadísticas de visitantes y los logs de actividad',
    'Tu enlace de edición',
  ],
  careful:
    'Todo el código se vuelve público, incluidos sus estados anteriores. No incluyas nunca contraseñas ni claves de API directamente en el código; guárdalas en claves y contraseñas para que sigan siendo privadas.',
  licenseLabel: 'Licencia',
  licenseHint:
    'Define cómo pueden usar tu código otras personas. MIT es la opción más habitual y permite reutilizarlo siempre que se mantenga la atribución.',
  readLicense: 'Leer texto de la licencia',
  authorLabel: 'Nombre del autor',
  optional: 'opcional',
  authorPlaceholder: (key) => `Los autores de ${key}`,
  authorHint:
    'Tu nombre o el de tu organización; aparece en la página del código y en el archivo de licencia. Si lo dejas en blanco, se usará por defecto el de los autores de la app.',
  publish: 'Publicar',
  save: 'Guardar cambios',
  allSaved: 'Todos los cambios guardados.',
  takeDown: 'Retirar publicación',
  confirm: '¿Retirar el código fuente?',
  confirmText:
    'La página pública del código y las descargas se eliminarán de inmediato. Quien ya haya descargado el código podrá seguir usándolo bajo su licencia. Las estrellas existentes se conservarán si vuelves a publicarlo más adelante.',
  keep: 'Mantener publicado',
  stars: (count) => (count === 1 ? '1 estrella' : `${count} estrellas`),
  sidebar: 'Código fuente',
};
