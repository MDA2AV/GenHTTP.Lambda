import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Klonla',
  title: 'Git ile klonla',
  intro:
    'Bu lambda üzerinde kendi editörünüz veya kodlama ajanınızla yerel olarak çalışın. main üzerindeki her commit bir sürüme, her dal ise bir taslağa dönüşür.',
  keyWarning: 'Bu URL editör anahtarınızı içerir. Bu adrese sahip olan herkes uygulamanızı değiştirebilir; bu yüzden gizli tutun.',
  draft: (branch) => <>Bu taslak {branch} dalına karşılık gelir.</>,
  pushing: 'Push etme',
  toMain: (deploy) => <>main’e push etmek yeni bir sürüm kaydeder ancak yayına almaz. Hemen yayına almak için {deploy} ekleyin.</>,
  toBranch: 'Bir dalı push etmek, kendi önizleme URL’sine sahip bir taslak oluşturur veya mevcut taslağı günceller.',
  agents: (file) => <>Ajan talimatları için depodaki {file} dosyasına bakın.</>,
  readOnly: 'Demolar salt okunurdur. Yerel olarak incelemek için klonlayın veya değişiklik yapmak için kendi kopyanızı oluşturun.',
  copy: 'Kopyala',
  copied: 'Kopyalandı',
};
