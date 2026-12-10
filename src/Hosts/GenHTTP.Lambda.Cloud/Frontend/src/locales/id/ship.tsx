import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hosting gratis dengan database untuk vibe coding',
  title: 'Dari localhost ke link publik',
  intro:
    'Sudah membuat aplikasi dengan Claude Code, Codex, atau Cursor yang baru berjalan secara lokal? Hubungkan agen Anda lewat MCP dan minta untuk men-deploy aplikasinya di sini. Dalam beberapa menit, aplikasi Anda langsung online di URL publik, dengan backend gratis: database sendiri dan pembaruan real-time untuk setiap pengunjung.',
  facts: ['Gratis', 'Tanpa daftar', 'Tanpa kartu kredit', 'Tanpa instalasi'],

  stepsTitle: 'Deploy dari Claude Code, Codex, atau Cursor dalam tiga langkah',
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

  togetherTitle: 'Lebih dari sekadar hosting statis: backend gratis dengan database dan multiplayer',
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
        dihapus. Organisasi nirlaba, seperti proyek open source, klub, dan asosiasi, dapat meminta kami untuk menjaga
        aplikasi mereka tetap online secara permanen, bahkan tanpa trafik rutin, dan menjalankannya di domain kustom
        yang mereka bawa dan atur sendiri.
      </>,
    ],
    [
      'Bagaimana cara deploy aplikasi buatan Claude Code, Codex, atau Cursor?',
      'Tambahkan alamat server MCP ke agen Anda sekali saja, lalu minta agen untuk men-deploy aplikasi Anda. Agen akan memublikasikan aplikasinya, memastikan aplikasi berjalan, lalu memberikan link publiknya. Agen lain yang mendukung server MCP remote bekerja dengan cara yang sama.',
    ],
    [
      'Bagaimana cara membagikan aplikasi yang berjalan di localhost?',
      'Localhost sendiri tidak bisa dibagikan: ia hanya mengarah ke komputer Anda sendiri selama aplikasi dijalankan, dan tunnel berhenti bekerja begitu laptop Anda ditutup. Dengan memublikasikannya di sini, aplikasi berjalan di server kami sehingga link publiknya tetap aktif sepanjang waktu.',
    ],
    [
      'Bisakah saya membagikan artifact Claude atau halaman HTML dengan link publik?',
      'Bisa. Tambahkan alamat server MCP ke Claude sebagai konektor kustom, atau ke agen coding Anda, lalu minta agen untuk memublikasikan halamannya di sini. Siapa saja bisa membuka link tanpa akun, dan halaman dapat menyimpan apa yang dikirimkan pengunjung di database-nya sendiri.',
    ],
    [
      'Apakah ada hosting gratis dengan database?',
      'Ada. Setiap aplikasi sudah menyertakan database sendiri, penyimpanan file, dan pembaruan real-time, tanpa perlu menyiapkan atau membayar server, Supabase, Firebase, atau layanan backend lain.',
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
