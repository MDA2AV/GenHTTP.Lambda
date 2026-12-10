import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Kode',
  version: (version) => `versi ${version}`,
  edited: ', diedit',
  loadFailed: 'Tidak dapat memuat versi ini.',
  compiles: 'Berhasil dikompilasi.',
  notYet: 'Belum bisa dikompilasi.',
  checkFailed: 'Tidak dapat memeriksa kode.',
  saved: (version) => `Disimpan sebagai versi ${version}.`,
  featureSaved: 'Tersimpan di draf.',
  featureLoadFailed: 'Tidak dapat memuat draf ini.',
  previewOnline: 'Tersimpan. Pratinjau diperbarui.',
  previewRefused: 'Tersimpan, tetapi kode belum bisa dikompilasi. Pratinjau masih menampilkan versi terakhir yang berhasil dikompilasi; periksa keluaran compiler di bawah.',
  isOnline: (version) => `Versi ${version} kini online.`,
  notOnline: 'Tidak dapat melakukan deploy. Periksa keluaran compiler di bawah.',
  failed: 'Terjadi kesalahan.',
  unchanged: 'Tidak ada perubahan sejak penyimpanan terakhir.',
  demo: 'Demo hanya baca. Buat salinan Anda sendiri dari demo ini untuk melakukan perubahan.',
  hint: (b) => (
    <>
      File di versi ini. {b('Kode')} menyimpan file C# (dikompilasi dari folder mana pun) beserta file pendukung
      seperti dokumentasi, pengujian, atau sumber frontend yang disimpan bersama versi tanpa dikompilasi maupun
      disajikan. {b('Sumber daya')} menyimpan aset yang disajikan dan migrasi (HTML, skrip, stylesheet, gambar, migrasi
      SQL). Menyimpan akan membuat versi baru tanpa memengaruhi yang sedang online; gunakan draf untuk menguji
      perubahan terlebih dahulu. Tekan Ctrl-S untuk menyimpan atau F12 untuk menuju definisi.
    </>
  ),
  hintFeature: (b) => (
    <>
      File di draf ini: {b('Kode')} (file C# yang dikompilasi dari folder mana pun, beserta dokumentasi dan pengujian
      yang disimpan) dan {b('Sumber daya')} (aset yang disajikan dan migrasi). Menyimpan akan memperbarui draf dan
      link pratinjaunya tanpa memengaruhi pengunjung aktif.
    </>
  ),
  inFeature: (name) => `di draf “${name}”`,
  changedElsewhere: 'Draf ini telah diperbarui di tempat lain (misalnya oleh agen) sejak Anda membukanya. Muat ulang versi terbaru sebelum menyimpan agar perubahan tidak tertimpa.',
  readAgain: 'Muat ulang versi tersimpan',
  newer: (version) => `Versi ${version} lebih baru daripada versi yang sedang dibuka.`,
  check: 'Periksa',
  save: 'Simpan',
  deploy: 'Deploy',
  deployPreviewTitle: 'Simpan dan perbarui pratinjau draf',
  binary: (size) => `File biner tidak dapat diedit di sini (${size}).`,
  saveAndDeploy: 'Simpan dan deploy',
  saveVersion: 'Simpan versi baru',
  fromOlder: (version, newest) =>
    `Anda sedang mengedit versi ${version}, padahal versi ${newest} lebih baru. Menyimpan akan membuat versi terbaru tanpa perubahan yang ditambahkan setelah versi ${version}.`,
  featureInstead: (start) => (
    <>
      Ingin menguji terlebih dahulu? {start('Simpan sebagai draf saja')} untuk mendapatkan link pratinjau terpisah
      sebelum menjadikannya online.
    </>
  ),
  cancel: 'Batal',
  what: 'Apa yang berubah? Opsional; ditampilkan di riwayat versi.',
  placeholder: 'Tambahkan formulir kontak',
  goToDefinition: 'Buka definisi',
  versionLabel: 'Versi',
  shown: (version, online, newest) =>
    `Versi ${version}${online ? ', online' : newest ? ', terbaru' : ''}`,
  optionOnline: ' (online)',
  switchUnsaved: 'Anda memiliki perubahan yang belum disimpan. Tetap beralih versi?',
  noVersion: 'Belum ada versi yang tersedia.',
  label: 'File',
  codeGroup: 'Kode',
  codeWhy: 'Tidak disajikan untuk publik. Semua file .cs dikompilasi; file lainnya disimpan bersama versi.',
  resources: 'Sumber daya',
  resourcesPublic: 'Publik: disajikan oleh versi ini melalui Resources.',
  resourcesPrivate: 'Disertakan dalam versi ini, tetapi tidak disajikan secara langsung.',
  noResources: 'Tidak ada sumber daya di versi ini.',
  count: (files) => (files === 1 ? '1 file' : `${files} file`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `Menggunakan ${used} dari batas ${of} untuk versi ini (gabungan kode dan sumber daya).`,
  scope: (database, workspace, secrets) => (
    <>
      Data runtime ({database('database')}, {workspace('workspace')}, dan {secrets('rahasia')}) dipakai bersama oleh
      semua versi.
    </>
  ),
  download: 'Unduh',
  newIn: (group) => `File baru di ${group}`,
  uploadIn: (group) => `Unggah ke ${group}`,
  pick: 'Pilih file untuk melihat atau mengeditnya.',
};
