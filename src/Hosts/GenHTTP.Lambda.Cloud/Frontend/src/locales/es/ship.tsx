import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hosting gratis para apps de vibe coding',
  title: 'De localhost a un enlace en línea',
  intro:
    '¿Has creado una app con Claude Code, Codex o Cursor que solo funciona en local? Conecta tu agente y pídele que la publique aquí. En unos minutos estará en línea en una URL pública, con su propia base de datos y actualizaciones en tiempo real para todos los visitantes.',
  facts: ['Gratis', 'Sin registro', 'Sin tarjeta', 'Nada que instalar'],

  stepsTitle: 'Sube tu app web a internet en tres pasos',
  step: (n) => `Paso ${n}`,
  steps: [
    {
      title: 'Conecta tu agente una sola vez',
      body: 'Añade la dirección de nuestro servidor MCP remoto a Claude Code, Codex, Cursor o cualquier agente compatible. Se configura en menos de un minuto y solo tienes que hacerlo una vez.',
    },
    {
      title: 'Pídele que la publique',
      body: 'Dile a tu agente que ponga la app en línea aquí. La adapta, la despliega y comprueba que responde, sin repositorio en GitHub, sin pipeline de CI ni configuración de Docker.',
    },
    {
      title: 'Comparte el enlace',
      body: 'Recibes una URL pública y un enlace de edición privado. Comparte el enlace público con quien quieras y guarda el enlace de edición para hacer cambios más adelante.',
    },
  ],

  togetherTitle: 'Más que hosting estático: base de datos y multijugador integrados',
  together:
    'Los servicios de hosting estático entregan una copia aislada a cada navegador, así que lo que se guarda en localStorage se queda en ese dispositivo. Aquí cada app tiene su propia base de datos y envío en tiempo real desde el servidor. Las acciones se reflejan al instante para todos y los datos se conservan entre visitas.',
  sayLike: 'Después, dentro de tu proyecto, prueba un prompt como',
  asks: [
    'Publica esta app en GenHTTP Lambda y pásame el enlace.',
    'Haz que las puntuaciones máximas se compartan para que todos vean la misma clasificación en tiempo real.',
  ],

  questionsTitle: 'Antes de publicar',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      '¿De verdad es gratis?',
      <>
        Sí, sin registro, sin tarjeta ni periodo de prueba. Tu app permanece en línea mientras se use. Tras {offline} días
        sin visitas ni cambios se desconecta, y a los {removed} días se elimina.
      </>,
    ],
    [
      '¿Puedo desplegar mi app aquí con Claude Code, Codex o Cursor?',
      'Sí, y también con cualquier otro agente compatible con servidores MCP remotos. Añade la dirección MCP una vez y pídele que publique. Tu agente despliega la app, comprueba que funciona y te devuelve el enlace.',
    ],
    [
      '¿Por qué mis amigos no pueden abrir mi enlace de localhost?',
      'Porque localhost solo apunta a tu propio ordenador mientras la app está en marcha. Los túneles dejan de funcionar en cuanto cierras el portátil. Al publicarla aquí, la app se aloja en nuestros servidores y el enlace funciona a cualquier hora.',
    ],
    [
      '¿Necesito un servidor, un backend o Supabase?',
      'No. Cada app incluye de serie su propia base de datos, almacenamiento de archivos y actualizaciones en tiempo real, sin ningún servicio de backend adicional que configurar ni pagar.',
    ],
    [
      '¿Puedo hacer mi juego multijugador sin mantener un servidor?',
      'Sí. Como cada app cuenta con un backend real en nuestros servidores, basta con pedirle a tu agente que haga el juego multijugador para que las jugadas y puntuaciones se sincronicen entre todos los navegadores abiertos.',
    ],
    [
      '¿Mi app necesita un framework o una estructura concretos?',
      'No. Tu agente se encarga de la adaptación: las páginas, los estilos y las imágenes del frontend se suben tal cual, y la lógica de servidor se adapta para ejecutarse en GenHTTP Lambda.',
    ],
    [
      '¿Cómo la actualizo más adelante?',
      'Guarda el enlace de edición que recibes al publicar. Pásaselo a tu agente para hacer nuevos cambios o ábrelo en el navegador. Cada actualización crea una nueva versión en la misma URL, y puedes volver a una anterior en cualquier momento.',
    ],
    [
      '¿Puedo hacer push con Git?',
      'Sí. Cada app es también un repositorio Git. Copia la URL de clonación desde el editor, haz cambios en local y haz push: los commits en main crean nuevas versiones, y al hacer push de una rama se crea un borrador con su propia URL de vista previa.',
    ],
    [
      '¿Dónde van mis claves de API?',
      'Nunca en tu código. Tu agente declara el nombre de la clave que necesita y tú introduces el valor en el editor. Los valores se guardan cifrados y ni el editor ni el agente pueden volver a leerlos.',
    ],
    [
      '¿Puedo exportar mi código más adelante?',
      'Sí, el código es tuyo. Descarga un proyecto independiente con su base de datos desde el editor en cualquier momento, o clona el historial completo de Git.',
    ],
    [
      '¿Puedo alojarlo en mi propio servidor?',
      <>
        Sí. GenHTTP Lambda es de código abierto, y la edición Community ejecuta la misma plataforma en un único contenedor
        Docker en tu propio servidor. Consulta {selfHosting('Nube o autoalojamiento')} para ver los detalles.
      </>,
    ],
    [
      '¿Quién puede ver mi app?',
      <>
        Quien tenga el enlace. Tu app no aparece en ningún listado público a menos que la añadas a la{' '}
        {showcase('galería')}.
      </>,
    ],
    [
      '¿Hay restricciones sobre lo que puedo publicar?',
      <>
        Se aplican normas básicas de seguridad: nada de phishing, malware ni contenido abusivo. Nuestras{' '}
        {terms('condiciones de uso')} son breves y claras.
      </>,
    ],
  ],
  noAgent: '¿No tienes tu propio agente? Créala aquí',

};
