import type { SourceMessages } from '../en/source';

/** Tarayıcının küçük harfle yazdığı bir zaman ("dün", "geçen hafta") satırı açtığında ilk harfi büyük olsun diye. */
const capital = (text: string) => text.charAt(0).toLocaleUpperCase('tr') + text.slice(1);

/** Yayımlanan kaynak kodu sayfalarının (/source ve altındaki her proje) Türkçe metinleri. */
export const source: SourceMessages = {
  shell: {
    section: 'Açık kaynak',
    home: (platform) => `${platform}, ana sayfa`,
  },

  lambda: {
    label: 'Lambda nedir?',
    text: (platform) =>
      `${platform} üzerinde barındırılan bir web uygulaması: neye ihtiyacınız olduğunu anlatın, bir yapay zekâ ajanı C# ile yazsın ve tam sürüm geçmişiyle dakikalar içinde kendi URL adresinde yayına girsin.`,
    build: 'Kendi uygulamanızı oluşturun',
  },

  catalog: {
    eyebrow: 'Açık kaynak',
    title: 'Açık kaynak uygulamaları keşfedin',
    intro:
      'Sahiplerinin kaynak kodunu yayımladığı uygulamalar; sürüm geçmişi, dokümantasyon ve testlerle birlikte. Kodu çevrimiçi inceleyin veya bağımsız bir .NET projesi olarak indirin.',
    searchLabel: 'Projelerde ara',
    searchPlaceholder: 'Ada veya açıklamaya göre arayın',
    orderLabel: 'Sırala',
    orders: {
      stars: 'En çok yıldız alanlar',
      updated: 'Son güncellenenler',
      published: 'Yeni yayımlananlar',
    },
    counted: (total) => `${total} proje`,
    failed: 'Projeler yüklenemedi.',
    loadingMore: 'Daha fazlası yükleniyor…',
    showMore: 'Daha fazla göster',
    nothingTitle: 'Henüz yayımlanmış proje yok',
    nothing: (tab) => (
      <>
        Başkalarının öğrenebileceği bir şey mi yaptınız? Uygulamanızın editörünü açın, {tab('Açık kaynak')} sekmesine
        gidin, bir lisans seçin ve kodunu burada yayımlayın.
      </>
    ),
    noMatchTitle: 'Eşleşen proje yok',
    noMatch: (query) => `“${query}” ile eşleşen yayımlanmış proje yok.`,
    clear: 'Tüm projeleri göster',
    yoursTitle: 'Projenizi yayımlayın',
    yours: (tab) => (
      <>
        Uygulamanızın editörünü açıp {tab('Açık kaynak')} sekmesine gidin veya ajanınızdan yayımlamasını isteyin.
        Yalnızca editör anahtarına sahip olan kişi seçtiği lisansla yayımlayabilir; uygulama verileri (kayıtlar,
        dosyalar ve gizli değerler) asla dahil edilmez.
      </>
    ),
    build: 'Uygulama oluşturun',
    online: 'Yayında',
    offline: 'Yayında değil',
    changed: (ago) => `${ago} güncellendi`,
    stars: (count) => `${count} yıldız`,
  },

  project: {
    loading: 'Kaynak kodu yükleniyor…',
    failed: 'Kaynak kodu yüklenemedi.',
    missingTitle: 'Yayımlanmış kaynak kodu bulunamadı',
    missing: 'Sahibi yayımdan kaldırmış olabilir veya bu adreste bir lambda bulunmuyor olabilir.',
    all: 'Tüm projeler',
    by: (name) => `${name} tarafından`,
    versions: (count) => `${count} sürüm`,
    onlineAt: (address) => <>{address} adresinde yayında</>,
    offline: 'Şu anda yayında değil',
    openApp: 'Uygulamayı aç',
    opens: (address) => `${address} adresini yeni sekmede açar`,
    published: (ago) => `${capital(ago)} yayımlandı`,
    changed: (ago) => `${capital(ago)} güncellendi`,
    picture: (name) => `${name} ekran görüntüsü`,
    tabsLabel: 'Proje bölümleri',
    tabs: {
      code: 'Kod',
      docs: 'Dokümantasyon',
      tests: 'Testler',
      changes: 'Değişiklikler',
    },
  },

  versions: {
    label: 'Sürüm',
    choose: 'Sürüm değiştir',
    newest: 'en güncel',
    online: 'yayında',
    older: (version, ago, newest) =>
      `${ago} kaydedilen ${version}. sürümü görüntülüyorsunuz. En günceli ${newest}. sürüm.`,
    toNewest: 'En güncelini görüntüle',
    noChange: 'Değişiklik notu eklenmemiş',
  },

  star: {
    star: 'Yıldız ver',
    add: 'Bu projeye yıldız ver',
    remove: 'Yıldızı kaldır',
    count: (count) => `${count} yıldız`,
    failed: 'Yıldız güncellenemedi.',
  },
  clone: {
    button: 'Kod',
    title: 'Git ile klonla',
    what: (oldest, newest) =>
      oldest === newest
        ? `main üzerindeki mevcut sürümü (v${newest} etiketiyle) içerir.`
        : `main üzerindeki tüm sürümleri v${oldest}–v${newest} etiketleriyle içerir; main en güncel sürümdedir.`,
    readOnly:
      'Salt okunur depo. Üzerine geliştirmek için kendi lambdanızı oluşturun ve bu dosyaları oraya kopyalayın (depodaki AGENTS.md dosyasına bakın ve lisansı kontrol edin).',
  },

  download: {
    title: (version) => `${version}. sürümü indir`,
    what:
      'Dockerfile, dokümantasyon, testler ve lisans içeren bağımsız bir .NET 10 projesi. Uygulama verileri (kayıtlar, kaydedilen dosyalar ve gizli değerler) asla dahil edilmez.',
    zip: 'ZIP olarak indir',
    preparing: 'İndirme hazırlanıyor…',
    slow: 'Bir sürümün ilk indirilmesi istek üzerine paketlenir ve biraz zaman alabilir.',
    failed: 'Proje indirmesi hazırlanamadı. Lütfen tekrar deneyin.',
    run: 'Yerelde çalıştırın',
    local: '.NET 10 SDK ile:',
    container: 'Veya Docker ile:',
    agent: 'Veya lisans koşulları çerçevesinde üzerine geliştirmek için klasörü kodlama ajanınızla açın.',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
  },

  tree: {
    label: 'Dosyalar',
    files: (count) => `${count} dosya`,
    packing: 'Sürüm dosyaları yükleniyor…',
    packingSlow: 'Bir sürüm ilk kez açıldığında istek üzerine paketlenir; bu işlem büyük projelerde biraz zaman alabilir.',
    failed: 'Bu sürümün dosyaları yüklenemedi.',
    legend: 'Dosya kategorileri',
    kinds: {
      code: 'Lambdanın C# kodu ve destekleyici kaynak dosyaları',
      resource: 'Sunulan varlıklar ve migration’lar: sayfalar, betikler, stiller, görseller ve veritabanı migration’ları',
      docs: 'Ürün özeti ve tasarım kararları',
      tests: 'Test dokümantasyonu ve betikleri',
      platform: 'Bağımsız çalıştırma için yerel platform uyumluluk katmanları',
      project: 'Host giriş noktası, proje dosyası, Dockerfile ve lisans',
    },
    short: {
      code: 'Kod',
      resource: 'Kaynaklar',
      docs: 'Dokümanlar',
      tests: 'Testler',
      platform: 'Platform',
      project: 'Proje',
    },
  },

  file: {
    loading: 'Yükleniyor…',
    failed: 'Bu dosya yüklenemedi.',
    missing: (path) => `Bu sürümde ${path} bulunmuyor.`,
    binary: 'Binary dosya görüntülenemiyor.',
    tooLarge: 'Bu dosya burada görüntülenemeyecek kadar büyük.',
    download: 'İndir',
    raw: 'Ham',
    rawTitle: 'Ham dosyayı aç',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    lines: (count) => `${count} satır`,
    plain: 'Büyük dosyalar için sözdizimi vurgulama devre dışı bırakıldı.',
    line: (line) => `Satır ${line}`,
  },

  docs: {
    pages: 'Sayfalar',
    product: 'Genel bakış',
    decisions: 'Kararlar',
    loading: 'Yükleniyor…',
    failed: 'Bu sayfa yüklenemedi.',
    noneTitle: 'Bu sürümde dokümantasyon yok',
    none: 'Dokümantasyon docs/ klasöründe yer alır; uygulamanın ne yaptığını, kimler için olduğunu ve temel tasarım kararlarını açıklar.',
  },

  tests: {
    files: 'Scriptler ve veriler',
    noneTitle: 'Bu sürümde test notu yok',
    none: 'Test talimatları, varsa test betikleriyle birlikte tests/README.md dosyasında yer alır.',
  },

  changes: {
    title: 'Sürüm geçmişi',
    intro: 'Kaydedilen sürümler değiştirilemez. Her kayıt, o sürümde nelerin değiştiğini açıklar.',
    agent: 'Bir ajan tarafından oluşturuldu',
    online: 'yayında',
    browse: 'Koda göz at',
    noChange: 'Not yok',
  },
};
