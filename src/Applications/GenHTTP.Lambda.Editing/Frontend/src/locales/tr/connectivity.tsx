import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Sunucu tarafındaki C# kodunun dış ağ bağlantıları (HTTP istekleri, soketler, SMTP) yapıp yapamayacağını belirler. Lambdalar tek bir sunucuyu paylaştığı için dış bağlantı her lambda için planı üzerinden ya da operatör onayıyla etkinleştirilir.',

  included: (tier) => `${tier} planına dahil`,
  includedText: (tier) => `Dış bağlantılar ${tier} planının bir parçası olarak otomatik olarak etkinleştirilir.`,
  allowed: 'İzin verildi',
  allowedText: (ago) => <>Site operatörü tarafından {ago} onaylandı. Sunucu tarafındaki kod dış hizmetlere bağlanabilir.</>,
  requested: 'Onay bekliyor',
  requestedText: (ago) => (
    <>{ago} istendi. Site operatörü bu isteği onayladığında dış bağlantı kuran kod derlenir.</>
  ),
  declined: 'Reddedildi',
  declinedText: (ago) => <>Site operatörü tarafından {ago} reddedildi. Uygulamanızın neye ihtiyaç duyduğunu daha ayrıntılı açıklayarak yeni bir istek gönderebilirsiniz.</>,
  none: 'İzin verilmedi',
  noneText:
    'Sunucu tarafında dış bağlantılar engellenmiştir; harici API’leri çağıran, soket açan veya e-posta gönderen kod derlenmez. Bu lambdanın dış erişime ihtiyacı varsa aşağıdan istek gönderin.',
  operatorSaid: 'Operatör notu',
  purposeSaid: 'Kullanım amacı',

  connects: 'Kodunuz dış bağlantılar kuruyor, ancak bu lambda için henüz buna izin verilmedi. Onaylanana kadar derleme başarısız olur.',
  connectsWaiting: 'Kodunuz dış bağlantılar kuruyor; operatör isteğinizi onayladığında derlenir.',

  askTitle: 'Dış bağlantı isteği',
  askAgainTitle: 'Yeniden isteyin',
  editTitle: 'İsteği düzenle',
  purpose: 'Hangi hizmetlere bağlanıyor ve neden?',
  purposeHint: 'Harici API’leri veya sunucuları ve lambdanızın bunlarla ne yaptığını yazın. Site operatörü bunu inceler.',
  purposeExample: 'Ana sayfa için hava durumu tahminlerini almak üzere api.open-meteo.com',
  send: 'İsteği gönder',
  save: 'Kaydet',
  cancel: 'Vazgeç',
  edit: 'Amacı düzenle',
  asked: 'İstek gönderildi. Site operatörü inceleyecek.',
  askFailed: 'İstek gönderilemedi.',
  withdraw: 'İsteği geri çek',
  withdrawn: 'İstek geri çekildi.',
  giveUp: 'Dış bağlantıyı iptal et',
  givenUp: 'Dış bağlantı devre dışı bırakıldı.',
  giveUpTitle: 'Dış bağlantı devre dışı bırakılsın mı?',
  giveUpText:
    'Sunucu tarafındaki dış bağlantılar hemen engellenir ve bunlara bağlı özellikler çalışmayı durdurur. Daha sonra yeniden erişim isteyebilirsiniz.',
  keep: 'Etkin kalsın',
  failed: 'Bir şeyler ters gitti.',

  coversTitle: 'Kapsanan API’ler',
  covers: ['HttpClient ve WebRequest', 'Soketler ve WebSocket istemcileri', 'E-posta (SmtpClient)', 'DNS sorguları ve ping', 'Uzaktan XML yükleme'],
  notCovered:
    'Tarayıcı tarafındaki istekler kısıtlanmaz: arayüzünüz herkese açık API’leri doğrudan tarayıcıdan çağırabilir; gelen istekler, webhook’lar ve WebSocket’ler her zaman çalışır. CORS destekleyen herkese açık API’ler için tarayıcı tarafı çağrıları tercih edin.',

  refused: 'Dış bağlantı gerekli',
  refusedText: 'Bu kod harici sunuculara bağlanıyor; bunun için bu lambdada operatör onayı gerekiyor.',
  openConnectivity: 'Dış bağlantı iste',
};
