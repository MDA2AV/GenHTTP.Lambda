import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Lambda oluşturun',
  whatTitle: 'Bir başlangıç noktası seçin',
  whatText:
    'Özelleştirebileceğiniz çalışan bir şablonla başlayın ya da boş bir lambda oluşturun.',
  seeIt: 'Canlı demo',
  startFrom: 'Şablonu kullan',
  starters: {
    'demo-crud': {
      title: 'Listeler ve kayıtlar',
      description: 'Ziyaretçilerin görev, not veya envanter gibi öğeleri ekleyip düzenleyebildiği ve işaretleyebildiği veritabanı destekli bir uygulama.',
    },
    'demo-registration': {
      title: 'Kullanıcı kaydı ve girişi',
      description: 'Hesap kaydı, oturum açma ve yalnızca giriş yapmış kullanıcıların görebildiği korumalı sayfalar.',
    },
    'demo-game': {
      title: 'Çok oyunculu oyun',
      description: 'Oyuncular arasında paylaşılan canlı durumla tarayıcıda gerçek zamanlı çok oyunculu oyun.',
    },
    'demo-files': {
      title: 'Dosya ve görsel paylaşımı',
      description: 'Çalışma alanı depolamasına görsel veya belge yükleyin ve ziyaretçilerle paylaşın.',
    },
    'demo-live': {
      title: 'Canlı güncellemeler',
      description: 'Veriler değiştikçe gerçek zamanlı olarak otomatik güncellenen sayfalar: anketler, skorlar veya panolar.',
    },
    empty: {
      title: 'Boş lambda',
      description: 'Boş bir projeyle başlayın ve istediğiniz her şeyi sıfırdan geliştirin.',
    },
  },

  addressTitle: 'Bir adres seçin',
  fromDemo: (title) => (
    <>{title}: lambdanız bu demonun düzenlenebilir bir kopyası olarak başlar.</>
  ),
  fromNothing: 'Lambdanız kendi kodunuz için hazır, boş bir proje olarak başlar.',
  pickAgain: 'Farklı bir şablon seç',
  publicKey: 'Herkese açık anahtar',
  free: (key) => `“${key}” kullanılabilir.`,
  keyHint: 'Küçük harf, rakam ve tire kullanarak en az 3 karakter girin. Otomatik anahtar için boş bırakın.',
  accept: 'Kullanım koşullarını kabul ediyorum',
  fullTerms: 'Kullanım koşullarının tamamını okuyun',
  back: 'Geri',
  creating: 'Oluşturuluyor…',
  submit: 'Lambda oluştur',
  keepLink: 'Sonraki sayfada editör linkiniz gösterilir. Geri dönmenin tek yolu bu olduğu için güvenli bir yerde saklayın.',
  failed: 'Lambda oluşturulamadı.',
  termsShort:
    'Lambdalar ortak altyapıda çalışır. Bir lambda oluşturarak kötü amaçlı yazılım, oltalama sayfası, kripto madencisi veya başka sistemlere saldıran, onları tarayan ya da kesintiye uğratan hiçbir şey barındırmamayı ve kullanım hakkınız olmayan içerikleri yayınlamamayı kabul edersiniz. Editör linkine sahip olan herkes lambdanızı düzenleyebilir; bu yüzden linki bir parola gibi koruyun. Deneme aşamasındaki lambdalar etkin oldukları sürece yayında kalır; kullanılmayan uygulamalar bir ay sonra yayından kaldırılır ve iki ay sonra silinir. Barındırılan uygulamalar her an kaldırılabilir.',
};
