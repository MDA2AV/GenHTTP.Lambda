import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Elke versie is een onveranderlijke momentopname van je code en resources, inclusief wat er is aangevraagd en gewijzigd. Vergelijk willekeurige twee versies of ga op elk moment terug naar een eerdere versie. Oudere versies boven de ${limit} worden automatisch verwijderd, behalve de versie die momenteel online staat.`,
  none: 'Nog geen versies.',
  noDescription: 'Geen beschrijving',
  online: 'online',
  putOnline: 'Deze versie deployen',
  rollBackTitle: 'Deze eerdere versie herstellen',
  deploy: 'Deployen',
  rollBack: 'Terugzetten',
  readFailed: 'Kon deze versie niet laden.',
  comparing: 'Vergelijken…',
  unchanged: 'Geen verschillen met de vorige versie.',
  first: 'Eerste versie.',
  status: { added: 'toegevoegd', removed: 'verwijderd', changed: 'gewijzigd', same: 'ongewijzigd' },
  groups: {
    code: 'Code',
    resources: 'Resources',
  },
  files: 'Bestanden bekijken',
  docs: 'Documentatie lezen',
  feature: 'Vanaf hier een concept maken',
  featureTitle:
    'Test wijzigingen op een kopie van deze versie zonder invloed op wat er online staat',
  binary: 'Binair bestand kan niet regel voor regel worden vergeleken.',
  tooLarge: 'Bestand is te groot om regel voor regel te vergelijken.',
};
