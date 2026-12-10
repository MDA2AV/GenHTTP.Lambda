import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Dokümantasyon',
    titleSimple: 'Uygulamanız hakkında',
    hint: 'Uygulamanın ne yaptığını, kimin için olduğunu ve temel teknik kararları açıklar. Ajanlar bu dokümantasyonu her değişiklikte günceller ve geri dönüşlerin doğru kalması için her sürümle birlikte saklar.',
    hintSimple: 'Uygulamanızın ne yaptığının sade bir özeti; ajan tarafından her değişiklikle birlikte güncel tutulur.',
    inDraft: 'Bu taslağın dokümantasyonu. Taslağı yayına aldığınızda yayındaki dokümantasyonun yerini alır.',
    pages: { product: 'Ürün', decisions: 'Kararlar' },
    emptyTitle: 'Henüz dokümantasyon yok',
    emptyText: (code) => (
      <>
        Ajanlar her sürümde ürün dokümantasyonunu {code('docs/product.md')} dosyasında, teknik kararları ise{' '}
        {code('decisions.md')} dosyasında doğrudan kodunuzun yanında saklar.
      </>
    ),
    emptySimpleTitle: 'Henüz açıklama yok',
    emptySimple: 'Ajandan uygulamanızın ne yaptığını özetlemesini isteyin. Uygulamanız değiştikçe bu sayfayı güncel tutacaktır.',
    ask: 'Ajandan dokümantasyon yazmasını iste',
    describe: 'Ajandan özetlemesini iste',
    writePrompt: 'Bu uygulamanın dokümantasyonunu yaz: ne yaptığını, kimin için olduğunu ve arkasındaki temel teknik kararları.',
    describePrompt: 'Hakkında bölümü için bu uygulamanın ne yaptığını sade bir dille özetle.',
    decisionsPrompt: 'Bu uygulamanın arkasındaki temel teknik kararları ve neden alındıklarını belgele.',
    missingProduct: 'Henüz ürün özeti yok',
    missingProductText: 'Uygulamanın ne yaptığını, kimlerin kullandığını ve başlıca özelliklerini sade bir dille açıklar.',
    missingDecisions: 'Henüz kaydedilmiş teknik karar yok',
    missingDecisionsText: 'Uygulamanın nasıl geliştirildiğini, verileri nasıl sakladığını, temel bağımlılıkları ve gelecekteki değişiklikler için yapılan tercihleri açıklar.',
    correctText: 'Ajan bu özeti isteklerinize göre yazar ve günceller. Eksik veya hatalı bir yer mi fark ettiniz?',
    correct: 'Ajandan güncellemesini iste',
    correctPrompt: 'Uygulama açıklamasını güncelle: ',
    placeholder: 'Kayıtların neden bir yıl saklandığını açıkla',
  },
  tests: {
    title: 'Testler',
    hint: 'Her sürümle birlikte saklanan otomatik doğrulama yönergeleri, scriptler ve test verileri. Ajanlar bunları güncel tutar ve değişiklikleri tamamlamadan önce çalıştırır.',
    inDraft: 'Bu taslağın testleri. Taslağı yayına almadan önce taslak önizlemesi üzerinde çalıştırın.',
    pages: { testing: 'Test rehberi' },
    emptyTitle: 'Henüz test yok',
    emptyText: (code) => (
      <>
        Test kontrol listeleri ve komutları, doğrulama scriptleri ve örnek verilerle birlikte {code('tests/README.md')}{' '}
        dosyasında yer alır.
      </>
    ),
    ask: 'Ajandan test yazmasını iste',
    writePrompt: 'Bu uygulama için otomatik testler yaz; çalışmaya devam etmesi gerekenleri ve önizlemesi üzerinde çalışabilecek bir test scriptini dahil et.',
    missing: 'Henüz test rehberi yok',
    missingText: 'Neyin çalışmaya devam etmesi gerektiğini, nasıl doğrulanacağını ve test scriptlerinin nasıl çalıştırılacağını belgeler.',
    placeholder: 'Dolu bir listenin yeni kayıtları reddettiğini doğrula',
  },
  files: 'Dosyalar',
  noFiles: 'Ek dosya yok.',
  none: 'yok',
  missingPill: 'Henüz yazılmadı',
  changedIn: (version) => `${version}. sürümde güncellendi`,
  changedInDraft: 'Bu taslakta güncellendi',
  showChanges: 'Farkı göster',
  hideChanges: 'Farkı gizle',
  noChanges: 'Değişiklik yok.',
  edit: 'Düzenle',
  olderVersion: 'Kaydedilen sürümler salt okunurdur. Dokümantasyonu en yeni sürümde veya bir taslakta düzenleyin.',
  writeIt: 'Elle yaz',
  askPage: 'Ajandan yazmasını iste',
  editInCode: 'Kodda aç',
  cancel: 'İptal',
  save: 'Kaydet',
  write: 'Yaz',
  preview: 'Önizleme',
  writeOrPreview: 'Yaz ya da önizle',
  discard: 'Bu sayfadaki kaydedilmemiş değişiklikler silinsin mi?',
  reading: 'Yükleniyor…',
  readFailed: 'Bu sayfa yüklenemedi.',
  saveFailed: 'Değişiklikler kaydedilemedi.',
  savedDraft: 'Taslağa kaydedildi.',
  savedVersion: (version) => `Sürüm ${version} olarak kaydedildi.`,
  savedOnline: (version) => `Sürüm ${version} olarak kaydedildi ve yayına alındı.`,
  savedNotOnline: (version) => `Sürüm ${version} olarak kaydedildi, ancak yayına alınmadı.`,
  saveTitle: 'Yeni sürüm olarak kaydet',
  saveText: (newest) =>
    `Sürümler değiştirilemez; bu nedenle kaydettiğinizde ${newest}. sürüm temel alınarak yalnızca bu sayfanın güncellendiği yeni bir sürüm oluşturulur.`,
  clash: (version) => `Siz düzenlemeye başladıktan sonra ${version}. sürüm kaydedildi ve bu sayfayı da değiştirdi. Kaydetmek o değişikliklerin üzerine yazacaktır.`,
  alsoOnline: 'Aynı zamanda yayına al',
  alsoOnlineNote: 'Yalnızca dokümantasyon değiştiği için uygulamanın yayındaki davranışı aynı kalır, ancak en yeni sürüm yayında tutulur.',
  skeleton: {
    product: '# Uygulama adı\n\nBu uygulamanın ne yaptığının kısa özeti.\n\n## Hedef kitle\n\n## Ana iş akışları\n\n## Temel özellikler\n\n## Kapsam dışı\n',
    decisions: '# Kararlar\n\n## Karar başlığı\n\nNeye karar verildiği, nedeni ve gelecekteki değişikliklerde nelerin göz önünde bulundurulması gerektiği.\n',
    testing: '# Testler\n\nTestlerin nasıl ve hangi URL üzerinden çalıştırılacağı.\n\n## Beklenen davranış\n\n| Davranış | İstek | Beklenen |\n|---|---|---|\n| | | |\n',
  },
};
