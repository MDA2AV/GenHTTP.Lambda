import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Galería',
  title: 'Creadas aquí, en línea ahora',
  intro:
    'Apps públicas compartidas por sus creadores. Todas están en línea, así que al pulsar en una tarjeta se abre la app en funcionamiento. Las más activas recientemente aparecen primero.',
  counted: (total) => (total === 1 ? '1 lambda' : `${total} lambdas`),
  failed: 'No se pudo cargar la galería.',
  loadingMore: 'Cargando más…',
  showMore: 'Ver más',
  nothingTitle: 'Todavía no hay nada en la galería',
  nothing: (tab) => (
    <>
      ¿Has creado algo que merece la pena compartir? Abre el editor de tu app, ve a {tab('Galería')} y añade un título,
      una breve descripción y una captura de pantalla. Aparecerá aquí mientras esté en línea.
    </>
  ),
  buildOne: 'Crea una app',
  yoursTitle: '¿Quieres mostrar tu app aquí?',
  yours: (tab) => (
    <>
      Abre el editor de tu app y ve a {tab('Galería')}, o pídele a tu agente que la publique allí. Solo quien tenga la
      clave de edición puede publicarla, y puedes retirarla en cualquier momento.
    </>
  ),
  buildSomething: 'Crea una app',
};

export const card: KitMessages['card'] = {
  noPicture: 'Aún sin imagen',
  title: 'Título',
  description: 'Breve descripción de lo que hace la app.',
  opens: (title, address) => `${title}: abre ${address} en una pestaña nueva`,
};
