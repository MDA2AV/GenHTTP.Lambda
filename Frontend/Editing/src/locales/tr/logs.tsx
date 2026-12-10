import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Loglar yüklenemedi.',
  hint: (capturing, memory) =>
    'İsteklerin, konsol çıktılarının ve hataların canlı akışı.' +
    (capturing ? '' : ' Bu kurulumda konsol çıktısı kaydı kapalıdır, bu nedenle yalnızca istekler ve hatalar gösterilir.') +
    (memory ? ' Son birkaç dakika ile saat arasını kapsayan, paylaşılan bir bellek içi döngüsel tamponda tutulur ve sunucu yeniden başlatıldığında temizlenir.' : '') +
    ' Ziyaretçi IP adresleri gizlenir.',
  featureHint: (capturing, memory) =>
    'Bu taslağın önizlemesinden gelen isteklerin, çıktıların ve hataların canlı akışı.' +
    (capturing ? '' : ' Bu kurulumda konsol çıktısı kaydı kapalıdır, bu nedenle yalnızca istekler ve hatalar gösterilir.') +
    ' Canlı uygulamanızın loglarından ayrı tutulur.' +
    (memory ? ' Son birkaç dakika ile saat arasını kapsayacak şekilde bellekte tutulur.' : ''),
  elsewhere:
    'Bu kurulum logları harici bir log servisine iletir, bu nedenle burada görüntülenemez. Hata ayrıntılarına ihtiyacınız varsa uygulamanızı doğrudan test edin veya site operatörüne sorun.',
  nothingPreview: 'Henüz log kaydı yok. İsteklerin burada görünmesi için taslak önizlemesini açın.',
  search: 'Ara',
  searchLabel: 'Loglarda ara',
  resume: 'Canlı güncellemeleri sürdür',
  pause: 'Canlı güncellemeleri duraklat',
  paused: 'Duraklatıldı',
  live: 'Canlı',
  show: 'Filtrele',
  all: 'Tümü',
  requests: 'İstekler',
  output: 'Çıktı',
  problems: 'Hatalar',
  reading: 'Loglar yükleniyor…',
  noProblems: 'Logda yakın zamanda bir hata yok.',
  nothing: 'Henüz log kaydı yok. İsteklerin burada görünmesi için lambdanızın adresini açın.',
  noMatch: 'Eşleşen log kaydı yok.',
  identical: (count) => `${count} aynı satır`,
  at: (domain) => `, ${domain} üzerinden`,
  from: (country) => `, ülke: ${country}`,
};
