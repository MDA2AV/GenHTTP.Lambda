import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Crie um app com IA',
  intro:
    'Descreva o que você precisa para o agente de criação. Ele cria seu app, coloca no ar aqui e o mantém na sua lista para você tirar dúvidas e pedir atualizações quando quiser.',
  other: (ship, create) => (
    <>
      Você também pode {ship('conectar seu próprio agente')} ou {create('escrever o código você mesmo')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Descreva o que sua equipe precisa. O agente cria o app, coloca no ar aqui e o mantém na sua lista para você tirar dúvidas ou atualizá-lo quando quiser.',
    },
  },
};
