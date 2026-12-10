import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Bouw een app met AI',
  intro:
    'Beschrijf aan de bouwagent wat je nodig hebt. Hij bouwt je app, zet hem hier online en bewaart hem in je lijst, zodat je op elk moment vragen kunt stellen en wijzigingen kunt aanvragen.',
  other: (ship, create) => (
    <>
      Je kunt ook {ship('je eigen agent koppelen')} of {create('de code zelf schrijven')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Beschrijf wat je team nodig hebt. De agent bouwt de app, zet hem hier online en bewaart hem in je lijst, zodat je op elk moment vragen kunt stellen of hem kunt bijwerken.',
    },
  },
};
