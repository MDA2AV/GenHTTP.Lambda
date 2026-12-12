import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Hosting dahil ücretsiz yapay zekâ ile uygulama yapma',
  title: 'Yapay zekâ ile dakikalar içinde uygulama yapın.',
  titleAccent: 'Gerisi zaten hazır.',
  intro:
    'Uygulamanızı yapay zekâ ajanımıza anlatın ya da Claude Code, Codex veya Cursor’ı bağlayın. Ücretsiz hosting ve paylaşabileceğiniz bir linkle dakikalar içinde yayına girer; kendi veritabanı, sürüm geçmişi, analitik ve özel alan adı desteğiyle birlikte gelir.',
  build: 'Uygulama oluşturun',
  ownAgent: 'Kendi ajanınızı kullanın',
  free: 'Üyelik veya kredi kartı olmadan ücretsiz deneyin.',
  heroAlt: 'Bir tenis kulübü kort rezervasyon web sitesi istiyor; ajan da açmak için bir link ve saklamak üzere bir editör linki ile sitenin yayında olduğunu onaylıyor',
  example: 'Bu sayfadaki her ekran görüntüsü aynı örnek uygulamayı gösterir: bir tenis kulübü kort rezervasyon sitesi.',
  stats: {
    live: 'Bu kurulumda canlı',
    note: 'Tümü tek bir GenHTTP sunucusunda barındırılıyor',
    apps: 'Barındırılan uygulamalar',
    appsSub: 'bu kurulumda',
    requests: 'Günlük istek',
    requestsSub: 'tipik günlük trafik',
    memory: 'Kullanılan bellek',
    memorySub: 'toplam işlem RAM’i',
    cpu: 'CPU kullanımı',
    cpuSub: 'tüm çekirdeklerde',
  },

  contents: 'Bu sayfada',

  makeTitle: 'Sade bir dille oluşturun ve güncelleyin',
  makeText: 'Ne istediğinizi anlatın ve ihtiyaç duyduğunuzda değişiklik isteyin. Hiç kod yazmanız veya okumanız gerekmez.',

  behindTitle: 'Her uygulama için veritabanı, sürüm geçmişi ve analitik',
  behindText:
    'Gerçek bir uygulamayı çalıştırmak için gereken her şey yerleşiktir ve kod bilmeseniz bile yönetimi kolaydır.',

  yoursTitle: 'İstediğiniz zaman tam kontrol',
  yoursText: 'Geliştiriciler ve uygulamasının kontrolünü tamamen elinde tutmak isteyen herkes için tasarlandı.',

  features: {
    build: {
      name: 'Yapın',
      title: 'Anlatın ve yayına alın',
      text: 'İhtiyacınızı ajanımıza anlatın ya da Claude Code, Codex veya Cursor kullanın. Sunucu, veritabanı veya hesap kurmaya gerek kalmadan, uygulamanız dakikalar içinde kendi linkinde yayında olur.',
      points: ['Yerleşik ajanımızı kullanın veya MCP üzerinden kendi ajanınızı bağlayın', 'Dakikalar içinde paylaşılabilir bir link alın', 'Üyelik gerekmeden ücretsiz başlayın'],
      alt: 'Dört kortu saatlere göre gösteren ve rezerve edilmiş aralıkları etiketli olarak sunan kort rezervasyon sayfası',
    },
    change: {
      name: 'Değiştir',
      title: 'Sorular sorun ve güncelleme isteyin',
      text: 'Uygulamalarınız oluşturma sayfasındaki listenizde, her biri kendi sohbetiyle yer alır. Ziyaretçiler, gönderilen kayıtlar veya sorunlar hakkında soru sorabilir ya da neyi değiştirmek istediğinizi anlatabilirsiniz. Ayrıca editör linkini kendi ajanınızla da paylaşabilirsiniz.',
      points: ['Ziyaretçiler, kayıtlar ve hatalar hakkında soru sorun', 'Çalışan değişiklikleri otomatik olarak yayına alın veya önce taslak olarak inceleyin', 'İncelemek istemediğiniz sürece kod arka planda kalır'],
      alt: 'Haftalık kort rezervasyonlarıyla ilgili bir soruyu, ajanın yanıtını ve denenmeye hazır bir taslağı gösteren oluşturma sayfası',
    },
    drafts: {
      name: 'Taslaklar',
      title: 'Değişiklikleri kimse görmeden önizleyin',
      text: 'Daha büyük güncellemeler bir taslakta başlar: uygulamanızın, kayıtlarınızın bir kopyası üzerinde çalışan ayrı bir önizlemesi. Canlı verileri etkilemeden özgürce test edebilir, ardından tek tıkla yayına alabilirsiniz.',
      points: ['Test ve geri bildirim için ayrı önizleme linki', 'Canlı kayıtlarınızdan kopyalanan test verileri', 'Hazır olduğunda yayına alın ya da vazgeçin'],
      alt: 'Antrenör derslerini test verileriyle mor renkte gösteren kort rezervasyon sayfasının taslak önizlemesi',
    },
    history: {
      name: 'Geçmiş',
      title: 'Her değişiklik kaydedilir, tek tıkla geri alın',
      text: 'Her güncelleme, neyin değiştiğini açıkça belirten yeni bir sürüm oluşturur. Bir sorun çıkarsa tüm kayıtlarınız korunarak, aynı link üzerinden tek tıkla önceki bir sürüme dönebilirsiniz.',
      points: ['Nelerin istendiği ve değiştirildiğine dair net özet', 'Tek tıkla önceki herhangi bir sürüme dönün', 'Kayıtlar sürümler arasında ortak kalır, böylece hiçbir veri kaybolmaz'],
      alt: 'Sürümleri sırayla listeleyen ve en son sürümü yayında olarak işaretleyen uygulama geçmişi',
    },
    about: {
      name: 'Hakkında',
      title: 'Güncel kalan yerleşik dokümantasyon',
      text: 'Her güncellemeyle birlikte ajan, uygulamanızın ne yaptığını, kimlerin kullandığını ve neden bu şekilde çalıştığını kaydeder. Bunları sade bir dille okuyabilirsiniz; sonraki güncellemeler de tahmin yürütmek yerine bu bağlam üzerine kurulur.',
      points: ['Uygulamanın ne yaptığının sade bir özeti', 'Gelecekteki değişiklikler için saklanan temel tasarım kararları', 'Her sürümle birlikte saklanan test notları'],
      alt: 'Kort rezervasyonu uygulamasını, kullanıcılarını ve özelliklerini sade bir dille anlatan Hakkında görünümü',
    },
    records: {
      name: 'Kayıtlar',
      title: 'Yerleşik veritabanı ve dosya depolama',
      text: 'Rezervasyonlar, kayıtlar ve skorlar uygulamanızın kendi veritabanında saklanır ve güncellemeler boyunca güvenle korunur. Uygulamanızın kaydettiği dosyalarla birlikte her tabloyu doğrudan editörde inceleyin.',
      points: ['İhtiyacı olan her uygulama için özel veritabanı', 'Tabloları doğrudan editörde inceleyin', 'Kaydedilen dosyalar kayıtlarınızın hemen yanında listelenir'],
      alt: 'Rezervasyonları ve üyeleri tablo tablo gösteren Kayıtlar görünümü',
    },
    keys: {
      name: 'Anahtarlar ve parolalar',
      title: 'Anahtarlar ve parolalar gizli kalır',
      text: 'Uygulamanız bir parolaya veya başka bir hizmetin anahtarına ihtiyaç duyduğunda ajan bunu yalnızca adıyla ister. Değeri editöre girersiniz; orada şifrelenir ve bir daha asla gösterilmez. Yalnızca uygulamanız okuyabilir.',
      points: ['Ajan değerlerinizi asla görmez', 'Şifreli saklanır ve bir daha gösterilmez', 'Değerleri istediğiniz zaman güncelleyin veya değiştirin'],
      alt: 'Resepsiyon parolasının ayarlandığını ve değerinin gizlendiğini gösteren Anahtarlar ve parolalar görünümü',
    },
    analytics: {
      name: 'Analitik',
      title: 'Çerezsiz, gizlilik dostu ziyaretçi istatistikleri',
      text: 'Ziyaretçi sayılarını, sayfa görüntülemelerini, yönlendiren kaynakları ve cihaz türlerini görmek için analitiği etkinleştirin. Her şey çerez veya izleme kodu olmadan sunucuda sayılır.',
      points: ['Ziyaretçiler, sayfa görüntülemeleri ve yönlendiren kaynaklar', 'Çerez yok, kişisel takip yok', 'Siz etkinleştirene kadar kapalı'],
      alt: 'Son 30 günün günlük ziyaretçi sayılarını gösteren Analitik grafiği',
    },
    domain: {
      name: 'Alan adı',
      title: 'Kendi alan adınızı kullanın',
      text: 'Her uygulama barındırılan bir link ile başlar. Büyümeye hazır olduğunda aynı uygulamayı, editörü ve kayıtları koruyarak kendi alan adınıza taşıyın. Eski linke gelen ziyaretler otomatik olarak yönlendirilir.',
      points: ['Kâr amacı gütmeyen kuruluşlar için talep üzerine, şirketler için anlaşma ile', 'Aynı uygulama, editör ve kayıtlarla devam edin', 'Eski linkler otomatik olarak yönlendirilir'],
      alt: 'Uygulama adresinin genhttp.run linkinden tenis kulübünün özel alan adına taşınması',
    },
    code: {
      name: 'Kod ve Git',
      title: 'Kodunuzu istediğiniz zaman inceleyin, klonlayın veya dışa aktarın',
      text: 'Her sürümün kodunu, loglarını ve metriklerini incelemek için editörü tam görünüme geçirin. Depoyu Git ile klonlayıp güncellemeleri push edin veya her yerde çalıştırabileceğiniz bağımsız bir .NET projesi olarak indirin.',
      points: ['Sürümler arasında dosyaları karşılaştırın', 'Git iş akışı: main üzerindeki commit’ler sürüm, dallar taslak oluşturur', 'Veritabanınız dahil bağımsız bir proje indirin'],
      alt: 'Uygulamanın dosyalarını ve kaynak kodunu gösteren editörün tam görünümü',
    },
    publish: {
      name: 'Vitrin ve kaynak',
      title: 'Uygulamanızı öne çıkarın veya kaynağını paylaşın',
      text: 'Başkalarının denemesi için uygulamanızı vitrinde listeleyin veya herkesin okuyabilmesi, yıldızlayabilmesi ve indirebilmesi için kaynak kodunu açık kaynak lisansıyla yayımlayın. Kayıtlarınız, dosyalarınız ve anahtarlarınız asla dahil edilmez.',
      points: ['Bir ekran görüntüsü ve özetle vitrinde yer alın', 'Kaynağı MIT veya başka bir açık kaynak lisansıyla yayımlayın', 'Kayıtlar, anahtarlar ve ziyaretçi verileri her zaman gizli kalır'],
      alt: 'Kort rezervasyonu uygulamasının dosyalarını, dokümantasyonunu, sürümlerini ve MIT lisansını gösteren yayımlanmış kaynak görünümü',
    },
  },

  draftBadge: 'Taslak',
  domainOwn: 'Üretim',
  domainSubject: 'Özel alan adı talebi',
  domainAsk: 'Alan adını sorun',
  zoom: 'Büyüt',
  close: 'Kapat',

  closeTitle: 'Denemesi ücretsiz.',
  closeAccent: 'Üyelik gerekmez.',
  closeBuild: 'Uygulama oluşturun',
  closeShip: 'Uygulamanızı yayımlayın',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda açık kaynaktır. Burada kullanın veya {selfHosting('kendi sunucunuzda barındırın')}. Kod{' '}
      {github('GitHub')}’da.
    </>
  ),
};
