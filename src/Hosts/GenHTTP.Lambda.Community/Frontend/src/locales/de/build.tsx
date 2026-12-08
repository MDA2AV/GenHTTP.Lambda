import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'App mit KI erstellen',
  intro:
    'Beschreiben Sie dem Build-Agenten, was Sie brauchen. Er erstellt Ihre App, stellt sie hier online und behält sie in Ihrer Liste, damit Sie jederzeit Fragen stellen und Änderungen anfordern können.',
  other: (ship, create) => (
    <>
      Sie können auch {ship('Ihren eigenen Agenten verbinden')} oder {create('den Code selbst schreiben')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Beschreiben Sie, was Ihr Team braucht. Der Agent erstellt die App, stellt sie hier online und behält sie in Ihrer Liste, damit Sie jederzeit Fragen stellen oder sie anpassen können.',
    },
  },
};
