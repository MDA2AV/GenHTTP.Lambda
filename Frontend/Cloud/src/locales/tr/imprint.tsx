import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Künye',
  intro:
    'Alman hukuku (§ 5 DDG) uyarınca bu sitenin operatör bilgileri.',
  sections: {
    providerTitle: 'Hizmet sağlayıcı',
    contactTitle: 'İletişim',
    contact: (mail, abuse) => (
      <>
        E-posta: {mail}. Kötüye kullanılan veya zararlı bir lambdayı bildirmek için lütfen {abuse} adresine yazın.
      </>
    ),
    editorialTitle: 'İçerikten sorumlu kişi',
    editorial:
      '§ 18(2) MStV uyarınca bu sitenin sayfalarından sorumlu kişi (kullanıcılar tarafından oluşturulan ve işletilen lambdalar kendi sahiplerinin sorumluluğunda olup bu kapsama dahil değildir):',
    dsaTitle: 'Dijital Hizmetler Yasası kapsamında iletişim noktası',
    dsa: (mail) => (
      <>
        Yetkili makamlar, Avrupa Komisyonu ve bu hizmetin kullanıcıları bize {mail} adresinden Almanca veya İngilizce olarak ulaşabilir (DSA md. 11 ve 12).
      </>
    ),
  },
};
