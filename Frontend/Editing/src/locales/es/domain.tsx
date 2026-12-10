import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'No se pudo cargar la configuración del dominio.',
  reaching: (domain) => `Las peticiones a ${domain} ahora se dirigen a esta lambda.`,
  saveFailed: 'No se pudo guardar el dominio.',
  removed: 'Dominio propio eliminado. Esta lambda vuelve a responder en su dirección predeterminada.',
  removeFailed: 'No se pudo eliminar el dominio.',
  hint:
    'Tu plan permite servir esta lambda en un dominio propio. Primero apunta tus registros DNS a este servidor y después introduce el dominio abajo. Las peticiones a la dirección anterior se redirigirán automáticamente.',
  loading: 'Cargando…',
  example: 'tu-dominio.com',
  open: (domain) => `Abrir ${domain}`,
  label: 'Dominio propio',
  serving: (domain) => <>Activo en {domain}. La dirección predeterminada redirige aquí automáticamente.</>,
  none: 'Sin dominio propio configurado. Introduce un subdominio (shop.example.com) o un dominio raíz (example.com).',
  change: 'Cambiar',
  use: 'Guardar dominio',
  remove: 'Quitar',
  confirm: '¿Eliminar el dominio propio?',
  keep: 'Mantener dominio',
  confirmText: (domain) => (
    <>
      Las peticiones a {domain} dejarán de dirigirse a esta lambda de inmediato y la dirección predeterminada volverá a
      servirla directamente. Tus registros DNS en tu proveedor no se modificarán.
    </>
  ),
  point: 'Apunta tu dominio a este servidor',
  check: 'Volver a comprobar el DNS',
  records:
    'Añade estos registros DNS en tu proveedor de dominio. Puedes omitir los registros AAAA si no necesitas IPv6.',
  www: (www, domain) => (
    <>
      Las peticiones a {www} se redirigen a {domain} para que los buscadores indexen una única URL canónica. Los registros www son opcionales.
    </>
  ),
  noTarget:
    'Esta instalación aún no tiene configurado un destino DNS público. Pregunta al operador del sitio adónde debes apuntar tu dominio.',
  type: 'Tipo',
  name: 'Nombre',
  value: 'Valor',
  pointsHere: (domain) => <>{domain} apunta a este servidor.</>,
  alsoElsewhere: (addresses) =>
    ` También resuelve a ${addresses}, que pertenece a otro servidor; los visitantes dirigidos allí no llegarán a esta lambda.`,
  elsewhere: (addresses) => `Actualmente resuelve a ${addresses}, que todavía no coincide con este servidor.`,
  wait: 'Los cambios de DNS pueden tardar un tiempo en propagarse, hasta el TTL del registro anterior.',
  cname: 'Usar un registro CNAME en su lugar',
  cnameText: (target) => (
    <>
      Para un subdominio, puedes apuntar un registro CNAME a {target} para que siga automáticamente los cambios de IP del
      servidor. Ten en cuenta algunos inconvenientes:
    </>
  ),
  cnameRoot: (example) => (
    <>
      Los registros CNAME no están permitidos en la raíz de un dominio ({example}) junto a los registros estándar del
      dominio raíz. Algunos proveedores de DNS ofrecen ALIAS, ANAME o aplanamiento de CNAME como alternativa.
    </>
  ),
  cnameAlone: 'Un nombre de host con un CNAME no puede tener otros registros, como MX (correo) o TXT (verificación).',
  cnameLookup: 'Los clientes realizan una consulta DNS adicional al conectarse.',
  copy: 'Copiar',
  copyValue: (value) => `Copiar ${value}`,
};
