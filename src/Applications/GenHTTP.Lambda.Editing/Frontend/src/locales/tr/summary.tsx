import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'Genel bakış yükleniyor…',
  readDocs: 'Dokümantasyonu oku',
  hint: (since, kept, retention, tier) =>
    `Trafik, sunucu son başladığından beri (${since}) sayılır. ` +
    (kept
      ? `Bu lambda etkin olduğu sürece yayında kalır; ${retention} gün boyunca ziyaret veya değişiklik olmazsa kaldırılır.`
      : `Bu lambda ${tier} katmanında olduğu için etkinlik durumundan bağımsız olarak yayında ve kayıtlı kalır.`),
  onlineFor: (duration, version) => (
    <>
      Sürüm {version}, {duration('bir')} süredir yayında.
    </>
  ),
  offline: 'Yayında değil. İstekleri sunmaya başlamak için bir sürüm yayına alın.',
  nothing: 'Henüz kod kaydedilmedi.',
  requestsToday: 'bugün gelen istek',
  lastHour: (count) => `Son bir saatte ${count} istek`,
  hourly: 'Saatlik istek sayısı (son 24 saat)',
  failed: 'başarısız',
  failedTitle: (failed, rejected) =>
    `Son 24 saatte ${failed} sunucu hatası ve ${rejected} bulunamayan veya reddedilen istek`,
  average: 'ortalama yanıt süresi',
  noneYet: 'henüz yok',
  lastVisit: 'son ziyaret',
  problems: 'Son zamanlarda hata tespit edildi',
  openLog: 'Logları aç',
  latest: 'Son sürüm',
  allVersions: 'Tüm sürümler',
  noDescription: 'Açıklama yok',
  version: (version) => `Sürüm ${version}`,
  notOnline: 'henüz yayında değil',
  wanted: 'İstek',
  noVersions: 'Henüz sürüm yok.',
  inProgress: 'Üzerinde çalışılanlar',
  allFeatures: 'Tüm taslaklar',
  previewOnline: 'Önizleme çalışıyor',
  previewOffline: 'Önizleme yayında değil',
  behind: 'güncel değil',
  storage: 'Depolama',
  versionAllowance: 'Kod ve kaynaklar',
  data: 'Veriler',
};
