import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Inicio',
  build: 'Crear una app',
  ship: 'Publicar',
  showcase: 'Galería',
  admin: 'Admin',
  source: 'Código fuente',
  sourceOnGitHub: 'GenHTTP Lambda en GitHub',
  communityOnDiscord: 'GenHTTP Lambda en Discord',
  lightMode: 'Cambiar a modo claro',
  darkMode: 'Cambiar a modo oscuro',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  language: 'Idioma',
  terms: 'Condiciones del servicio',
  privacy: 'Política de privacidad',
  imprint: 'Aviso legal',
  writeCode: 'Escribe tú el código',
  contact: 'Contacto',
};

export const common: KitMessages['common'] = {
  loading: 'Cargando…',
  loadingEditor: 'Cargando editor…',
  editorFailed: 'No se pudo cargar el editor',
  pageFailed: 'No se pudo cargar esta página',
  editorFailedWhy: 'Es probable que el sitio se actualizara mientras esta pestaña estaba abierta.',
  reload: 'Recargar página',
  backToStart: 'Volver al inicio',
  tryAgain: 'Volver a intentarlo',
  copy: 'Copiar',
  copied: 'Copiado',
  copyToClipboard: 'Copiar al portapapeles',
  openInNewTab: 'Abrir en una pestaña nueva',
  close: 'Cerrar',
  operatorCountry: 'Alemania',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Página no encontrada',
  heading: 'Esta página no existe',
  text: 'Puede que el enlace esté desactualizado o que la lambda a la que apuntaba se haya eliminado.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Denunciar abuso',
  title: 'Denunciar una lambda',
  write: 'Enviar denuncia',
  subject: 'Denuncia de abuso',
  intro:
    'Como cualquiera puede alojar apps aquí, a veces pueden producirse abusos. Si una página de esta plataforma realiza phishing, lanza un ataque o infringe derechos de autor, avísanos y la retiraremos.',
  how: (mailbox, strong, path) => (
    <>
      Escribe a {mailbox} con {strong('la dirección de la página')} (por ejemplo, {path}) y una breve nota explicando el
      problema. Una captura de pantalla ayuda. No necesitas una cuenta para enviar una denuncia.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('Qué ocurre después:')} Revisamos cada denuncia personalmente. Si la página incumple nuestras{' '}
      {terms('condiciones del servicio')}, la desconectamos, normalmente en menos de un día. No revelamos quién la
      publicó y no podemos responder a todos los mensajes, pero leemos cada denuncia.
    </>
  ),
  danger:
    'Si alguien está en peligro inmediato o se está cometiendo un delito, contacta también con las autoridades locales. Nosotros solo podemos retirar páginas alojadas aquí.',
};
