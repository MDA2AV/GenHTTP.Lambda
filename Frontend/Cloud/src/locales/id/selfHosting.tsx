import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Self-hosting',

  eyebrow: 'Open source · cloud atau self-hosted',
  title: 'Pakai di sini,',
  titleAccent: 'atau lakukan self-hosting',
  intro:
    'GenHTTP Lambda adalah pembuat aplikasi AI open source berlisensi MIT. Gunakan platform yang di-host di genhttp.dev, atau jalankan edisi Community di server Anda sendiri sebagai satu container Docker. Keduanya menjalankan aplikasi yang sama persis; Anda cukup memilih di mana aplikasi berada dan siapa yang mengelola servernya.',

  cloud: {
    kicker: 'Cloud',
    name: 'genhttp.dev',
    summary: 'Buka situs ini dan mulai membuat aplikasi. Kami mengurus hosting, pembaruan, dan pemeliharaan server.',
    points: ['Tidak ada yang perlu dipasang atau dipelihara', 'Aplikasi berjalan di alamat genhttp.run', 'Sudah termasuk agen pembuat bawaan'],
    action: 'Buat aplikasi',
  },
  community: {
    kicker: 'Self-hosted',
    name: 'Edisi Community',
    summary: 'Jalankan satu container Docker di server Anda sendiri. Anda mengendalikan hosting, pembaruan, dan batasannya.',
    points: ['Satu container dan satu volume, tanpa server database terpisah', 'Aplikasi berjalan di alamat atau domain Anda sendiri', 'Agen pembuat opsional sebagai container pendamping'],
    action: 'Mulai self-hosting',
  },

  sameTitle: 'Tersedia di kedua edisi',
  sameText: 'Edisi Community memiliki rangkaian fitur lengkap. Setiap aplikasi mendapatkan kemampuan yang sama di kedua edisi:',
  same: [
    'Agen pembuat bawaan',
    'Hubungkan agen Anda sendiri melalui MCP',
    'REST API lengkap',
    'Tampilan editor sederhana dan lengkap',
    'Draf dengan data uji',
    'Riwayat versi dan rollback',
    'Catatan, file, kunci dan kata sandi',
    'Analitik tanpa cookie',
    'Domain kustom',
    'Akses Git dan unduhan proyek',
    'Showcase dan publikasi open source',
  ],

  differTitle: 'Perbedaannya',
  aspect: 'Aspek',
  rows: (offline) => [
    ['Tempat aplikasi berjalan', 'Di server hosting kami', 'Di server Anda, dalam satu container dengan satu volume'],
    ['Cara memulai', 'Buka halaman buat, tanpa perlu akun', 'Jalankan image Docker dan buka URL-nya'],
    ['Pemeliharaan server', 'Dikelola oleh kami', 'Dikelola oleh Anda'],
    ['Biaya', 'Gratis untuk dicoba; produksi tersedia untuk organisasi nirlaba atas permintaan dan untuk perusahaan sesuai kesepakatan', 'Perangkat lunak gratis; Anda hanya membayar server Anda sendiri'],
    ['URL aplikasi', 'Subdomain di genhttp.run', 'Path di bawah URL Anda, atau subdomain di domain Anda sendiri'],
    ['Domain kustom', 'Tersedia untuk aplikasi produksi (domain didaftarkan oleh Anda)', 'Tersedia untuk aplikasi apa pun yang Anda pindahkan ke produksi'],
    ['Aplikasi tidak aktif', `Dimatikan setelah ${offline} hari tanpa kunjungan atau perubahan (kecuali aplikasi produksi)`, 'Diatur oleh Anda'],
    ['Batasan dan aturan', 'Ditetapkan oleh kami sesuai ketentuan layanan', 'Ditetapkan oleh Anda di panel admin'],
    ['Agen pembuat', 'Sudah termasuk dengan kuota permintaan harian', 'Opsional, menggunakan langganan Claude atau API key Anda sendiri'],
    ['Laporan penggunaan', 'Tidak ada', 'Ringkasan anonim harian (versi, lingkungan, pengaturan, dan jumlah agregat, tidak pernah menyertakan isi aplikasi atau data pribadi). Dapat dinonaktifkan.'],
  ],

  moveTitle: 'Berpindah antaredisi',
  move:
    'Aplikasi yang sama dapat berjalan di kedua edisi. Pindahkan aplikasi menggunakan Git dengan membuat aplikasi tujuan lalu melakukan push file ke sana, atau unduh proyek .NET mandiri lengkap dengan database SQLite-nya.',

  pickTitle: 'Pilihan yang paling sesuai',
  pickCloud: {
    title: 'Pilih genhttp.dev untuk',
    points: [
      'Menjadikan aplikasi online dengan cepat tanpa mengelola server',
      'Membagikan aplikasi publik ke pengguna di mana saja',
      'Menyerahkan urusan hosting, keamanan, dan pembaruan kepada kami',
    ],
  },
  pickCommunity: {
    title: 'Pilih edisi Community untuk',
    points: [
      'Menyimpan aplikasi dan catatan di infrastruktur Anda sendiri',
      'Membuat alat internal bagi tim atau jaringan privat Anda',
      'Kontrol penuh atas batasan, aturan, dan masa simpan',
    ],
  },

  startTitle: 'Mulai sekarang',
  startCloud: {
    title: 'Di genhttp.dev',
    text: 'Jelaskan aplikasi Anda di halaman buat atau hubungkan agen coding Anda sendiri. Tidak perlu akun.',
  },
  startCommunity: {
    title: 'Di server Anda sendiri',
    text: 'Jalankan container dengan satu perintah, buka alamatnya, lalu hubungkan agen Anda. Detail pengaturan lengkap tersedia di README.',
  },
  connect: 'Hubungkan agen Anda',
  readme: 'Baca README',
  dockerHub: 'Lihat di Docker Hub',

  sourceTitle: 'Open source',
  source: (github) => (
    <>
      GenHTTP Lambda dirilis dengan lisensi MIT. Kode sumber, isu, dan rilis tersedia di {github('GitHub')}.
    </>
  ),
};
