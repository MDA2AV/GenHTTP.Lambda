import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Qualquer pessoa pode usar, modificar e redistribuir o código para qualquer fim, desde que a licença e o aviso de copyright permaneçam intactos.',
  'Apache-2.0': 'Semelhante à MIT, com uma concessão explícita de patentes dos contribuidores e a obrigação de indicar alterações significativas.',
  'BSD-3-Clause': 'Semelhante à MIT, mas os nomes dos autores não podem ser usados para aprovar ou promover produtos derivados.',
  'MPL-2.0': 'As alterações a estes ficheiros têm de permanecer sob a mesma licença, podendo o código ser combinado com ficheiros sob outras licenças.',
  'GPL-3.0-or-later': 'Quem distribuir o código, modificado ou não, tem de disponibilizar o código-fonte sob a mesma licença.',
  'AGPL-3.0-or-later': 'Como a GPL, e disponibilizar uma versão modificada através de uma rede também obriga a partilhar o código-fonte.',
  Unlicense: 'Dedicado ao domínio público para que qualquer pessoa possa usar o código livremente, sem condições.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Permissiva',
  Copyleft: 'Copyleft',
  PublicDomain: 'Domínio público',
};
