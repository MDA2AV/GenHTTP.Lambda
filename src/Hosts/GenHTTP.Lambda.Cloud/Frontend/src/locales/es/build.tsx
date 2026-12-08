import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Crear una página web con IA',
  intro:
    'Describa la página web o la app que quiere y la creamos y alojamos por usted. En pocos minutos tendrá un enlace listo para compartir, gratis y sin registrarse.',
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
      '¿De verdad la IA puede crearme una página web gratis?',
      `Sí. Describa lo que quiere y nuestra IA la crea, la aloja y le da un enlace en línea. No hace falta registrarse, introducir tarjeta ni pasar por un periodo de prueba. Su web permanece en línea mientras se use: tras ${offline} días sin visitas ni cambios se desconecta, y tras ${removed} días se elimina.`,
    ],
    [
      '¿Necesito hosting, un servidor o un dominio?',
      'No. Su página web funciona en nuestros servidores, con hosting, seguridad y actualizaciones incluidos. Recibe un enlace listo para compartir al instante, así que tampoco necesita comprar un dominio.',
    ],
    [
      '¿Puedo crear una app sin saber programar?',
      'Sí. No tendrá que tocar nada de código. Solo describa qué debe hacer su web, app o juego y la IA se encarga del resto.',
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
