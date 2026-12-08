import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Condiciones del servicio',
  binding: (english) => (
    <>Esta traducción es solo informativa. La única versión vinculante es la {english('original en inglés')}.</>
  ),
  intro:
    'Esta es una plataforma gratuita para crear y probar apps web en una infraestructura compartida. Para que siga siendo abierta y fiable, todo el mundo debe seguir unas normas sencillas.',
  sections: {
    forbiddenTitle: 'Usos prohibidos',
    forbidden: [
      'No alojes malware, páginas de phishing ni mineros de criptomonedas. No ejecutes nada que ataque, escanee, sature o perturbe otros sistemas, acose a personas o utilice código, textos, imágenes o marcas que no tengas derecho a publicar.',
      'No utilices una lambda para recopilar, almacenar ni reenviar datos personales de otras personas. Los enlaces públicos no son privados y esta plataforma no está diseñada para proteger datos personales.',
    ],
    actionTitle: 'Aplicación de las normas',
    action:
      'Podemos desconectar o eliminar cualquier lambda en cualquier momento, sin previo aviso ni obligación de dar explicaciones. En la práctica, esto ocurre cuando una app infringe estas normas, pone en riesgo la estabilidad de la infraestructura compartida o recibe una denuncia de abuso verificada. También podemos bloquear una lambda para que permanezca desconectada y en modo de solo lectura, y bloquear en todo el sitio durante dos semanas las direcciones IP usadas para modificarla.',
    lastingTitle: 'Conservación y disponibilidad',
    lasting: (hours, days) =>
      `Un despliegue permanece activo unas ${hours} horas sin tráfico, y una lambda sin uso se elimina junto con todas sus versiones unos ${days} días después de la última visita o edición. Guardar o desplegar reinicia el contador. Esta plataforma no es un servicio de copias de seguridad, así que conserva siempre tu propia copia del código que te importe.`,
    keyTitle: 'Tu enlace de edición es tu clave de acceso',
    key: 'Cualquiera que tenga el enlace de edición de una lambda puede verla y modificarla; no existe una cuenta ni una contraseña aparte. Trata el enlace como si fuera una contraseña: si lo compartes públicamente, cualquiera podrá editar tu app, y los enlaces perdidos no se pueden recuperar.',
    warrantyTitle: 'Sin garantía',
    warranty:
      'Este servicio se ofrece tal cual, sin garantías de ningún tipo respecto a su disponibilidad, funcionamiento o conservación de datos. Puede reiniciarse, modificarse o suspenderse en cualquier momento. No dependas de él para cargas de trabajo críticas o sensibles.',
    reportTitle: 'Denunciar un abuso',
    report: (mailbox, front) => (
      <>
        Si una lambda alojada aquí infringe estas condiciones, escribe a {mailbox} indicando su dirección. Consulta la{' '}
        {front('página de inicio')} para ver qué detalles incluir.
      </>
    ),
  },
  change: 'Podemos actualizar estas condiciones en cualquier momento. Se aplica la versión vigente publicada en esta página.',
};
