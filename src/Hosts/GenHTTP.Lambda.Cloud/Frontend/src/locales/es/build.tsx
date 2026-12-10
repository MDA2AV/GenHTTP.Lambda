import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Crear una web con IA',
  intro:
    'Describa la página web o la app que quiere y nuestra IA la crea y la aloja por usted. En pocos minutos tendrá un enlace para compartir, gratis y sin registrarse.',
  points: [
    {
      title: 'Sin saber programar',
      text: 'Explique de forma sencilla qué debe hacer su web. Nuestra IA la crea por usted, sin ninguna configuración técnica.',
    },
    {
      title: 'Hosting gratis incluido',
      text: 'Su web funciona en nuestros servidores, con seguridad y actualizaciones automáticas. No necesita contratar hosting, servidor ni dominio.',
    },
    {
      title: 'En línea en minutos',
      text: 'Comparta su enlace al instante. Su web guarda lo que envían los visitantes, como inscripciones, votos, mensajes y puntuaciones, para que todos vean los mismos datos al momento.',
    },
  ],

  questionsTitle: 'Antes de empezar',
  questions: (offline, removed) => [
    [
      '¿La IA puede crearme una web gratis?',
      'Sí. Describa lo que quiere y nuestra IA la crea, la aloja y le da un enlace en línea. No hace falta registrarse, introducir tarjeta ni pasar por un periodo de prueba.',
    ],
    [
      '¿Qué tipo de web puedo crear?',
      'Una que haga algo útil para quienes la abran: una página de reservas de pistas o salas, una encuesta, una hoja de inscripción, un cuestionario, una clasificación, la página de un evento o un juego para jugar con amigos. Descríbala con sus propias palabras, como se lo explicaría a una persona.',
    ],
    [
      '¿Puedo crear una app sin saber programar?',
      'Sí. No tendrá que tocar nada de código. Solo describa qué debe hacer su web, app o juego y la IA se encarga del resto.',
    ],
    [
      '¿Necesito hosting, un servidor o un dominio?',
      'No. Su página web funciona en nuestros servidores, con hosting, seguridad y actualizaciones incluidos. Recibe un enlace listo para compartir al instante, así que tampoco necesita comprar un dominio.',
    ],
    [
      '¿Es gratis para siempre?',
      `Sigue siendo gratis y en línea mientras se use. Tras ${offline} días sin visitas ni cambios se desconecta, y tras ${removed} días se elimina. Las organizaciones sin ánimo de lucro, como clubes, asociaciones y proyectos de código abierto, pueden pedirnos que mantengamos la suya en línea de forma permanente, incluso cuando apenas tenga actividad, y que se sirva en un dominio propio que ellas aporten y configuren.`,
    ],
    [
      '¿Puedo usar mi propio dominio?',
      'Su web empieza en una dirección propia dentro de nuestro dominio. Un dominio propio está disponible, bajo petición, para organizaciones sin ánimo de lucro, como clubes y proyectos de código abierto, y para empresas previo acuerdo.',
    ],
    [
      '¿Mi web mostrará anuncios?',
      'No, no mostramos publicidad. La IA añade una pequeña línea al pie indicando dónde se creó la web, y la quita si usted se lo pide.',
    ],
    [
      '¿Los visitantes pueden enviar inscripciones, votos o mensajes?',
      'Sí. Su web guarda lo que envían las personas, así que todos los que abran el enlace verán las mismas inscripciones, votos y puntuaciones.',
    ],
    [
      '¿Cómo la abren los demás?',
      'Solo tiene que enviarles el enlace. Se abre en cualquier navegador desde el móvil o el ordenador, sin nada que instalar y sin pasar por tiendas de apps.',
    ],
    [
      '¿Cómo la cambio más adelante?',
      'Su web permanece en su lista en esta página, así que puede pedir cambios o consultar cómo le va desde aquí mismo. Para editarla desde otro dispositivo, utilice su enlace de edición. Si un cambio no queda como esperaba, puede volver a una versión anterior en cualquier momento.',
    ],
  ],

};
