import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Política de privacidad',
  binding: (english) => (
    <>
      Esta traducción es solo informativa. La única versión vinculante de esta política es la{' '}
      {english('original en inglés')}.
    </>
  ),
  intro:
    'Esta política explica qué datos recopila este sitio, cómo se utilizan, cuánto tiempo se conservan y quién los recibe. En resumen: no hay cuentas de usuario, ni publicidad, ni seguimiento de terceros. El servidor registra las peticiones para mantener el servicio en funcionamiento y prevenir abusos, y las instrucciones enviadas al agente de creación integrado son procesadas por Anthropic.',
  sections: {
    whoTitle: 'Responsable del tratamiento',
    who: 'La persona que figura a continuación gestiona este sitio y es la responsable del tratamiento de los datos personales conforme al Reglamento General de Protección de Datos de la UE (GDPR). Si tienes alguna pregunta sobre privacidad, escribe a esta dirección:',

    requestsTitle: 'Registros de peticiones del servidor',
    requests: [
      'Cada petición a este sitio y a las lambdas alojadas queda registrada en el log del servidor: dirección IP de origen, cabecera de IP reenviada (si está presente), agente de usuario, URL solicitada, fecha y hora, y estado de la respuesta. El servidor también determina el país, la ciudad y la red de la dirección IP mediante una base de datos local, sin contactar con servicios externos.',
      'Usamos estos logs para diagnosticar errores, mitigar sobrecargas e investigar denuncias de abuso. Las direcciones IP también se usan en memoria para limitar la frecuencia de peticiones y creaciones. El tratamiento de estos datos es necesario para responder a las peticiones y operar el servicio de forma segura (art. 6.1.f) RGPD).',
      'Los administradores pueden consultar los logs de peticiones completos. El propietario de una lambda solo puede ver el país y el navegador de las peticiones a su lambda, nunca la dirección IP del visitante.',
      'Las direcciones IP utilizadas para crear o modificar una lambda mediante su enlace de edición se guardan junto con esa lambda en la base de datos durante 30 días desde el último cambio realizado desde esa dirección. Si una lambda incumple nuestras condiciones, los administradores pueden bloquearla y rechazar las peticiones procedentes de esas direcciones IP en todo el sitio durante dos semanas, transcurridas las cuales la dirección bloqueada se elimina. Las direcciones de las redes internas del servidor que utiliza el agente de creación nunca se guardan para este fin. La base jurídica es nuestro interés legítimo en mantener el servicio seguro (art. 6.1.f) RGPD).',
    ],
    analyticsTitle: 'Analítica de visitas opcional para propietarios de lambdas',
    analytics: [
      'El propietario de una lambda puede activar la analítica para su app. Cuando está activada, el servidor guarda recuentos diarios agregados: peticiones, visitas de página, rutas solicitadas, dominios de procedencia (solo el nombre de dominio, no la URL completa), países de los visitantes y categorías de dispositivo, navegador y sistema operativo. Solo estos recuentos agregados se almacenan en la base de datos del servidor durante un año; no se guardan direcciones IP ni identificadores personales. El propietario de la lambda puede verlos en el editor y los administradores pueden acceder a ellos.',
      'Para contar los visitantes únicos diarios, la dirección IP y el agente de usuario se convierten en un hash irreversible mediante una sal aleatoria generada cada día para cada lambda. Los hashes y las sales solo existen en memoria y se descartan al cabo de un día. No se instalan cookies ni se guarda nada en el navegador del visitante. Si una petición afirma proceder de los rastreadores de Google, Bing, OpenAI, Apple o Perplexity, su dirección IP se verifica en memoria frente a los rangos de IP que publican. El servidor actualiza una vez al día una lista pública de rastreadores y esos rangos de IP sin enviar datos de los visitantes a ningún sitio. La base jurídica es el interés legítimo del propietario en comprender cómo se utiliza su lambda (art. 6.1.f) RGPD).',
    ],

    logsTitle: 'Conservación de los logs',
    logs: 'Los logs del servidor existen en dos búferes de tamaño fijo: en la memoria del servidor (se borran al reiniciar) y en la salida de consola del servidor (se borran al actualizar). Una vez llenos, las entradas nuevas sobrescriben las más antiguas, por lo que el tiempo de conservación depende del tráfico del sitio. Los logs no se archivan.',

    contentTitle: 'Apps alojadas y contenido',
    content: (days) =>
      `Una lambda se compone de su código, sus archivos, su configuración y las notas de sus versiones. Estos datos se almacenan en el servidor para que la app pueda ejecutarse y editarse. Las lambdas en sandbox y todas sus versiones se eliminan aproximadamente ${days} días después de su última visita o cambio, o de inmediato cuando se borran mediante el enlace de edición. Cualquier persona con el enlace de edición puede ver y editar la lambda, las entradas de la Galería son públicas y los administradores pueden inspeccionar una lambda cuando sea necesario para atender denuncias de abuso o proteger la plataforma. La base jurídica es la prestación del servicio solicitado (art. 6.1.b) RGPD).`,

    agentTitle: 'Uso del agente de creación integrado',
    agent: (policy) => (
      <>
        Las instrucciones que introduces en la página de creación o en la sección Cambiar del editor, junto con los archivos
        adjuntos y el historial reciente de conversación de esa app, se envían a Anthropic PBC en Estados Unidos, proveedor
        de los modelos Claude. Para responder preguntas o aplicar cambios, el agente también puede leer el código de tu
        lambda, las notas de sus versiones, sus logs (que excluyen las direcciones IP de los visitantes) y, cuando guarde
        relación con tu petición, sus registros y estadísticas de visitas. El agente también puede buscar en la web mediante
        el servicio de búsqueda de Anthropic o descargar desde nuestro servidor páginas web que menciones o que encuentre
        (de modo que los sitios externos ven la IP de nuestro servidor, no la tuya), y enviar ese contenido también a
        Anthropic. El tratamiento por parte de Anthropic se rige por {policy('la política de privacidad de Anthropic')}.
        Estados Unidos no ofrece un nivel de protección de datos equivalente al de la UE. Tu petición se transfiere porque
        es necesaria para cumplir con lo que solicitaste (arts. 6.1.b) y 49.1.b) RGPD), por lo que te pedimos que no
        incluyas datos personales sensibles en tus instrucciones.
      </>
    ),
    agentKept:
      'El servidor almacena cada petición al agente de creación (incluidos los archivos adjuntos, las respuestas, los pasos realizados y los archivos generados) durante 30 días para que la página de creación y el editor puedan mostrar el historial y mantener el contexto. Los archivos subidos que no llegan a enviarse se eliminan tras una hora, y todos los datos de ejecución se borran si se elimina la app. Los administradores pueden inspeccionar las peticiones y los archivos adjuntos igual que los logs del servidor. Las instrucciones también se registran completas en el log del servidor, y extractos truncados junto con los nombres de host de los sitios web visitados aparecen en el log del servicio de creación (ambos de tamaño fijo). El agente también resume tu petición en las notas de la versión. Además, la página de creación guarda tu lista de apps, los enlaces de edición y el historial del chat en el almacenamiento local de tu navegador, accesible para cualquiera que use ese perfil del navegador. Si conectas tu propio agente externo (como Claude o Claude Code), tus instrucciones van directamente a ese proveedor y nosotros solo recibimos el código y los metadatos que envía tu agente.',

    lambdasTitle: 'Responsabilidad sobre las lambdas alojadas',
    lambdas:
      'Las lambdas las crean y operan sus propietarios, no nosotros. Lo que una lambda pida introducir a sus visitantes y el uso que haga de esos datos es responsabilidad de su propietario y no está cubierto por esta política (salvo los logs de peticiones del servidor y la analítica agregada opcional descritos anteriormente). Nuestras condiciones prohíben usar lambdas para recopilar datos personales de terceros; por favor, denuncia cualquier app que lo haga.',

    mailTitle: 'Consultas por correo electrónico',
    mail: 'Si nos escribes por correo electrónico para denunciar un abuso o hacernos una consulta, utilizamos tu dirección y tu mensaje únicamente para responderte y gestionar el asunto, y los eliminamos cuando dejan de ser necesarios (art. 6.1.f) RGPD).',

    storageTitle: 'Cookies y almacenamiento del navegador',
    storage:
      'Este sitio utiliza una única cookie funcional, lang, que recuerda el idioma elegido durante un año. El almacenamiento local del navegador guarda tu preferencia de tema, ajustes de la interfaz, tu lista de apps de la página de creación (incluidos los enlaces de edición y el historial del chat) y, en el caso de los administradores, el token de administración. Ninguno de estos datos se usa para rastrearte ni se comparte con terceros: este sitio no utiliza analítica de terceros, publicidad ni recursos externos (ni siquiera fuentes). Dado que este almacenamiento es estrictamente necesario para las funciones que solicitas, no se requiere banner de consentimiento (§ 25, apdo. 2, n.º 2 TDDDG).',

    hostingTitle: 'Ubicación de los datos',
    hosting:
      'Todos los datos de la plataforma descritos en esta página se almacenan en servidores operados por un proveedor de alojamiento dentro de la Unión Europea.',

    rightsTitle: 'Tus derechos',
    rights: (mailbox) => (
      <>
        Según el RGPD, tienes derecho a acceder, rectificar, suprimir o limitar el tratamiento de tus datos personales, así
        como a oponerte al tratamiento basado en el interés legítimo (arts. 15 a 21 RGPD). Escribe a {mailbox}. Como no hay
        cuentas de usuario, indica por favor la dirección IP y la hora aproximada de acceso, o la dirección de tu lambda,
        para que podamos localizar los datos correspondientes. No tomamos decisiones automatizadas con efectos jurídicos ni
        de relevancia similar (art. 22 RGPD).
      </>
    ),
    complaint:
      'También tienes derecho a presentar una reclamación ante una autoridad de control de protección de datos donde residas o donde operemos. Nuestra autoridad de control es el Comisionado Estatal para la Protección de Datos y la Libertad de Información de Baden-Wurtemberg (LfDI Baden-Württemberg).',
  },
  change: 'Actualizamos esta política cada vez que el sitio cambia. Siempre se aplica la versión vigente en esta página.',
  updated: 'Última actualización: 30 de septiembre de 2026.',
};
