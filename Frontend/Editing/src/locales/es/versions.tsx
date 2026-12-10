import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Cada versión es una instantánea inmutable de tu código y tus recursos, junto con lo que se pidió y lo que cambió. Compara dos versiones cualquiera o vuelve a una anterior en cualquier momento. A partir de ${limit} versiones, las más antiguas se eliminan automáticamente, salvo la que está en línea.`,
  none: 'Todavía no hay versiones.',
  noDescription: 'Sin descripción',
  online: 'en línea',
  putOnline: 'Desplegar esta versión',
  rollBackTitle: 'Restaurar esta versión anterior',
  deploy: 'Desplegar',
  rollBack: 'Restaurar',
  readFailed: 'No se pudo cargar esta versión.',
  comparing: 'Comparando…',
  unchanged: 'Sin diferencias respecto a la versión anterior.',
  first: 'Versión inicial.',
  status: { added: 'añadido', removed: 'eliminado', changed: 'modificado', same: 'sin cambios' },
  groups: {
    code: 'Código',
    resources: 'Recursos',
  },
  files: 'Explorar archivos',
  docs: 'Leer documentación',
  feature: 'Crear borrador desde aquí',
  featureTitle:
    'Probar cambios en una copia de esta versión sin afectar a lo que está en línea',
  binary: 'Este archivo binario no se puede comparar línea a línea.',
  tooLarge: 'El archivo es demasiado grande para compararlo línea a línea.',
};
