import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Każdy może używać kodu, modyfikować go i rozpowszechniać w dowolnym celu, pod warunkiem zachowania treści licencji i informacji o prawach autorskich.',
  'Apache-2.0': 'Podobna do MIT, ale zawiera wyraźne udzielenie licencji patentowej przez współautorów oraz wymóg zaznaczenia istotnych zmian.',
  'BSD-3-Clause': 'Podobna do MIT, ale nazwisk autorów nie wolno używać do rekomendowania ani promowania produktów pochodnych.',
  'MPL-2.0': 'Zmiany w tych plikach muszą pozostać na tej samej licencji, natomiast sam kod można łączyć z plikami na innych licencjach.',
  'GPL-3.0-or-later': 'Każdy, kto rozpowszechnia kod – zmodyfikowany lub nie – musi udostępnić kod źródłowy na tej samej licencji.',
  'AGPL-3.0-or-later': 'Jak GPL, przy czym udostępnianie zmodyfikowanej wersji przez sieć również wymaga opublikowania kodu źródłowego.',
  Unlicense: 'Przekazany do domeny publicznej, dzięki czemu każdy może dowolnie korzystać z kodu bez żadnych warunków.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Liberalna',
  Copyleft: 'Copyleft',
  PublicDomain: 'Domena publiczna',
};
