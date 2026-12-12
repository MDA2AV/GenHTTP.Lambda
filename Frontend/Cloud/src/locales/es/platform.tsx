import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Crear app con IA gratis, con hosting',
  title: 'Crea una app con IA en minutos.',
  titleAccent: 'Todo lo demás ya viene incluido.',
  intro:
    'Describe una app a nuestro agente de IA, o conecta Claude Code, Codex o Cursor. Estará en línea en minutos, con hosting gratis y un enlace para compartir, además de su propia base de datos, historial de versiones, analítica y dominio propio.',
  build: 'Crear una app',
  ownAgent: 'Usa tu propio agente',
  free: 'Pruébalo gratis, sin registro ni tarjeta.',
  heroAlt: 'Un club de tenis pide una web de reserva de pistas y el agente confirma que está en línea, con un enlace para abrirla y un enlace de edición para guardar',
  example: 'Todas las capturas de esta página muestran la misma app de ejemplo: una web de reserva de pistas para un club de tenis.',
  stats: {
    live: 'En directo en esta instancia',
    note: 'Todo alojado en un solo servidor GenHTTP',
    apps: 'Apps alojadas',
    appsSub: 'en esta instancia',
    requests: 'Peticiones al día',
    requestsSub: 'tráfico diario habitual',
    memory: 'Memoria en uso',
    memorySub: 'RAM total del proceso',
    cpu: 'Uso de CPU',
    cpuSub: 'en todos los núcleos',
  },

  contents: 'En esta página',

  makeTitle: 'Crea y actualiza en lenguaje sencillo',
  makeText: 'Describe lo que quieres y pide cambios siempre que los necesites. Nunca tendrás que escribir ni leer código.',

  behindTitle: 'Base de datos, historial de versiones y analítica para cada app',
  behindText:
    'Todo lo que necesitas para gestionar una app real viene integrado y es fácil de usar, incluso si no sabes leer código.',

  yoursTitle: 'Control total cuando lo necesites',
  yoursText: 'Pensado también para desarrolladores y para cualquiera que quiera tener la propiedad total de su app.',

  features: {
    build: {
      name: 'Crear',
      title: 'Descríbela y ponla en línea',
      text: 'Cuéntale a nuestro agente lo que necesitas, o usa Claude Code, Codex o Cursor. En unos minutos tu app estará en línea con su propio enlace, sin tener que configurar servidores, bases de datos ni cuentas.',
      points: ['Usa nuestro agente integrado o conecta el tuyo por MCP', 'Obtén un enlace para compartir en minutos', 'Gratis para empezar, sin registro'],
      alt: 'La página de reserva de pistas mostrando cuatro pistas por horas con las franjas reservadas etiquetadas',
    },
    change: {
      name: 'Cambiar',
      title: 'Haz preguntas y pide cambios',
      text: 'Tus apps se mantienen en tu lista en la página de creación, cada una con su propio chat. Pregunta por las visitas, los datos enviados o posibles fallos, o describe qué te gustaría cambiar. También puedes compartir el enlace de edición con tu propio agente.',
      points: ['Pregunta sobre visitantes, registros y errores', 'Pon en línea los cambios que funcionen automáticamente o revísalos primero en un borrador', 'El código se queda en segundo plano salvo que quieras revisarlo'],
      alt: 'La página de creación mostrando una pregunta sobre las reservas semanales de pistas, la respuesta del agente y un borrador listo para probar',
    },
    drafts: {
      name: 'Borradores',
      title: 'Prueba los cambios antes de que nadie los vea',
      text: 'Los cambios más grandes empiezan en un borrador: una vista previa independiente de tu app con una copia de tus registros. Puedes probar libremente sin afectar a los datos reales y luego ponerlo en línea con un clic.',
      points: ['Enlace de vista previa independiente para probar y recoger opiniones', 'Datos de prueba copiados de tus registros reales', 'Ponlo en línea cuando esté listo o descártalo'],
      alt: 'Una vista previa en borrador de la página de reserva de pistas con las clases del entrenador en morado usando datos de prueba',
    },
    history: {
      name: 'Historial',
      title: 'Cada cambio guardado, con vuelta atrás en un clic',
      text: 'Cada actualización crea una versión nueva con una nota clara de lo que cambió. Si algo sale mal, vuelve a una versión anterior en un clic, en el mismo enlace y con todos tus registros intactos.',
      points: ['Resumen claro de lo que se pidió y lo que cambió', 'Vuelve a cualquier versión anterior en un clic', 'Los registros se comparten entre versiones para no perder nada'],
      alt: 'El historial de la app con las versiones ordenadas y la más reciente marcada como en línea',
    },
    about: {
      name: 'Acerca de',
      title: 'Documentación integrada siempre al día',
      text: 'Con cada actualización, el agente documenta qué hace tu app, quién la usa y por qué funciona así. Puedes leerlo en un lenguaje sencillo y las próximas actualizaciones parten de ese contexto en lugar de adivinar.',
      points: ['Resumen en lenguaje sencillo de lo que hace la app', 'Decisiones clave de diseño guardadas para futuros cambios', 'Notas de pruebas guardadas junto a cada versión'],
      alt: 'La vista «Acerca de», que describe en lenguaje sencillo la app de reserva de pistas, sus usuarios y sus funciones',
    },
    records: {
      name: 'Registros',
      title: 'Base de datos y almacenamiento de archivos integrados',
      text: 'Reservas, inscripciones y puntuaciones se guardan en la propia base de datos de tu app y se conservan en cada actualización. Consulta cada tabla directamente en el editor, junto a los archivos que guarde tu app.',
      points: ['Base de datos propia para cada app que la necesite', 'Consulta las tablas directamente en el editor', 'Archivos guardados junto a tus registros'],
      alt: 'La vista «Registros» con las reservas y los socios organizados tabla por tabla',
    },
    keys: {
      name: 'Claves y contraseñas',
      title: 'Las claves y contraseñas se mantienen privadas',
      text: 'Cuando tu app necesita una contraseña o la clave de un servicio externo, el agente la pide por su nombre. Introduces el valor en el editor, donde queda cifrado y no vuelve a mostrarse nunca. Solo tu app puede leerlo.',
      points: ['El agente nunca ve tus valores', 'Se guardan cifrados y no vuelven a mostrarse', 'Actualiza o sustituye cualquier valor cuando quieras'],
      alt: 'Vista «Claves y contraseñas» con una contraseña de recepción configurada y su valor oculto',
    },
    analytics: {
      name: 'Analítica',
      title: 'Estadísticas de visitas privadas, sin cookies',
      text: 'Activa la analítica para ver el número de visitantes, las páginas vistas, su procedencia y los tipos de dispositivo. Todo se contabiliza en el servidor, sin cookies ni scripts de seguimiento.',
      points: ['Visitantes, páginas vistas y procedencia', 'Sin cookies ni seguimiento personal', 'Desactivada hasta que la actives'],
      alt: 'Gráfico de analítica con los visitantes diarios de los últimos 30 días',
    },
    domain: {
      name: 'Dominio',
      title: 'Usa tu propio dominio',
      text: 'Cada app empieza con un enlace alojado. Cuando esté lista para crecer, pásala a tu propio dominio manteniendo la misma app, el mismo editor y los mismos registros. Las visitas al enlace antiguo se redirigen automáticamente.',
      points: ['Disponible para entidades sin ánimo de lucro bajo petición y para empresas mediante acuerdo', 'Mantén la misma app, el mismo editor y los mismos registros', 'Los enlaces antiguos se redirigen automáticamente'],
      alt: 'La dirección de la app pasando de un enlace de genhttp.run al dominio propio del club de tenis',
    },
    code: {
      name: 'Código y Git',
      title: 'Revisa, clona o exporta tu código cuando quieras',
      text: 'Cambia el editor a la vista completa para revisar el código, los logs y las métricas de cada versión. Clona el repositorio con Git y haz push de tus actualizaciones, o descarga un proyecto .NET independiente que puedas ejecutar en cualquier lugar.',
      points: ['Compara archivos entre versiones', 'Flujo con Git: los commits en main crean versiones y las ramas crean borradores', 'Descarga un proyecto independiente con tu base de datos incluida'],
      alt: 'La vista completa del editor mostrando los archivos y el código fuente de la app',
    },
    publish: {
      name: 'Galería y código fuente',
      title: 'Destaca tu app o comparte su código',
      text: 'Publica tu app en la galería para que otros la prueben, o comparte su código con una licencia de código abierto para que cualquiera pueda leerlo, darle una estrella y descargarlo. Tus registros, archivos y claves nunca se incluyen.',
      points: ['Destácala en la galería con una captura y un resumen', 'Publica el código con licencia MIT u otra licencia de código abierto', 'Los registros, las claves y los datos de visitas son siempre privados'],
      alt: 'Vista del código publicado de la app de reserva de pistas con sus archivos, documentación, versiones y la licencia MIT',
    },
  },

  draftBadge: 'Borrador',
  domainOwn: 'Producción',
  domainSubject: 'Consulta sobre dominio propio',
  domainAsk: 'Consultar por un dominio',
  zoom: 'Ampliar',
  close: 'Cerrar',

  closeTitle: 'Pruébalo gratis.',
  closeAccent: 'No hace falta registrarse.',
  closeBuild: 'Crea una app',
  closeShip: 'Publica tu app',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda es de código abierto. Úsalo aquí o {selfHosting('alójalo en tu propio servidor')}. El código está en{' '}
      {github('GitHub')}.
    </>
  ),
};
