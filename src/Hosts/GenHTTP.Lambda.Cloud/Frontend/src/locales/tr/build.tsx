import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Yapay zekâ ile web sitesi oluşturun',
  intro:
    'İstediğiniz web sitesini veya uygulamayı anlatın; sizin için oluşturup barındıralım. Ücretsiz ve üyeliksiz olarak, birkaç dakika içinde paylaşmaya hazır bir link alın.',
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
      'Yapay zekâ benim için gerçekten ücretsiz bir web sitesi yapabilir mi?',
      `Evet. Ne istediğinizi anlatın; yapay zekâmız sitenizi oluştursun, barındırsın ve size yayında bir link versin. Üyelik, kredi kartı veya deneme süresi gerekmez. Siteniz kullanıldığı sürece yayında kalır: ${offline} gün boyunca ziyaret veya değişiklik olmazsa yayından kaldırılır, ${removed} gün sonra ise silinir.`,
    ],
    [
      'Hosting, sunucu veya alan adı gerekir mi?',
      'Hayır. Web siteniz barındırma, güvenlik ve güncellemeler dahil olarak sunucularımızda çalışır. Hemen paylaşmaya hazır bir link alırsınız, bu nedenle alan adı satın almanız da gerekmez.',
    ],
    [
      'Kod bilmeden uygulama yapabilir miyim?',
      'Evet. Hiç kodla uğraşmanız gerekmez. Web sitenizin, uygulamanızın veya oyununuzun ne yapması gerektiğini anlatın; gerisini yapay zekâ halleder.',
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
