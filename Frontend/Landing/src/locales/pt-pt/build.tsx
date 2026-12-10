import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Cria uma app com IA',
  intro:
    'Descreve ao agente de criação o que precisas. Ele cria a tua app, põe-na online aqui e guarda-a na tua lista para que possas fazer perguntas e pedir alterações a qualquer momento.',
  other: (ship, create) => (
    <>
      Também podes {ship('ligar o teu próprio agente')} ou {create('escrever tu o código')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Descreve o que a tua equipa precisa. O agente cria a app, põe-na online aqui e guarda-a na tua lista para poderes fazer perguntas ou atualizá-la a qualquer momento.',
    },
  },
};
