import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'Cargando vista general…',
  readDocs: 'Leer la documentación',
  hint: (since, kept, retention, tier) =>
    `El tráfico se cuenta desde el último arranque del servidor (${since}). ` +
    (kept
      ? `Esta lambda sigue en línea mientras tenga actividad y se elimina tras ${retention} días sin visitas ni cambios.`
      : `Esta lambda está en el plan ${tier}, por lo que se mantiene en línea y guardada independientemente de su actividad.`),
  onlineFor: (duration, version) => (
    <>
      En línea desde hace {duration('un rato')}, sirviendo la versión {version}.
    </>
  ),
  offline: 'Fuera de línea. Despliega una versión para empezar a atender peticiones.',
  nothing: 'Todavía no hay código guardado.',
  requestsToday: 'peticiones hoy',
  lastHour: (count) => `${count} en la última hora`,
  hourly: 'Peticiones por hora (últimas 24 horas)',
  failed: 'fallidas',
  failedTitle: (failed, rejected) =>
    `${failed} errores del servidor y ${rejected} peticiones no encontradas o rechazadas en las últimas 24 horas`,
  average: 'respuesta media',
  noneYet: 'ninguna todavía',
  lastVisit: 'última visita',
  problems: 'Errores recientes detectados',
  openLog: 'Abrir logs',
  latest: 'Última versión',
  allVersions: 'Todas las versiones',
  noDescription: 'Sin descripción',
  version: (version) => `Versión ${version}`,
  notOnline: 'todavía no está en línea',
  wanted: 'Solicitud',
  noVersions: 'Todavía no hay versiones.',
  inProgress: 'En curso',
  allFeatures: 'Todos los borradores',
  previewOnline: 'Vista previa activa',
  previewOffline: 'Vista previa fuera de línea',
  behind: 'desactualizado',
  storage: 'Almacenamiento',
  versionAllowance: 'Código y recursos',
  data: 'Datos',
};
