import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Alan adı ayarları yüklenemedi.',
  reaching: (domain) => `${domain} adresine gelen istekler artık bu lambdaya yönlendiriliyor.`,
  saveFailed: 'Alan adı kaydedilemedi.',
  removed: 'Özel alan adı kaldırıldı. Bu lambda artık varsayılan adresinde yanıt veriyor.',
  removeFailed: 'Alan adı kaldırılamadı.',
  hint:
    'Planınız bu lambdayı özel bir alan adında sunmayı destekliyor. Önce DNS kayıtlarınızı bu sunucuya yönlendirin, ardından alan adını aşağıya girin. Eski barındırma adresine gelen istekler otomatik olarak yönlendirilecektir.',
  loading: 'Yükleniyor…',
  example: 'alan-adiniz.com',
  open: (domain) => `${domain} adresini aç`,
  label: 'Özel alan adı',
  serving: (domain) => <>{domain} üzerinde aktif. Varsayılan adres otomatik olarak buraya yönlendirir.</>,
  none: 'Özel alan adı ayarlanmadı. Bir alt alan adı (shop.example.com) veya kök alan adı (example.com) girin.',
  change: 'Değiştir',
  use: 'Alan adını kaydet',
  remove: 'Kaldır',
  confirm: 'Özel alan adı kaldırılsın mı?',
  keep: 'Alan adını koru',
  confirmText: (domain) => (
    <>
      {domain} adresine gelen istekler hemen bu lambdaya yönlendirilmeyi durdurur ve varsayılan adres yeniden doğrudan
      hizmet vermeye başlar. Sağlayıcınızdaki DNS kayıtlarınız değiştirilmez.
    </>
  ),
  point: 'Alan adınızı bu sunucuya yönlendirin',
  check: 'DNS’i tekrar kontrol et',
  records:
    'Bu DNS kayıtlarını alan adı sağlayıcınızda ekleyin. IPv6’ya ihtiyacınız yoksa AAAA kayıtlarını eklemeyebilirsiniz.',
  www: (www, domain) => (
    <>
      Arama motorlarının tek bir standart URL dizinlemesi için {www} adresine gelen istekler {domain} adresine
      yönlendirilir. www kayıtları isteğe bağlıdır.
    </>
  ),
  noTarget:
    'Bu kurulumda henüz herkese açık bir DNS hedefi yapılandırılmamış. Alan adınızı nereye yönlendireceğinizi site operatörünüze sorun.',
  type: 'Tür',
  name: 'Ad',
  value: 'Değer',
  pointsHere: (domain) => <>{domain} bu sunucuya yönleniyor.</>,
  alsoElsewhere: (addresses) =>
    ` Ayrıca başka bir sunucuya ait olan ${addresses} adresine de çözümleniyor; oraya yönlendirilen ziyaretçiler bu lambdaya ulaşamaz.`,
  elsewhere: (addresses) => `Şu anda bu sunucuyla eşleşmeyen ${addresses} adresine çözümleniyor.`,
  wait: 'DNS değişikliklerinin yayılması biraz zaman alabilir; bu süre en fazla önceki kaydın TTL süresi kadar sürer.',
  cname: 'Bunun yerine CNAME kaydı kullanmak',
  cnameText: (target) => (
    <>
      Bir alt alan adı için CNAME kaydını {target} adresine yönlendirebilirsiniz; böylece sunucu IP değişikliklerini
      otomatik olarak takip eder. Ancak birkaç dezavantajı vardır:
    </>
  ),
  cnameRoot: (example) => (
    <>
      Bir alan adının kökünde ({example}) standart kök kayıtlarının yanında CNAME kayıtlarına izin verilmez. Bazı DNS
      sağlayıcıları alternatif olarak ALIAS, ANAME veya CNAME düzleştirme (flattening) sunar.
    </>
  ),
  cnameAlone: 'CNAME kaydı bulunan bir ana bilgisayar adı, MX (e-posta) veya TXT (doğrulama) gibi başka kayıtları barındıramaz.',
  cnameLookup: 'İstemciler bağlanırken bir ek DNS sorgusu yapar.',
  copy: 'Kopyala',
  copyValue: (value) => `Kopyala: ${value}`,
};
