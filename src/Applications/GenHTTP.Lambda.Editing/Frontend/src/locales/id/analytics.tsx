import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: 'Dicatat langsung oleh platform tanpa cookie, tanpa kode tambahan di aplikasi Anda, dan tanpa perlu banner persetujuan.',
  loading: 'Memuat statistik pengunjung…',
  loadFailed: 'Tidak dapat memuat statistik pengunjung.',

  offTitle: 'Lihat siapa yang mengunjungi aplikasi Anda',
  offText:
    'Pantau pengunjung harian, halaman populer, situs perujuk, negara, dan perangkat sejak Anda mengaktifkan analitik.',
  offPrivate: 'Tanpa cookie dan tanpa perlu banner persetujuan',
  offAddresses: 'Alamat IP tidak disimpan, hanya total harian',
  offKept: (days, tier) =>
    days >= 365
      ? 'Riwayat penuh 12 bulan disimpan dan dapat dilihat'
      : tier
        ? `Disimpan selama 12 bulan: lihat ${days} hari terakhir, atau satu tahun penuh dengan ${tier}`
        : `Disimpan selama 12 bulan, menampilkan ${days} hari terakhir`,
  switchOn: 'Aktifkan analitik',
  switchedOn: 'Analitik diaktifkan. Kunjungan pertama akan muncul dalam beberapa menit.',
  switchOnFailed: 'Tidak dapat mengaktifkan analitik.',
  demo: 'Analitik tidak dicatat untuk demo. Buat salinan milik Anda sendiri untuk memantau pengunjung.',

  range: 'Rentang waktu',
  days: (days) => (days >= 365 ? '12 bulan' : `${days} hari`),
  premiumRange: (tier) => `${tier} membuka riwayat hingga 12 bulan`,

  visitors: 'Pengunjung',
  visitorsHint: 'Pengunjung unik yang membuka halaman, dihitung sekali per hari. Mesin pencari dan bot tidak disertakan.',
  views: 'Tampilan halaman',
  viewsHint: 'Jumlah total halaman dibuka.',
  bots: 'Sertakan bot',
  botsHint: 'Sertakan tampilan halaman dari mesin pencari, crawler AI, dan alat otomatis. Pengunjung unik selalu hanya menghitung manusia.',
  withBots: 'termasuk bot',
  hits: 'Request',
  hitsHint: 'Semua permintaan yang ditangani aplikasi Anda, termasuk halaman, gambar, dan skrip.',
  versus: (days) => `vs. ${days} hari sebelumnya`,
  noChange: 'tanpa perubahan',
  inDays: (days) => (days >= 365 ? 'dalam 12 bulan terakhir' : `dalam ${days} hari terakhir`),

  perDay: {
    visitors: 'Pengunjung per hari',
    views: 'Tampilan halaman per hari',
    hits: 'Request per hari',
  },
  perWeek: {
    visitors: 'Pengunjung per minggu',
    views: 'Tampilan halaman per minggu',
    hits: 'Request per minggu',
  },
  showValues: 'Tampilkan tabel',
  showChart: 'Tampilkan grafik',
  day: 'Hari',
  week: 'Minggu',

  nobody: 'Tidak ada kunjungan tercatat selama periode ini.',
  nobodyYet: 'Belum ada kunjungan tercatat sejak analitik diaktifkan. Kunjungan baru akan muncul dalam beberapa menit.',

  pages: 'Halaman',
  pagesHint: 'Halaman yang paling sering dikunjungi di aplikasi Anda.',
  pagesHintBots: 'Halaman yang paling sering dikunjungi (termasuk bot).',
  requested: 'Paling sering diminta',
  requestedHint: 'Path yang paling sering diminta dan ditangani aplikasi Anda.',
  sources: 'Perujuk',
  sourcesHint: 'Situs web yang mengarahkan pengunjung ke aplikasi Anda. Mesin pencari hanya melaporkan domainnya, bukan kata kunci pencarian.',
  direct: 'Langsung, bookmark, atau aplikasi',
  countries: 'Negara',
  countriesHint: 'Perkiraan negara berdasarkan registrasi jaringan.',
  unknownCountry: 'Tidak diketahui',
  devices: 'Perangkat',
  device: {
    desktop: 'Desktop',
    mobile: 'Ponsel',
    tablet: 'Tablet',
    bot: 'Bot',
    other: 'Lainnya',
  },
  browsers: 'Browser',
  systems: 'Sistem operasi',
  crawlers: 'Mesin pencari, AI, dan bot',
  crawlersHint: 'Alat otomatis yang mengunjungi aplikasi Anda. Google, Bing, OpenAI, Apple, dan Perplexity hanya ditampilkan namanya jika terverifikasi dengan rentang IP yang mereka publikasikan.',
  noCrawlers: 'Tidak ada mesin pencari, crawler AI, atau bot yang berkunjung selama periode ini.',
  confirmed: (name) => `Terverifikasi dengan rentang IP crawler yang dipublikasikan ${name}`,
  crawlerKinds: {
    'search-engine': 'Mesin pencari',
    'ai-crawler': 'Crawler AI',
    'social-preview': 'Pratinjau link chat dan media sosial',
    advertising: 'Iklan',
    seo: 'Alat SEO',
    monitoring: 'Pemantauan uptime',
    'feed-reader': 'Pembaca feed',
    archiver: 'Arsip web',
    academic: 'Crawler riset',
    scanner: 'Pemindai keamanan',
    'browser-automation': 'Browser otomatis',
    'http-library': 'Skrip dan pustaka',
    other: 'Bot lainnya',
    unconfirmed: 'Klaim crawler belum terverifikasi',
  },
  other: 'Lainnya',
  showAll: (count) => `Tampilkan semua ${count}`,
  showFewer: 'Tampilkan lebih sedikit',
  share: (part, whole) => `${part} dari ${whole}`,
  none: 'Belum ada data.',

  moreKept: (since, tier) => `Mencatat sejak ${since}. ${tier} membuka riwayat penuh hingga 12 bulan.`,
  premiumAsk: (tier) => `Tanya soal ${tier}`,
  premiumSubject: (tier) => `Pertanyaan tentang paket ${tier}`,
  premiumBody: (address) => `Halo,\n\nSaya ingin membuka riwayat analitik penuh untuk aplikasi saya: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1 ? 'Hitungan dikelompokkan per hari UTC dan diperbarui setiap menit.' : `Hitungan dikelompokkan per hari UTC dan diperbarui setiap ${minutes} menit.`,
  updated: (time) => `Terakhir diperbarui pukul ${time}.`,
  since: (date) => `Mencatat sejak ${date}.`,

  switchOff: 'Nonaktifkan analitik',
  switchOffTitle: 'Nonaktifkan analitik?',
  switchOffText: 'Pencatatan akan langsung berhenti dan semua statistik yang tercatat akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.',
  keep: 'Tetap aktifkan',
  switchOffConfirm: 'Nonaktifkan dan hapus',
  switchedOff: 'Analitik dinonaktifkan dan statistik yang tercatat telah dihapus.',
  switchOffFailed: 'Tidak dapat menonaktifkan analitik.',
};
