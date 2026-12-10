import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Iedereen mag de code voor elk doel gebruiken, aanpassen en verder verspreiden, zolang de licentie en de copyrightvermelding behouden blijven.',
  'Apache-2.0': 'Vergelijkbaar met MIT, met een expliciete octrooilicentie van bijdragers en de verplichting om belangrijke wijzigingen te vermelden.',
  'BSD-3-Clause': 'Vergelijkbaar met MIT, maar de namen van de auteurs mogen niet worden gebruikt om afgeleide producten aan te bevelen of te promoten.',
  'MPL-2.0': 'Wijzigingen aan deze bestanden moeten onder dezelfde licentie blijven, terwijl de code gecombineerd mag worden met bestanden onder andere licenties.',
  'GPL-3.0-or-later': 'Wie de code verspreidt, al dan niet gewijzigd, moet de broncode onder dezelfde licentie vrijgeven.',
  'AGPL-3.0-or-later': 'Zoals de GPL, en het via een netwerk beschikbaar stellen van een gewijzigde versie vereist ook het delen van de broncode.',
  Unlicense: 'Vrijgegeven aan het publieke domein, zodat iedereen de code vrij en zonder voorwaarden kan gebruiken.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Permissief',
  Copyleft: 'Copyleft',
  PublicDomain: 'Publiek domein',
};
