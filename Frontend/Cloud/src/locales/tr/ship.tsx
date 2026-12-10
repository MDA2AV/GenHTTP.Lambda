import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Vibe coding uygulamaları için veritabanlı ücretsiz hosting',
  title: 'Localhost’tan herkese açık bir linke',
  intro:
    'Claude Code, Codex veya Cursor ile yalnızca bilgisayarınızda çalışan bir uygulama mı geliştirdiniz? Ajanınızı MCP üzerinden bağlayın ve uygulamayı buraya yayına almasını söyleyin. Birkaç dakika içinde herkese açık bir adreste yayına girer; ücretsiz bir backend ile birlikte: kendi veritabanı ve tüm ziyaretçiler için gerçek zamanlı güncellemeler.',
  facts: ['Ücretsiz', 'Üyelik yok', 'Kredi kartı yok', 'Kurulum yok'],

  stepsTitle: 'Claude Code, Codex veya Cursor’dan üç adımda yayına alın',
  step: (n) => `Adım ${n}`,
  steps: [
    {
      title: 'Ajanınızı bir kez bağlayın',
      body: 'Uzak MCP sunucu adresimizi Claude Code, Codex, Cursor veya uyumlu herhangi bir ajana ekleyin. Kurulum bir dakikadan kısa sürer ve yalnızca bir kez yapılması yeterlidir.',
    },
    {
      title: 'Yayınlamasını isteyin',
      body: 'Ajanınıza uygulamayı burada yayına almasını söyleyin. Bir GitHub deposu, CI pipeline’ı veya Docker kurulumu gerektirmeden uygulamanızı uyarlar, yayına alır ve yanıt verdiğini doğrular.',
    },
    {
      title: 'Linki paylaşın',
      body: 'Herkese açık bir adres ve size özel bir editör linki alırsınız. Herkese açık linki istediğiniz kişiyle paylaşın, daha sonra güncelleme yapmak için de editör linkini saklayın.',
    },
  ],

  togetherTitle: 'Statik barındırmadan fazlası: veritabanı ve çok oyunculu destekli ücretsiz bir backend',
  together:
    'Statik barındırma hizmetleri her tarayıcıya ayrı bir kopya sunar; bu nedenle localStorage’a kaydedilen veriler tek bir cihazda kalır. Burada ise her uygulamanın kendi veritabanı ve gerçek zamanlı sunucu iletişimi vardır. Yapılan işlemler herkese anında görünür ve veriler ziyaretler arasında korunur.',
  sayLike: 'Ardından projenizin içinde şuna benzer bir istem deneyin',
  asks: [
    'Bu uygulamayı GenHTTP Lambda’da yayınla ve linki bana gönder.',
    'Yüksek skorları ortak hale getir, böylece herkes aynı canlı skor tablosunu görsün.',
  ],

  questionsTitle: 'Yayınlamadan önce',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'Gerçekten ücretsiz mi?',
      <>
        Evet; üyelik, kredi kartı veya deneme süresi yoktur. Uygulamanız kullanıldığı sürece yayında kalır. Ziyaret veya
        güncelleme olmadan {offline} gün geçerse yayından kaldırılır, {removed} gün sonra ise silinir. Açık kaynak
        projeleri, kulüpler ve dernekler gibi kâr amacı gütmeyen kuruluşlar, uygulamalarının düzenli trafik olmasa bile
        kalıcı olarak yayında kalmasını ve kendi getirip kurdukları bir özel alan adında çalıştırılmasını bizden
        isteyebilir.
      </>,
    ],
    [
      'Claude Code, Codex veya Cursor ile yaptığım uygulamayı nasıl yayına alırım?',
      'MCP sunucusunun adresini ajanınıza bir kez ekleyin, ardından uygulamanızı yayına almasını isteyin. Ajan uygulamayı yayınlar, çalıştığını doğrular ve herkese açık linki size iletir. Uzak MCP sunucularını destekleyen diğer tüm ajanlar da aynı şekilde çalışır.',
    ],
    [
      'Localhost’ta çalışan bir uygulamayı nasıl paylaşırım?',
      'Localhost’un kendisini paylaşamazsınız: yalnızca uygulama çalışırken kendi bilgisayarınızı gösterir ve bir tünel, dizüstü bilgisayarınızı kapattığınız anda durur. Uygulamayı burada yayınladığınızda sunucularımızda barındırılır; böylece herkese açık linki kesintisiz çalışmaya devam eder.',
    ],
    [
      'Bir Claude artifact’ini veya HTML sayfasını herkese açık bir linkle paylaşabilir miyim?',
      'Evet. MCP sunucusunun adresini Claude’a özel bağlayıcı olarak ya da kodlama ajanınıza ekleyin ve sayfayı burada yayınlamasını isteyin. Linki herkes hesap olmadan açabilir; sayfa da ziyaretçilerin gönderdiklerini kendi veritabanında kaydedebilir.',
    ],
    [
      'Veritabanlı ücretsiz backend hosting var mı?',
      'Evet. Her uygulama kendi veritabanını, dosya depolama alanını ve gerçek zamanlı güncellemeleri içerir; kurulacak veya ücret ödenecek bir sunucu, Supabase, Firebase ya da başka bir backend hizmeti gerekmez.',
    ],
    [
      'Sunucu çalıştırmadan oyunumu çok oyunculu yapabilir miyim?',
      'Evet. Her uygulama sunucularımızda gerçek bir backend ile çalıştığından, ajanınızdan oyununuzu çok oyunculu yapmasını istemeniz yeterlidir; hamleler ve skorlar oyunu açan tüm tarayıcılarda senkronize olur.',
    ],
    [
      'Uygulamamın belirli bir framework veya yapı kullanması gerekiyor mu?',
      'Hayır. Dönüşümü ajanınız üstlenir: ön yüz sayfaları, stiller ve görseller olduğu gibi yüklenir; sunucu tarafındaki mantık ise GenHTTP Lambda üzerinde çalışacak şekilde uyarlanır.',
    ],
    [
      'Sonradan nasıl güncellerim?',
      'Yayınladığınızda verilen editör linkini saklayın. Sonraki değişiklikler için bu linki ajanınıza verin veya tarayıcınızda açın. Her güncelleme aynı adreste yeni bir sürüm oluşturur ve istediğiniz zaman eski bir sürüme geri dönebilirsiniz.',
    ],
    [
      'Değişiklikleri Git ile push edebilir miyim?',
      'Evet. Her uygulama aynı zamanda bir Git deposudur. Editörden klonlama adresini kopyalayın, değişiklikleri yerel olarak yapıp push edin: main dalındaki commit’ler yeni sürümler oluşturur; bir dal push ettiğinizde ise kendi önizleme adresine sahip bir taslak oluşturulur.',
    ],
    [
      'API anahtarlarım nereye kaydedilir?',
      'Asla kodunuzun içine değil. Ajanınız ihtiyaç duyduğu anahtarın adını belirtir, değerini ise editöre siz girersiniz. Değerler şifrelenmiş olarak saklanır; ne editör ne de ajan tarafından bir daha okunamaz.',
    ],
    [
      'Kodumu daha sonra dışa aktarabilir miyim?',
      'Evet, kod size aittir. İstediğiniz zaman editörden veritabanıyla birlikte tek başına çalışabilen bir proje indirebilir veya tüm Git geçmişini klonlayabilirsiniz.',
    ],
    [
      'Bunun yerine kendi sunucumda barındırabilir miyim?',
      <>
        Evet. GenHTTP Lambda açık kaynaktır ve Community sürümü, aynı platformu kendi sunucunuzda tek bir Docker
        konteyneri içinde çalıştırır. Ayrıntılar için {selfHosting('Bulut ve kendi sunucunda barındırma')} sayfasına
        bakabilirsiniz.
      </>,
    ],
    [
      'Uygulamamı kimler görebilir?',
      <>Linke sahip olan herkes. Siz {showcase('Vitrin')} bölümüne eklemediğiniz sürece uygulamanız herkese açık listelenmez.</>,
    ],
    [
      'Yayınlayabileceklerim konusunda herhangi bir kısıtlama var mı?',
      <>
        Oltalama, kötü amaçlı yazılım veya istismar edici içerik yasağı gibi standart güvenlik kuralları geçerlidir.{' '}
        {terms('Kullanım koşullarımız')} kısa ve anlaşılırdır.
      </>,
    ],
  ],
  noAgent: 'Kendi ajanınız yok mu? Burada oluşturun',

};
