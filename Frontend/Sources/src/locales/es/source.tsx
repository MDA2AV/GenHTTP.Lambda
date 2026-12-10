import type { SourceMessages } from '../en/source';

/** Los textos de las páginas del código publicado, /source y cada proyecto, en español. */
export const source: SourceMessages = {
  shell: {
    section: 'Código abierto',
    home: (platform) => `${platform}, página de inicio`,
  },

  lambda: {
    label: '¿Qué es una lambda?',
    text: (platform) =>
      `Una app web alojada en ${platform}: describe lo que necesitas, un agente de IA la escribe en C# y en minutos está en línea en su propia URL con historial completo de versiones.`,
    build: 'Crea la tuya',
  },

  catalog: {
    eyebrow: 'Código abierto',
    title: 'Explora apps de código abierto',
    intro:
      'Apps cuyo código fuente publicaron sus propietarios, con historial de versiones, documentación y pruebas. Explora el código en línea o descarga un proyecto .NET independiente.',
    searchLabel: 'Buscar proyectos',
    searchPlaceholder: 'Buscar por nombre o descripción',
    orderLabel: 'Ordenar por',
    orders: {
      stars: 'Más estrellas',
      updated: 'Actualizados recientemente',
      published: 'Publicados recientemente',
    },
    counted: (total) => (total === 1 ? '1 proyecto' : `${total} proyectos`),
    failed: 'No se pudieron cargar los proyectos.',
    loadingMore: 'Cargando más…',
    showMore: 'Ver más',
    nothingTitle: 'Aún no hay proyectos publicados',
    nothing: (tab) => (
      <>
        ¿Creaste algo de lo que otros pueden aprender? Abre el editor de tu app, ve a {tab('Código abierto')}, elige
        una licencia y publica su código aquí.
      </>
    ),
    noMatchTitle: 'No hay proyectos que coincidan',
    noMatch: (query) => `Ningún proyecto publicado coincide con «${query}».`,
    clear: 'Mostrar todos los proyectos',
    yoursTitle: 'Publica tu proyecto',
    yours: (tab) => (
      <>
        Abre el editor de tu app y ve a {tab('Código abierto')}, o pide a tu agente que la publique. Solo quien tiene
        la clave de edición puede publicar bajo la licencia que elija, y los datos de la app (registros, archivos y
        secretos) nunca se incluyen.
      </>
    ),
    build: 'Crear una app',
    online: 'En línea',
    offline: 'Fuera de línea',
    changed: (ago) => `actualizado ${ago}`,
    stars: (count) => (count === 1 ? '1 estrella' : `${count} estrellas`),
  },

  project: {
    loading: 'Cargando código fuente…',
    failed: 'No se pudo cargar el código fuente.',
    missingTitle: 'No se encontró código publicado',
    missing: 'Puede que su propietario haya dejado de publicarlo o que no exista ninguna lambda en esta dirección.',
    all: 'Todos los proyectos',
    by: (name) => `por ${name}`,
    versions: (count) => (count === 1 ? '1 versión' : `${count} versiones`),
    onlineAt: (address) => <>En línea en {address}</>,
    offline: 'Actualmente fuera de línea',
    openApp: 'Abrir app',
    opens: (address) => `Abre ${address} en una pestaña nueva`,
    published: (ago) => `Publicado ${ago}`,
    changed: (ago) => `Actualizado ${ago}`,
    picture: (name) => `Captura de pantalla de ${name}`,
    tabsLabel: 'Secciones del proyecto',
    tabs: {
      code: 'Código',
      docs: 'Documentación',
      tests: 'Pruebas',
      changes: 'Cambios',
    },
  },

  versions: {
    label: 'Versión',
    choose: 'Cambiar de versión',
    newest: 'última',
    online: 'en línea',
    older: (version, ago, newest) =>
      `Viendo la versión ${version}, guardada ${ago}. La última es la versión ${newest}.`,
    toNewest: 'Ver la última',
    noChange: 'Sin nota de cambios',
  },

  star: {
    star: 'Estrella',
    add: 'Dar una estrella a este proyecto',
    remove: 'Quitar estrella',
    count: (count) => (count === 1 ? '1 estrella' : `${count} estrellas`),
    failed: 'No se pudo actualizar la estrella.',
  },
  clone: {
    button: 'Código',
    title: 'Clonar con Git',
    what: (oldest, newest) =>
      oldest === newest
        ? `Incluye la versión actual en main, con la etiqueta v${newest}.`
        : `Incluye todas las versiones en main, etiquetadas de v${oldest} a v${newest}, con main en la última.`,
    readOnly:
      'Repositorio de solo lectura. Para desarrollar a partir de él, crea tu propia lambda y copia estos archivos (consulta AGENTS.md en el repositorio y revisa la licencia).',
  },

  download: {
    title: (version) => `Descargar versión ${version}`,
    what:
      'Un proyecto .NET 10 independiente con Dockerfile, documentación, pruebas y licencia. Los datos de la app (registros, archivos guardados y secretos) nunca se incluyen.',
    zip: 'Descargar ZIP',
    preparing: 'Preparando descarga…',
    slow: 'La primera descarga de una versión se empaqueta bajo demanda y puede tardar un momento.',
    failed: 'No se pudo preparar la descarga del proyecto. Inténtalo de nuevo.',
    run: 'Ejecutar en local',
    local: 'Con el SDK de .NET 10:',
    container: 'O con Docker:',
    agent: 'O abre la carpeta con tu agente de programación para trabajar a partir de ella respetando su licencia.',
    copy: 'Copiar',
    copied: 'Copiado',
  },

  tree: {
    label: 'Archivos',
    files: (count) => (count === 1 ? '1 archivo' : `${count} archivos`),
    packing: 'Cargando archivos de la versión…',
    packingSlow: 'La primera vez que se abre una versión se empaqueta bajo demanda, lo que puede tardar un momento en proyectos grandes.',
    failed: 'No se pudieron cargar los archivos de esta versión.',
    legend: 'Categorías de archivos',
    kinds: {
      code: 'El código C# de la lambda y los archivos fuente auxiliares',
      resource: 'Recursos servidos y migraciones: páginas, scripts, estilos, imágenes y migraciones de base de datos',
      docs: 'Resumen del producto y decisiones de diseño',
      tests: 'Documentación y scripts de pruebas',
      platform: 'Adaptadores locales de la plataforma para ejecución independiente',
      project: 'Punto de entrada del host, archivo de proyecto, Dockerfile y licencia',
    },
    short: {
      code: 'Código',
      resource: 'Recursos',
      docs: 'Docs',
      tests: 'Pruebas',
      platform: 'Plataforma',
      project: 'Proyecto',
    },
  },

  file: {
    loading: 'Cargando…',
    failed: 'No se pudo cargar este archivo.',
    missing: (path) => `${path} no existe en esta versión.`,
    binary: 'No se puede mostrar este archivo binario.',
    tooLarge: 'Este archivo es demasiado grande para mostrarlo aquí.',
    download: 'Descargar',
    raw: 'Raw',
    rawTitle: 'Abrir archivo sin formato',
    copy: 'Copiar',
    copied: 'Copiado',
    lines: (count) => (count === 1 ? '1 línea' : `${count} líneas`),
    plain: 'Resaltado de sintaxis desactivado para archivos grandes.',
    line: (line) => `Línea ${line}`,
  },

  docs: {
    pages: 'Páginas',
    product: 'Resumen',
    decisions: 'Decisiones',
    loading: 'Cargando…',
    failed: 'No se pudo cargar esta página.',
    noneTitle: 'Sin documentación en esta versión',
    none: 'La documentación está en docs/ y explica qué hace la app, para quién es y las principales decisiones de diseño.',
  },

  tests: {
    files: 'Scripts y datos',
    noneTitle: 'Sin notas de pruebas en esta versión',
    none: 'Las instrucciones de prueba están en tests/README.md junto con los scripts de prueba.',
  },

  changes: {
    title: 'Historial de versiones',
    intro: 'Las versiones guardadas son inmutables. Cada entrada describe qué cambió en esa versión.',
    agent: 'Creada por un agente',
    online: 'en línea',
    browse: 'Explorar código',
    noChange: 'Sin nota',
  },
};
