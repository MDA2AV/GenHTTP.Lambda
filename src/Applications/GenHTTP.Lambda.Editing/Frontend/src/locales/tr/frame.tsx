import type { EditorMessages } from '../en';

export const frame: EditorMessages['frame'] = {
  title: 'Editör',
  sections: {
    overview: 'Genel bakış',
    docs: 'Dokümantasyon',
    tests: 'Testler',
    change: 'Değiştir',
    features: 'Taslaklar',
    showcase: 'Vitrin',
    source: 'Açık kaynak',
    domain: 'Alan adı',
    versions: 'Sürümler',
    history: 'Geçmiş',
    deployments: 'Yayın geçmişi',
    stats: 'İstatistikler',
    analytics: 'Analitik',
    logs: 'Loglar',
    connectivity: 'Dış bağlantı',
    code: 'Kod',
  },
  sectionsLabel: 'Bölümler',
  groups: {
    develop: 'Geliştir',
    program: 'Program ve veriler',
    run: 'Çalıştırma',
    sharing: 'Paylaşım',
  },
  loadFailed: 'Bu lambda yüklenemedi.',
  online: (version) => `Sürüm ${version} yayında.`,
  deployFailed: 'Bu lambda yayına alınamadı.',
  offline: 'Yayından kaldırıldı. Kodunuz hâlâ kayıtlı.',
  offlineFailed: 'Bu lambda yayından kaldırılamadı.',
  leave: 'Kaydedilmemiş değişiklikleriniz var. Yine de çıkılsın mı?',
  nothingTitle: 'Geçersiz editör linki',
  createNew: 'Yeni bir lambda oluştur',
  loading: 'Lambda yükleniyor…',
  moreActions: 'Diğer işlemler',
  redeploy: (version) => `${version}. sürümü yeniden yayına al`,
  takeOffline: 'Yayından kaldır',
  copyLink: 'Uygulama linkini kopyala',
  copyPrivate: 'Editör linkini kopyala',
  privateLink: 'Bu linke sahip olan herkes lambdayı düzenleyebilir. Kimseyle paylaşmayın.',
  rename: 'Adresi değiştir',
  download: '.NET projesini indir',
  delete: 'Lambdayı sil',
  deploy: (version) => `${version}. sürümü yayına al`,
  problems: 'Yakın zamanda hatalar tespit edildi',
  demoTitle: 'Bu kurulum tarafından yönetilen salt okunur demo.',
  demo: (start) => (
    <>
      Kodunu, geçmişini, verilerini ve loglarını inceleyin. Düzenlemek veya özelleştirmek için{' '}
      {start('kendi kopyanızı oluşturun')}.
    </>
  ),
  blockedTitle: 'Site operatörü tarafından engellendi.',
  blockedReason: (reason) => `Gerekçe: “${reason}”`,
  blocked: (write) => (
    <>
      Bu uygulama yayından kaldırıldı; artık düzenlenemez veya yayına alınamaz. Kodunu ve verilerini hâlâ inceleyebilir
      ve indirebilirsiniz. Bunun bir hata olduğunu düşünüyorsanız {write('bize ulaşın')}.
    </>
  ),
  keep: 'Bu linki kaydedin. Bu lambdaya geri dönmenin tek yolu budur.',
  gotIt: 'Anladım',
  rejected: (version) => `Sürüm ${version} yayına alınamadı`,
  refused: 'Yayına alma reddedildi',
  openCode: 'Kodu aç',
  close: 'Kapat',
  notCompiling: 'Kod derlenmiyor. Önceki sürüm yayında kalmaya devam ediyor.',
  moved: (path) => `Adres ${path} olarak güncellendi.`,
  deleteTitle: 'Bu lambda silinsin mi?',
  cancel: 'İptal',
  deleteForGood: 'Kalıcı olarak sil',
  deleteFailed: 'Bu lambda silinemedi.',
  deleteText: (key) => (
    <>Tüm sürümler, veriler, geçmiş ve {key} adresi kalıcı olarak silinir. Bu işlem geri alınamaz.</>
  ),
  openInTab: 'Yeni sekmede aç',
  open: (address) => `${address} adresini yeni sekmede aç`,
  copyAddress: 'Adresi kopyala',
  renameFailed: 'Adres değiştirilemedi.',
  moveIt: 'Adresi güncelle',
  renameText: 'Eski adres hemen çalışmayı durdurur, bu nedenle ona işaret eden tüm linkleri güncelleyin.',
  changing: 'Ajan bu lambdayı güncelliyor',
  waiting: 'Güncelleme ajan için sıraya alındı',
  follow: 'İlerlemeyi görüntüle',
  changeRunning: 'Bir güncelleme devam ediyor',
  changeEnded: 'Güncelleme tamamlandı',
};
