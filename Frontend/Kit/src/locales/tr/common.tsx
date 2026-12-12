import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Ana sayfa',
  build: 'Uygulama oluştur',
  ship: 'Yayınla',
  showcase: 'Vitrin',
  admin: 'Yönetim',
  source: 'Kaynak kodu',
  sourceOnGitHub: 'GitHub’da GenHTTP Lambda',
  communityOnDiscord: 'Discord’da GenHTTP Lambda',
  lightMode: 'Açık temaya geç',
  darkMode: 'Koyu temaya geç',
  openMenu: 'Menüyü aç',
  closeMenu: 'Menüyü kapat',
  language: 'Dil',
  terms: 'Kullanım koşulları',
  privacy: 'Gizlilik politikası',
  imprint: 'Künye',
  writeCode: 'Kodu kendiniz yazın',
  contact: 'İletişim',
};

export const common: KitMessages['common'] = {
  loading: 'Yükleniyor…',
  loadingEditor: 'Editör yükleniyor…',
  editorFailed: 'Editör yüklenemedi',
  pageFailed: 'Bu sayfa yüklenemedi',
  editorFailedWhy: 'Bu sekme açıkken site muhtemelen güncellendi.',
  reload: 'Sayfayı yenile',
  backToStart: 'Ana sayfaya dön',
  tryAgain: 'Tekrar dene',
  copy: 'Kopyala',
  copied: 'Kopyalandı',
  copyToClipboard: 'Panoya kopyala',
  openInNewTab: 'Yeni sekmede aç',
  close: 'Kapat',
  operatorCountry: 'Almanya',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Sayfa bulunamadı',
  heading: 'Böyle bir sayfa yok',
  text: 'Link güncel olmayabilir veya işaret ettiği lambda silinmiş olabilir.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Kötüye kullanımı bildir',
  title: 'Bir lambdayı bildirin',
  write: 'Bildirim gönder',
  subject: 'Kötüye kullanım bildirimi',
  intro:
    'Burada herkes uygulama barındırabildiği için zaman zaman kötüye kullanım yaşanabilir. Bu platformdaki bir sayfa kimlik avı yapıyor, saldırı düzenliyor veya telif hakkı ihlalinde bulunuyorsa bize bildirin; yayından kaldıralım.',
  how: (mailbox, strong, path) => (
    <>
      {mailbox} adresine {strong('sayfanın adresini')} (örneğin {path}) ve sorunu kısaca açıklayan bir not gönderin.
      Ekran görüntüsü eklemeniz yardımcı olur. Bildirim göndermek için hesabınızın olması gerekmez.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('Sonrasında ne olur?')} Her bildirimi bizzat inceleriz. Sayfa {terms('kullanım koşullarımızı')} ihlal
      ediyorsa genellikle bir gün içinde yayından kaldırırız. Sayfayı kimin yayınladığını paylaşmayız ve her mesaja
      yanıt veremeyebiliriz; ancak her bildirim mutlaka okunur.
    </>
  ),
  danger:
    'Biri acil tehlike altındaysa veya bir suç işleniyorsa lütfen yerel makamlara da başvurun. Biz yalnızca burada barındırılan sayfaları kaldırabiliriz.',
};
