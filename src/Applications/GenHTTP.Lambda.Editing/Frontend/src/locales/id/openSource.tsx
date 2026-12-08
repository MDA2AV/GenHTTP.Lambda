import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Memuat…',
  loadFailed: 'Gagal memuat status open source.',
  hint: (tool) => (
    <>
      Memublikasikan kode membuat setiap versi kode lambda ini dapat dibaca, diberi bintang, dan diunduh secara publik
      dengan lisensi pilihan Anda. Data runtime tidak pernah disertakan. Hanya pemegang kunci editor (atau agen yang
      menggunakan {tool}) yang dapat memublikasikan atau menghentikan publikasinya.
    </>
  ),
  hintSimple:
    'Dengan memublikasikannya, siapa pun dapat melihat cara aplikasi Anda dibuat dan menggunakannya kembali sesuai lisensi pilihan Anda. Data aplikasi Anda tetap privat, dan publikasinya dapat dihentikan kapan saja.',
  open: 'Buka halaman kode sumber',
  switch: 'Publikasikan kode sumber',
  publishedNow: (license) => `Dipublikasikan dengan lisensi ${license}. Siapa pun dapat menelusuri dan mengunduh kodenya.`,
  off: 'Privat. Tidak ada yang dapat melihat kodenya sampai Anda memublikasikannya.',
  keptStars: (stars) =>
    stars === 1
      ? '1 bintang Anda tetap tersimpan jika Anda memublikasikannya lagi nanti.'
      : `${stars} bintang Anda tetap tersimpan jika Anda memublikasikannya lagi nanti.`,
  published: 'Dipublikasikan. Kode sumber kini bersifat publik.',
  saved: 'Tersimpan.',
  saveFailed: 'Gagal memublikasikan kode sumber.',
  withdrawn: 'Publikasi dihentikan. Halaman kode sumber publik telah dihapus.',
  withdrawFailed: 'Gagal menghentikan publikasi kode sumber.',
  whatTitle: 'Yang dipublikasikan',
  what: [
    'Kode aplikasi Anda, termasuk semua kondisi sebelumnya',
    'Halaman, gaya tampilan, dan gambar yang disajikan aplikasi',
    'Deskripsi aplikasi dan catatan pengujian',
    'Catatan singkat untuk setiap perubahan',
  ],
  neverTitle: 'Yang tetap privat',
  never: [
    'Catatan, file tersimpan, serta kunci dan kata sandi',
    'Prompt percakapan asli Anda',
    'Statistik pengunjung dan log aktivitas',
    'Link editor Anda',
  ],
  careful:
    'Seluruh kode menjadi publik, termasuk kondisi sebelumnya. Jangan pernah menaruh kata sandi atau kunci API langsung di dalam kode; simpan di bagian kunci dan kata sandi agar tetap privat.',
  licenseLabel: 'Lisensi',
  licenseHint:
    'Menentukan bagaimana orang lain boleh menggunakan kode Anda. MIT adalah pilihan paling umum dan mengizinkan penggunaan ulang selama atribusi tetap dicantumkan.',
  readLicense: 'Baca teks lisensi',
  authorLabel: 'Nama penulis',
  optional: 'opsional',
  authorPlaceholder: (key) => `Para penulis ${key}`,
  authorHint:
    'Nama Anda atau organisasi Anda, ditampilkan di halaman kode sumber dan di file lisensi. Jika dikosongkan, otomatis menggunakan penulis aplikasi ini.',
  publish: 'Publikasikan',
  save: 'Simpan perubahan',
  allSaved: 'Semua perubahan tersimpan.',
  takeDown: 'Hentikan publikasi',
  confirm: 'Hentikan publikasi kode sumber?',
  confirmText:
    'Halaman kode sumber publik dan tautan unduhannya akan segera dihapus. Siapa pun yang sudah mengunduh kode tetap dapat menggunakannya sesuai lisensinya. Bintang yang sudah ada tetap tersimpan jika Anda memublikasikannya lagi nanti.',
  keep: 'Tetap publikasikan',
  stars: (count) => `${count} bintang`,
  sidebar: 'Kode sumber',
};
