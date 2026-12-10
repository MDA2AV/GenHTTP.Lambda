import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Conecta tu agente',
  title: 'Publica desde el agente que ya usas',
  intro:
    'Conecta Claude Code, Codex, Cursor o cualquier agente compatible con MCP a esta instalación. Tu agente puede crear apps, probar cambios en borradores, desplegar actualizaciones y leer logs, con una URL y una base de datos propias para cada app.',
  stepsTitle: 'Tres pasos para publicar una app',
  step: (n) => `Paso ${n}`,
  steps: [
    {
      title: 'Conecta una vez',
      body: 'Añade a tu agente la dirección del servidor MCP de esta instalación. No hace falta ninguna clave de API: cada app está protegida por su propia clave de edición.',
    },
    {
      title: 'Pídele que cree o publique',
      body: 'Describe una app nueva o pide a tu agente que publique un proyecto existente. Escribe el código, comprueba que compila y pone la app en línea.',
    },
    {
      title: 'Guarda el enlace de edición',
      body: 'Recibes una URL pública para la app y un enlace de edición privado. Comparte la URL de la app con los usuarios y guarda el enlace de edición para futuras actualizaciones.',
    },
  ],
  sayLike: 'Luego prueba un prompt como',
  asks: ['Crea un libro de visitas con una página de aprobación para nuevas entradas.', 'Publica esta app aquí y envíame el enlace.'],
  noAgent: '¿No tienes tu propio agente? Usa el agente de creación',

  questionsTitle: 'Conviene saber',
  questions: (create) => [
    [
      '¿Qué agentes pueden conectarse?',
      'Cualquier agente compatible con servidores MCP remotos por HTTP, incluidos Claude Code, Claude, Codex, Cursor y VS Code.',
    ],
    [
      '¿Cómo actualizo una app más adelante?',
      'Pasa el enlace de edición de la app a tu agente para el siguiente cambio, o ábrelo en el editor para ver sus versiones, código, registros y logs. Los cambios se pueden probar en un borrador con datos de prueba antes de ponerlos en línea.',
    ],
    [
      '¿Puedo trabajar en una app con Git?',
      'Sí. Cada app es un repositorio Git: clónala desde el editor, haz push de tus commits a main para crear nuevas versiones, o haz push de una rama para crear un borrador con su propia vista previa.',
    ],
    [
      '¿Dónde van las claves de API y las contraseñas?',
      'Nunca en el código. Tu agente declara los nombres de los secretos que necesita y tú introduces los valores en el editor. Los valores se guardan cifrados y nadie puede volver a leerlos, ni siquiera el agente.',
    ],
    [
      '¿Puedo escribir una app sin agente?',
      <>Sí. Puedes {create('escribir el código tú mismo')} a partir de una de las demos. Cada app es un handler de GenHTTP en C# compilado directamente en este servidor.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Crea un formulario para solicitar días libres con una página de aprobación para el responsable del equipo.',
        'Publica esta app aquí y envíame el enlace.',
      ],
    },
  },
};
