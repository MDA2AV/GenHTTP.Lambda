import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Lisans ve telif hakkı bildirimi korunduğu sürece herkes bu kodu her amaçla kullanabilir, değiştirebilir ve yeniden dağıtabilir.',
  'Apache-2.0': 'MIT’ye benzer; ek olarak katkıda bulunanlardan açık bir patent izni içerir ve önemli değişikliklerin belirtilmesini gerektirir.',
  'BSD-3-Clause': 'MIT’ye benzer; ancak yazarların adları türetilmiş ürünleri desteklemek veya tanıtmak için kullanılamaz.',
  'MPL-2.0': 'Bu dosyalarda yapılan değişiklikler aynı lisans altında kalmalıdır; kod ise başka lisanslara sahip dosyalarla birleştirilebilir.',
  'GPL-3.0-or-later': 'Kodu değiştirilmiş olsun ya da olmasın dağıtan herkes, kaynak kodunu da aynı lisans altında yayımlamak zorundadır.',
  'AGPL-3.0-or-later': 'GPL gibidir; ancak değiştirilmiş bir sürümü ağ üzerinden kullanıma sunmak da kaynak kodunu paylaşmayı gerektirir.',
  Unlicense: 'Kamu malına adanmıştır; böylece herkes kodu hiçbir koşul olmaksızın özgürce kullanabilir.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'İzin verici',
  Copyleft: 'Copyleft',
  PublicDomain: 'Kamu malı',
};
