import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Mengatur apakah kode C# di sisi server dapat membuat koneksi jaringan keluar (permintaan HTTP, socket, SMTP). Karena lambda berbagi satu host, konektivitas keluar diaktifkan per lambda melalui paketnya atau atas persetujuan operator.',

  included: (tier) => `Termasuk dalam ${tier}`,
  includedText: (tier) => `Koneksi keluar diaktifkan secara otomatis sebagai bagian dari paket ${tier}.`,
  allowed: 'Diizinkan',
  allowedText: (ago) => <>Disetujui oleh operator situs {ago}. Kode di sisi server dapat terhubung ke layanan eksternal.</>,
  requested: 'Menunggu persetujuan',
  requestedText: (ago) => (
    <>Diminta {ago}. Kode yang membuat koneksi keluar akan dapat dikompilasi setelah operator situs menyetujui permintaan ini.</>
  ),
  declined: 'Ditolak',
  declinedText: (ago) => <>Ditolak oleh operator situs {ago}. Anda dapat mengajukan permintaan baru dengan detail lebih lanjut mengenai kebutuhan aplikasi Anda.</>,
  none: 'Tidak diizinkan',
  noneText:
    'Koneksi keluar di sisi server diblokir; kode yang memanggil API eksternal, membuka socket, atau mengirim email tidak akan dapat dikompilasi. Ajukan permintaan di bawah jika lambda ini memerlukan akses keluar.',
  operatorSaid: 'Catatan operator',
  purposeSaid: 'Tujuan yang diminta',

  connects: 'Kode Anda membuat koneksi keluar, yang belum diizinkan untuk lambda ini. Kompilasi akan gagal hingga disetujui.',
  connectsWaiting: 'Kode Anda membuat koneksi keluar dan akan dapat dikompilasi setelah operator menyetujui permintaan Anda.',

  askTitle: 'Minta konektivitas',
  askAgainTitle: 'Minta lagi',
  editTitle: 'Edit permintaan',
  purpose: 'Layanan apa saja yang dihubungi, dan untuk apa?',
  purposeHint: 'Cantumkan API eksternal atau host serta apa yang dilakukan lambda Anda dengannya. Informasi ini akan ditinjau oleh operator situs.',
  purposeExample: 'api.open-meteo.com untuk mengambil prakiraan cuaca di halaman utama',
  send: 'Kirim permintaan',
  save: 'Simpan',
  cancel: 'Batal',
  edit: 'Edit tujuan',
  asked: 'Permintaan terkirim. Operator situs akan meninjaunya.',
  askFailed: 'Tidak dapat mengirim permintaan.',
  withdraw: 'Tarik permintaan',
  withdrawn: 'Permintaan ditarik.',
  giveUp: 'Cabut konektivitas',
  givenUp: 'Konektivitas keluar dinonaktifkan.',
  giveUpTitle: 'Nonaktifkan konektivitas keluar?',
  giveUpText:
    'Koneksi keluar di sisi server akan langsung diblokir, dan fitur yang bergantung padanya akan berhenti berfungsi. Anda dapat meminta akses lagi nanti.',
  keep: 'Tetap aktifkan',
  failed: 'Terjadi kesalahan.',

  coversTitle: 'API yang tercakup',
  covers: ['HttpClient dan WebRequest', 'Socket dan klien WebSocket', 'Email (SmtpClient)', 'Pencarian DNS dan ping', 'Pemuatan XML jarak jauh'],
  notCovered:
    'Permintaan dari sisi browser tidak dibatasi: frontend Anda dapat memanggil API publik langsung dari browser, sementara permintaan masuk, webhook, dan WebSocket tetap selalu berfungsi. Utamakan pemanggilan dari sisi browser untuk API publik yang mendukung CORS.',

  refused: 'Konektivitas keluar diperlukan',
  refusedText: 'Kode ini terhubung ke server eksternal, yang memerlukan persetujuan operator untuk lambda ini.',
  openConnectivity: 'Minta konektivitas',
};
