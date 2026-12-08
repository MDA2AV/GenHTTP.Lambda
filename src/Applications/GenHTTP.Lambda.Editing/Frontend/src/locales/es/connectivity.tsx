import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Controla si el código C# del servidor puede realizar conexiones de red salientes (peticiones HTTP, sockets, SMTP). Como las lambdas comparten servidor, la conectividad saliente se habilita por lambda, ya sea a través de su plan o con la aprobación del operador.',

  included: (tier) => `Incluida en ${tier}`,
  includedText: (tier) => `Las conexiones salientes están activadas automáticamente como parte del plan ${tier}.`,
  allowed: 'Permitido',
  allowedText: (ago) => <>Aprobada por el operador del sitio {ago}. El código del servidor puede conectarse a servicios externos.</>,
  requested: 'Pendiente de aprobación',
  requestedText: (ago) => (
    <>Solicitada {ago}. El código con conexiones salientes se compilará en cuanto el operador del sitio apruebe la solicitud.</>
  ),
  declined: 'Rechazado',
  declinedText: (ago) => <>Rechazada por el operador del sitio {ago}. Puedes enviar una nueva solicitud con más detalle sobre lo que necesita tu app.</>,
  none: 'No permitido',
  noneText:
    'Las conexiones salientes desde el servidor están bloqueadas; el código que llame a APIs externas, abra sockets o envíe correo no se compilará. Envía una solicitud abajo si esta lambda necesita acceso saliente.',
  operatorSaid: 'Nota del operador',
  purposeSaid: 'Motivo de la solicitud',

  connects: 'Tu código realiza conexiones salientes, que todavía no están permitidas en esta lambda. La compilación fallará hasta que se aprueben.',
  connectsWaiting: 'Tu código realiza conexiones salientes y se compilará en cuanto el operador apruebe tu solicitud.',

  askTitle: 'Solicitar conectividad',
  askAgainTitle: 'Volver a solicitar',
  editTitle: 'Editar solicitud',
  purpose: '¿A qué servicios se conecta y por qué?',
  purposeHint: 'Indica las APIs o servidores externos y qué hace tu lambda con ellos. El operador del sitio revisa esta información.',
  purposeExample: 'api.open-meteo.com para obtener la previsión del tiempo en la página principal',
  send: 'Enviar solicitud',
  save: 'Guardar',
  cancel: 'Cancelar',
  edit: 'Editar motivo',
  asked: 'Solicitud enviada. El operador del sitio la revisará.',
  askFailed: 'No se pudo enviar la solicitud.',
  withdraw: 'Retirar solicitud',
  withdrawn: 'Solicitud retirada.',
  giveUp: 'Revocar conectividad',
  givenUp: 'Conectividad saliente desactivada.',
  giveUpTitle: '¿Desactivar la conectividad saliente?',
  giveUpText:
    'Las conexiones salientes del servidor se bloquearán de inmediato y las funciones que dependan de ellas dejarán de funcionar. Podrás volver a solicitar acceso más adelante.',
  keep: 'Mantener activada',
  failed: 'Algo ha salido mal.',

  coversTitle: 'APIs cubiertas',
  covers: ['HttpClient y WebRequest', 'Sockets y clientes WebSocket', 'Correo electrónico (SmtpClient)', 'Consultas DNS y ping', 'Carga remota de XML'],
  notCovered:
    'Las peticiones desde el navegador no tienen restricciones: tu frontend puede llamar directamente a APIs públicas desde el navegador, y las peticiones entrantes, los webhooks y los WebSockets siempre funcionan. Para APIs públicas compatibles con CORS, es preferible llamarlas desde el navegador.',

  refused: 'Se requiere conectividad saliente',
  refusedText: 'Este código se conecta a servidores externos, lo que requiere la aprobación del operador para esta lambda.',
  openConnectivity: 'Solicitar conectividad',
};
