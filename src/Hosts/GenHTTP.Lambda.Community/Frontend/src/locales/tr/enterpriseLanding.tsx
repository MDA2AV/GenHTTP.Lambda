import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Ekibiniz için uygulamalar',
  headline: 'Ekibinizin ihtiyaç duyduğu aracı anlatın.',
  headlineAccent: 'Bir yapay zekâ ajanı onu burada oluşturup barındırır.',
  intro:
    'Formlar, rezervasyon takvimleri veya ekip takip listeleri: ihtiyacınız olanı sade bir dille anlatın. Birkaç dakika içinde iş arkadaşlarınızla paylaşabileceğiniz bir link alırsınız; daha sonra da hiç kod yazmadan aynı şekilde güncelleyebilirsiniz.',
  describe: 'Uygulama oluşturun',
  own: 'Kendi yapay zekâ ajanınızı kullanın',

  examplesTitle: 'Ekipler burada neler oluşturuyor',
  examples: [
    { title: 'Formlar ve onaylar', text: 'İzin talepleri, satın alma istekleri ve geri bildirim formları için net inceleme akışları.' },
    { title: 'Rezervasyonlar', text: 'Toplantı odaları, ortak masalar ve ekipman takvimleri; böylece herkes neyin müsait olduğunu görür.' },
    { title: 'Listeler ve takip araçları', text: 'Sorumlularının belli olduğu destek talepleri, envanterler ve işe alıştırma kontrol listeleri.' },
    { title: 'Ekip sayfaları', text: 'Ekipteki herkesin açabileceği tek bir linkte programlar, el kitapları ve duyurular.' },
  ],

  stepsTitle: 'Nasıl çalışır',
  steps: [
    {
      title: 'İhtiyacınızı anlatın',
      text: 'Uygulamanın ne yapması gerektiğini bir iş arkadaşınıza anlatır gibi açıklayın veya metin kutusunun altındaki başlangıç fikirlerinden birini seçin.',
    },
    {
      title: 'Linki paylaşın',
      text: 'Dakikalar içinde uygulamanız burada yayına alınır. Uygulama linkini ekibinizle paylaşın ve daha sonra değişiklik yapmak için editör linkinizi saklayın.',
    },
    {
      title: 'İstediğiniz zaman geliştirin',
      text: 'Yeni özellikler eklemek, düzenlemeler yapmak ya da kullanım ve gönderilen kayıtlar hakkında bilgi almak için aynı sohbete geri dönün. Önceki sürümler kayıtlı kalır, böylece istediğiniz zaman geri dönebilirsiniz.',
    },
  ],

  questionsTitle: 'Bilmekte fayda var',
  questions: (showcase) => [
    ['Kod yazmayı bilmem gerekir mi?', 'Hayır. Uygulamanızın ne yapması gerektiğini anlatın, ajan her şeyi halleder. Koda hiç bakmanız gerekmez.'],
    ['Uygulamamı kimler açabilir?', 'Linke sahip olan ve bu siteye erişebilen herkes. İhtiyacı olan iş arkadaşlarınızla paylaşın.'],
    ['Gönderilen veriler nerede saklanır?', 'Her uygulama kendi kayıtlarını doğrudan kuruluşunuzun yönettiği bu kurulumda saklar.'],
    [
      'Uygulamamı daha sonra nasıl bulurum?',
      'Bu tarayıcı, oluşturduğunuz uygulamaları oluşturma sayfasındaki kenar çubuğunda saklar. Bir uygulamayı başka bir cihazda açmak için editör linkinizi kullanın ve kurtarılamayacağı için bu linki güvenli bir yerde saklayın.',
    ],
    [
      'Ya bir şey çalışmayı durdurursa?',
      'Aynı sohbette ajana neyin ters gittiğini söyleyin. Son bir değişiklik soruna yol açtıysa, uygulamanın editöründen bir önceki sürümü yeniden yayına alabilirsiniz.',
    ],
    ['İş arkadaşlarımın neler oluşturduğunu görebilir miyim?', <>Paylaşılan kurum içi uygulamalara {showcase('vitrinde')} göz atın.</>],
  ],
};
