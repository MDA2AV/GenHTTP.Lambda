import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Buat aplikasi dengan AI, gratis + hosting',
  title: 'Membuat aplikasi dengan AI dalam hitungan menit.',
  titleAccent: 'Semua hal lainnya sudah tersedia.',
  intro:
    'Jelaskan aplikasi yang Anda inginkan kepada agen AI kami, atau hubungkan Claude Code, Codex, maupun Cursor. Aplikasinya langsung online dalam hitungan menit, dengan hosting gratis dan link yang bisa dibagikan, serta dilengkapi database sendiri, riwayat versi, analitik, dan dukungan domain kustom.',
  build: 'Buat aplikasi',
  ownAgent: 'Pakai agen Anda sendiri',
  free: 'Gratis dicoba, tanpa pendaftaran atau kartu kredit.',
  heroAlt: 'Sebuah klub tenis meminta website pemesanan lapangan, dan agen memastikan bahwa website tersebut sudah online beserta link untuk membukanya dan link editor untuk disimpan',
  example: 'Setiap tangkapan layar di halaman ini menampilkan aplikasi contoh yang sama: situs pemesanan lapangan untuk klub tenis.',
  stats: {
    live: 'Langsung dari instans ini',
    note: 'Semua dihosting di satu server GenHTTP',
    apps: 'Aplikasi yang dihosting',
    appsSub: 'di instans ini',
    requests: 'Permintaan per hari',
    requestsSub: 'trafik harian rata-rata',
    memory: 'Memori terpakai',
    memorySub: 'total RAM proses',
    cpu: 'Penggunaan CPU',
    cpuSub: 'di semua core',
  },

  contents: 'Di halaman ini',

  makeTitle: 'Buat dan perbarui dengan bahasa sehari-hari',
  makeText: 'Jelaskan apa yang Anda inginkan dan minta perubahan kapan pun dibutuhkan. Anda tidak perlu menulis atau membaca kode sama sekali.',

  behindTitle: 'Database, riwayat versi, dan analitik untuk setiap aplikasi',
  behindText:
    'Semua yang Anda butuhkan untuk menjalankan aplikasi sungguhan sudah tersedia dan mudah dikelola, bahkan jika Anda tidak bisa membaca kode.',

  yoursTitle: 'Kendali penuh saat Anda membutuhkannya',
  yoursText: 'Dirancang juga untuk developer, serta siapa saja yang menginginkan kepemilikan penuh atas aplikasinya.',

  features: {
    build: {
      name: 'Buat',
      title: 'Jelaskan dan langsung online',
      text: 'Beri tahu agen kami apa yang Anda butuhkan, atau gunakan Claude Code, Codex, maupun Cursor. Dalam hitungan menit, aplikasi Anda sudah online dengan link sendiri, tanpa perlu menyiapkan server, database, atau akun.',
      points: ['Gunakan agen bawaan kami atau hubungkan agen Anda sendiri lewat MCP', 'Dapatkan link yang bisa dibagikan dalam hitungan menit', 'Gratis untuk mulai, tanpa pendaftaran'],
      alt: 'Halaman pemesanan lapangan yang menampilkan empat lapangan per jam dengan slot yang sudah dipesan diberi label',
    },
    change: {
      name: 'Ubah',
      title: 'Ajukan pertanyaan dan minta pembaruan',
      text: 'Aplikasi Anda tetap tersimpan di daftar pada halaman pembuatan, masing-masing dengan obrolan sendiri. Tanyakan soal pengunjung, kiriman data, atau kendala yang muncul, atau jelaskan apa yang ingin Anda ubah. Anda juga bisa membagikan link editor ke agen Anda sendiri.',
      points: ['Tanyakan soal pengunjung, catatan, dan error', 'Jadikan perubahan online secara otomatis begitu berfungsi, atau tinjau dulu sebagai draf', 'Kode tetap tersembunyi kecuali Anda ingin memeriksanya'],
      alt: 'Halaman pembuatan yang menampilkan pertanyaan tentang pemesanan lapangan mingguan, jawaban agen, dan draf yang siap diuji',
    },
    drafts: {
      name: 'Draf',
      title: 'Pratinjau perubahan sebelum dilihat siapa pun',
      text: 'Pembaruan yang lebih besar dimulai dalam sebuah draf: pratinjau terpisah dari aplikasi Anda yang berjalan dengan salinan catatan Anda. Anda dapat mengujinya dengan bebas tanpa memengaruhi data asli, lalu menjadikannya online dengan satu klik.',
      points: ['Link pratinjau terpisah untuk pengujian dan masukan', 'Data uji yang disalin dari catatan aktif Anda', 'Jadikan online saat sudah siap, atau buang'],
      alt: 'Pratinjau draf halaman pemesanan lapangan yang menampilkan sesi latihan pelatih berwarna ungu menggunakan data uji',
    },
    history: {
      name: 'Riwayat',
      title: 'Setiap perubahan tersimpan, bisa dikembalikan dengan satu klik',
      text: 'Setiap pembaruan membuat versi baru disertai ringkasan jelas mengenai apa yang berubah. Jika terjadi masalah, Anda dapat kembali ke versi sebelumnya dengan satu klik di link yang sama, sementara seluruh catatan Anda tetap utuh.',
      points: ['Ringkasan jelas tentang apa yang diminta dan diubah', 'Kembali ke versi sebelumnya mana pun dengan satu klik', 'Catatan tetap digunakan bersama di semua versi sehingga tidak ada yang hilang'],
      alt: 'Riwayat aplikasi yang menampilkan daftar versi secara berurutan, dengan versi terbaru ditandai online',
    },
    about: {
      name: 'Tentang',
      title: 'Dokumentasi bawaan yang selalu terbaru',
      text: 'Setiap kali diperbarui, agen mencatat fungsi aplikasi Anda, siapa penggunanya, dan alasan cara kerjanya. Anda dapat membacanya dalam bahasa yang mudah dipahami, sehingga pembaruan berikutnya mengacu pada konteks tersebut alih-alih menebak.',
      points: ['Ringkasan fungsi aplikasi dalam bahasa yang mudah dipahami', 'Keputusan desain utama tersimpan untuk perubahan berikutnya', 'Catatan pengujian tersimpan bersama setiap versi'],
      alt: 'Tampilan Tentang yang menjelaskan aplikasi pemesanan lapangan, penggunanya, dan fiturnya dalam bahasa yang mudah dipahami',
    },
    records: {
      name: 'Catatan',
      title: 'Database dan penyimpanan file bawaan',
      text: 'Pemesanan, pendaftaran, dan skor tersimpan di database milik aplikasi Anda sendiri dan tetap aman di setiap pembaruan. Telusuri setiap tabel langsung di editor, berdampingan dengan file yang disimpan aplikasi Anda.',
      points: ['Database khusus untuk setiap aplikasi yang membutuhkannya', 'Telusuri tabel langsung di editor', 'File tersimpan ditampilkan tepat di samping catatan Anda'],
      alt: 'Tampilan Catatan yang menampilkan data pemesanan dan anggota yang tersusun tabel demi tabel',
    },
    keys: {
      name: 'Kunci dan kata sandi',
      title: 'Kunci dan kata sandi tetap pribadi',
      text: 'Saat aplikasi Anda membutuhkan kata sandi atau kunci layanan eksternal, agen memintanya berdasarkan nama. Anda memasukkan nilainya di editor, lalu nilai tersebut dienkripsi dan tidak pernah ditampilkan lagi. Hanya aplikasi Anda yang dapat membacanya.',
      points: ['Agen tidak pernah melihat nilai Anda', 'Disimpan terenkripsi dan tidak pernah ditampilkan lagi', 'Perbarui atau ganti nilai kapan saja'],
      alt: 'Tampilan Kunci dan kata sandi yang menampilkan kata sandi resepsionis yang sudah diatur dengan nilainya disembunyikan',
    },
    analytics: {
      name: 'Analitik',
      title: 'Statistik pengunjung ramah privasi, tanpa cookie',
      text: 'Aktifkan analitik untuk melihat jumlah pengunjung, tampilan halaman, sumber kunjungan, dan jenis perangkat. Semuanya dihitung di server tanpa cookie atau skrip pelacakan.',
      points: ['Pengunjung, tampilan halaman, dan sumber kunjungan', 'Tanpa cookie dan tanpa pelacakan pribadi', 'Nonaktif hingga Anda mengaktifkannya'],
      alt: 'Grafik Analitik yang menampilkan jumlah pengunjung harian selama 30 hari terakhir',
    },
    domain: {
      name: 'Domain',
      title: 'Gunakan domain Anda sendiri',
      text: 'Setiap aplikasi dimulai dengan link yang dihosting. Saat siap berkembang, pindahkan ke domain Anda sendiri dengan tetap mempertahankan aplikasi, editor, dan catatan yang sama. Kunjungan ke link lama dialihkan secara otomatis.',
      points: ['Tersedia bagi organisasi nirlaba atas permintaan dan perusahaan berdasarkan kesepakatan', 'Tetap menggunakan aplikasi, editor, dan catatan yang sama', 'Link lama dialihkan secara otomatis'],
      alt: 'Alamat aplikasi berpindah dari link genhttp.run ke domain kustom klub tenis',
    },
    code: {
      name: 'Kode dan Git',
      title: 'Periksa, kloning, atau ekspor kode Anda kapan saja',
      text: 'Alihkan editor ke tampilan lengkap untuk memeriksa kode, log, dan metrik setiap versi. Kloning repositori dengan Git lalu push pembaruan, atau unduh proyek .NET mandiri yang dapat Anda jalankan di mana saja.',
      points: ['Bandingkan file antarversi', 'Alur kerja Git: commit ke main membuat versi, branch membuat draf', 'Unduh proyek mandiri lengkap dengan database Anda'],
      alt: 'Tampilan lengkap editor yang menampilkan file dan kode sumber aplikasi',
    },
    publish: {
      name: 'Showcase dan source',
      title: 'Tampilkan aplikasi Anda atau bagikan kode sumbernya',
      text: 'Cantumkan aplikasi Anda di Showcase agar orang lain dapat mencobanya, atau publikasikan kode sumbernya dengan lisensi open source agar siapa pun dapat membaca, memberi bintang, dan mengunduhnya. Catatan, file, dan kunci Anda tidak pernah disertakan.',
      points: ['Tampilkan di Showcase dengan tangkapan layar dan ringkasan', 'Publikasikan kode sumber dengan lisensi MIT atau lisensi open source lainnya', 'Catatan, kunci, dan data pengunjung selalu tetap pribadi'],
      alt: 'Tampilan kode sumber terpublikasi dari aplikasi pemesanan lapangan yang menampilkan file, dokumentasi, versi, dan lisensi MIT',
    },
  },

  draftBadge: 'Draf',
  domainOwn: 'Produksi',
  domainSubject: 'Permintaan domain kustom',
  domainAsk: 'Tanya soal domain',
  zoom: 'Perbesar',
  close: 'Tutup',

  closeTitle: 'Gratis untuk dicoba.',
  closeAccent: 'Tanpa perlu mendaftar.',
  closeBuild: 'Buat aplikasi',
  closeShip: 'Publikasikan aplikasi Anda',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda bersifat open source. Gunakan di sini atau {selfHosting('lakukan self-hosting di server Anda sendiri')}. Kodenya tersedia di{' '}
      {github('GitHub')}.
    </>
  ),
};
