import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Yayına alınan sürümler aktif olduğu sürece yayında kalır${until ? ` (trafik olmazsa şu an ${until} tarihine kadar)` : ''}. Herhangi bir ziyaret veya yeni bir yayına alma bu süreyi sıfırlar.`,
  takeOffline: 'Yayından kaldır',
  readFailed: 'Yayına alma geçmişi yüklenemedi.',
  reading: 'Yayına alma geçmişi yükleniyor…',
  none: 'Henüz yayına alınmış bir sürüm yok.',
  noDescription: 'Açıklama yok',
  deployed: (when, by) => `${when} tarihinde yayına alındı (${by})`,
  duration: 'Yayında kalma süresi',
  online: 'yayında',
  short: {
    replaced: 'yenisiyle değişti',
    stopped: 'kaldırıldı',
    expired: 'süresi doldu',
    admin: 'operatör tarafından durduruldu',
    ended: 'sona erdi',
  },
  putBack: (version) => `${version}. sürümü geri yükle`,
  timeline: 'Son 7 günde aktif olan sürümler',
  block: (version, from, to) => `Sürüm ${version}, ${from} – ${to ?? 'şimdi'}`,
  weekAgo: '7 gün önce',
  now: 'şimdi',
};
