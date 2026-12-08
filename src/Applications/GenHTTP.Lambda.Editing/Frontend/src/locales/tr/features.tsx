import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Taslak, değişiklikleri kimse görmeden önce test verileriyle ayrı bir önizleme bağlantısında denemenizi sağlar. Siz taslağı yayına alana kadar ziyaretçiler canlı uygulamanızı kullanmaya devam eder.',
  newFeature: 'Yeni taslak',
  full: (limit) => `En fazla ${limit} aktif taslak sınırına ulaştınız. Önce birini yayına alın veya silin.`,
  emptyTitle: 'Aktif taslak yok',
  emptyText:
    'Taslaklar, değişiklikleri yayına almadan önce güvenle önizlemenizi sağlar. Ajan incelemeniz için değişiklikler hazırladığında burada görünür.',
  start: 'Yeni taslak',
  askAgentNew: 'Ajandan bir değişiklik iste',
  noChange: 'Henüz değişiklik açıklaması yok',
  behindTitle: 'Bu taslak oluşturulduktan sonra uygulamanız değişti',
  behind: () => 'güncel değil',
  branchTitle: 'Bu taslak için Git dalı',
  previewOnline: 'önizleme çalışıyor',
  previewOutdated: 'önizleme güncel değil',
  previewOffline: 'önizleme çevrimdışı',
  changed: 'güncellendi',
  openPreview: 'Dene',
  openPreviewTitle: 'Önizlemeyi yeni sekmede aç',
  count: (open, limit) => `Açık taslak: ${open} / ${limit}`,
  loading: 'Taslak yükleniyor…',
  readFailed: 'Bu taslak yüklenemedi.',

  newTitle: 'Yeni taslak',
  newText:
    'Uygulamanızın test verileriyle ayrı bir önizleme kopyasını oluşturur. Canlı ziyaretçileri etkilemeden burada özgürce test edebilirsiniz.',
  newTextFiles:
    'Kaydedilmemiş düzenlemeleriniz bu taslağa kaydedilir; böylece yayına almadan önce bunları önizleyebilirsiniz.',
  name: 'Ad',
  namePlaceholder: 'Skor tablosu',
  wanted: 'Ne yapmalı?',
  wantedPlaceholder: 'İsteğe bağlı. En yüksek on skoru tutun ve her oyundan sonra gösterin.',
  olderBase: (newest) =>
    `Eski bir sürümden başlandığı için bu taslak en baştan güncel değil. Yayına alınabilmesi için ${newest}. sürüme kadar olan değişikliklerin aktarılması gerekir.`,
  create: 'Taslak oluştur',
  createFailed: 'Taslak oluşturulamadı.',
  retry: 'Tekrar dene',
  madeNotSaved: (name) =>
    `“${name}” taslağı oluşturuldu, ancak düzenlemeleriniz henüz içine kaydedilemedi. Tekrar deneyin veya bu pencereyi kapatıp taslağı Taslaklar altından açın.`,
  created: (name) => `“${name}” taslağı oluşturuldu.`,
  cancel: 'İptal',

  featureHint:
    'Uygulamanızın test verilerini kullanan bir önizleme kopyası. Siz taslağı yayına alana kadar canlı ziyaretçiler bu değişiklikleri görmez.',
  askAgent: 'Ajandan iste',
  askCatchUp: 'Ajandan taslağı güncellemesini iste',
  catchUp: 'Bu taslağı kendi değişikliklerini koruyarak yayındaki en son değişikliklerle güncelleyin.',
  editCode: 'Kodu düzenle',
  deployPreview: 'Önizlemeyi başlat',
  updatePreview: 'Önizlemeyi güncelle',
  previewDeployed: 'Önizleme çalışıyor.',
  previewFailed: 'Önizleme başlatılamadı.',
  previewStopped: 'Önizleme durduruldu.',
  previewRejected: 'Önizleme güncellenmedi',
  previewNotCompiling: 'Kod derlenmiyor, bu yüzden önizleme hâlâ derlenen son sürümü gösteriyor.',
  started: 'Oluşturuldu',
  changes: () => 'Değişen dosyalar',
  noChanges: () => 'Henüz değişiklik yok.',
  editNotes: 'Ad ve notlar',
  what: 'Neyi değiştiriyor?',
  whatPlaceholder: 'En yüksek on skoru gösteren bir skor tablosu ekler',
  missed: () => 'Bu taslak oluşturulduğundan beri uygulamanızda yapılan değişiklikler',
  missedNothing: 'Dosyalarda değişiklik yok.',

  behindText: (_base, newest) =>
    `Sürüm ${newest}, bu taslak oluşturulduktan sonra kaydedildi. Taslağı şimdi yayına almak o değişikliklerin üzerine yazar; bu nedenle önce güncelleyin (ajan bunu sizin için yapabilir).`,
  moveBase: 'Güncel olarak işaretle',
  close: 'Kapat',
  mergeTitle: (name) => `“${name}” taslağını yayına al`,
  mergeTitleShort: 'Yeni sürüm olarak kaydet ve yayına al',
  leaks: (path, files) =>
    `${files} doğrudan canlı uygulamanıza giden ${path} adresine bağlantı veriyor. Önizlemede bu bağlantılar test verileri yerine canlı verileri okur ve değiştirir. Ajandan göreli yollar (“api/items” gibi) kullanmasını isteyin.`,
  mergeButton: 'Yayına al',
  saveFirst: 'Önce değişikliklerinizi kaydedin. Hem önizleme hem de yayına alma işlemi kaydedilmiş dosyaları kullanır.',
  mergeAndDeploy: () => 'Yayına al',
  mergeText: (version) =>
    `Bu taslağı sürüm ${version} olarak kaydeder ve yayına alır. Uygulamanızın canlı verileri değişmeden kalır.`,
  deployTooNote: (active) => `Sürüm ${active} sürüm geçmişinizde erişilebilir kalır.`,
  deployTooOffline: 'Uygulamanız şu anda yayında değil; bu işlem onu yayına alır.',
  notCompiling: 'Kod derlenmiyor, bu yüzden yayına alınmadı. Önce taslaktaki hataları düzeltin.',
  mergeFailed: 'Bu taslak yayına alınamadı.',
  merged: (version) => `${version}. sürüm olarak kaydedildi.`,
  mergedOnline: (version) => `Sürüm ${version} artık yayında.`,

  notesTitle: 'Ad ve notlar',
  save: 'Kaydet',
  saveFailed: 'Değişiklikler kaydedilemedi.',

  baseTitle: 'Taslak güncel olarak işaretlensin mi?',
  baseText: () =>
    'Bir taslak yayına alınmadan önce en son sürümdeki tüm değişiklikleri içermelidir. Bu değişiklikleri siz veya ajan taslağa zaten aktardıysanız güncel olarak işaretleyin.',
  moveTo: () => 'Güncel olarak işaretle',
  baseWarning: 'Bu durum otomatik olarak doğrulanmaz. Daha yeni değişiklikler bu taslakta yer almıyorsa, taslağı yayına almak o değişikliklerin üzerine yazar.',

  deleteTitle: (name) => `“${name}” silinsin mi?`,
  deleteText: 'Kodu, önizlemesi ve test verileri kalıcı olarak silinir. Yayındaki uygulamanız ve kayıtlı sürümleriniz bundan etkilenmez.',
  keep: 'Taslağı koru',
  deleteForGood: 'Kalıcı olarak sil',
  deleteFailed: 'Taslak silinemedi.',
  deleted: (name) => `“${name}” taslağı silindi.`,

  all: 'Tüm taslaklar',
  actions: 'Taslak işlemleri',
  download: 'ZIP indir',
  stopPreview: 'Önizlemeyi durdur',
  delete: 'Taslağı sil',
  viewsLabel: 'Taslak bölümleri',
  views: {
    overview: 'Taslak',
    docs: 'Dokümantasyon',
    code: 'Kod',
    tests: 'Testler',
    data: 'Test verileri',
    logs: 'Loglar',
  },
  missingTitle: 'Bu taslak artık yok',
  missingText: 'Yayına alındı ya da silindi. Yayına alınan değişiklikler için sürüm geçmişinizi kontrol edin.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Onay adımı',
      wantedPlaceholder: 'İsteğe bağlı. Her talep sonuçlandırılmadan önce ekip lideri onaylasın.',
      whatPlaceholder: 'Ekip lideri onay adımı ekler',
    },
  },
};
