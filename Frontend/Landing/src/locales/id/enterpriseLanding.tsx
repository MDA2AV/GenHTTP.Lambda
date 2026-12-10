import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Aplikasi untuk tim Anda',
  headline: 'Jelaskan alat kerja yang dibutuhkan tim Anda.',
  headlineAccent: 'Agen AI membuat dan menjalankannya di sini.',
  intro:
    'Formulir, kalender pemesanan, atau pelacak tugas tim: jelaskan kebutuhan Anda dengan bahasa sehari-hari. Dalam beberapa menit Anda mendapatkan link untuk dibagikan kepada rekan kerja, dan Anda dapat memperbaruinya nanti dengan cara yang sama tanpa perlu menulis kode.',
  describe: 'Buat aplikasi',
  own: 'Gunakan agen AI Anda sendiri',

  examplesTitle: 'Yang dibuat tim di sini',
  examples: [
    { title: 'Formulir dan persetujuan', text: 'Pengajuan cuti, pembelian, dan formulir masukan dengan alur peninjauan yang jelas.' },
    { title: 'Pemesanan', text: 'Jadwal ruang rapat, meja kerja bersama, dan peralatan agar semua orang tahu mana yang tersedia.' },
    { title: 'Daftar dan pelacak', text: 'Permintaan bantuan, inventaris, dan daftar periksa onboarding dengan penanggung jawab yang jelas.' },
    { title: 'Halaman tim', text: 'Jadwal, buku panduan, dan pengumuman dalam satu link yang bisa dibuka siapa saja di tim.' },
  ],

  stepsTitle: 'Cara kerjanya',
  steps: [
    {
      title: 'Jelaskan kebutuhan Anda',
      text: 'Jelaskan apa yang harus dilakukan aplikasi seperti Anda menceritakannya kepada rekan kerja, atau pilih salah satu ide awal di bawah kotak masukan.',
    },
    {
      title: 'Bagikan link-nya',
      text: 'Dalam beberapa menit aplikasi Anda sudah online di sini. Bagikan link aplikasi kepada tim Anda, dan simpan link editor untuk membuat perubahan nanti.',
    },
    {
      title: 'Perbarui kapan saja',
      text: 'Kembali ke percakapan yang sama untuk menambah fitur, melakukan penyesuaian, atau menanyakan penggunaan dan data yang masuk. Versi sebelumnya tetap tersimpan sehingga Anda selalu bisa kembali ke versi lama.',
    },
  ],

  questionsTitle: 'Perlu diketahui',
  questions: (showcase) => [
    ['Apakah saya perlu bisa membuat kode?', 'Tidak. Jelaskan apa yang harus dilakukan aplikasi Anda dan agen akan menangani semuanya. Anda tidak perlu melihat kode sama sekali.'],
    ['Siapa yang bisa membuka aplikasi saya?', 'Siapa pun yang memiliki link-nya dan punya akses ke situs ini. Bagikan link tersebut kepada rekan kerja yang membutuhkannya.'],
    ['Di mana data yang dikirimkan disimpan?', 'Setiap aplikasi menyimpan catatannya sendiri langsung di instalasi ini yang dikelola oleh organisasi Anda.'],
    [
      'Bagaimana cara menemukan aplikasi saya nanti?',
      'Browser ini menyimpan aplikasi yang Anda buat di bilah samping pada halaman pembuatan. Untuk membuka aplikasi di perangkat lain, gunakan link editor Anda dan simpan baik-baik karena link tersebut tidak dapat dipulihkan.',
    ],
    [
      'Bagaimana jika ada yang tidak berfungsi?',
      'Beri tahu agen apa yang bermasalah di percakapan yang sama. Jika perubahan terbaru menimbulkan kendala, Anda dapat menjadikan versi sebelumnya online kembali dari editor aplikasi.',
    ],
    ['Bisakah saya melihat apa yang dibuat rekan kerja?', <>Lihat aplikasi internal yang dibagikan di {showcase('Showcase')}.</>],
  ],
};
