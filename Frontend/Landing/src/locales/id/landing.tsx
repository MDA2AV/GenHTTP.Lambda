import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Edisi Community',
  headline: 'Platform tempat agen Anda membangun aplikasi.',
  headlineAccent: 'Open source, di server Anda sendiri.',
  intro:
    'Jelaskan sebuah aplikasi kepada agen pembuat bawaan, atau hubungkan Claude Code, Codex, atau Cursor lewat MCP. Setiap aplikasi adalah handler GenHTTP C# yang dikompilasi di server ini dan online dalam hitungan detik, lengkap dengan database, rahasia, versi, dan repositori Git sendiri.',
  describe: 'Buat aplikasi',
  connect: 'Hubungkan agen Anda',
  write: 'Tulis kode sendiri',

  featuresTitle: 'Sudah termasuk di setiap aplikasi',
  features: [
    { title: 'URL tersendiri', text: 'Setiap aplikasi mendapatkan URL sendiri di server ini berdasarkan kunci publiknya, dan dapat menggunakan domain kustom setelah dipindahkan ke produksi.' },
    { title: 'Database', text: 'Database SQLite atau PostgreSQL yang terisolasi dengan migrasi skema dan dukungan Entity Framework Core.' },
    { title: 'File workspace', text: 'Direktori khusus untuk file yang dibuat aplikasi, seperti unggahan, ekspor, dan lampiran.' },
    { title: 'Rahasia', text: 'Terenkripsi di server. Agen meminta kunci berdasarkan nama, Anda memasukkan nilainya, dan nilainya tidak pernah dapat dibaca kembali.' },
    { title: 'Draf dan versi', text: 'Uji perubahan di draf dengan salinan data uji sebelum menjadikannya online. Versi sebelumnya tetap tersedia untuk dikembalikan dengan satu klik.' },
    { title: 'Akses Git', text: 'Setiap aplikasi adalah repositori Git. Lakukan kloning, push ke main untuk menyimpan versi (tambahkan -o deploy untuk menjadikannya online), atau push branch untuk membuat draf.' },
    { title: 'Analitik', text: 'Tayangan halaman, perujuk, dan negara pengunjung yang dihitung di sisi server tanpa cookie setelah diaktifkan.' },
    { title: 'Kode yang dapat diekspor', text: 'Unduh aplikasi mana pun sebagai proyek .NET mandiri untuk dijalankan di mana saja, atau publikasikan kode sumbernya.' },
  ],

  runsTitle: 'Cara kerjanya',
  runs: [
    { title: 'Satu proses', text: 'Server, editor, API, dan semua aplikasi berjalan dalam satu proses serta menyimpan semuanya di satu direktori data. Agen pembuat opsional berjalan di sampingnya.' },
    {
      title: 'Routing path atau subdomain',
      text: 'Aplikasi berjalan di bawah /lambda/ pada alamat instalasi ini, atau di subdomain masing-masing jika domain hosting dikonfigurasi.',
    },
    {
      title: 'Model kode tepercaya',
      text: 'Aplikasi dikompilasi langsung ke dalam proses server. Pemeriksaan statis memblokir pola tidak aman yang umum, tetapi ini bukan sandbox, jadi jalankan hanya kode yang Anda percaya.',
    },
    { title: 'Open source', text: 'Dirilis di bawah lisensi MIT: pelajari, ubah, dan jalankan di mana saja.' },
  ],
  repository: 'Lihat kode sumber di GitHub',

  aroundTitle: 'Jelajahi instalasi ini',
  around: {
    demos: { title: 'Mulai dari demo', text: 'Templat siap pakai termasuk API database, alur login, pembaruan langsung, dan game yang dapat Anda salin serta sesuaikan.' },
    showcase: { title: 'Showcase', text: 'Aplikasi aktif yang dipilih pemiliknya untuk ditampilkan di sini.' },
    api: { title: 'REST API', text: 'HTTP API lengkap yang sesuai dengan alat MCP, didokumentasikan dengan OpenAPI.' },
    sources: { title: 'Kode sumber terpublikasi', text: 'Aplikasi yang kode sumbernya dipublikasikan pemiliknya untuk dilihat dan diunduh.' },
    admin: { title: 'Administrasi', text: 'Kelola aplikasi, batasan, pemblokiran, dan log server dengan token admin Anda.' },
    reference: { title: 'Referensi', text: 'Dokumentasi konfigurasi, rute, dan operasional di GitHub.' },
  },
};
