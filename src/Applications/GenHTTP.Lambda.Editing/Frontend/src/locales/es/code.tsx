import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Código',
  version: (version) => `versión ${version}`,
  edited: ', editada',
  loadFailed: 'No se pudo cargar esta versión.',
  compiles: 'Compila sin errores.',
  notYet: 'Todavía no compila.',
  checkFailed: 'No se pudo comprobar el código.',
  saved: (version) => `Guardado como versión ${version}.`,
  featureSaved: 'Guardado en el borrador.',
  featureLoadFailed: 'No se pudo cargar este borrador.',
  previewOnline: 'Guardado. Vista previa actualizada.',
  previewRefused: 'Guardado, pero el código todavía no compila. La vista previa sigue mostrando la última versión que compila; revisa abajo la salida del compilador.',
  isOnline: (version) => `La versión ${version} ya está en línea.`,
  notOnline: 'No se pudo desplegar. Revisa abajo la salida del compilador.',
  failed: 'Algo salió mal.',
  unchanged: 'No hay cambios desde el último guardado.',
  demo: 'Demo de solo lectura. Crea tu propia copia a partir de ella para hacer cambios.',
  hint: (b) => (
    <>
      Archivos de esta versión. {b('Código')} reúne los archivos C# (compilados desde cualquier carpeta) y otros
      archivos de apoyo como documentación, pruebas o fuentes del frontend que se guardan con la versión sin compilarse
      ni servirse.{' '}
      {b('Recursos')} incluye los archivos servidos y las migraciones (HTML, scripts, estilos, imágenes y migraciones
      SQL). Al guardar se crea una versión nueva sin afectar a lo que está en línea; usa un borrador para probar cambios
      antes. Pulsa Ctrl-S para guardar o F12 para ir a una definición.
    </>
  ),
  hintFeature: (b) => (
    <>
      Archivos de este borrador: {b('Código')} (archivos C# compilados desde cualquier carpeta, además de documentación
      y pruebas) y {b('Recursos')} (archivos servidos y migraciones). Al guardar se actualizan el borrador y su enlace
      de vista previa sin afectar a tus visitantes.
    </>
  ),
  inFeature: (name) => `en «${name}»`,
  changedElsewhere: 'Este borrador se actualizó en otro sitio (por ejemplo, lo editó un agente) desde que lo abriste. Recarga la última versión antes de guardar para no sobrescribir cambios.',
  readAgain: 'Recargar versión guardada',
  newer: (version) => `La versión ${version} es más reciente que la que tienes abierta.`,
  check: 'Comprobar',
  save: 'Guardar',
  deploy: 'Desplegar',
  deployPreviewTitle: 'Guardar y actualizar la vista previa del borrador',
  binary: (size) => `Este archivo binario no se puede editar aquí (${size}).`,
  saveAndDeploy: 'Guardar y desplegar',
  saveVersion: 'Guardar nueva versión',
  fromOlder: (version, newest) =>
    `Estás editando la versión ${version}, pero la versión ${newest} es más reciente. Al guardar pasará a ser la última versión, sin los cambios posteriores a la versión ${version}.`,
  featureInstead: (start) => (
    <>
      ¿Prefieres probarlo antes? {start('Guárdalo como borrador')} para obtener un enlace de vista previa propio antes
      de poner nada en línea.
    </>
  ),
  cancel: 'Cancelar',
  what: '¿Qué ha cambiado? Opcional; se muestra en el historial de versiones.',
  placeholder: 'Añadir un formulario de contacto',
  goToDefinition: 'Ir a la definición',
  versionLabel: 'Versión',
  shown: (version, online, newest) =>
    `Versión ${version}${online ? ', en línea' : newest ? ', más reciente' : ''}`,
  optionOnline: ' (en línea)',
  switchUnsaved: 'Tienes cambios sin guardar. ¿Cambiar de versión de todos modos?',
  noVersion: 'Todavía no hay versiones disponibles.',
  label: 'Archivos',
  codeGroup: 'Código',
  codeWhy: 'No se sirve públicamente. Todos los archivos .cs se compilan; el resto se guarda con la versión.',
  resources: 'Recursos',
  resourcesPublic: 'Públicos: esta versión los sirve mediante Resources.',
  resourcesPrivate: 'Incluidos en esta versión, pero no se sirven directamente.',
  noResources: 'No hay recursos en esta versión.',
  count: (files) => (files === 1 ? '1 archivo' : `${files} archivos`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `Esta versión usa ${used} de ${of} permitidos (código y recursos combinados).`,
  scope: (database, workspace, secrets) => (
    <>
      Los datos en ejecución ({database('base de datos')}, {workspace('espacio de trabajo')} y {secrets('secretos')}) se
      comparten entre todas las versiones.
    </>
  ),
  download: 'Descargar',
  newIn: (group) => `Archivo nuevo en ${group}`,
  uploadIn: (group) => `Subir a ${group}`,
  pick: 'Selecciona un archivo para verlo o editarlo.',
};
