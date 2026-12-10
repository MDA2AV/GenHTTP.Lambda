import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Yapay zekâ ile web sitesi yapın',
  intro:
    'İstediğiniz web sitesini veya uygulamayı anlatın; yapay zekâmız sizin için oluşturup barındırsın. Ücretsiz ve üyeliksiz olarak, birkaç dakika içinde paylaşabileceğiniz bir link alın.',
  points: [
    {
      title: 'Kod bilmenize gerek yok',
      text: 'Web sitenizin ne yapması gerektiğini sade bir dille anlatın. Yapay zekâmız hiçbir teknik kurulum gerektirmeden sizin için oluştursun.',
    },
    {
      title: 'Ücretsiz hosting dahil',
      text: 'Siteniz, güvenliği ve güncellemeleri otomatik olarak yönetilen sunucularımızda çalışır. Barındırma paketi, sunucu veya alan adı gerekmez.',
    },
    {
      title: 'Dakikalar içinde yayında',
      text: 'Linkinizi hemen paylaşın. Siteniz ziyaretçilerin gönderdiği kayıtları, oyları, mesajları ve skorları kaydeder; böylece herkes aynı güncel verileri görür.',
    },
  ],

  questionsTitle: 'Başlamadan önce',
  questions: (offline, removed) => [
    [
      'Yapay zekâ benim için ücretsiz web sitesi yapabilir mi?',
      'Evet. Ne istediğinizi anlatın; yapay zekâmız sitenizi oluştursun, barındırsın ve size yayında bir link versin. Üyelik, kredi kartı veya deneme süresi gerekmez.',
    ],
    [
      'Nasıl bir web sitesi yapabilirim?',
      'İnsanların gerçekten kullanabileceği etkileşimli siteler ve araçlar: kort veya oda rezervasyon sayfası, anket, kayıt listesi, test, skor tablosu, etkinlik sayfası ya da arkadaşlarınızla oynayacağınız bir oyun. Ne istediğinizi sade bir dille anlatmanız yeterlidir.',
    ],
    [
      'Kod bilmeden uygulama yapabilir miyim?',
      'Evet. Hiç kodla uğraşmanız gerekmez. Web sitenizin, uygulamanızın veya oyununuzun ne yapması gerektiğini anlatın; gerisini yapay zekâ halleder.',
    ],
    [
      'Hosting, sunucu veya alan adı gerekir mi?',
      'Hayır. Web siteniz barındırma, güvenlik ve güncellemeler dahil olarak sunucularımızda çalışır. Hemen paylaşmaya hazır bir link alırsınız, bu nedenle alan adı satın almanız da gerekmez.',
    ],
    [
      'Sonsuza kadar ücretsiz mi?',
      `Kullanıldığı sürece ücretsiz ve yayında kalır. ${offline} gün boyunca ziyaret veya değişiklik olmazsa yayından kaldırılır, ${removed} gün sonra ise silinir. Kulüpler, dernekler ve açık kaynak projeleri gibi kâr amacı gütmeyen kuruluşlar, sitelerinin düzenli ziyaret olmasa bile kalıcı olarak yayında kalmasını ve kendi getirip kurdukları bir alan adında çalıştırılmasını bizden isteyebilir.`,
    ],
    [
      'Kendi alan adımı kullanabilir miyim?',
      'Web siteniz, alan adımız altında kendine ait bir linkle başlar. Özel alan adları, dernek ve açık kaynak projeleri gibi kâr amacı gütmeyen kuruluşlara talep üzerine, şirketlere ise anlaşma ile sunulur.',
    ],
    [
      'Web sitemde reklam gösterilir mi?',
      'Hayır, reklam göstermiyoruz. Yapay zekâ sayfanın altına web sitesinin nerede yapıldığını gösteren küçük bir not ekler; isterseniz kaldırır.',
    ],
    [
      'Ziyaretçiler kayıt, oy veya mesaj gönderebilir mi?',
      'Evet. Web siteniz insanların girdiklerini kaydeder; böylece linki açan herkes aynı kayıtları, oyları ve skorları görür.',
    ],
    [
      'Başkaları siteyi nasıl açar?',
      'Linki göndermeniz yeterlidir. Telefonda veya bilgisayarda herhangi bir tarayıcıda açılır; kurulum ya da uygulama mağazası gerekmez.',
    ],
    [
      'Sonradan nasıl değiştiririm?',
      'Siteniz bu sayfadaki listenizde kalır; böylece doğrudan buradan güncelleme isteyebilir veya durumunu sorabilirsiniz. Başka bir cihazdan düzenlemek için editör linkinizi kullanın. Bir değişiklik istediğiniz gibi olmazsa istediğiniz zaman önceki bir sürüme geri dönebilirsiniz.',
    ],
  ],

};
