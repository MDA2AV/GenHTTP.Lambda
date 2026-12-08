import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Yükleniyor…',
  loadFailed: 'Açık kaynak durumu yüklenemedi.',
  hint: (tool) => (
    <>
      Yayımladığınızda bu lambdanın her sürümündeki kod, seçtiğiniz lisans altında herkes tarafından okunabilir,
      yıldızlanabilir ve indirilebilir hale gelir. Çalışma zamanı verileri asla dahil edilmez. Yalnızca editör anahtarına
      sahip biri (veya {tool} aracını kullanan bir ajan) lambdayı yayımlayabilir ya da yayımlamayı durdurabilir.
    </>
  ),
  hintSimple:
    'Yayımladığınızda herkes uygulamanızın nasıl geliştirildiğini inceleyebilir ve seçtiğiniz lisans altında yeniden kullanabilir. Uygulamanızın verileri gizli kalır ve yayımlamayı istediğiniz zaman durdurabilirsiniz.',
  open: 'Kaynak kodu sayfasını aç',
  switch: 'Kaynak kodunu yayımla',
  publishedNow: (license) => `${license} lisansıyla yayımlandı. Herkes kodu inceleyebilir ve indirebilir.`,
  off: 'Gizli. Siz yayımlayana kadar kimse kodu göremez.',
  keptStars: (stars) => (stars === 1 ? 'Daha sonra yeniden yayımlarsanız 1 yıldızınız korunur.' : `Daha sonra yeniden yayımlarsanız ${stars} yıldızınız korunur.`),
  published: 'Yayımlandı. Kaynak kodu artık herkese açık.',
  saved: 'Kaydedildi.',
  saveFailed: 'Kaynak kodu yayımlanamadı.',
  withdrawn: 'Yayımdan kaldırıldı. Herkese açık kaynak kodu sayfası silindi.',
  withdrawFailed: 'Kaynak kodu yayımdan kaldırılamadı.',
  whatTitle: 'Neler yayımlanır',
  what: [
    'Önceki tüm hâlleri dahil uygulamanızın kodu',
    'Uygulamanın sunduğu sayfalar, stiller ve görseller',
    'Uygulama açıklaması ve test notları',
    'Her değişiklik için kısa not',
  ],
  neverTitle: 'Neler gizli kalır',
  never: [
    'Kayıtlar, kaydedilen dosyalar, anahtarlar ve parolalar',
    'Sohbette yazdığınız istekler',
    'Ziyaretçi istatistikleri ve etkinlik günlükleri',
    'Editör linkiniz',
  ],
  careful:
    'Önceki hâlleri de dahil olmak üzere tüm kod herkese açık olur. Parolaları veya API anahtarlarını asla doğrudan koda yazmayın; gizli kalmaları için bunları anahtarlar ve parolalar altında saklayın.',
  licenseLabel: 'Lisans',
  licenseHint:
    'Başkalarının kodunuzu nasıl kullanabileceğini belirler. En yaygın seçenek olan MIT, kaynak gösterildiği sürece yeniden kullanıma izin verir.',
  readLicense: 'Lisans metnini oku',
  authorLabel: 'Yazar adı',
  optional: 'isteğe bağlı',
  authorPlaceholder: (key) => `${key} yazarları`,
  authorHint:
    'Adınız veya kuruluşunuzun adı; kaynak kodu sayfasında ve lisans dosyasında gösterilir. Boş bırakılırsa varsayılan olarak uygulamanın yazarları yazılır.',
  publish: 'Yayımla',
  save: 'Değişiklikleri kaydet',
  allSaved: 'Tüm değişiklikler kaydedildi.',
  takeDown: 'Yayımdan kaldır',
  confirm: 'Kaynak kodu yayımdan kaldırılsın mı?',
  confirmText:
    'Herkese açık kaynak kodu sayfası ve indirmeler hemen kaldırılır. Kodu daha önce indirmiş olanlar, lisansı kapsamında kullanmaya devam edebilir. Daha sonra yeniden yayımlarsanız mevcut yıldızlar korunur.',
  keep: 'Yayında kalsın',
  stars: (count) => `${count} yıldız`,
  sidebar: 'Kaynak kodu',
};
