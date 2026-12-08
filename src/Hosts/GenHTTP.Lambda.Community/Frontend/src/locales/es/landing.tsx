import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community edition',
  headline: 'La plataforma donde tus agentes crean apps.',
  headlineAccent: 'Código abierto, en tu propio servidor.',
  intro:
    'Describe una app al agente de creación integrado o conecta Claude Code, Codex o Cursor por MCP. Cada app es un handler de GenHTTP en C# compilado en este servidor y en línea en segundos, con su propia base de datos, secretos, versiones y repositorio Git.',
  describe: 'Crea una app',
  connect: 'Conecta tu agente',
  write: 'Escribe el código tú mismo',

  featuresTitle: 'Incluido en cada app',
  features: [
    { title: 'URL propia', text: 'Cada app tiene su propia URL en este servidor a partir de su clave pública y puede usar un dominio propio cuando pasa a producción.' },
    { title: 'Base de datos', text: 'Una base de datos SQLite o PostgreSQL aislada, con migraciones de esquema y soporte para Entity Framework Core.' },
    { title: 'Archivos del espacio de trabajo', text: 'Un directorio propio para los archivos que crea la app, como subidas, exportaciones y adjuntos.' },
    { title: 'Secretos', text: 'Cifrados en el servidor. Los agentes piden las claves por nombre, tú introduces los valores y ya no se pueden volver a leer.' },
    { title: 'Borradores y versiones', text: 'Prueba los cambios en un borrador con datos de prueba copiados antes de ponerlos en línea. Las versiones anteriores siguen disponibles para volver atrás con un clic.' },
    { title: 'Acceso Git', text: 'Cada app es un repositorio Git. Clónalo, haz push a main para guardar una versión (añade -o deploy para ponerla en línea) o haz push de una rama para crear un borrador.' },
    { title: 'Analítica', text: 'Páginas vistas, orígenes de tráfico y países de los visitantes en el servidor, sin cookies, una vez activada.' },
    { title: 'Código exportable', text: 'Descarga cualquier app como un proyecto .NET independiente para ejecutarlo donde quieras, o publica su código fuente.' },
  ],

  runsTitle: 'Cómo funciona',
  runs: [
    { title: 'Un solo proceso', text: 'El servidor, el editor, la API y las apps alojadas se ejecutan en un solo proceso y guardan todo en un único directorio de datos. El agente de creación opcional se ejecuta junto a él.' },
    {
      title: 'Por ruta o subdominio',
      text: 'Las apps funcionan bajo /lambda/ en la dirección de esta instalación, o en sus propios subdominios cuando se configura un dominio de alojamiento.',
    },
    {
      title: 'Modelo de código de confianza',
      text: 'Las apps se compilan directamente dentro del proceso del servidor. Las comprobaciones estáticas bloquean patrones inseguros habituales, pero no es un entorno aislado, así que ejecuta solo código de confianza.',
    },
    { title: 'Código abierto', text: 'Publicado bajo licencia MIT: examínalo, modifícalo y ejecútalo donde quieras.' },
  ],
  repository: 'Ver código fuente en GitHub',

  aroundTitle: 'Explora esta instalación',
  around: {
    demos: { title: 'Empieza desde una demo', text: 'Plantillas funcionales con una API de base de datos, inicio de sesión, actualizaciones en tiempo real y un juego que puedes copiar y adaptar.' },
    showcase: { title: 'Galería', text: 'Apps en línea que sus propietarios eligieron destacar aquí.' },
    api: { title: 'API REST', text: 'API HTTP completa equivalente a las herramientas MCP, documentada con OpenAPI.' },
    sources: { title: 'Código publicado', text: 'Apps cuyos propietarios publicaron su código fuente para explorarlo y descargarlo.' },
    admin: { title: 'Administración', text: 'Gestiona apps, límites, bloqueos y logs del servidor con tu token de administración.' },
    reference: { title: 'Referencia', text: 'Documentación de configuración, rutas y operación en GitHub.' },
  },
};
