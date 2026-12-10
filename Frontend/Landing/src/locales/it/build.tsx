import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Crei un’app con l’IA',
  intro:
    'Descriva all’agente di creazione che cosa Le serve. L’agente crea la Sua app, la mette online qui e la conserva nel Suo elenco, così potrà fare domande e chiedere aggiornamenti in qualsiasi momento.',
  other: (ship, create) => (
    <>
      Può anche {ship('collegare il Suo agente')} o {create('scrivere il codice in autonomia')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Descriva che cosa serve al Suo team. L’agente crea l’app, la mette online qui e la conserva nel Suo elenco, così potrà fare domande o aggiornarla in qualsiasi momento.',
    },
  },
};
