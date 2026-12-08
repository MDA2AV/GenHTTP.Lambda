import type { SourceMessages } from '../en/source';

/** Teks halaman kode sumber yang dipublikasikan (/source dan setiap proyek di bawahnya) dalam bahasa Indonesia. */
export const source: SourceMessages = {
  shell: {
    section: 'Open Source',
    home: (platform) => `${platform}, beranda`,
  },

  lambda: {
    label: 'Apa itu lambda?',
    text: (platform) =>
      `Aplikasi web yang di-host di ${platform}: jelaskan kebutuhan Anda, agen AI menulisnya dalam C#, dan dalam hitungan menit aplikasi langsung online di URL sendiri dengan riwayat versi lengkap.`,
    build: 'Buat aplikasi Anda',
  },

  catalog: {
    eyebrow: 'Open Source',
    title: 'Jelajahi aplikasi open source',
    intro:
      'Aplikasi yang kode sumbernya dipublikasikan oleh pemiliknya, lengkap dengan riwayat versi, dokumentasi, dan pengujian. Telusuri kodenya secara online atau unduh sebagai proyek .NET mandiri.',
    searchLabel: 'Cari proyek',
    searchPlaceholder: 'Cari berdasarkan nama atau deskripsi',
    orderLabel: 'Urutkan',
    orders: {
      stars: 'Bintang terbanyak',
      updated: 'Baru diperbarui',
      published: 'Baru dipublikasikan',
    },
    counted: (total) => `${total} proyek`,
    failed: 'Tidak dapat memuat proyek.',
    loadingMore: 'Memuat lebih banyak…',
    showMore: 'Tampilkan lebih banyak',
    nothingTitle: 'Belum ada proyek yang dipublikasikan',
    nothing: (tab) => (
      <>
        Membuat sesuatu yang bisa dipelajari orang lain? Buka editor aplikasi Anda, masuk ke {tab('Open source')}, pilih
        lisensi, lalu publikasikan kodenya di sini.
      </>
    ),
    noMatchTitle: 'Tidak ada proyek yang cocok',
    noMatch: (query) => `Tidak ada proyek yang dipublikasikan yang cocok dengan “${query}”.`,
    clear: 'Tampilkan semua proyek',
    yoursTitle: 'Publikasikan proyek Anda',
    yours: (tab) => (
      <>
        Buka editor aplikasi Anda dan masuk ke {tab('Open source')}, atau minta agen Anda untuk memublikasikannya. Hanya
        pemegang kunci editor yang dapat memublikasikannya dengan lisensi pilihan sendiri, dan data aplikasi (catatan,
        file, serta rahasia) tidak pernah disertakan.
      </>
    ),
    build: 'Buat aplikasi',
    online: 'Online',
    offline: 'Offline',
    changed: (ago) => `diperbarui ${ago}`,
    stars: (count) => `${count} bintang`,
  },

  project: {
    loading: 'Memuat kode sumber…',
    failed: 'Tidak dapat memuat kode sumber.',
    missingTitle: 'Tidak ada kode sumber yang dipublikasikan',
    missing: 'Pemiliknya mungkin telah membatalkan publikasinya, atau tidak ada lambda di alamat ini.',
    all: 'Semua proyek',
    by: (name) => `oleh ${name}`,
    versions: (count) => `${count} versi`,
    onlineAt: (address) => <>Online di {address}</>,
    offline: 'Sedang offline',
    openApp: 'Buka aplikasi',
    opens: (address) => `Membuka ${address} di tab baru`,
    published: (ago) => `Dipublikasikan ${ago}`,
    changed: (ago) => `Diperbarui ${ago}`,
    picture: (name) => `Tangkapan layar ${name}`,
    tabsLabel: 'Bagian proyek',
    tabs: {
      code: 'Kode',
      docs: 'Dokumentasi',
      tests: 'Pengujian',
      changes: 'Perubahan',
    },
  },

  versions: {
    label: 'Versi',
    choose: 'Ganti versi',
    newest: 'terbaru',
    online: 'online',
    older: (version, ago, newest) =>
      `Sedang melihat versi ${version}, disimpan ${ago}. Versi terbaru adalah versi ${newest}.`,
    toNewest: 'Lihat versi terbaru',
    noChange: 'Tidak ada catatan perubahan',
  },

  star: {
    star: 'Beri bintang',
    add: 'Beri bintang untuk proyek ini',
    remove: 'Hapus bintang',
    count: (count) => `${count} bintang`,
    failed: 'Tidak dapat memperbarui bintang.',
  },
  clone: {
    button: 'Kode',
    title: 'Kloning dengan Git',
    what: (oldest, newest) =>
      oldest === newest
        ? `Mencakup versi saat ini di main, dengan tag v${newest}.`
        : `Mencakup semua versi di main (tag v${oldest} hingga v${newest}), dan main berada di versi terbaru.`,
    readOnly:
      'Repositori hanya-baca. Untuk mengembangkannya, buat lambda Anda sendiri lalu salin file-file ini (lihat AGENTS.md di repositori dan periksa lisensinya).',
  },

  download: {
    title: (version) => `Unduh versi ${version}`,
    what:
      'Proyek .NET 10 mandiri lengkap dengan Dockerfile, dokumentasi, pengujian, dan lisensi. Data aplikasi (catatan, file tersimpan, dan rahasia) tidak pernah disertakan.',
    zip: 'Unduh ZIP',
    preparing: 'Menyiapkan unduhan…',
    slow: 'Unduhan pertama untuk suatu versi dikemas sesuai permintaan dan mungkin memerlukan beberapa saat.',
    failed: 'Tidak dapat menyiapkan unduhan proyek. Silakan coba lagi.',
    run: 'Jalankan secara lokal',
    local: 'Dengan .NET 10 SDK:',
    container: 'Atau dengan Docker:',
    agent: 'Atau buka foldernya dengan agen coding Anda untuk mengembangkannya sesuai lisensi.',
    copy: 'Salin',
    copied: 'Tersalin',
  },

  tree: {
    label: 'File',
    files: (count) => `${count} file`,
    packing: 'Memuat file versi…',
    packingSlow: 'Saat pertama kali dibuka, versi ini dikemas sesuai permintaan dan mungkin memerlukan beberapa saat untuk proyek yang besar.',
    failed: 'Tidak dapat memuat file untuk versi ini.',
    legend: 'Kategori file',
    kinds: {
      code: 'Kode C# lambda dan file sumber pendukungnya',
      resource: 'Aset yang disajikan dan migrasi: halaman, skrip, gaya, gambar, dan migrasi database',
      docs: 'Ringkasan produk dan keputusan desain',
      tests: 'Dokumentasi dan skrip pengujian',
      platform: 'Shim platform lokal untuk eksekusi mandiri',
      project: 'Titik masuk host, file proyek, Dockerfile, dan lisensi',
    },
    short: {
      code: 'Kode',
      resource: 'Sumber daya',
      docs: 'Dokumen',
      tests: 'Pengujian',
      platform: 'Platform',
      project: 'Proyek',
    },
  },

  file: {
    loading: 'Memuat…',
    failed: 'Tidak dapat memuat file ini.',
    missing: (path) => `${path} tidak ada di versi ini.`,
    binary: 'File biner tidak dapat ditampilkan.',
    tooLarge: 'File ini terlalu besar untuk ditampilkan di sini.',
    download: 'Unduh',
    raw: 'Raw',
    rawTitle: 'Buka file mentah',
    copy: 'Salin',
    copied: 'Tersalin',
    lines: (count) => `${count} baris`,
    plain: 'Penyorotan sintaks dinonaktifkan untuk file berukuran besar.',
    line: (line) => `Baris ${line}`,
  },

  docs: {
    pages: 'Halaman',
    product: 'Ringkasan',
    decisions: 'Keputusan',
    loading: 'Memuat…',
    failed: 'Tidak dapat memuat halaman ini.',
    noneTitle: 'Tidak ada dokumentasi di versi ini',
    none: 'Dokumentasi berada di docs/ dan menjelaskan fungsi aplikasi, target penggunanya, serta keputusan desain utama.',
  },

  tests: {
    files: 'Script dan data',
    noneTitle: 'Tidak ada catatan pengujian di versi ini',
    none: 'Panduan pengujian berada di tests/README.md beserta skrip pengujiannya.',
  },

  changes: {
    title: 'Riwayat versi',
    intro: 'Versi yang sudah disimpan tidak dapat diubah. Setiap entri menjelaskan perubahan pada versi tersebut.',
    agent: 'Dibuat oleh agen',
    online: 'online',
    browse: 'Telusuri kode',
    noChange: 'Tanpa catatan',
  },
};
