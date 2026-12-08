import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'No se pudieron cargar los logs.',
  hint: (capturing, memory) =>
    'Flujo en tiempo real de peticiones, salida de consola y errores.' +
    (capturing ? '' : ' La captura de la salida de consola está desactivada en esta instalación, así que solo se muestran peticiones y errores.') +
    (memory ? ' Se guardan en un búfer circular compartido en memoria que abarca de minutos a horas y se vacía al reiniciar el servidor.' : '') +
    ' Las direcciones IP de los visitantes se ocultan.',
  featureHint: (capturing, memory) =>
    'Flujo en tiempo real de peticiones, salida y errores de la vista previa de este borrador.' +
    (capturing ? '' : ' La captura de la salida de consola está desactivada en esta instalación, así que solo se muestran peticiones y errores.') +
    ' Se guardan aparte de los logs de tu app en línea.' +
    (memory ? ' Se almacenan en memoria y abarcan de minutos a horas.' : ''),
  elsewhere:
    'Esta instalación reenvía los logs a un servicio externo, así que no se pueden ver aquí. Prueba tu app directamente o pregunta al operador del sitio si necesitas detalles de algún error.',
  nothingPreview: 'Todavía no hay entradas de log. Abre la vista previa del borrador para ver las peticiones aquí.',
  search: 'Buscar',
  searchLabel: 'Buscar en los logs',
  resume: 'Reanudar actualizaciones en tiempo real',
  pause: 'Pausar actualizaciones en tiempo real',
  paused: 'En pausa',
  live: 'En vivo',
  show: 'Filtrar',
  all: 'Todo',
  requests: 'Peticiones',
  output: 'Salida',
  problems: 'Errores',
  reading: 'Cargando logs…',
  noProblems: 'No hay errores recientes en los logs.',
  nothing: 'Todavía no hay entradas de log. Abre la dirección de tu lambda para ver las peticiones aquí.',
  noMatch: 'No hay entradas de log que coincidan.',
  identical: (count) => `${count} líneas idénticas`,
  at: (domain) => `, en ${domain}`,
  from: (country) => `, desde ${country}`,
};
