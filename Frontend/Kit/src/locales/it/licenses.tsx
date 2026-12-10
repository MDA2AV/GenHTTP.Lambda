import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Chiunque può usare, modificare e ridistribuire il codice per qualsiasi scopo, purché la licenza e l’avviso di copyright restino intatti.',
  'Apache-2.0': 'Simile alla MIT, con una concessione esplicita sui brevetti da parte dei collaboratori e l’obbligo di indicare le modifiche rilevanti.',
  'BSD-3-Clause': 'Simile alla MIT, ma i nomi degli autori non possono essere usati per approvare o promuovere prodotti derivati.',
  'MPL-2.0': 'Le modifiche a questi file devono restare sotto la stessa licenza, mentre il codice può essere combinato con file soggetti ad altre licenze.',
  'GPL-3.0-or-later': 'Chiunque distribuisca il codice, modificato o meno, deve rilasciarne il sorgente con la stessa licenza.',
  'AGPL-3.0-or-later': 'Come la GPL, e anche rendere disponibile una versione modificata tramite rete richiede la condivisione del codice sorgente.',
  Unlicense: 'Rilasciato nel pubblico dominio così chiunque può usare il codice liberamente senza condizioni.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Permissiva',
  Copyleft: 'Copyleft',
  PublicDomain: 'Pubblico dominio',
};
