import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Gizlilik politikası',
  binding: (english) => (
    <>
      Bu çeviri yalnızca bilgilendirme amaçlıdır. Hukuken bağlayıcı olan, bu politikanın {english('İngilizce metnidir')}.
    </>
  ),
  intro:
    'Bu politika, bu sitenin hangi verileri topladığını, bunları nasıl kullandığını, ne kadar süre sakladığını ve kimlerle paylaştığını açıklar. Kısacası: kullanıcı hesabı, reklam ve üçüncü taraf takibi yoktur. Sunucu, hizmeti çalışır durumda tutmak ve kötüye kullanımı önlemek için istekleri kaydeder; yerleşik oluşturma ajanına gönderilen istemler ise Anthropic tarafından işlenir.',
  sections: {
    whoTitle: 'Veri sorumlusu',
    who: 'Aşağıda belirtilen kişi bu siteyi işletmektedir ve AB Genel Veri Koruma Tüzüğü (GDPR) kapsamında kişisel verilerin işlenmesinden sorumludur. Gizlilikle ilgili her türlü sorunuz için bu adresten iletişime geçebilirsiniz:',

    requestsTitle: 'Sunucu istek günlükleri',
    requests: [
      'Bu siteye ve burada barındırılan lambdalara gelen her istek sunucu günlüğüne kaydedilir: kaynak IP adresi, iletilen IP başlığı (varsa), kullanıcı aracısı (user agent), istenen URL, zaman damgası ve yanıt durumu. Sunucu ayrıca dış hizmetlere başvurmadan yerel bir veritabanı kullanarak IP adresinin ülkesini, şehrini ve ağını belirler.',
      'Bu logları hataları teşhis etmek, aşırı yüklenmeyi azaltmak ve kötüye kullanım bildirimlerini incelemek için kullanırız. IP adresleri ayrıca istek ve oluşturma hızı sınırlarını uygulamak üzere bellekte kullanılır. İsteklere yanıt vermek ve hizmeti güvenli bir şekilde işletmek için bu bilgilerin işlenmesi gereklidir (GDPR md. 6/1-f).',
      'Yöneticiler istek loglarının tamamını görüntüleyebilir. Bir lambda sahibi ise lambdasına gelen isteklerin yalnızca ülkesini ve tarayıcısını görebilir; ziyaretçinin IP adresini hiçbir zaman göremez.',
      'Bir lambdayı editör linki aracılığıyla oluşturmak veya değiştirmek için kullanılan IP adresleri, o adresten yapılan son değişiklikten itibaren 30 gün boyunca lambdayla birlikte veritabanında saklanır. Bir lambda kullanım koşullarımızı ihlal ederse yöneticiler lambdayı engelleyebilir ve bu IP adreslerinden gelen istekleri site genelinde iki hafta boyunca reddedebilir; iki haftanın sonunda engellenen adres silinir. Oluşturma ajanının kullandığı dahili sunucu ağ adresleri bu amaçla hiçbir zaman saklanmaz. Hukuki dayanak, hizmeti güvende tutma konusundaki meşru menfaatimizdir (GDPR md. 6/1-f).',
    ],
    analyticsTitle: 'Lambda sahipleri için isteğe bağlı ziyaretçi analitiği',
    analytics: [
      'Bir lambda sahibi, uygulaması için analitiği etkinleştirebilir. Etkinleştirildiğinde sunucu günlük toplu sayıları kaydeder: istekler, sayfa görüntülemeleri, istenen yollar, yönlendiren alan adları (tam URL değil yalnızca alan adı), ziyaretçi ülkeleri ile cihaz, tarayıcı ve işletim sistemi kategorileri. Sunucu veritabanında bir yıl boyunca yalnızca bu toplu sayılar saklanır; hiçbir IP adresi veya kişisel tanımlayıcı tutulmaz. Lambda sahibi bunları editörde görüntüleyebilir ve yöneticiler de bunlara erişebilir.',
      'Günlük tekil ziyaretçileri saymak için IP adresi ve kullanıcı aracısı (user agent), her lambda için günlük olarak üretilen rastgele bir tuzla (salt) geri döndürülemez bir özet değerine (hash) dönüştürülür. Özet değerleri ve tuzlar yalnızca bellekte bulunur ve bir gün sonra silinir. Hiçbir çerez ayarlanmaz ve ziyaretçinin tarayıcısında hiçbir şey saklanmaz. Bir istek Google, Bing, OpenAI, Apple veya Perplexity tarayıcılarından geldiğini bildiriyorsa IP adresi, bu tarayıcıların yayımladığı IP aralıklarıyla bellekte doğrulanır. Sunucu, herkese açık bir tarayıcı listesini ve bu IP aralıklarını hiçbir ziyaretçi verisi göndermeden günde bir kez yeniler. Hukuki dayanak, lambda sahibinin uygulamasının nasıl kullanıldığını anlama konusundaki meşru menfaatidir (GDPR md. 6/1-f).',
    ],

    logsTitle: 'Log saklama süresi',
    logs: 'Sunucu logları sabit boyutlu iki arabellekte tutulur: sunucu belleğinde (yeniden başlatmada temizlenir) ve sunucu konsol çıktısında (güncellemede temizlenir). Arabellekler dolduğunda yeni kayıtlar en eski kayıtların üzerine yazılır; bu nedenle saklama süresi site trafiğine bağlıdır. Loglar arşivlenmez.',

    contentTitle: 'Barındırılan uygulamalar ve içerik',
    content: (days) =>
      `Bir lambda; kodundan, dosyalarından, ayarlarından ve sürüm notlarından oluşur. Bu veriler, uygulamanın çalışabilmesi ve düzenlenebilmesi için sunucuda saklanır. Deneme aşamasındaki lambdalar ve tüm sürümleri, son ziyaret veya değişiklikten yaklaşık ${days} gün sonra ya da editör linki üzerinden silindiğinde derhal silinir. Editör linkine sahip olan herkes lambdayı görüntüleyebilir ve düzenleyebilir, vitrin listelemeleri herkese açıktır ve yöneticiler kötüye kullanım bildirimlerini ele almak veya platformu korumak için gerektiğinde bir lambdayı inceleyebilir. Hukuki dayanak, talep edilen hizmetin sunulmasıdır (GDPR md. 6/1-b).`,

    agentTitle: 'Yerleşik oluşturma ajanının kullanımı',
    agent: (policy) => (
      <>
        Oluşturma sayfasına veya editörün Değiştir bölümüne girdiğiniz istemler, eklenen dosyalar ve o uygulamaya ait son
        sohbet geçmişiyle birlikte, Claude modellerini sağlayan ve Amerika Birleşik Devletleri’nde bulunan Anthropic PBC’ye
        gönderilir. Ajan, soruları yanıtlamak veya güncellemeleri uygulamak için lambdanızın kodunu, sürüm notlarını,
        loglarını (ziyaretçi IP adresleri hariç) ve isteğinizle ilgili olduğunda kayıtlarını ve ziyaretçi istatistiklerini de
        okuyabilir. Ajan ayrıca Anthropic’in arama hizmeti üzerinden web’de arama yapabilir ya da belirttiğiniz veya bulduğu
        web sayfalarını sunucumuz üzerinden getirerek (böylece harici siteler sizin değil sunucumuzun IP adresini görür) bu
        içeriği de Anthropic’e iletebilir. Anthropic’in veri işlemesi {policy('Anthropic gizlilik politikasına')} tabidir.
        Amerika Birleşik Devletleri, AB düzeyine eşdeğer bir veri koruması sağlamaz. İsteğiniz, talep ettiğiniz işlemin
        yerine getirilmesi için gerekli olduğundan aktarılır (GDPR md. 6/1-b ve md. 49/1-b); bu nedenle lütfen istemlerinize
        hassas kişisel veriler eklemeyin.
      </>
    ),
    agentKept:
      'Sunucu, oluşturma sayfasının ve editörün geçmişi gösterebilmesi ve bağlamı koruyabilmesi için her oluşturma ajanı isteğini (eklenen dosyalar, yanıtlar, atılan adımlar ve üretilen dosyalar dahil) 30 gün boyunca saklar. Yüklenip hiç gönderilmeyen dosyalar bir saat sonra silinir ve uygulama silinirse tüm çalıştırma verileri de silinir. Yöneticiler, tıpkı sunucu logları gibi istekleri ve ekleri inceleyebilir. İstemler ayrıca sunucu loguna tam olarak kaydedilir; kısaltılmış özetler ve ziyaret edilen web sitelerinin alan adları ise oluşturma hizmeti logunda yer alır (ikisi de sabit boyutludur). Ajan ayrıca isteğinizi sürüm notlarında özetler. Buna ek olarak, oluşturma sayfası uygulama listenizi, editör linklerinizi ve sohbet geçmişinizi tarayıcınızın yerel depolama alanında saklar; bu verilere aynı tarayıcı profilini kullanan herkes erişebilir. Kendi harici ajanınızı (örneğin Claude veya Claude Code) bağlarsanız istemleriniz doğrudan o sağlayıcıya gider ve biz yalnızca ajanınızın gönderdiği kodu ve üst verileri alırız.',

    lambdasTitle: 'Barındırılan lambdaların sorumluluğu',
    lambdas:
      'Lambdalar bizim tarafımızdan değil, sahipleri tarafından oluşturulur ve işletilir. Bir lambdanın ziyaretçilerden hangi bilgileri girmesini istediği ve bu verileri nasıl kullandığı sahibinin sorumluluğundadır ve bu politikanın kapsamında değildir (yukarıda açıklanan sunucu istek logları ve isteğe bağlı toplu analitik hariç). Kullanım koşullarımız, lambdaların başkalarından kişisel veri toplamak için kullanılmasını yasaklar; bunu yapan bir uygulama görürseniz lütfen bildirin.',

    mailTitle: 'E-posta başvuruları',
    mail: 'Kötüye kullanım bildirmek veya bir soru sormak için bize e-posta gönderirseniz adresinizi ve mesajınızı yalnızca yanıt vermek ve konuyu ele almak amacıyla kullanır, artık ihtiyaç kalmadığında sileriz (GDPR md. 6/1-f).',

    storageTitle: 'Çerezler ve tarayıcı depolaması',
    storage:
      'Bu site, seçtiğiniz dili bir yıl boyunca hatırlayan lang adlı tek bir işlevsel çerez ayarlar. Tarayıcının yerel depolama alanı ise tema tercihinizi, arayüz ayarlarını, oluşturma sayfasındaki uygulama listenizi (editör linkleri ve sohbet geçmişi dahil) ve (yöneticiler için) yönetici erişim anahtarını kaydeder. Bu verilerin hiçbiri takip amacıyla kullanılmaz veya üçüncü taraflarla paylaşılmaz: bu sitede üçüncü taraf analitiği, reklamlar veya harici kaynaklar (yazı tipleri dahil) kullanılmaz. Bu depolama yalnızca talep ettiğiniz özellikler için kesinlikle gerekli olduğundan onay bildirimi gerekmez (§ 25(2) no. 2 TDDDG).',

    hostingTitle: 'Veri konumu',
    hosting:
      'Bu sayfada açıklanan tüm platform verileri, Avrupa Birliği içinde bulunan bir barındırma sağlayıcısı tarafından işletilen sunucularda saklanır.',

    rightsTitle: 'Haklarınız',
    rights: (mailbox) => (
      <>
        GDPR kapsamında kişisel verilerinize erişme, bunların düzeltilmesini, silinmesini veya işlenmesinin
        kısıtlanmasını talep etme ve meşru menfaate dayalı veri işlemeye itiraz etme hakkına sahipsiniz (GDPR md.
        15-21). Bunun için {mailbox} adresinden bizimle iletişime geçin. Kullanıcı hesabı bulunmadığından, ilgili
        kayıtları bulabilmemiz için lütfen kullandığınız IP adresini ve yaklaşık erişim zamanını ya da lambdanızın
        adresini belirtin. Hukuki sonuç doğuran veya sizi benzer şekilde önemli ölçüde etkileyen otomatik karar
        alma süreçleri uygulamıyoruz (GDPR md. 22).
      </>
    ),
    complaint:
      'Ayrıca yaşadığınız yerdeki veya faaliyet gösterdiğimiz yerdeki bir veri koruma denetim makamına şikâyette bulunma hakkınız da vardır. Bizim bağlı olduğumuz denetim makamı, Baden-Württemberg Eyaleti Veri Koruma ve Bilgi Edinme Özgürlüğü Komiserliği’dir (LfDI Baden-Württemberg).',
  },
  change: 'Site değiştiğinde bu politikayı güncelleriz. Her zaman bu sayfada yer alan güncel sürüm geçerlidir.',
  updated: 'Son güncelleme: 30 Eylül 2026.',
};
