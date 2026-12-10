import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Buat lambda',
  whatTitle: 'Pilih titik awal',
  whatText:
    'Mulai dari template siap pakai yang bisa Anda sesuaikan, atau mulai dari lambda kosong.',
  seeIt: 'Demo langsung',
  startFrom: 'Gunakan template',
  starters: {
    'demo-crud': {
      title: 'Daftar & catatan',
      description: 'Aplikasi berbasis database tempat pengunjung dapat menambah, mengedit, dan mencentang item seperti tugas, catatan, atau inventaris.',
    },
    'demo-registration': {
      title: 'Pendaftaran & login pengguna',
      description: 'Pendaftaran akun, login, dan halaman khusus yang hanya dapat dilihat oleh pengguna yang sudah masuk.',
    },
    'demo-game': {
      title: 'Game multiplayer',
      description: 'Game multiplayer real-time di browser dengan status langsung yang dibagikan antar pemain.',
    },
    'demo-files': {
      title: 'Berbagi file & gambar',
      description: 'Unggah gambar atau dokumen ke penyimpanan workspace dan bagikan ke pengunjung.',
    },
    'demo-live': {
      title: 'Pembaruan langsung',
      description: 'Halaman yang diperbarui otomatis secara real-time saat data berubah, seperti jajak pendapat, skor, atau dashboard.',
    },
    empty: {
      title: 'Lambda kosong',
      description: 'Mulai dari proyek kosong dan bangun apa pun yang Anda inginkan dari awal.',
    },
  },

  addressTitle: 'Pilih alamat',
  fromDemo: (title) => (
    <>{title}: lambda Anda dimulai sebagai salinan demo ini yang dapat Anda ubah.</>
  ),
  fromNothing: 'Lambda Anda dimulai dari kosong, siap untuk kode Anda sendiri.',
  pickAgain: 'Pilih template lain',
  publicKey: 'Kunci publik',
  free: (key) => `“${key}” tersedia.`,
  keyHint: 'Minimal 3 karakter menggunakan huruf kecil, angka, dan tanda hubung. Kosongkan untuk membuat kunci otomatis.',
  accept: 'Saya menyetujui ketentuan layanan',
  fullTerms: 'Baca ketentuan layanan selengkapnya',
  back: 'Kembali',
  creating: 'Membuat…',
  submit: 'Buat lambda',
  keepLink: 'Halaman berikutnya menampilkan link editor Anda. Simpan di tempat yang aman karena ini satu-satunya cara untuk masuk kembali.',
  failed: 'Lambda tidak dapat dibuat.',
  termsShort:
    'Lambda berjalan di infrastruktur bersama. Dengan membuatnya, Anda setuju untuk tidak menghosting malware, halaman phishing, crypto miner, atau apa pun yang menyerang, memindai, atau mengganggu sistem lain, serta tidak memublikasikan konten yang tidak berhak Anda gunakan. Siapa pun yang memiliki link editor dapat mengedit lambda Anda, jadi perlakukan seperti kata sandi. Lambda sandbox tetap online selama aktif; aplikasi yang tidak digunakan akan dimatikan setelah satu bulan dan dihapus dua bulan kemudian. Aplikasi yang dihosting dapat dihapus kapan saja.',
};
