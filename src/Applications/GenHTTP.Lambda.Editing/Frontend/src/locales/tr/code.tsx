import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Kod',
  version: (version) => `sürüm ${version}`,
  edited: ', düzenlendi',
  loadFailed: 'Bu sürüm yüklenemedi.',
  compiles: 'Sorunsuz derleniyor.',
  notYet: 'Henüz derlenmiyor.',
  checkFailed: 'Kod kontrol edilemedi.',
  saved: (version) => `Sürüm ${version} olarak kaydedildi.`,
  featureSaved: 'Taslağa kaydedildi.',
  featureLoadFailed: 'Bu taslak yüklenemedi.',
  previewOnline: 'Kaydedildi. Önizleme güncellendi.',
  previewRefused: 'Kaydedildi ancak kod henüz derlenmiyor. Önizleme hâlâ derlenen son sürümü gösteriyor; aşağıdan derleyici çıktısını kontrol edin.',
  isOnline: (version) => `Sürüm ${version} artık yayında.`,
  notOnline: 'Yayına alınamadı. Aşağıdan derleyici çıktısını kontrol edin.',
  failed: 'Bir şeyler ters gitti.',
  unchanged: 'Son kayıttan bu yana değişiklik yok.',
  demo: 'Salt okunur demo. Değişiklik yapmak için bundan kendi kopyanızı oluşturun.',
  hint: (b) => (
    <>
      Bu sürümdeki dosyalar. {b('Kod')}, C# dosyalarını (herhangi bir klasörden derlenir) ve derlenmeden ya da sunulmadan
      sürümle birlikte saklanan belgeler, testler veya ön yüz kaynakları gibi destekleyici dosyaları içerir.{' '}
      {b('Kaynaklar')} ise sunulan varlıkları ve migration’ları (HTML, betikler, stiller, görseller, SQL
      migration’ları) içerir. Kaydetmek, yayındakini etkilemeden yeni bir sürüm oluşturur; değişiklikleri önce test
      etmek için bir taslak kullanın. Kaydetmek için Ctrl-S, bir tanıma gitmek için F12 tuşuna basın.
    </>
  ),
  hintFeature: (b) => (
    <>
      Bu taslaktaki dosyalar: {b('Kod')} (herhangi bir klasörden derlenen C# dosyaları ile saklanan belgeler ve
      testler) ve {b('Kaynaklar')} (sunulan varlıklar ve migration’lar). Kaydetmek, canlı ziyaretçileri etkilemeden
      taslağı ve önizleme bağlantısını günceller.
    </>
  ),
  inFeature: (name) => `“${name}” taslağında`,
  changedElsewhere: 'Bu taslak siz açtıktan sonra başka bir yerde (örneğin bir ajan tarafından) güncellendi. Değişikliklerin üzerine yazmamak için kaydetmeden önce en son sürümü yeniden yükleyin.',
  readAgain: 'Kaydedilen sürümü yeniden yükle',
  newer: (version) => `Sürüm ${version}, şu anda açık olan sürümden daha yeni.`,
  check: 'Kontrol et',
  save: 'Kaydet',
  deploy: 'Yayına al',
  deployPreviewTitle: 'Kaydet ve taslak önizlemesini güncelle',
  binary: (size) => `Binary dosya burada düzenlenemez (${size}).`,
  saveAndDeploy: 'Kaydet ve yayına al',
  saveVersion: 'Yeni sürüm kaydet',
  fromOlder: (version, newest) =>
    `Şu anda ${version}. sürümü düzenliyorsunuz, ancak ${newest}. sürüm daha yeni. Kaydettiğinizde, ${version}. sürümden sonra yapılan değişiklikler olmadan en yeni sürüm oluşturulur.`,
  featureInstead: (start) => (
    <>
      Önce test etmek ister misiniz? Herhangi bir şeyi yayına almadan önce ayrı bir önizleme bağlantısı almak için{' '}
      {start('bunun yerine taslak olarak kaydedin')}.
    </>
  ),
  cancel: 'İptal',
  what: 'Ne değişti? İsteğe bağlı; sürüm geçmişinde gösterilir.',
  placeholder: 'İletişim formu ekle',
  goToDefinition: 'Tanıma git',
  versionLabel: 'Sürüm',
  shown: (version, online, newest) =>
    `Sürüm ${version}${online ? ', yayında' : newest ? ', en yeni' : ''}`,
  optionOnline: ' (yayında)',
  switchUnsaved: 'Kaydedilmemiş değişiklikleriniz var. Yine de sürüm değiştirmek istiyor musunuz?',
  noVersion: 'Henüz sürüm yok.',
  label: 'Dosyalar',
  codeGroup: 'Kod',
  codeWhy: 'Herkese açık olarak sunulmaz. Tüm .cs dosyaları derlenir; diğer dosyalar sürümle birlikte saklanır.',
  resources: 'Kaynaklar',
  resourcesPublic: 'Herkese açık: Bu sürüm bunları Resources üzerinden sunar.',
  resourcesPrivate: 'Bu sürüme dahildir, ancak doğrudan sunulmaz.',
  noResources: 'Bu sürümde kaynak yok.',
  count: (files) => (files === 1 ? '1 dosya' : `${files} dosya`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `Bu sürüm için izin verilen ${of} alandan ${used} kullanılıyor (kod ve kaynaklar toplamı).`,
  scope: (database, workspace, secrets) => (
    <>
      Çalışma zamanı verileri ({database('veritabanı')}, {workspace('çalışma alanı')} ve {secrets('gizli değerler')}) tüm
      sürümler arasında paylaşılır.
    </>
  ),
  download: 'İndir',
  newIn: (group) => `${group} içinde yeni dosya`,
  uploadIn: (group) => `${group} bölümüne yükle`,
  pick: 'Görüntülemek veya düzenlemek için bir dosya seçin.',
};
