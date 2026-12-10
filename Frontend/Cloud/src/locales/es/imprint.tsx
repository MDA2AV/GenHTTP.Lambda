import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Aviso legal',
  intro:
    'Datos del operador de este sitio conforme a la legislación alemana (§ 5 DDG).',
  sections: {
    providerTitle: 'Prestador del servicio',
    contactTitle: 'Contacto',
    contact: (mail, abuse) => (
      <>
        Correo electrónico: {mail}. Para denunciar una lambda abusiva o perjudicial, escribe a {abuse}.
      </>
    ),
    editorialTitle: 'Responsable del contenido',
    editorial:
      'Responsable de las páginas de este sitio conforme al § 18(2) MStV (esto no incluye las lambdas alojadas por usuarios, que son creadas y gestionadas por sus respectivos propietarios):',
    dsaTitle: 'Punto de contacto según el Reglamento de Servicios Digitales',
    dsa: (mail) => (
      <>
        Las autoridades, la Comisión Europea y los usuarios de este servicio pueden ponerse en contacto con nosotros en {mail} en alemán o en inglés (arts. 11 y 12 DSA).
      </>
    ),
  },
};
