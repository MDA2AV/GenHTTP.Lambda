import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Documentación',
    titleSimple: 'Acerca de tu app',
    hint: 'Describe qué hace la app, para quién es y las principales decisiones técnicas. Los agentes actualizan esta documentación con cada cambio y la guardan en cada versión para que al volver atrás siga siendo exacta.',
    hintSimple: 'Un resumen claro de lo que hace tu app, que el agente mantiene al día con cada cambio.',
    inDraft: 'Documentación de este borrador. Sustituirá la documentación actual cuando pongas el borrador en línea.',
    pages: { product: 'Producto', decisions: 'Decisiones' },
    emptyTitle: 'Todavía no hay documentación',
    emptyText: (code) => (
      <>
        Los agentes guardan la documentación del producto en {code('docs/product.md')} y las decisiones técnicas en{' '}
        {code('decisions.md')}, junto a tu código en cada versión.
      </>
    ),
    emptySimpleTitle: 'Todavía no hay descripción',
    emptySimple: 'Pídele al agente que resuma qué hace tu app. Mantendrá esta página actualizada a medida que tu app cambie.',
    ask: 'Pedir documentación al agente',
    describe: 'Pedir un resumen al agente',
    writePrompt: 'Escribe la documentación de esta app: qué hace, para quién es y las principales decisiones técnicas que hay detrás.',
    describePrompt: 'Escribe un resumen claro de lo que hace esta app para la sección «Acerca de».',
    decisionsPrompt: 'Documenta las principales decisiones técnicas detrás de esta app y por qué se tomaron.',
    missingProduct: 'Todavía no hay resumen del producto',
    missingProductText: 'Explica en lenguaje sencillo qué hace la app, quién la usa y sus funciones principales.',
    missingDecisions: 'Todavía no hay decisiones técnicas registradas',
    missingDecisionsText: 'Explica cómo está construida la app, cómo guarda los datos, sus dependencias clave y los compromisos asumidos de cara a futuros cambios.',
    correctText: 'El agente escribe y actualiza este resumen a partir de tus peticiones. ¿Falta algo o hay algún dato inexacto?',
    correct: 'Pedir al agente que lo actualice',
    correctPrompt: 'Actualiza la descripción de la app: ',
    placeholder: 'Explica por qué las entradas se guardan durante un año',
  },
  tests: {
    title: 'Pruebas',
    hint: 'Instrucciones de verificación automática, scripts y datos de prueba que se guardan con cada versión. Los agentes los mantienen al día y los ejecutan antes de dar por terminados los cambios.',
    inDraft: 'Pruebas de este borrador. Ejecútalas contra la vista previa del borrador antes de ponerlo en línea.',
    pages: { testing: 'Guía de pruebas' },
    emptyTitle: 'Todavía no hay pruebas',
    emptyText: (code) => (
      <>
        Las listas de verificación y los comandos de prueba están en {code('tests/README.md')}, junto con los scripts de
        verificación y los datos de prueba.
      </>
    ),
    ask: 'Pedir al agente que escriba pruebas',
    writePrompt: 'Escribe pruebas automáticas para esta app, incluyendo qué debe seguir funcionando y un script de pruebas que pueda ejecutarse contra su vista previa.',
    missing: 'Todavía no hay guía de pruebas',
    missingText: 'Documenta qué debe seguir funcionando, cómo verificarlo y cómo ejecutar los scripts de pruebas.',
    placeholder: 'Comprueba que una lista llena rechaza nuevas entradas',
  },
  files: 'Archivos',
  noFiles: 'No hay archivos adicionales.',
  none: 'falta',
  missingPill: 'Todavía sin escribir',
  changedIn: (version) => `Actualizado en la versión ${version}`,
  changedInDraft: 'Actualizado en este borrador',
  showChanges: 'Mostrar diferencias',
  hideChanges: 'Ocultar diferencias',
  noChanges: 'Sin cambios.',
  edit: 'Editar',
  olderVersion: 'Las versiones guardadas son de solo lectura. Edita la documentación en la última versión o en un borrador.',
  writeIt: 'Escribir manualmente',
  askPage: 'Pedir al agente que la escriba',
  editInCode: 'Abrir en Código',
  cancel: 'Cancelar',
  save: 'Guardar',
  write: 'Escribir',
  preview: 'Vista previa',
  writeOrPreview: 'Escribir o ver la vista previa',
  discard: '¿Descartar los cambios sin guardar de esta página?',
  reading: 'Cargando…',
  readFailed: 'No se pudo cargar esta página.',
  saveFailed: 'No se pudieron guardar los cambios.',
  savedDraft: 'Guardado en el borrador.',
  savedVersion: (version) => `Guardado como versión ${version}.`,
  savedOnline: (version) => `Guardado como versión ${version} y desplegado.`,
  savedNotOnline: (version) => `Guardado como versión ${version}, pero sin desplegar.`,
  saveTitle: 'Guardar como nueva versión',
  saveText: (newest) =>
    `Las versiones son inmutables, así que al guardar se crea una nueva versión a partir de la versión ${newest}, actualizando únicamente esta página.`,
  clash: (version) => `La versión ${version} se guardó después de que empezaras a editar y también modificó esta página. Si guardas, sobrescribirás esos cambios.`,
  alsoOnline: 'Desplegar también como versión en línea',
  alsoOnlineNote: 'Solo cambió la documentación, así que el comportamiento en vivo no varía mientras mantienes la última versión en línea.',
  skeleton: {
    product: '# Nombre de la app\n\nBreve resumen de qué hace esta app.\n\n## Público objetivo\n\n## Flujos principales\n\n## Funciones clave\n\n## Fuera de alcance\n',
    decisions: '# Decisiones\n\n## Título de la decisión\n\nQué se decidió, por qué y qué deben tener en cuenta los cambios futuros.\n',
    testing: '# Pruebas\n\nCómo ejecutar las pruebas y contra qué URL.\n\n## Comportamiento esperado\n\n| Comportamiento | Petición | Resultado esperado |\n|---|---|---|\n| | | |\n',
  },
};
