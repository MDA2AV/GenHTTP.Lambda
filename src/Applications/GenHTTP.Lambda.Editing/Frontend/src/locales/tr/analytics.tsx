import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Doğrudan platform tarafından izlenir; çerez yok, uygulamanızda ek kod yok ve onay penceresi gerekmez.',
  loading: 'Ziyaretçi istatistikleri yükleniyor…',
  loadFailed: 'Ziyaretçi istatistikleri yüklenemedi.',

  offTitle: 'Uygulamanızı kimlerin ziyaret ettiğini görün',
  offText:
    'Analitiği açtığınız andan itibaren günlük ziyaretçileri, popüler sayfaları, yönlendiren siteleri, ülkeleri ve cihazları takip edin.',
  offPrivate: 'Çerez yok ve onay bildirimi gerekmez',
  offAddresses: 'IP adresleri saklanmaz, yalnızca günlük toplamlar tutulur',
  offKept: (days, tier) =>
    days >= 365
      ? '12 aylık tüm geçmiş saklanır ve görüntülenir'
      : tier
        ? `12 ay boyunca saklanır: son ${days} günü veya ${tier} ile tüm yılı görüntüleyin`
        : `12 ay boyunca saklanır, son ${days} gün gösterilir`,
  switchOn: 'Analitiği aç',
  switchedOn: 'Analitik açıldı. İlk ziyaretler birkaç dakika içinde görünür.',
  switchOnFailed: 'Analitik açılamadı.',
  demo: 'Demolar için analitik kaydedilmez. Ziyaretçileri takip etmek için kendi kopyanızı oluşturun.',

  range: 'Zaman aralığı',
  days: (days) => (days >= 365 ? '12 ay' : `${days} gün`),
  premiumRange: (tier) => `${tier} 12 aya kadar erişim sunar`,

  visitors: 'Ziyaretçiler',
  visitorsHint: 'Bir sayfayı açan tekil kişiler, her biri günde bir kez sayılır. Arama motorları ve botlar hariç tutulur.',
  views: 'Sayfa görüntülemeleri',
  viewsHint: 'Bir sayfanın toplam açılma sayısı.',
  bots: 'Botları dahil et',
  botsHint: 'Arama motorlarının, yapay zekâ tarayıcılarının ve otomatik araçların sayfa görüntülemelerini de dahil edin. Tekil ziyaretçiler her zaman yalnızca insanları sayar.',
  withBots: 'botlar dahil',
  hits: 'İstekler',
  hitsHint: 'Sayfalar, görseller ve script’ler dahil uygulamanızın yanıtladığı tüm istekler.',
  versus: (days) => `önceki ${days} güne kıyasla`,
  noChange: 'değişiklik yok',
  inDays: (days) => (days >= 365 ? 'son 12 ayda' : `son ${days} günde`),

  perDay: {
    visitors: 'Günlük ziyaretçiler',
    views: 'Günlük sayfa görüntülemeleri',
    hits: 'Günlük istekler',
  },
  perWeek: {
    visitors: 'Haftalık ziyaretçiler',
    views: 'Haftalık sayfa görüntülemeleri',
    hits: 'Haftalık istekler',
  },
  showValues: 'Tabloyu göster',
  showChart: 'Grafiği göster',
  day: 'Gün',
  week: 'Hafta başlangıcı',

  nobody: 'Bu dönemde hiç ziyaret kaydedilmedi.',
  nobodyYet: 'Analitik açıldığından beri hiç ziyaret kaydedilmedi. Yeni ziyaretler birkaç dakika içinde görünür.',

  pages: 'Sayfalar',
  pagesHint: 'Uygulamanızda en çok ziyaret edilen sayfalar.',
  pagesHintBots: 'En çok ziyaret edilen sayfalar (botlar dahil).',
  requested: 'En çok istenenler',
  requestedHint: 'Uygulamanızda en çok istenen yollar.',
  sources: 'Yönlendirenler',
  sourcesHint: 'Uygulamanıza ziyaretçi gönderen web siteleri. Arama motorları arama sorgularını değil, yalnızca kendi alan adlarını bildirir.',
  direct: 'Doğrudan, yer imi veya uygulama',
  countries: 'Ülkeler',
  countriesHint: 'Ağ kaydına dayalı yaklaşık ülke bilgisi.',
  unknownCountry: 'Bilinmiyor',
  devices: 'Cihazlar',
  device: {
    desktop: 'Masaüstü',
    mobile: 'Telefon',
    tablet: 'Tablet',
    bot: 'Botlar',
    other: 'Diğer',
  },
  browsers: 'Tarayıcılar',
  systems: 'İşletim sistemleri',
  crawlers: 'Arama motorları, yapay zekâ ve botlar',
  crawlersHint: 'Uygulamanızı ziyaret eden otomatik araçlar. Google, Bing, OpenAI, Apple ve Perplexity yalnızca yayımladıkları IP aralıklarıyla doğrulandığında adıyla listelenir.',
  noCrawlers: 'Bu dönemde hiçbir arama motoru, yapay zekâ tarayıcısı veya bot ziyaret etmedi.',
  confirmed: (name) => `${name} tarafından yayımlanan tarayıcı IP aralıklarıyla doğrulandı`,
  crawlerKinds: {
    'search-engine': 'Arama motorları',
    'ai-crawler': 'Yapay zekâ tarayıcıları',
    'social-preview': 'Sohbet ve sosyal medya link önizlemeleri',
    advertising: 'Reklam',
    seo: 'SEO araçları',
    monitoring: 'Çalışma süresi izleme',
    'feed-reader': 'Besleme okuyucular',
    archiver: 'Web arşivleri',
    academic: 'Araştırma tarayıcıları',
    scanner: 'Güvenlik tarayıcıları',
    'browser-automation': 'Otomatik tarayıcılar',
    'http-library': 'Script’ler ve kütüphaneler',
    other: 'Diğer botlar',
    unconfirmed: 'Doğrulanmamış tarayıcı iddiası',
  },
  other: 'Diğer',
  showAll: (count) => `Tümünü göster (${count})`,
  showFewer: 'Daha az göster',
  share: (part, whole) => `${whole} içinden ${part}`,
  none: 'Henüz veri yok.',

  moreKept: (since, tier) => `${since} tarihinden beri kaydediliyor. ${tier} ile 12 aya kadar tüm geçmişe erişebilirsiniz.`,
  premiumAsk: (tier) => `${tier} hakkında sorun`,
  premiumSubject: (tier) => `${tier} katmanı talebi`,
  premiumBody: (address) => `Merhaba,\n\nUygulamam için tüm analitik geçmişini açmak istiyorum: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1 ? 'Sayımlar UTC gününe göre gruplanır ve her dakika güncellenir.' : `Sayımlar UTC gününe göre gruplanır ve her ${minutes} dakikada bir güncellenir.`,
  updated: (time) => `Son güncelleme: ${time}.`,
  since: (date) => `Kayıt başlangıcı: ${date}.`,

  switchOff: 'Analitiği kapat',
  switchOffTitle: 'Analitik kapatılsın mı?',
  switchOffText: 'İzleme hemen durur ve kaydedilen tüm istatistikler kalıcı olarak silinir. Bu işlem geri alınamaz.',
  keep: 'Açık bırak',
  switchOffConfirm: 'Kapat ve sil',
  switchedOff: 'Analitik kapatıldı ve kaydedilen istatistikler silindi.',
  switchOffFailed: 'Analitik kapatılamadı.',
};
