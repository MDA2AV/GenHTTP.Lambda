import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'İstediğiniz uygulamayı anlatın…',
  password: 'Parola',
  unlimited:
    'Bu seçenek site parolasını gerektirir ve genişletilmiş süre ve adım sınırlarıyla çalışır.',
  ideas: [
    'Kulübümüz için bir etkinlik kayıt sayfası',
    'Kimse aynı yemeği getirmesin diye bir ortak yemek listesi',
    'Düğünümüz için bir anı defteri',
    'İnsanların oy verip sonuçları görebildiği canlı bir anket',
    'Haftalık bilgi yarışması gecemiz için bir skor tablosu',
    'Arkadaşların iyi dileklerini bırakabileceği bir doğum günü sayfası',
  ],
  ahead: (waiting) =>
    waiting === 1 ? 'Önünüzde 1 uygulama var. Sıra sizde.' : `Önünüzde ${waiting} uygulama var.`,
  starting: 'Başlıyor…',
  online: 'Uygulamanız yayında',
  notOnline: 'Uygulamanız oluşturuldu, ancak henüz yayında değil.',
  open: 'Uygulamayı aç',
  steps: {
    guide: 'Hazırlanıyor',
    examples: 'Örnekler inceleniyor',
    create: 'Adres ayarlanıyor',
    write: 'Uygulamanız oluşturuluyor',
    improve: 'Uygulamanız iyileştiriliyor',
    check: 'Sorunlar kontrol ediliyor',
    online: 'Yayına alınıyor',
    trying: 'Test ediliyor',
    looking: 'Uygulamanız inceleniyor',
    forRecords: 'Kayıtlar hazırlanıyor',
    forKeys: 'Anahtarlar ve parolalar hazırlanıyor',
    forFiles: 'Dosya depolama alanı hazırlanıyor',
    records: 'Kayıtlar kontrol ediliyor',
    keys: 'Gerekli anahtarlar ve parolalar kontrol ediliyor',
    addFile: 'Dosya ekleniyor',
    removeFile: 'Dosya kaldırılıyor',
    files: 'Kaydedilen dosyalar kontrol ediliyor',
    services: 'Dış hizmetlere erişim izni isteniyor',
    site: (site) => `${site} okunuyor`,
    search: 'Web’de arama yapılıyor',
    attachment: 'Eklediğiniz dosya okunuyor',
    showcase: 'Vitrine ekleniyor',
    file: 'Sizin için bir dosya oluşturuluyor',
  },
  further: 'Editör linkiniz',
  keep:
    'Bu linki güvenli bir yerde saklayın. Uygulamanızı başka bir cihazdan düzenlemenin tek yolu budur ve kaybolursa kurtarılamaz.',
  copyLink: 'Editör linkini kopyala',
  lifetime: (offline, removed) =>
    `Uygulamanız kullanıldığı sürece yayında kalır. ${offline} gün boyunca ziyaret ya da değişiklik olmazsa yayından kaldırılır, ${removed} gün sonra ise silinir. Buradan ya da editörden yeniden yayına alabilirsiniz.`,

  failedToStart: 'Oluşturma başlatılamadı. Lütfen tekrar deneyin.',
  noAnswer: 'Ajan bir yanıt vermeden işlemi tamamladı.',
  failed: 'Uygulamanız oluşturulurken bir sorun oluştu.',
  profiles: {
    enterprise: {
      placeholder: 'Ekibinizin ihtiyaç duyduğu aracı tarif edin…',
      ideas: [
        'Ekip lideri onaylı izin talep formu',
        'Toplantı odalarımız için rezervasyon takvimi',
        'Yeni ekip üyeleri için işe alıştırma kontrol listesi',
        'Her ekipmanın kimde olduğunu takip eden envanter',
        'Açık destek talepleri ve sorumluları için takip aracı',
        'Eğitim oturumlarımız için geri bildirim formu',
      ],
    },
  },
};
