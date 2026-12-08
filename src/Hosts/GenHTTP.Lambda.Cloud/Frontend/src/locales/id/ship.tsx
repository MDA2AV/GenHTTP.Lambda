import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hosting gratis untuk vibe coding',
  title: 'Dari localhost ke link online',
  intro:
    'Sudah membuat aplikasi dengan Claude Code, Codex, atau Cursor yang baru berjalan secara lokal? Hubungkan agen Anda dan minta untuk memublikasikannya di sini. Dalam beberapa menit, aplikasi Anda langsung online di URL publik lengkap dengan database sendiri dan pembaruan real-time untuk setiap pengunjung.',
  facts: ['Gratis', 'Tanpa daftar', 'Tanpa kartu kredit', 'Tanpa instalasi'],

  stepsTitle: 'Tiga langkah dari localhost ke link publik',
  step: (n) => `Langkah ${n}`,
  steps: [
    {
      title: 'Hubungkan agen Anda sekali saja',
      body: 'Tambahkan alamat server MCP remote kami ke Claude Code, Codex, Cursor, atau agen lain yang kompatibel. Pengaturannya kurang dari semenit dan hanya perlu dilakukan sekali.',
    },
    {
      title: 'Minta dipublikasikan',
      body: 'Minta agen Anda untuk menjadikan aplikasi online di sini. Agen akan menyesuaikan, men-deploy, dan memastikan aplikasi merespons, tanpa repo GitHub, pipeline CI, atau konfigurasi Docker.',
    },
    {
      title: 'Bagikan link-nya',
      body: 'Anda akan mendapatkan URL publik dan link editor privat. Bagikan link publik ke siapa saja, dan simpan link editor untuk memperbarui aplikasi di kemudian hari.',
    },
  ],

  togetherTitle: 'Lebih dari sekadar hosting statis: database dan multiplayer bawaan',
  together:
    'Hosting statis menyajikan salinan terpisah untuk setiap browser, sehingga data di localStorage hanya tersimpan di satu perangkat. Di sini, setiap aplikasi dilengkapi database sendiri dan pembaruan server secara real-time. Setiap aksi langsung terlihat oleh semua orang, dan data tetap tersimpan di setiap kunjungan.',
  sayLike: 'Lalu, di dalam proyek Anda, coba prompt seperti',
  asks: [
    'Publikasikan aplikasi ini di GenHTTP Lambda, lalu kirim link-nya ke saya.',
    'Jadikan skor tertinggi tersimpan bersama agar semua orang melihat papan peringkat live yang sama.',
  ],

  questionsTitle: 'Sebelum men-deploy',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'Apakah benar-benar gratis?',
      <>
        Ya, tanpa pendaftaran, kartu kredit, atau masa uji coba. Aplikasi Anda tetap online selama masih digunakan.
        Setelah {offline} hari tanpa kunjungan atau pembaruan, aplikasi akan dimatikan, dan setelah {removed} hari akan
        dihapus.
      </>,
    ],
    [
      'Bisakah Claude Code, Codex, atau Cursor men-deploy aplikasi saya di sini?',
      'Bisa, termasuk agen lain yang mendukung server MCP remote. Tambahkan alamat MCP sekali saja, lalu minta agen untuk memublikasikannya. Agen Anda akan men-deploy aplikasi, memastikan aplikasi berjalan, lalu memberikan link-nya.',
    ],
    [
      'Mengapa teman saya tidak bisa membuka link localhost saya?',
      'Karena localhost hanya mengarah ke komputer Anda sendiri selama aplikasi dijalankan. Tunnel juga berhenti bekerja begitu laptop Anda ditutup. Dengan memublikasikannya di sini, aplikasi Anda berjalan di server kami sehingga link-nya tetap aktif sepanjang waktu.',
    ],
    [
      'Apakah saya perlu server, backend, atau Supabase?',
      'Tidak. Setiap aplikasi sudah dilengkapi database sendiri, penyimpanan file, dan pembaruan real-time sejak awal, tanpa perlu menyiapkan atau membayar layanan backend tambahan.',
    ],
    [
      'Bisakah saya membuat game multiplayer tanpa menjalankan server sendiri?',
      'Bisa. Karena setiap aplikasi berjalan dengan backend sungguhan di server kami, Anda cukup meminta agen membuat game Anda menjadi multiplayer agar setiap langkah dan skor tersinkronisasi di semua browser yang terbuka.',
    ],
    [
      'Apakah aplikasi saya harus menggunakan framework atau struktur tertentu?',
      'Tidak. Agen Anda akan menangani penyesuaiannya: halaman frontend, style, dan gambar diunggah apa adanya, sementara logika server akan disesuaikan agar berjalan di GenHTTP Lambda.',
    ],
    [
      'Bagaimana cara memperbaruinya nanti?',
      'Simpan link editor yang diberikan saat publikasi. Berikan link tersebut ke agen Anda untuk perubahan berikutnya, atau buka langsung di browser. Setiap pembaruan membuat versi baru di URL yang sama, dan Anda bisa kembali ke versi sebelumnya kapan saja.',
    ],
    [
      'Bisakah saya melakukan push perubahan dengan Git?',
      'Bisa. Setiap aplikasi juga merupakan repositori Git. Salin URL kloning dari editor, lakukan perubahan secara lokal, lalu lakukan push: commit di main akan membuat versi baru, dan push pada branch akan membuat draf dengan URL pratinjau sendiri.',
    ],
    [
      'Di mana API key saya disimpan?',
      'Tidak pernah di dalam kode Anda. Agen Anda menentukan nama kunci yang dibutuhkan, lalu Anda memasukkan nilainya di editor. Nilai tersebut disimpan secara terenkripsi dan tidak pernah bisa dibaca kembali oleh editor maupun agen.',
    ],
    [
      'Bisakah saya mengekspor kode saya nanti?',
      'Bisa, kode tersebut sepenuhnya milik Anda. Unduh proyek mandiri lengkap dengan database-nya dari editor kapan saja, atau kloning seluruh riwayat Git-nya.',
    ],
    [
      'Bisakah saya menjalankannya di server saya sendiri?',
      <>
        Bisa. GenHTTP Lambda bersifat open source, dan edisi Community menjalankan platform yang sama dalam satu
        container Docker di server Anda sendiri. Lihat {selfHosting('Cloud vs. self-hosted')} untuk detailnya.
      </>,
    ],
    [
      'Siapa yang dapat melihat aplikasi saya?',
      <>
        Siapa saja yang memiliki link-nya. Aplikasi Anda tidak ditampilkan secara publik kecuali Anda menambahkannya ke{' '}
        {showcase('Showcase')}.
      </>,
    ],
    [
      'Apakah ada batasan mengenai apa yang boleh saya publikasikan?',
      <>
        Aturan keamanan standar berlaku, seperti larangan phishing, malware, atau konten yang merugikan.{' '}
        {terms('Ketentuan layanan')} kami singkat dan jelas.
      </>,
    ],
  ],
  noAgent: 'Belum punya agen sendiri? Buat langsung di sini',

};
