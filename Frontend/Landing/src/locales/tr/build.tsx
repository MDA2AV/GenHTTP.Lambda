import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Yapay zekâ ile uygulama oluşturun',
  intro:
    'Oluşturma ajanına neye ihtiyacınız olduğunu anlatın. Ajan uygulamanızı oluşturur, burada yayına alır ve istediğiniz zaman soru sorup değişiklik isteyebilmeniz için listenizde saklar.',
  other: (ship, create) => (
    <>
      İsterseniz {ship('kendi ajanınızı bağlayabilir')} veya {create('kodu kendiniz yazabilirsiniz')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Ekibinizin neye ihtiyacı olduğunu anlatın. Ajan uygulamayı oluşturur, burada yayına alır ve istediğiniz zaman soru sorabilmeniz veya güncelleyebilmeniz için listenizde saklar.',
    },
  },
};
