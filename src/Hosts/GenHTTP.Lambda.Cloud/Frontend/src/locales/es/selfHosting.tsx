import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Autoalojamiento',

  eyebrow: 'Código abierto · en la nube o autoalojado',
  title: 'Úsalo aquí,',
  titleAccent: 'o autoalójalo',
  intro:
    'GenHTTP Lambda es un creador de apps con IA de código abierto bajo licencia MIT. Usa la plataforma alojada en genhttp.dev o ejecuta la edición Community en tu propio servidor como un único contenedor Docker. Ambas ejecutan exactamente las mismas apps; solo eliges dónde viven y quién gestiona el servidor.',

  cloud: {
    kicker: 'Nube',
    name: 'genhttp.dev',
    summary: 'Abre el sitio y empieza a crear. Nosotros nos encargamos del alojamiento, las actualizaciones y el mantenimiento del servidor.',
    points: ['Nada que instalar ni mantener', 'Las apps funcionan en una dirección de genhttp.run', 'Incluye el agente de creación integrado'],
    action: 'Crear una app',
  },
  community: {
    kicker: 'Autoalojado',
    name: 'Edición Community',
    summary: 'Ejecuta un contenedor Docker en tu propio servidor. Tú controlas el alojamiento, las actualizaciones y los límites.',
    points: ['Un solo contenedor y un volumen, sin servidor de base de datos aparte', 'Las apps funcionan en tu propia dirección o dominio', 'Agente de creación opcional como contenedor adicional'],
    action: 'Autoalojarlo',
  },

  sameTitle: 'Incluido en ambas ediciones',
  sameText: 'La edición Community incluye todas las funciones. Cada app dispone de las mismas capacidades en ambas ediciones:',
  same: [
    'Agente de creación integrado',
    'Conecta tu propio agente por MCP',
    'API REST completa',
    'Vistas simple y completa del editor',
    'Borradores con datos de prueba',
    'Historial de versiones y restauración',
    'Registros, archivos, claves y contraseñas',
    'Analítica sin cookies',
    'Dominios propios',
    'Acceso por Git y descarga de proyectos',
    'Galería y publicación como código abierto',
  ],

  differTitle: 'En qué se diferencian',
  aspect: 'Aspecto',
  rows: (offline) => [
    ['Dónde se ejecutan las apps', 'En nuestros servidores', 'En tu servidor, en un contenedor con un volumen'],
    ['Cómo empezar', 'Abre la página de creación, sin necesidad de cuenta', 'Inicia la imagen de Docker y abre su URL'],
    ['Mantenimiento del servidor', 'A nuestro cargo', 'A tu cargo'],
    ['Coste', 'Gratis para probar; producción disponible para organizaciones sin ánimo de lucro bajo solicitud y para empresas mediante acuerdo', 'Software gratuito; solo pagas tu propio servidor'],
    ['URL de las apps', 'Subdominio en genhttp.run', 'Ruta bajo tu URL o subdominios en tu propio dominio'],
    ['Dominio propio', 'Disponible para apps en producción (tú registras el dominio)', 'Disponible para cualquier app que pases a producción'],
    ['Apps inactivas', `Se desconectan tras ${offline} días sin visitas ni cambios (salvo las de producción)`, 'Lo configuras tú'],
    ['Límites y normas', 'Definidos por nosotros según nuestras condiciones de uso', 'Definidos por ti en el panel de administración'],
    ['Agente de creación', 'Incluido, con un cupo diario de solicitudes', 'Opcional, con tu propia suscripción de Claude o clave de API'],
    ['Informes de uso', 'Ninguno', 'Resumen anónimo diario (versión, entorno, configuración y totales agregados; nunca contenido de las apps ni datos personales). Se puede desactivar.'],
  ],

  moveTitle: 'Pasar de una edición a otra',
  move:
    'Las mismas apps funcionan en ambas ediciones. Puedes mover una app con Git creando una app de destino y haciendo push de los archivos, o descargar un proyecto .NET independiente con su base de datos SQLite incluida.',

  pickTitle: 'Qué opción te conviene más',
  pickCloud: {
    title: 'Elige genhttp.dev para',
    points: [
      'Poner una app en línea rápido sin gestionar un servidor',
      'Compartir apps públicas con usuarios de cualquier lugar',
      'Dejar en nuestras manos el alojamiento, la seguridad y las actualizaciones',
    ],
  },
  pickCommunity: {
    title: 'Elige la edición Community para',
    points: [
      'Mantener las apps y sus registros en tu propia infraestructura',
      'Crear herramientas internas para tu equipo o tu red privada',
      'Tener control total sobre los límites, las normas y la retención',
    ],
  },

  startTitle: 'Empezar',
  startCloud: {
    title: 'En genhttp.dev',
    text: 'Describe una app en la página de creación o conecta tu propio agente de programación. No necesitas cuenta.',
  },
  startCommunity: {
    title: 'En tu propio servidor',
    text: 'Inicia el contenedor con un solo comando, abre su dirección y conecta tu agente. Encontrarás todos los detalles de configuración en el README.',
  },
  connect: 'Conecta tu agente',
  readme: 'Lee el README',
  dockerHub: 'Ver en Docker Hub',

  sourceTitle: 'Código abierto',
  source: (github) => (
    <>
      GenHTTP Lambda se publica bajo la licencia MIT. El código fuente, las incidencias y las versiones están en{' '}
      {github('GitHub')}.
    </>
  ),
};
