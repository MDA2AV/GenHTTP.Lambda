import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Un borrador te permite probar cambios en un enlace de vista previa independiente con datos de prueba antes de que nadie más los vea. Los visitantes siguen usando tu app en línea hasta que pongas el borrador en línea.',
  newFeature: 'Borrador nuevo',
  full: (limit) => `Has alcanzado el límite de ${limit} borradores activos. Pon uno en línea o descártalo primero.`,
  emptyTitle: 'No hay borradores activos',
  emptyText:
    'Los borradores te permiten previsualizar cambios con seguridad antes de ponerlos en línea. Cuando el agente prepare cambios para que los revises, aparecerán aquí.',
  start: 'Borrador nuevo',
  askAgentNew: 'Pedirle un cambio al agente',
  noChange: 'Sin descripción del cambio todavía',
  behindTitle: 'Tu app cambió desde que se creó este borrador',
  behind: () => 'desactualizado',
  branchTitle: 'Rama de Git de este borrador',
  previewOnline: 'vista previa en marcha',
  previewOutdated: 'vista previa desactualizada',
  previewOffline: 'vista previa desconectada',
  changed: 'actualizado',
  openPreview: 'Probarlo',
  openPreviewTitle: 'Abrir vista previa en una pestaña nueva',
  count: (open, limit) => `${open} de ${limit} borradores`,
  loading: 'Cargando borrador…',
  readFailed: 'No se pudo cargar este borrador.',

  newTitle: 'Borrador nuevo',
  newText:
    'Crea una copia de vista previa independiente de tu app con datos de prueba. Haz pruebas aquí con total libertad sin afectar a tus visitantes.',
  newTextFiles:
    'Tus cambios sin guardar se guardarán en este borrador para que puedas previsualizarlos antes de ponerlos en línea.',
  name: 'Nombre',
  namePlaceholder: 'Ranking',
  wanted: '¿Qué debería hacer?',
  wantedPlaceholder: 'Opcional. Guarda las diez mejores puntuaciones y muéstralas después de cada partida.',
  olderBase: (newest) =>
    `Al partir de una versión anterior, este borrador queda desactualizado desde el primer momento. Habrá que incorporar los cambios hasta la versión ${newest} antes de ponerlo en línea.`,
  create: 'Crear borrador',
  createFailed: 'No se pudo crear el borrador.',
  retry: 'Volver a intentarlo',
  madeNotSaved: (name) =>
    `Se creó el borrador «${name}», pero todavía no se pudieron guardar tus cambios en él. Inténtalo de nuevo, o cierra este diálogo y ábrelo en Borradores.`,
  created: (name) => `Se creó el borrador «${name}».`,
  cancel: 'Cancelar',

  featureHint:
    'Una copia de vista previa de tu app con datos de prueba. Los visitantes no verán estos cambios hasta que pongas el borrador en línea.',
  askAgent: 'Pedírselo al agente',
  askCatchUp: 'Pedir al agente que actualice el borrador',
  catchUp: 'Actualiza este borrador con los últimos cambios en línea conservando sus propios cambios.',
  editCode: 'Editar código',
  deployPreview: 'Iniciar vista previa',
  updatePreview: 'Actualizar vista previa',
  previewDeployed: 'La vista previa está en marcha.',
  previewFailed: 'No se pudo iniciar la vista previa.',
  previewStopped: 'Vista previa detenida.',
  previewRejected: 'La vista previa no se actualizó',
  previewNotCompiling: 'El código no compila, así que la vista previa sigue mostrando la última versión que compiló.',
  started: 'Creado',
  changes: () => 'Archivos modificados',
  noChanges: () => 'Sin cambios todavía.',
  editNotes: 'Nombre y notas',
  what: '¿Qué cambia?',
  whatPlaceholder: 'Añade una clasificación con las diez mejores puntuaciones',
  missed: () => 'Cambios en tu app desde que empezó este borrador',
  missedNothing: 'Sin cambios en los archivos.',

  behindText: (_base, newest) =>
    `La versión ${newest} se guardó después de que empezara este borrador. Poner este borrador en línea ahora sobrescribiría esos cambios, así que actualízalo antes (el agente puede hacerlo por ti).`,
  moveBase: 'Marcar como al día',
  close: 'Cerrar',
  mergeTitle: (name) => `Poner «${name}» en línea`,
  mergeTitleShort: 'Guardar como nueva versión y poner en línea',
  leaks: (path, files) =>
    `En ${files} hay enlaces directos a ${path}, que apunta a tu app en línea. En la vista previa, esos enlaces leerán y modificarán los datos reales en lugar de los datos de prueba. Pide al agente que use rutas relativas (como «api/items»).`,
  mergeButton: 'Poner en línea',
  saveFirst: 'Guarda tus cambios primero. Tanto la vista previa como la puesta en línea usan los archivos guardados.',
  mergeAndDeploy: () => 'Poner en línea',
  mergeText: (version) =>
    `Guarda este borrador como la versión ${version} y lo pone en línea. Los datos en línea de tu app no cambian.`,
  deployTooNote: (active) => `La versión ${active} seguirá disponible en tu historial de versiones.`,
  deployTooOffline: 'Tu app está desconectada ahora mismo; esto la pondrá en línea.',
  notCompiling: 'El código no compila, así que no se puso en línea. Corrige primero los errores en el borrador.',
  mergeFailed: 'No se pudo poner este borrador en línea.',
  merged: (version) => `Guardado como versión ${version}.`,
  mergedOnline: (version) => `La versión ${version} ya está en línea.`,

  notesTitle: 'Nombre y notas',
  save: 'Guardar',
  saveFailed: 'No se pudieron guardar los cambios.',

  baseTitle: '¿Marcar el borrador como al día?',
  baseText: () =>
    'Un borrador debe incluir todos los cambios de la última versión antes de ponerse en línea. Márcalo como al día solo si esos cambios ya están incorporados, ya sea por ti o por el agente.',
  moveTo: () => 'Marcar como al día',
  baseWarning: 'Esto no se verifica automáticamente. Si los cambios más recientes no están incluidos en este borrador, ponerlo en línea los sobrescribirá.',

  deleteTitle: (name) => `¿Descartar «${name}»?`,
  deleteText:
    'Su código, su vista previa y sus datos de prueba se eliminarán de forma permanente. Tu app en línea y tus versiones guardadas no se verán afectadas.',
  keep: 'Conservar borrador',
  deleteForGood: 'Descartar',
  deleteFailed: 'No se pudo descartar el borrador.',
  deleted: (name) => `Se descartó el borrador «${name}».`,

  all: 'Todos los borradores',
  actions: 'Acciones del borrador',
  download: 'Descargar ZIP',
  stopPreview: 'Detener vista previa',
  delete: 'Descartar borrador',
  viewsLabel: 'Secciones del borrador',
  views: {
    overview: 'Borrador',
    docs: 'Documentación',
    code: 'Código',
    tests: 'Pruebas',
    data: 'Datos de prueba',
    logs: 'Logs',
  },
  missingTitle: 'Este borrador ya no existe',
  missingText: 'Se puso en línea o se descartó. Consulta tu historial de versiones para ver los cambios publicados.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Paso de aprobación',
      wantedPlaceholder: 'Opcional. Permite que el responsable del equipo apruebe cada solicitud antes de finalizarla.',
      whatPlaceholder: 'Añade un paso de aprobación del responsable del equipo',
    },
  },
};
