import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'Gagal memuat log.',
  hint: (capturing, memory) =>
    'Aliran langsung request, output konsol, dan error.' +
    (capturing ? '' : ' Perekaman output konsol dinonaktifkan di instalasi ini, jadi hanya request dan error yang ditampilkan.') +
    (memory ? ' Disimpan di ring buffer memori bersama untuk beberapa menit hingga beberapa jam terakhir, dan dikosongkan saat server di-restart.' : '') +
    ' Alamat IP pengunjung disembunyikan.',
  featureHint: (capturing, memory) =>
    'Aliran langsung permintaan, output, dan error dari pratinjau draf ini.' +
    (capturing ? '' : ' Perekaman output konsol dinonaktifkan di instalasi ini, jadi hanya permintaan dan error yang ditampilkan.') +
    ' Disimpan terpisah dari log aplikasi aktif Anda.' +
    (memory ? ' Disimpan di memori untuk beberapa menit hingga beberapa jam terakhir.' : ''),
  elsewhere:
    'Instalasi ini meneruskan log ke layanan pencatatan eksternal sehingga tidak dapat dilihat di sini. Uji aplikasi Anda secara langsung atau hubungi operator situs jika Anda memerlukan detail error.',
  nothingPreview: 'Belum ada entri log. Buka pratinjau draf untuk melihat permintaan muncul di sini.',
  search: 'Cari',
  searchLabel: 'Cari log',
  resume: 'Lanjutkan pembaruan langsung',
  pause: 'Jeda pembaruan langsung',
  paused: 'Dijeda',
  live: 'Live',
  show: 'Filter',
  all: 'Semua',
  requests: 'Request',
  output: 'Output',
  problems: 'Error',
  reading: 'Memuat log…',
  noProblems: 'Tidak ada error terbaru di log.',
  nothing: 'Belum ada entri log. Buka alamat lambda Anda untuk melihat permintaan muncul di sini.',
  noMatch: 'Tidak ada entri log yang cocok.',
  identical: (count) => `${count} baris identik`,
  at: (domain) => `, di ${domain}`,
  from: (country) => `, dari ${country}`,
};
