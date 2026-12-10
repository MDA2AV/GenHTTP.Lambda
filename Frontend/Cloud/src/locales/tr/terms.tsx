import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Kullanım koşulları',
  binding: (english) => (
    <>Bu çeviri yalnızca bilgilendirme amaçlıdır. Hukuken bağlayıcı olan {english('İngilizce metindir')}.</>
  ),
  intro:
    'Bu platform, ortak altyapı üzerinde web uygulamaları oluşturmak ve denemek için sunulan ücretsiz bir hizmettir. Platformu açık ve güvenilir tutabilmemiz için herkesin birkaç temel kurala uyması gerekir.',
  sections: {
    forbiddenTitle: 'Yasaklı kullanımlar',
    forbidden: [
      'Kötü amaçlı yazılım, oltalama sayfaları veya kripto madencileri barındırmayın. Başka sistemlere saldıran, tarayan, aşırı yük bindiren veya işleyişini bozan, kişileri taciz eden ya da yayınlama hakkına sahip olmadığınız kod, metin, görsel veya ticari markaları kullanan hiçbir içerik çalıştırmayın.',
      'Bir lambdayı başka kişilere ait kişisel verileri toplamak, saklamak veya iletmek için kullanmayın. Herkese açık linkler gizli değildir ve bu platform kişisel verileri korumak üzere tasarlanmamıştır.',
    ],
    actionTitle: 'Yaptırımlar',
    action:
      'Herhangi bir lambdayı önceden bildirimde bulunmaksızın ve gerekçe gösterme zorunluluğu olmaksızın istediğimiz zaman yayından kaldırabilir veya silebiliriz. Uygulamada bu işlem; bir uygulama bu kuralları ihlal ettiğinde, ortak altyapının kararlılığını tehdit ettiğinde veya doğrulanan bir kötüye kullanım bildirimi alındığında gerçekleştirilir. Ayrıca bir lambdayı yayından kaldırılmış ve salt okunur durumda kalacak şekilde engelleyebilir, onu değiştirmek için kullanılan IP adreslerinin site genelinde erişimini iki hafta boyunca kısıtlayabiliriz.',
    lastingTitle: 'Saklama süresi ve erişilebilirlik',
    lasting: (hours, days) =>
      `Yayına alınan bir uygulama trafik almadığında yaklaşık ${hours} saat boyunca etkin kalır; kullanılmayan bir lambda ise son ziyaret veya düzenlemeden yaklaşık ${days} gün sonra tüm sürümleriyle birlikte silinir. Kaydetme veya yayına alma işlemleri bu süreyi sıfırlar. Bu platform bir yedekleme hizmeti değildir; bu nedenle önem verdiğiniz kodların kendi kopyasını her zaman saklayın.`,
    keyTitle: 'Editör linkiniz erişim anahtarınızdır',
    key: 'Bir lambdanın editör linkine sahip olan herkes o lambdayı görüntüleyebilir ve değiştirebilir; ayrıca bir hesap veya parola bulunmaz. Bu linke bir parola gibi davranın: herkese açık paylaşırsanız herkes uygulamanızı düzenleyebilir ve kaybolan linkler kurtarılamaz.',
    warrantyTitle: 'Garanti yok',
    warranty:
      'Bu hizmet “olduğu gibi” sunulur; kesintisiz çalışma, işlevsellik veya veri saklama konusunda hiçbir garanti verilmez. Hizmet herhangi bir zamanda yeniden başlatılabilir, değiştirilebilir veya sonlandırılabilir. Kritik veya hassas iş yükleriniz için bu platforma güvenmeyin.',
    reportTitle: 'Kötüye kullanım bildirimi',
    report: (mailbox, front) => (
      <>
        Burada barındırılan bir lambda bu koşulları ihlal ediyorsa, lütfen adresini belirterek {mailbox} adresine e-posta
        gönderin. Hangi bilgilerin eklenmesi gerektiğini {front('ana sayfada')} görebilirsiniz.
      </>
    ),
  },
  change: 'Bu koşulları istediğimiz zaman güncelleyebiliriz. Bu sayfada yayımlanan güncel sürüm geçerlidir.',
};
