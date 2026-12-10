import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Describa la app que quiere…',
  password: 'Contraseña',
  unlimited:
    'Esta opción requiere la contraseña del sitio y cuenta con límites ampliados de tiempo y pasos.',
  ideas: [
    'Una página de inscripción a eventos para nuestro club',
    'Una lista para nuestra comida compartida, para que nadie lleve el mismo plato',
    'Un libro de visitas para nuestra boda',
    'Una encuesta en vivo donde la gente vota y ve los resultados',
    'Una clasificación para nuestra noche semanal de preguntas',
    'Una página de cumpleaños donde los amigos puedan dejar felicitaciones',
  ],
  ahead: (waiting) =>
    waiting === 1 ? 'Hay 1 app por delante de la suya. Luego es su turno.' : `Hay ${waiting} apps por delante de la suya.`,
  starting: 'Iniciando…',
  online: 'Su app está en línea',
  notOnline: 'Su app se ha creado, pero todavía no está en línea.',
  open: 'Abrir su app',
  steps: {
    guide: 'Preparándose',
    examples: 'Revisando ejemplos',
    create: 'Preparando una dirección',
    write: 'Creando su app',
    improve: 'Perfeccionando su app',
    check: 'Comprobando si hay problemas',
    online: 'Poniéndola en línea',
    trying: 'Probándola',
    looking: 'Revisando su app',
    forRecords: 'Preparando los registros',
    forKeys: 'Preparando claves y contraseñas',
    forFiles: 'Preparando el almacenamiento de archivos',
    records: 'Comprobando los registros',
    keys: 'Comprobando las claves y contraseñas necesarias',
    addFile: 'Añadiendo un archivo',
    removeFile: 'Quitando un archivo',
    files: 'Comprobando los archivos guardados',
    services: 'Solicitando permiso para usar otros servicios',
    site: (site) => `Leyendo ${site}`,
    search: 'Buscando en la web',
    attachment: 'Leyendo su archivo adjunto',
    showcase: 'Añadiéndola a la galería',
    file: 'Creando un archivo para usted',
  },
  further: 'Su enlace de edición',
  keep:
    'Guarde este enlace en un lugar seguro. Es la única forma de editar su app desde otro dispositivo y no se puede recuperar si se pierde.',
  copyLink: 'Copiar enlace de edición',
  lifetime: (offline, removed) =>
    `Su app permanece en línea mientras se use. Tras ${offline} días sin visitas ni cambios se desconecta, y tras ${removed} días se elimina. Puede volver a ponerla en línea aquí o en el editor.`,

  failedToStart: 'No se pudo iniciar la creación. Inténtelo de nuevo.',
  noAnswer: 'El agente terminó sin dar una respuesta.',
  failed: 'Algo salió mal al crear su app.',
  profiles: {
    enterprise: {
      placeholder: 'Describa la herramienta que necesita su equipo…',
      ideas: [
        'Un formulario de solicitud de días libres con aprobación del responsable de equipo',
        'Un calendario de reservas para nuestras salas de reuniones',
        'Una lista de comprobación para incorporar a nuevos miembros del equipo',
        'Un inventario de equipos que registre quién tiene cada uno',
        'Un seguimiento de solicitudes de soporte abiertas y sus responsables',
        'Un formulario de valoración para nuestras sesiones de formación',
      ],
    },
  },
};
