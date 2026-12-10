import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Cree una app con IA',
  intro:
    'Describa al agente de creación lo que necesita. Crea su app, la pone en línea aquí y la guarda en su lista para que pueda hacer preguntas o pedir cambios en cualquier momento.',
  other: (ship, create) => (
    <>
      También puede {ship('conectar su propio agente')} o {create('escribir el código usted mismo')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Describa lo que necesita su equipo. El agente crea la app, la pone en línea aquí y la guarda en su lista para que pueda hacer preguntas o actualizarla en cualquier momento.',
    },
  },
};
