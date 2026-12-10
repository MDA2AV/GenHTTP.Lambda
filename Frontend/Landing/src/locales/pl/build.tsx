import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Zbuduj aplikację z AI',
  intro:
    'Opisz agentowi budującemu, czego potrzebujesz. Zbuduje aplikację, udostępni ją tutaj i zachowa na twojej liście, dzięki czemu w każdej chwili możesz o nią pytać i prosić o zmiany.',
  other: (ship, create) => (
    <>
      Możesz też {ship('podłączyć własnego agenta')} albo {create('napisać kod samodzielnie')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Opisz, czego potrzebuje twój zespół. Agent zbuduje aplikację, udostępni ją tutaj i zachowa na twojej liście, żebyś w każdej chwili mógł o nią pytać lub ją zaktualizować.',
    },
  },
};
