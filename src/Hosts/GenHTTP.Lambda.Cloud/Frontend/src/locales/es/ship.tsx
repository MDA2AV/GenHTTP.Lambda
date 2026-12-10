import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hosting gratis con base de datos para apps de vibe coding',
  title: 'De localhost a un enlace público',
  intro:
    '¿Has creado una app con Claude Code, Codex o Cursor que solo funciona en local? Conecta tu agente por MCP y pídele que despliegue aquí la app. En unos minutos estará en línea en una URL pública, con un backend gratis: su propia base de datos y actualizaciones en tiempo real para todos los visitantes.',
  facts: ['Gratis', 'Sin registro', 'Sin tarjeta', 'Nada que instalar'],

  stepsTitle: 'Despliega desde Claude Code, Codex o Cursor en tres pasos',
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

  togetherTitle: 'Más que hosting estático: un backend gratis con base de datos y multijugador',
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
        sin visitas ni cambios se desconecta, y a los {removed} días se elimina. Las organizaciones sin ánimo de lucro,
        como proyectos de código abierto, clubes y asociaciones, pueden pedirnos que mantengamos la suya en línea de
        forma permanente, incluso cuando apenas tenga actividad, y que se sirva en un dominio propio que ellas aporten
        y configuren.
      </>,
    ],
    [
      '¿Cómo publico una app creada con Claude Code, Codex o Cursor?',
      'Añade la dirección del servidor MCP a tu agente una vez y pídele que publique la app. Él la despliega, comprueba que funciona y te devuelve el enlace público. Lo mismo vale para cualquier otro agente compatible con servidores MCP remotos.',
    ],
    [
      '¿Cómo comparto una app que funciona en localhost?',
      'No puedes compartir localhost en sí: solo apunta a tu propio ordenador mientras la app está en marcha, y un túnel deja de funcionar en cuanto cierras el portátil. Al publicarla aquí, la app se aloja en nuestros servidores y su enlace público funciona a cualquier hora.',
    ],
    [
      '¿Puedo compartir un artefacto de Claude o una página HTML con un enlace público?',
      'Sí. Añade la dirección del servidor MCP a Claude como conector personalizado, o a tu agente de programación, y pídele que publique aquí la página. Cualquiera puede abrir el enlace sin cuenta, y la página puede guardar lo que escriban los visitantes en una base de datos propia.',
    ],
    [
      '¿Hay hosting de backend gratis con base de datos?',
      'Sí, forma parte de cada app: su propia base de datos, almacenamiento de archivos y actualizaciones en tiempo real, sin servidor, Supabase, Firebase ni otro servicio de backend que configurar ni pagar.',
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
