import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hubungkan agen Anda',
  title: 'Publikasikan dari agen yang sudah Anda gunakan',
  intro:
    'Hubungkan Claude Code, Codex, Cursor, atau agen apa pun yang mendukung MCP ke instalasi ini. Agen Anda dapat membuat aplikasi, menguji perubahan di draf, men-deploy pembaruan, dan membaca log, sementara setiap aplikasi mendapatkan URL dan database sendiri.',
  stepsTitle: 'Tiga langkah untuk mempublikasikan aplikasi',
  step: (n) => `Langkah ${n}`,
  steps: [
    {
      title: 'Hubungkan sekali saja',
      body: 'Tambahkan alamat server MCP instalasi ini ke agen Anda. Tidak perlu kunci API: setiap aplikasi dilindungi oleh kunci editornya sendiri.',
    },
    {
      title: 'Minta agen membuat atau mempublikasikan',
      body: 'Jelaskan aplikasi baru atau minta agen Anda mempublikasikan proyek yang sudah ada. Agen akan menulis kodenya, memeriksa kompilasi, lalu menjadikannya online.',
    },
    {
      title: 'Simpan link editor',
      body: 'Anda akan menerima URL aplikasi publik dan link editor pribadi. Bagikan URL aplikasi kepada pengguna, dan simpan link editor untuk pembaruan di masa mendatang.',
    },
  ],
  sayLike: 'Lalu coba prompt seperti',
  asks: ['Buatkan buku tamu dengan halaman persetujuan untuk entri baru.', 'Publikasikan aplikasi ini di sini dan kirimkan link-nya kepada saya.'],
  noAgent: 'Belum punya agen sendiri? Gunakan agen pembuat',

  questionsTitle: 'Perlu diketahui',
  questions: (create) => [
    [
      'Agen apa saja yang bisa terhubung?',
      'Agen apa pun yang mendukung server MCP jarak jauh melalui HTTP, termasuk Claude Code, Claude, Codex, Cursor, dan VS Code.',
    ],
    [
      'Bagaimana cara memperbarui aplikasi nanti?',
      'Berikan link editor aplikasi ke agen Anda untuk perubahan berikutnya, atau buka di editor untuk melihat versi, kode, catatan, dan log. Perubahan dapat diuji di draf dengan data uji sebelum dijadikan online.',
    ],
    [
      'Bisakah saya mengerjakan aplikasi dengan Git?',
      'Bisa. Setiap aplikasi adalah repositori Git: lakukan kloning dari editor, push commit ke main untuk membuat versi baru, atau push branch untuk membuat draf dengan pratinjaunya sendiri.',
    ],
    [
      'Di mana kunci API dan kata sandi disimpan?',
      'Tidak pernah di dalam kode. Agen Anda menentukan nama rahasia yang dibutuhkan, lalu Anda memasukkan nilainya di editor. Nilainya disimpan terenkripsi dan tidak pernah bisa dibaca kembali, bahkan oleh agen.',
    ],
    [
      'Bisakah saya menulis aplikasi tanpa agen?',
      <>Bisa. Anda dapat {create('menulis kodenya sendiri')} mulai dari salah satu demo. Setiap aplikasi adalah handler GenHTTP C# yang dikompilasi langsung di server ini.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Buatkan formulir pengajuan cuti beserta halaman persetujuan untuk ketua tim.',
        'Publikasikan aplikasi ini di sini dan kirimkan link-nya kepada saya.',
      ],
    },
  },
};
