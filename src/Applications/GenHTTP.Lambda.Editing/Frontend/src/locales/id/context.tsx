import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Dokumentasi',
    titleSimple: 'Tentang aplikasi Anda',
    hint: 'Menjelaskan fungsi aplikasi, target penggunanya, serta keputusan teknis utama. Agen memperbarui dokumentasi ini di setiap perubahan dan menyimpannya per versi agar pemulihan versi tetap akurat.',
    hintSimple: 'Ringkasan sederhana tentang fungsi aplikasi Anda, yang terus diperbarui agen di setiap perubahan.',
    inDraft: 'Dokumentasi untuk draf ini. Dokumentasi ini akan menggantikan dokumentasi aktif Anda saat draf dijadikan online.',
    pages: { product: 'Produk', decisions: 'Keputusan' },
    emptyTitle: 'Belum ada dokumentasi',
    emptyText: (code) => (
      <>
        Agen menyimpan dokumentasi produk di {code('docs/product.md')} dan keputusan teknis di{' '}
        {code('decisions.md')} tepat di samping kode Anda pada setiap versi.
      </>
    ),
    emptySimpleTitle: 'Belum ada deskripsi',
    emptySimple: 'Minta agen merangkum fungsi aplikasi Anda. Agen akan terus memperbarui halaman ini seiring perubahan aplikasi Anda.',
    ask: 'Minta agen menulis dokumentasi',
    describe: 'Minta agen membuat ringkasan',
    writePrompt: 'Tulis dokumentasi untuk aplikasi ini: apa fungsinya, untuk siapa, dan keputusan teknis utama di baliknya.',
    describePrompt: 'Tulis ringkasan sederhana mengenai fungsi aplikasi ini untuk bagian Tentang.',
    decisionsPrompt: 'Dokumentasikan keputusan teknis utama di balik aplikasi ini beserta alasannya.',
    missingProduct: 'Belum ada ringkasan produk',
    missingProductText: 'Menjelaskan fungsi aplikasi, siapa penggunanya, dan fitur utamanya dengan bahasa sederhana.',
    missingDecisions: 'Belum ada keputusan teknis yang dicatat',
    missingDecisionsText: 'Menjelaskan cara aplikasi dibangun, cara penyimpanan datanya, dependensi utama, dan pertimbangan untuk perubahan berikutnya.',
    correctText: 'Agen menulis dan memperbarui ringkasan ini berdasarkan permintaan Anda. Ada yang terlewat atau kurang tepat?',
    correct: 'Minta agen memperbarui',
    correctPrompt: 'Perbarui deskripsi aplikasi: ',
    placeholder: 'Jelaskan mengapa entri disimpan selama satu tahun',
  },
  tests: {
    title: 'Pengujian',
    hint: 'Panduan verifikasi otomatis, skrip, dan data uji yang disimpan bersama setiap versi. Agen terus memperbaruinya dan menjalankannya sebelum menyelesaikan perubahan.',
    inDraft: 'Pengujian untuk draf ini. Jalankan terhadap pratinjau draf sebelum menjadikannya online.',
    pages: { testing: 'Panduan pengujian' },
    emptyTitle: 'Belum ada pengujian',
    emptyText: (code) => (
      <>
        Daftar periksa pengujian dan perintahnya disimpan di {code('tests/README.md')}, berdampingan dengan skrip
        verifikasi dan data uji.
      </>
    ),
    ask: 'Minta agen menulis pengujian',
    writePrompt: 'Tulis pengujian otomatis untuk aplikasi ini, termasuk hal-hal yang harus tetap berfungsi dan skrip pengujian yang dapat dijalankan terhadap pratinjaunya.',
    missing: 'Belum ada panduan pengujian',
    missingText: 'Mendokumentasikan hal-hal yang harus tetap berfungsi, cara memverifikasinya, dan cara menjalankan skrip pengujian.',
    placeholder: 'Pastikan daftar yang penuh menolak entri baru',
  },
  files: 'File',
  noFiles: 'Tidak ada file tambahan.',
  none: 'belum ada',
  missingPill: 'Belum ditulis',
  changedIn: (version) => `Diperbarui di versi ${version}`,
  changedInDraft: 'Diperbarui di draf ini',
  showChanges: 'Tampilkan diff',
  hideChanges: 'Sembunyikan diff',
  noChanges: 'Tidak ada perubahan.',
  edit: 'Edit',
  olderVersion: 'Versi yang sudah disimpan bersifat hanya baca. Edit dokumentasi di versi terbaru atau di draf.',
  writeIt: 'Tulis manual',
  askPage: 'Minta agen menulis',
  editInCode: 'Buka di Kode',
  cancel: 'Batal',
  save: 'Simpan',
  write: 'Tulis',
  preview: 'Pratinjau',
  writeOrPreview: 'Tulis atau pratinjau',
  discard: 'Buang perubahan yang belum disimpan di halaman ini?',
  reading: 'Memuat…',
  readFailed: 'Halaman ini tidak dapat dimuat.',
  saveFailed: 'Perubahan tidak dapat disimpan.',
  savedDraft: 'Disimpan di draf.',
  savedVersion: (version) => `Disimpan sebagai versi ${version}.`,
  savedOnline: (version) => `Disimpan sebagai versi ${version} dan di-deploy.`,
  savedNotOnline: (version) => `Disimpan sebagai versi ${version}, tetapi belum di-deploy.`,
  saveTitle: 'Simpan sebagai versi baru',
  saveText: (newest) =>
    `Versi tidak dapat diubah, jadi menyimpan akan membuat versi baru berdasarkan versi ${newest} dengan hanya halaman ini yang diperbarui.`,
  clash: (version) => `Versi ${version} disimpan setelah Anda mulai mengedit dan juga mengubah halaman ini. Menyimpan akan menimpa perubahan tersebut.`,
  alsoOnline: 'Sekaligus deploy sebagai versi online',
  alsoOnlineNote: 'Hanya dokumentasi yang berubah, jadi perilaku aplikasi tetap sama sambil menjaga versi terbaru tetap online.',
  skeleton: {
    product: '# Nama aplikasi\n\nRingkasan singkat tentang fungsi aplikasi ini.\n\n## Pengguna\n\n## Alur utama\n\n## Fitur utama\n\n## Di luar cakupan\n',
    decisions: '# Keputusan\n\n## Judul keputusan\n\nApa yang diputuskan, alasannya, dan hal yang perlu diperhatikan pada perubahan mendatang.\n',
    testing: '# Pengujian\n\nCara menjalankan pengujian dan URL tujuannya.\n\n## Perilaku yang diharapkan\n\n| Perilaku | Request | Hasil yang diharapkan |\n|---|---|---|\n| | | |\n',
  },
};
