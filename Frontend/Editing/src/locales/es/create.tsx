import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Crear una lambda',
  whatTitle: 'Elige un punto de partida',
  whatText:
    'Empieza con una plantilla funcional que puedes personalizar o parte de una lambda en blanco.',
  seeIt: 'Demo en vivo',
  startFrom: 'Usar plantilla',
  starters: {
    'demo-crud': {
      title: 'Listas y registros',
      description: 'Una app con base de datos donde los visitantes pueden añadir, editar y marcar elementos como tareas, notas o inventario.',
    },
    'demo-registration': {
      title: 'Registro e inicio de sesión',
      description: 'Registro de cuentas, inicio de sesión y páginas protegidas visibles solo para usuarios identificados.',
    },
    'demo-game': {
      title: 'Juego multijugador',
      description: 'Multijugador en tiempo real en el navegador, con estado compartido en vivo entre jugadores.',
    },
    'demo-files': {
      title: 'Compartir archivos e imágenes',
      description: 'Sube imágenes o documentos al espacio de trabajo y compártelos con los visitantes.',
    },
    'demo-live': {
      title: 'Actualizaciones en vivo',
      description: 'Páginas que se actualizan automáticamente en tiempo real cuando cambian los datos, como encuestas, marcadores o paneles.',
    },
    empty: {
      title: 'Lambda en blanco',
      description: 'Empieza con un proyecto vacío y crea desde cero lo que quieras.',
    },
  },

  addressTitle: 'Elige una dirección',
  fromDemo: (title) => (
    <>{title}: tu lambda empieza como una copia editable de esta demo.</>
  ),
  fromNothing: 'Tu lambda empieza en blanco, lista para tu propio código.',
  pickAgain: 'Elegir otra plantilla',
  publicKey: 'Clave pública',
  free: (key) => `«${key}» está disponible.`,
  keyHint: 'Al menos 3 caracteres con minúsculas, números y guiones. Déjalo vacío para generar una clave automáticamente.',
  accept: 'Acepto las condiciones del servicio',
  fullTerms: 'Leer las condiciones completas',
  back: 'Atrás',
  creating: 'Creando…',
  submit: 'Crear lambda',
  keepLink: 'La siguiente página muestra tu enlace de edición. Guárdalo en un lugar seguro: es la única forma de volver a entrar.',
  failed: 'No se pudo crear la lambda.',
  termsShort:
    'Las lambdas se ejecutan en una infraestructura compartida. Al crear una, aceptas no alojar malware, páginas de phishing, mineros de criptomonedas ni nada que ataque, escanee o interrumpa otros sistemas, así como no publicar contenido sobre el que no tengas derechos. Cualquiera con el enlace de edición puede editar tu lambda, así que trátalo como una contraseña. Las lambdas en sandbox permanecen en línea mientras tengan actividad; las apps sin uso se desconectan al cabo de un mes y se eliminan dos meses después. Las apps alojadas pueden eliminarse en cualquier momento.',
};
