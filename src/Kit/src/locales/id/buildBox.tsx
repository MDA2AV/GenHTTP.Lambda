import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Jelaskan aplikasi yang Anda inginkan…',
  password: 'Kata sandi',
  unlimited:
    'Pilihan ini memerlukan kata sandi situs dan berjalan dengan batas waktu serta langkah yang lebih panjang.',
  ideas: [
    'Halaman pendaftaran acara untuk komunitas kami',
    'Daftar bawaan acara makan bersama agar tidak ada yang membawa hidangan sama',
    'Buku tamu untuk pernikahan kami',
    'Polling langsung tempat orang memilih dan melihat hasilnya',
    'Papan peringkat untuk malam kuis mingguan kami',
    'Halaman ulang tahun tempat teman-teman bisa menulis ucapan',
  ],
  ahead: (waiting) =>
    waiting === 1 ? '1 aplikasi sebelum milik Anda. Berikutnya giliran Anda.' : `${waiting} aplikasi sebelum milik Anda.`,
  starting: 'Memulai…',
  online: 'Aplikasi Anda sudah online',
  notOnline: 'Aplikasi Anda sudah dibuat, tetapi belum online.',
  open: 'Buka aplikasi Anda',
  steps: {
    guide: 'Bersiap-siap',
    examples: 'Meninjau contoh',
    create: 'Menyiapkan alamat',
    write: 'Membuat aplikasi Anda',
    improve: 'Menyempurnakan aplikasi Anda',
    check: 'Memeriksa masalah',
    online: 'Menjadikannya online',
    trying: 'Menguji aplikasi',
    looking: 'Meninjau aplikasi Anda',
    forRecords: 'Menyiapkan catatan',
    forKeys: 'Menyiapkan kunci dan kata sandi',
    forFiles: 'Menyiapkan penyimpanan file',
    records: 'Memeriksa catatan',
    keys: 'Memeriksa kunci dan kata sandi yang diperlukan',
    addFile: 'Menambahkan file',
    removeFile: 'Menghapus file',
    files: 'Memeriksa file yang tersimpan',
    services: 'Meminta izin menggunakan layanan lain',
    site: (site) => `Membaca ${site}`,
    search: 'Mencari di web',
    attachment: 'Membaca file lampiran Anda',
    showcase: 'Menambahkan ke Showcase',
    file: 'Membuat file untuk Anda',
  },
  further: 'Link editor Anda',
  keep:
    'Simpan link ini di tempat yang aman. Ini satu-satunya cara untuk mengedit aplikasi Anda dari perangkat lain, dan tidak dapat dipulihkan jika hilang.',
  copyLink: 'Salin link editor',
  lifetime: (offline, removed) =>
    `Aplikasi Anda tetap online selama masih digunakan. Setelah ${offline} hari tanpa kunjungan atau perubahan, aplikasi akan dimatikan, dan setelah ${removed} hari akan dihapus. Anda dapat menjadikannya online kembali di sini atau melalui editor.`,

  failedToStart: 'Gagal memulai pembuatan aplikasi. Silakan coba lagi.',
  noAnswer: 'Agen selesai bekerja tanpa memberikan respons.',
  failed: 'Terjadi kesalahan saat membuat aplikasi Anda.',
  profiles: {
    enterprise: {
      placeholder: 'Jelaskan alat yang dibutuhkan tim Anda…',
      ideas: [
        'Formulir pengajuan cuti dengan persetujuan pimpinan tim',
        'Kalender pemesanan ruang rapat kami',
        'Daftar periksa orientasi untuk anggota tim baru',
        'Inventaris peralatan untuk melacak pemegang tiap barang',
        'Pelacak permintaan dukungan yang masih terbuka beserta penanggung jawabnya',
        'Formulir masukan untuk sesi pelatihan kami',
      ],
    },
  },
};
