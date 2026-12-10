import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community sürümü',
  headline: 'Ajanlarınızın uygulama geliştirdiği platform.',
  headlineAccent: 'Açık kaynak, kendi sunucunuzda.',
  intro:
    'Yerleşik oluşturma ajanına bir uygulama anlatın ya da Claude Code, Codex veya Cursor’ı MCP üzerinden bağlayın. Her uygulama, bu sunucuda derlenen ve saniyeler içinde yayına giren bir C# GenHTTP handler’ıdır; kendi veritabanı, gizli değerleri, sürümleri ve Git deposuyla birlikte gelir.',
  describe: 'Uygulama oluşturun',
  connect: 'Ajanınızı bağlayın',
  write: 'Kodu kendiniz yazın',

  featuresTitle: 'Her uygulamayla birlikte gelenler',
  features: [
    { title: 'Özel URL', text: 'Her uygulama bu sunucuda genel anahtarına dayalı kendi URL’sini alır ve üretime taşındığında özel alan adı kullanabilir.' },
    { title: 'Veritabanı', text: 'Şema migrasyonları ve Entity Framework Core desteğine sahip yalıtılmış bir SQLite veya PostgreSQL veritabanı.' },
    { title: 'Çalışma alanı dosyaları', text: 'Uygulamanın oluşturduğu yüklemeler, dışa aktarımlar ve ekler gibi dosyalar için ayrılmış bir dizin.' },
    { title: 'Gizli değerler', text: 'Sunucuda şifrelenerek saklanır. Ajanlar anahtarları adıyla ister, değerleri siz girersiniz ve bir daha asla geri okunamazlar.' },
    { title: 'Taslaklar ve sürümler', text: 'Değişiklikleri yayına almadan önce kopyalanmış test verileriyle bir taslakta deneyin. Önceki sürümler tek tıkla geri dönüş için hazır tutulur.' },
    { title: 'Git erişimi', text: 'Her uygulama bir Git deposudur. Depoyu klonlayın, bir sürüm kaydetmek için main’e push edin (yayına almak için -o deploy ekleyin) veya taslak oluşturmak için bir dal push edin.' },
    { title: 'Analitik', text: 'Etkinleştirildiğinde çerez kullanmadan sunucu tarafında sayfa görüntülemeleri, yönlendiren siteler ve ziyaretçi ülkeleri.' },
    { title: 'Dışa aktarılabilir kod', text: 'Herhangi bir uygulamayı her yerde çalıştırabileceğiniz bağımsız bir .NET projesi olarak indirin veya kaynak kodunu yayımlayın.' },
  ],

  runsTitle: 'Nasıl çalışır',
  runs: [
    { title: 'Tek süreç', text: 'Sunucu, editör, API ve barındırılan uygulamalar tek bir süreçte çalışır ve her şeyi tek bir veri dizininde saklar. İsteğe bağlı oluşturma ajanı da yanında çalışır.' },
    {
      title: 'Yol veya alt alan adı yönlendirmesi',
      text: 'Uygulamalar bu kurulumun adresinde /lambda/ altında ya da bir barındırma alan adı yapılandırıldığında kendi alt alan adlarında çalışır.',
    },
    {
      title: 'Güvenilen kod modeli',
      text: 'Uygulamalar doğrudan sunucu sürecine derlenir. Statik kontroller yaygın güvensiz kalıpları engeller ancak izole bir ortam değildir; bu nedenle yalnızca güvendiğiniz kodu çalıştırın.',
    },
    { title: 'Açık kaynak', text: 'MIT lisansı altında yayımlanmıştır: inceleyin, değiştirin ve istediğiniz yerde çalıştırın.' },
  ],
  repository: 'Kaynağı GitHub’da görüntüleyin',

  aroundTitle: 'Bu kurulumu keşfedin',
  around: {
    demos: { title: 'Bir demodan başlayın', text: 'Kopyalayıp özelleştirebileceğiniz veritabanı API’si, oturum açma akışı, canlı güncellemeler ve bir oyun içeren çalışan şablonlar.' },
    showcase: { title: 'Vitrin', text: 'Sahiplerinin burada öne çıkarmayı seçtiği canlı uygulamalar.' },
    api: { title: 'REST API', text: 'MCP araçlarıyla eşleşen, OpenAPI ile belgelenmiş tam HTTP API’si.' },
    sources: { title: 'Yayımlanan kaynaklar', text: 'Sahiplerinin incelenip indirilmek üzere kaynak kodunu yayımladığı uygulamalar.' },
    admin: { title: 'Yönetim', text: 'Yönetici belirtecinizle uygulamaları, sınırları, engelleri ve sunucu günlüklerini yönetin.' },
    reference: { title: 'Başvuru', text: 'GitHub’da yapılandırma, rotalar ve işletim belgeleri.' },
  },
};
