import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Cualquiera puede usar, modificar y redistribuir el código para cualquier fin, siempre que se conserven intactos la licencia y el aviso de copyright.',
  'Apache-2.0': 'Similar a MIT, con una concesión explícita de patentes por parte de los colaboradores y el requisito de indicar los cambios relevantes.',
  'BSD-3-Clause': 'Similar a MIT, pero no se puede usar el nombre de los autores para avalar ni promocionar productos derivados.',
  'MPL-2.0': 'Los cambios en estos archivos deben mantenerse bajo la misma licencia, aunque el código puede combinarse con archivos bajo otras licencias.',
  'GPL-3.0-or-later': 'Quien distribuya el código, modificado o no, debe publicar el código fuente bajo la misma licencia.',
  'AGPL-3.0-or-later': 'Como la GPL, y poner una versión modificada a disposición de otros a través de una red también obliga a compartir el código fuente.',
  Unlicense: 'Cedido al dominio público para que cualquiera pueda usar el código libremente y sin condiciones.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Permisiva',
  Copyleft: 'Copyleft',
  PublicDomain: 'Dominio público',
};
