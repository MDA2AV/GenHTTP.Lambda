import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Kendi sunucunuzda',

  eyebrow: 'Açık kaynak · bulut ya da kendi sunucunuz',
  title: 'Burada kullanın,',
  titleAccent: 'ya da kendiniz barındırın',
  intro:
    'GenHTTP Lambda, MIT lisansı altında açık kaynak bir yapay zekâ uygulama oluşturucusudur. genhttp.dev üzerinde barındırılan platformu kullanın veya Community sürümünü kendi sunucunuzda tek bir Docker konteyneri olarak çalıştırın. İkisi de tamamen aynı uygulamaları çalıştırır; yalnızca nerede barındırılacaklarını ve sunucuyu kimin yöneteceğini seçersiniz.',

  cloud: {
    kicker: 'Bulut',
    name: 'genhttp.dev',
    summary: 'Siteyi açın ve oluşturmaya başlayın. Barındırma, güncellemeler ve sunucu bakımıyla biz ilgileniriz.',
    points: ['Kurulacak veya bakımı yapılacak hiçbir şey yok', 'Uygulamalar bir genhttp.run adresinde çalışır', 'Yerleşik oluşturma ajanı dahil'],
    action: 'Uygulama oluşturun',
  },
  community: {
    kicker: 'Kendi sunucunuzda',
    name: 'Community sürümü',
    summary: 'Kendi sunucunuzda tek bir Docker konteyneri çalıştırın. Barındırma, güncellemeler ve sınırlar sizin kontrolünüzdedir.',
    points: ['Tek konteyner ve birim, ayrı bir veritabanı sunucusu yok', 'Uygulamalar kendi adresinizde veya alan adınızda çalışır', 'Yardımcı konteyner olarak isteğe bağlı oluşturma ajanı'],
    action: 'Kendiniz barındırın',
  },

  sameTitle: 'Her iki sürüme de dahil',
  sameText: 'Community sürümü tüm özelliklere sahiptir. Her uygulama her iki sürümde de aynı yeteneklere sahip olur:',
  same: [
    'Yerleşik oluşturma ajanı',
    'MCP üzerinden kendi ajanınızı bağlama',
    'Tam REST API',
    'Basit ve tam editör görünümleri',
    'Test verili taslaklar',
    'Sürüm geçmişi ve geri alma',
    'Kayıtlar, dosyalar, anahtarlar ve parolalar',
    'Çerezsiz analitik',
    'Özel alan adları',
    'Git erişimi ve proje indirme',
    'Vitrin ve açık kaynak yayımlama',
  ],

  differTitle: 'Aralarındaki farklar',
  aspect: 'Konu',
  rows: (offline) => [
    ['Uygulamaların çalıştığı yer', 'Barındırılan sunucularımızda', 'Sizin sunucunuzda, tek konteyner ve tek disk birimiyle'],
    ['Başlangıç', 'Oluşturma sayfasını açın, hesap gerekmez', 'Docker imajını başlatın ve adresini açın'],
    ['Sunucu bakımı', 'Biz yönetiriz', 'Siz yönetirsiniz'],
    ['Maliyet', 'Denemesi ücretsiz; üretim kâr amacı gütmeyen kuruluşlar için talep üzerine, şirketler için anlaşmayla', 'Ücretsiz yazılım; yalnızca kendi sunucunuzun maliyetini ödersiniz'],
    ['Uygulama adresleri', 'genhttp.run üzerinde bir alt alan adı', 'Adresinizin altında bir yol veya kendi alan adınızda alt alan adları'],
    ['Özel alan adı', 'Üretim uygulamaları için kullanılabilir (alan adını siz kaydedersiniz)', 'Üretime taşıdığınız her uygulama için kullanılabilir'],
    ['Etkin olmayan uygulamalar', `Ziyaret veya değişiklik olmadan ${offline} gün geçince yayından kaldırılır (üretim uygulamaları hariç)`, 'Siz belirlersiniz'],
    ['Sınırlar ve kurallar', 'Kullanım koşullarımıza göre bizim tarafımızdan belirlenir', 'Yönetim panelinde sizin tarafınızdan belirlenir'],
    ['Oluşturma ajanı', 'Günlük istek kotasıyla birlikte dahildir', 'İsteğe bağlı; kendi Claude aboneliğiniz veya API anahtarınızla'],
    ['Kullanım raporları', 'Yok', 'Günlük anonim özet (sürüm, ortam, ayarlar ve toplam sayılar; asla uygulama içeriği veya kişisel veri içermez). Kapatılabilir.'],
  ],

  moveTitle: 'Sürümler arasında geçiş',
  move:
    'Aynı uygulamalar her iki sürümde de çalışır. Bir uygulamayı Git ile taşımak için hedefte yeni bir uygulama oluşturup dosyaları push edin veya SQLite veritabanını da içeren tek başına çalışabilir bir .NET projesi olarak indirin.',

  pickTitle: 'Hangisi size daha uygun',
  pickCloud: {
    title: 'Şunlar için genhttp.dev’i seçin',
    points: [
      'Sunucu çalıştırmadan bir uygulamayı hızlıca yayına almak',
      'Her yerden erişilebilen açık uygulamalar paylaşmak',
      'Barındırma, güvenlik ve güncellemeleri bize bırakmak',
    ],
  },
  pickCommunity: {
    title: 'Şunlar için Community sürümünü seçin',
    points: [
      'Uygulamaları ve kayıtları kendi altyapınızda tutmak',
      'Ekibiniz veya özel ağınız için şirket içi araçlar geliştirmek',
      'Sınırlar, kurallar ve saklama süreleri üzerinde tam kontrol sahibi olmak',
    ],
  },

  startTitle: 'Başlayın',
  startCloud: {
    title: 'genhttp.dev’de',
    text: 'Oluşturma sayfasında uygulamanızı tarif edin veya kendi kodlama ajanınızı bağlayın. Hesap açmanız gerekmez.',
  },
  startCommunity: {
    title: 'Kendi sunucunuzda',
    text: 'Konteyneri tek bir komutla başlatın, adresini açın ve ajanınızı bağlayın. Tüm kurulum ayrıntıları README dosyasında yer alır.',
  },
  connect: 'Ajanınızı bağlayın',
  readme: 'README’yi okuyun',
  dockerHub: 'Docker Hub’da görüntüle',

  sourceTitle: 'Açık kaynak',
  source: (github) => (
    <>
      GenHTTP Lambda, MIT lisansıyla yayımlanır. Kaynak kodu, sorun bildirimleri ve sürümler {github('GitHub')} üzerindedir.
    </>
  ),
};
