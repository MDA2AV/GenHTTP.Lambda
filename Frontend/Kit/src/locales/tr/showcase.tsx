import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Vitrin',
  title: 'Burada yapıldı, şu an yayında',
  intro:
    'Oluşturucuları tarafından paylaşılan herkese açık uygulamalar. Her biri şu an yayında olduğundan bir karta tıkladığınızda çalışan uygulamayı açarsınız. En son etkin olan uygulamalar ilk sırada yer alır.',
  counted: (total) => `${total} lambda`,
  failed: 'Vitrin yüklenemedi.',
  loadingMore: 'Daha fazlası yükleniyor…',
  showMore: 'Daha fazla göster',
  nothingTitle: 'Vitrinde henüz bir şey yok',
  nothing: (tab) => (
    <>
      Paylaşmaya değer bir şey mi yaptınız? Uygulamanızın editörünü açın, {tab('Vitrin')} sekmesine gidin ve bir
      başlık, kısa bir açıklama ile bir ekran görüntüsü ekleyin. Yayında olduğu sürece burada görünecektir.
    </>
  ),
  buildOne: 'Uygulama oluşturun',
  yoursTitle: 'Uygulamanızı burada sergilemek ister misiniz?',
  yours: (tab) => (
    <>
      Uygulamanızın editörünü açıp {tab('Vitrin')} sekmesine gidin veya ajanınızdan uygulamanızı listelemesini
      isteyin. Yalnızca editör anahtarına sahip olan kişiler vitrine ekleme yapabilir ve istediğiniz zaman kaydı
      kaldırabilirsiniz.
    </>
  ),
  buildSomething: 'Uygulama oluşturun',
};

export const card: KitMessages['card'] = {
  noPicture: 'Henüz görsel yok',
  title: 'Başlık',
  description: 'Uygulamanın ne yaptığını anlatan kısa açıklama.',
  opens: (title, address) => `${title}: ${address} yeni sekmede açılır`,
};
