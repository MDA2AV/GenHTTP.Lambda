import type { EditorMessages } from '../en';

export const frame: EditorMessages['frame'] = {
  title: 'Editor',
  sections: {
    overview: 'Resumen',
    docs: 'Documentación',
    tests: 'Pruebas',
    change: 'Cambiar',
    features: 'Borradores',
    showcase: 'Galería',
    source: 'Código abierto',
    domain: 'Dominio',
    versions: 'Versiones',
    history: 'Historial',
    deployments: 'Despliegues',
    stats: 'Estadísticas',
    analytics: 'Analítica',
    logs: 'Logs',
    connectivity: 'Conectividad',
    code: 'Código',
  },
  sectionsLabel: 'Secciones',
  groups: {
    develop: 'Desarrollo',
    program: 'Programa y datos',
    run: 'Ejecución',
    sharing: 'Compartir',
  },
  loadFailed: 'No se pudo cargar esta lambda.',
  online: (version) => `La versión ${version} está en línea.`,
  deployFailed: 'No se pudo desplegar esta lambda.',
  offline: 'Desconectada. Tu código sigue guardado.',
  offlineFailed: 'No se pudo desconectar esta lambda.',
  leave: 'Tienes cambios sin guardar. ¿Salir de todos modos?',
  nothingTitle: 'Enlace de edición no válido',
  createNew: 'Crear una lambda nueva',
  loading: 'Cargando lambda…',
  moreActions: 'Más acciones',
  redeploy: (version) => `Volver a desplegar la versión ${version}`,
  takeOffline: 'Desconectar',
  copyLink: 'Copiar enlace de la app',
  copyPrivate: 'Copiar enlace de edición',
  privateLink: 'Cualquiera con este enlace puede editar la lambda. Mantenlo en privado.',
  rename: 'Cambiar dirección',
  download: 'Descargar proyecto .NET',
  delete: 'Eliminar lambda',
  deploy: (version) => `Desplegar la versión ${version}`,
  problems: 'Se detectaron errores recientes',
  demoTitle: 'Demo de solo lectura mantenida por esta instalación.',
  demo: (start) => (
    <>
      Explora su código, historial, datos y logs. Para editarla o personalizarla, {start('crea tu propia copia')}.
    </>
  ),
  blockedTitle: 'Bloqueada por el operador del sitio.',
  blockedReason: (reason) => `Motivo: «${reason}»`,
  blocked: (write) => (
    <>
      Esta app está desconectada y ya no se puede editar ni poner en línea. Puedes seguir consultando y descargando su
      código y sus datos. Si crees que se trata de un error, {write('contáctanos')}.
    </>
  ),
  keep: 'Guarda este enlace. Es la única forma de volver a esta lambda.',
  gotIt: 'Entendido',
  rejected: (version) => `No se pudo desplegar la versión ${version}`,
  refused: 'Despliegue rechazado',
  openCode: 'Abrir código',
  close: 'Cerrar',
  notCompiling: 'El código no compila. La versión anterior sigue en línea.',
  moved: (path) => `Dirección actualizada a ${path}.`,
  deleteTitle: '¿Eliminar esta lambda?',
  cancel: 'Cancelar',
  deleteForGood: 'Eliminar permanentemente',
  deleteFailed: 'No se pudo eliminar esta lambda.',
  deleteText: (key) => (
    <>
      Se eliminarán de forma permanente todas las versiones, los datos, el historial y la dirección {key}. Esta acción no
      se puede deshacer.
    </>
  ),
  openInTab: 'Abrir en una pestaña nueva',
  open: (address) => `Abrir ${address} en una pestaña nueva`,
  copyAddress: 'Copiar dirección',
  renameFailed: 'No se pudo cambiar la dirección.',
  moveIt: 'Actualizar dirección',
  renameText: 'La dirección anterior deja de funcionar de inmediato, así que actualiza los enlaces que apunten a ella.',
  changing: 'El agente está actualizando esta lambda',
  waiting: 'Actualización en cola para el agente',
  follow: 'Ver progreso',
  changeRunning: 'Hay una actualización en curso',
  changeEnded: 'Actualización finalizada',
};
