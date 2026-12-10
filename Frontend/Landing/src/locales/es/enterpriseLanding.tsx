import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Apps para su equipo',
  headline: 'Describa la herramienta que necesita su equipo.',
  headlineAccent: 'Un agente de IA la crea y la aloja aquí.',
  intro:
    'Formularios, calendarios de reservas o listas de seguimiento: describa lo que necesita con sus propias palabras. En pocos minutos tendrá un enlace para compartir con sus compañeros y más adelante podrá actualizar la app de la misma manera, sin programar.',
  describe: 'Crear una app',
  own: 'Usar su propio agente de IA',

  examplesTitle: 'Lo que crean los equipos aquí',
  examples: [
    { title: 'Formularios y aprobaciones', text: 'Solicitudes de vacaciones, compras y formularios de opinión con procesos de revisión claros.' },
    { title: 'Reservas', text: 'Salas de reuniones, puestos compartidos y calendarios de equipamiento para que todos vean qué está disponible.' },
    { title: 'Listas y seguimientos', text: 'Solicitudes de soporte, inventarios y listas de incorporación con responsables claros.' },
    { title: 'Páginas de equipo', text: 'Horarios, manuales y anuncios en un único enlace que cualquier persona del equipo puede abrir.' },
  ],

  stepsTitle: 'Cómo funciona',
  steps: [
    {
      title: 'Describa lo que necesita',
      text: 'Explique qué debe hacer la app tal como se lo contaría a un compañero, o elija una de las ideas iniciales bajo el cuadro de texto.',
    },
    {
      title: 'Comparta el enlace',
      text: 'En pocos minutos su app estará en línea aquí. Comparta el enlace de la app con su equipo y guarde su enlace de edición para hacer cambios más adelante.',
    },
    {
      title: 'Haga cambios cuando quiera',
      text: 'Vuelva al mismo chat para añadir funciones, hacer ajustes o consultar el uso y los datos enviados. Las versiones anteriores quedan guardadas para que siempre pueda volver atrás.',
    },
  ],

  questionsTitle: 'Conviene saber',
  questions: (showcase) => [
    ['¿Necesito saber programar?', 'No. Describa qué debe hacer su app y el agente se encarga de todo. Nunca tendrá que ver el código.'],
    ['¿Quién puede abrir mi app?', 'Cualquier persona con el enlace que tenga acceso a este sitio. Compártalo con los compañeros que la necesiten.'],
    ['¿Dónde se guardan los datos enviados?', 'Cada app guarda sus propios registros directamente en esta instalación, gestionada por su organización.'],
    [
      '¿Cómo encuentro mi app más adelante?',
      'Este navegador guarda las apps que crea en la barra lateral de la página de creación. Para abrir una app en otro dispositivo, use su enlace de edición y guárdelo en un lugar seguro, ya que no se puede recuperar.',
    ],
    [
      '¿Qué pasa si algo deja de funcionar?',
      'Dígale al agente qué falló en el mismo chat. Si un cambio reciente causó un problema, puede volver a poner en línea la versión anterior desde el editor de la app.',
    ],
    ['¿Puedo ver qué han creado otros compañeros?', <>Explore las apps internas compartidas en la {showcase('galería')}.</>],
  ],
};
