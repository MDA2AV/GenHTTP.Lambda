import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Draf memungkinkan Anda menguji perubahan di link pratinjau terpisah dengan data uji sebelum dilihat orang lain. Pengunjung tetap menggunakan aplikasi aktif Anda hingga draf dijadikan online.',
  newFeature: 'Draf baru',
  full: (limit) => `Anda telah mencapai batas ${limit} draf aktif. Jadikan salah satunya online atau buang terlebih dahulu.`,
  emptyTitle: 'Tidak ada draf aktif',
  emptyText:
    'Draf memungkinkan Anda melihat pratinjau perubahan dengan aman sebelum menjadikannya online. Saat agen menyiapkan perubahan untuk Anda tinjau, drafnya akan muncul di sini.',
  start: 'Draf baru',
  askAgentNew: 'Minta perubahan ke agen',
  noChange: 'Belum ada deskripsi perubahan',
  behindTitle: 'Aplikasi Anda berubah sejak draf ini dibuat',
  behind: () => 'tertinggal',
  branchTitle: 'Branch Git untuk draf ini',
  previewOnline: 'pratinjau berjalan',
  previewOutdated: 'pratinjau usang',
  previewOffline: 'pratinjau offline',
  changed: 'diperbarui',
  openPreview: 'Coba',
  openPreviewTitle: 'Buka pratinjau di tab baru',
  count: (open, limit) => `${open} dari ${limit} draf`,
  loading: 'Memuat draf…',
  readFailed: 'Gagal memuat draf ini.',

  newTitle: 'Draf baru',
  newText:
    'Membuat salinan pratinjau terpisah dari aplikasi Anda dengan data uji. Uji dengan bebas di sini tanpa memengaruhi pengunjung.',
  newTextFiles:
    'Perubahan yang belum disimpan akan dimasukkan ke draf ini agar Anda bisa melihat pratinjaunya sebelum menjadikannya online.',
  name: 'Nama',
  namePlaceholder: 'Papan peringkat',
  wanted: 'Apa yang harus dilakukannya?',
  wantedPlaceholder: 'Opsional. Simpan 10 skor tertinggi dan tampilkan setelah setiap permainan.',
  olderBase: (newest) =>
    `Memulai dari versi lama membuat draf ini langsung tertinggal. Perubahan hingga versi ${newest} harus dimasukkan terlebih dahulu sebelum bisa dijadikan online.`,
  create: 'Buat draf',
  createFailed: 'Gagal membuat draf.',
  retry: 'Coba lagi',
  madeNotSaved: (name) =>
    `Draf “${name}” sudah dibuat, tetapi perubahan Anda belum bisa disimpan ke dalamnya. Coba lagi, atau tutup dialog ini lalu buka di bagian Draf.`,
  created: (name) => `Draf “${name}” berhasil dibuat.`,
  cancel: 'Batal',

  featureHint:
    'Salinan pratinjau aplikasi Anda dengan data uji. Pengunjung tidak akan melihat perubahan ini sampai Anda menjadikan draf ini online.',
  askAgent: 'Minta ke agen',
  askCatchUp: 'Minta agen perbarui draf',
  catchUp: 'Perbarui draf ini dengan perubahan online terbaru sambil mempertahankan perubahannya sendiri.',
  editCode: 'Edit kode',
  deployPreview: 'Mulai pratinjau',
  updatePreview: 'Perbarui pratinjau',
  previewDeployed: 'Pratinjau sedang berjalan.',
  previewFailed: 'Gagal memulai pratinjau.',
  previewStopped: 'Pratinjau dihentikan.',
  previewRejected: 'Pratinjau tidak diperbarui',
  previewNotCompiling: 'Kode gagal dikompilasi, jadi pratinjau masih menampilkan versi terakhir yang berhasil dikompilasi.',
  started: 'Dibuat',
  changes: () => 'File yang diubah',
  noChanges: () => 'Belum ada perubahan.',
  editNotes: 'Nama dan catatan',
  what: 'Apa yang diubahnya?',
  whatPlaceholder: 'Menambahkan papan peringkat yang menampilkan 10 skor tertinggi',
  missed: () => 'Perubahan pada aplikasi Anda sejak draf ini dimulai',
  missedNothing: 'Tidak ada perubahan file.',

  behindText: (_base, newest) =>
    `Versi ${newest} disimpan setelah draf ini dimulai. Menjadikan draf ini online sekarang akan menimpa perubahan tersebut, jadi perbarui draf ini terlebih dahulu (agen bisa melakukannya untuk Anda).`,
  moveBase: 'Tandai sudah terbaru',
  close: 'Tutup',
  mergeTitle: (name) => `Jadikan “${name}” online`,
  mergeTitleShort: 'Simpan sebagai versi baru dan jadikan online',
  leaks: (path, files) =>
    `${files} menautkan langsung ke ${path}, yang mengarah ke aplikasi online Anda. Di pratinjau, tautan tersebut akan membaca dan mengubah data asli, bukan data uji. Minta agen menggunakan path relatif (misalnya “api/items”).`,
  mergeButton: 'Jadikan online',
  saveFirst: 'Simpan perubahan Anda terlebih dahulu. Pratinjau dan proses menjadikan online menggunakan file yang tersimpan.',
  mergeAndDeploy: () => 'Jadikan online',
  mergeText: (version) =>
    `Menyimpan draf ini sebagai versi ${version} dan menjadikannya online. Data aplikasi online Anda tidak berubah.`,
  deployTooNote: (active) => `Versi ${active} tetap tersedia di riwayat versi Anda.`,
  deployTooOffline: 'Aplikasi Anda sedang offline; tindakan ini akan menjadikannya online.',
  notCompiling: 'Kode gagal dikompilasi, sehingga tidak dijadikan online. Perbaiki error di draf terlebih dahulu.',
  mergeFailed: 'Gagal menjadikan draf ini online.',
  merged: (version) => `Disimpan sebagai versi ${version}.`,
  mergedOnline: (version) => `Versi ${version} kini online.`,

  notesTitle: 'Nama dan catatan',
  save: 'Simpan',
  saveFailed: 'Gagal menyimpan perubahan.',

  baseTitle: 'Tandai draf sebagai terbaru?',
  baseText: () =>
    'Draf harus memuat semua perubahan dari versi terbaru sebelum dijadikan online. Tandai sebagai terbaru hanya jika Anda atau agen sudah memasukkan perubahan tersebut.',
  moveTo: () => 'Tandai sudah terbaru',
  baseWarning: 'Ini tidak diverifikasi secara otomatis. Jika perubahan terbaru belum ada di draf ini, menjadikannya online akan menimpanya.',

  deleteTitle: (name) => `Hapus “${name}”?`,
  deleteText: 'Kode, pratinjau, dan data ujinya akan dihapus secara permanen. Aplikasi online dan versi tersimpan Anda tidak terpengaruh.',
  keep: 'Pertahankan draf',
  deleteForGood: 'Hapus permanen',
  deleteFailed: 'Gagal membuang draf.',
  deleted: (name) => `Draf “${name}” dibuang.`,

  all: 'Semua draf',
  actions: 'Tindakan draf',
  download: 'Unduh ZIP',
  stopPreview: 'Hentikan pratinjau',
  delete: 'Buang draf',
  viewsLabel: 'Bagian draf',
  views: {
    overview: 'Draf',
    docs: 'Dokumentasi',
    code: 'Kode',
    tests: 'Pengujian',
    data: 'Data uji',
    logs: 'Log',
  },
  missingTitle: 'Draf ini sudah tidak ada',
  missingText: 'Draf ini sudah dijadikan online atau dibuang. Periksa riwayat versi Anda untuk melihat perubahan yang sudah online.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Tahap persetujuan',
      wantedPlaceholder: 'Opsional. Izinkan ketua tim menyetujui setiap pengajuan sebelum diselesaikan.',
      whatPlaceholder: 'Menambahkan tahap persetujuan ketua tim',
    },
  },
};
