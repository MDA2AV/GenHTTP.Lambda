import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Los despliegues permanecen en línea mientras tienen actividad${until ? ` (actualmente hasta ${until} si no hay tráfico)` : ''}. Cualquier visita o nuevo despliegue reinicia este plazo.`,
  takeOffline: 'Desconectar',
  readFailed: 'No se pudo cargar el historial de despliegues.',
  reading: 'Cargando el historial de despliegues…',
  none: 'Todavía no hay despliegues.',
  noDescription: 'Sin descripción',
  deployed: (when, by) => `Desplegado ${when} (${by})`,
  duration: 'Tiempo en línea',
  online: 'en línea',
  short: {
    replaced: 'reemplazado',
    stopped: 'desconectado',
    expired: 'caducado',
    admin: 'detenido por el operador',
    ended: 'finalizado',
  },
  putBack: (version) => `Restaurar versión ${version}`,
  timeline: 'Versiones activas en los últimos 7 días',
  block: (version, from, to) => `Versión ${version}: ${from} – ${to ?? 'ahora'}`,
  weekAgo: 'hace 7 días',
  now: 'ahora',
};
