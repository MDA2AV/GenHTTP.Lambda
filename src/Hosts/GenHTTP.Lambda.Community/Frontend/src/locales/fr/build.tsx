import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Créez une application avec l’IA',
  intro:
    'Décrivez ce dont vous avez besoin à l’agent de création. Il crée votre application, la met en ligne ici et la conserve dans votre liste pour poser des questions ou demander des modifications à tout moment.',
  other: (ship, create) => (
    <>
      Vous pouvez aussi {ship('connecter votre propre agent')} ou {create('écrire le code vous-même')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Décrivez les besoins de votre équipe. L’agent crée l’application, la met en ligne ici et la conserve dans votre liste pour poser des questions ou la modifier à tout moment.',
    },
  },
};
