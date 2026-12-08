import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Kebijakan privasi',
  binding: (english) => (
    <>Terjemahan ini hanya untuk informasi. Yang berlaku secara hukum adalah {english('versi bahasa Inggris')}.</>
  ),
  intro:
    'Kebijakan ini menjelaskan data yang dikumpulkan situs ini, cara penggunaannya, berapa lama disimpan, dan siapa yang menerimanya. Singkatnya: tidak ada akun pengguna, tidak ada iklan, dan tidak ada pelacakan pihak ketiga. Server mencatat permintaan untuk menjaga layanan tetap berjalan dan mencegah penyalahgunaan, dan prompt yang dikirim ke agen pembuat bawaan diproses oleh Anthropic.',
  sections: {
    whoTitle: 'Pengendali data',
    who: 'Orang yang tercantum di bawah ini mengoperasikan situs ini dan bertanggung jawab atas pemrosesan data pribadi berdasarkan Peraturan Perlindungan Data Umum Uni Eropa (GDPR). Hubungi alamat ini untuk pertanyaan terkait privasi:',

    requestsTitle: 'Log permintaan server',
    requests: [
      'Setiap permintaan ke situs ini dan ke lambda yang di-host dicatat dalam log server: alamat IP asal, header IP penerusan (jika ada), user agent, URL yang diminta, waktu permintaan, dan status respons. Server juga mengidentifikasi negara, kota, dan jaringan alamat IP tersebut menggunakan database lokal tanpa menghubungi layanan eksternal.',
      'Kami menggunakan log ini untuk mendiagnosis kesalahan, mengatasi kelebihan beban, dan menyelidiki laporan penyalahgunaan. Alamat IP juga digunakan di memori untuk menerapkan pembatasan frekuensi permintaan dan build. Pemrosesan data ini diperlukan untuk menjawab permintaan dan mengoperasikan layanan secara aman (Pasal 6 ayat (1) huruf f GDPR).',
      'Administrator dapat melihat log permintaan secara lengkap. Pemilik lambda hanya dapat melihat negara dan browser dari permintaan ke lambdanya, bukan alamat IP pengunjung.',
      'Alamat IP yang digunakan untuk membuat atau mengubah lambda melalui link editornya disimpan bersama lambda tersebut di database selama 30 hari sejak perubahan terakhir dari alamat tersebut. Jika sebuah lambda melanggar ketentuan kami, administrator dapat memblokirnya dan menolak permintaan dari alamat IP tersebut di seluruh situs selama dua minggu, setelah itu alamat yang diblokir akan dihapus. Alamat jaringan internal server yang digunakan oleh agen pembuat tidak pernah disimpan untuk tujuan ini. Dasar hukumnya adalah kepentingan sah kami untuk menjaga keamanan layanan (Pasal 6 ayat (1) huruf f GDPR).',
    ],
    analyticsTitle: 'Analitik pengunjung opsional untuk pemilik lambda',
    analytics: [
      'Pemilik lambda dapat mengaktifkan analitik untuk aplikasinya. Saat diaktifkan, server mencatat hitungan agregat harian: permintaan, tampilan halaman, path yang diminta, domain perujuk (hanya nama domain, bukan URL lengkap), negara pengunjung, serta kategori perangkat, browser, dan sistem operasi. Hanya hitungan agregat ini yang disimpan di database server selama satu tahun; tidak ada alamat IP atau pengenal pribadi yang disimpan. Pemilik lambda dapat melihatnya di editor, dan administrator dapat mengaksesnya.',
      'Untuk menghitung pengunjung unik per hari, alamat IP dan user agent diubah menjadi hash searah menggunakan salt acak yang dibuat setiap hari untuk tiap lambda. Hash dan salt ini hanya ada di memori dan dihapus setelah satu hari. Tidak ada cookie yang dipasang dan tidak ada data yang disimpan di browser pengunjung. Jika suatu permintaan mengklaim berasal dari crawler Google, Bing, OpenAI, Apple, atau Perplexity, alamat IP-nya diverifikasi di memori terhadap rentang IP yang mereka publikasikan. Server memperbarui daftar publik crawler beserta rentang IP tersebut sekali sehari tanpa mengirimkan data pengunjung ke mana pun. Dasar hukumnya adalah kepentingan sah pemilik untuk memahami cara lambdanya digunakan (Pasal 6 ayat (1) huruf f GDPR).',
    ],

    logsTitle: 'Masa simpan log',
    logs: 'Log server disimpan dalam dua buffer berukuran tetap: di memori server (dikosongkan saat server dimulai ulang) dan di output konsol server (dihapus saat server diperbarui). Saat penuh, entri lama akan ditimpa oleh entri baru, sehingga masa simpannya bergantung pada lalu lintas situs. Log tidak diarsipkan.',

    contentTitle: 'Aplikasi dan konten yang di-host',
    content: (days) =>
      `Sebuah lambda terdiri atas kode, file, pengaturan, dan catatan versinya. Data ini disimpan di server agar aplikasi dapat berjalan dan diedit. Lambda sandbox beserta seluruh versinya dihapus sekitar ${days} hari setelah kunjungan atau perubahan terakhir, atau segera dihapus jika dihapus melalui link editor. Siapa pun yang memiliki link editor dapat melihat dan mengedit lambda tersebut, daftar di Showcase bersifat publik, dan administrator dapat memeriksa lambda bila diperlukan untuk menangani laporan penyalahgunaan atau melindungi platform. Dasar hukumnya adalah penyediaan layanan yang diminta (Pasal 6 ayat (1) huruf b GDPR).`,

    agentTitle: 'Menggunakan agen pembuat bawaan',
    agent: (policy) => (
      <>
        Prompt yang Anda masukkan di halaman build atau di bagian “Ubah” pada editor, beserta file lampiran dan riwayat
        percakapan terbaru untuk aplikasi tersebut, dikirim ke Anthropic PBC di Amerika Serikat yang menyediakan model
        Claude. Untuk menjawab pertanyaan atau menerapkan pembaruan, agen juga dapat membaca kode lambda Anda, catatan
        versi, log (tanpa alamat IP pengunjung), serta, jika relevan dengan permintaan Anda, catatan dan statistik
        pengunjungnya. Agen juga dapat mencari di web melalui layanan pencarian Anthropic atau mengambil halaman web yang
        Anda sebutkan maupun yang ditemukannya dari server kami (sehingga situs eksternal melihat alamat IP server kami,
        bukan alamat IP Anda), lalu mengirimkan konten tersebut ke Anthropic juga. Pemrosesan oleh Anthropic diatur oleh{' '}
        {policy('kebijakan privasi Anthropic')}. Amerika Serikat tidak menyediakan tingkat perlindungan data yang setara
        dengan Uni Eropa. Permintaan Anda ditransfer karena diperlukan untuk memenuhi hal yang Anda minta (Pasal 6 ayat
        (1) huruf b dan Pasal 49 ayat (1) huruf b GDPR), jadi harap jangan menyertakan data pribadi yang sensitif dalam
        prompt Anda.
      </>
    ),
    agentKept:
      'Server menyimpan setiap permintaan ke agen pembuat (termasuk file lampiran, respons, langkah yang diambil, dan file yang dihasilkan) selama 30 hari agar halaman build dan editor dapat menampilkan riwayat serta menjaga konteks. File yang diunggah tetapi tidak pernah dikirim akan dihapus setelah satu jam, dan seluruh data eksekusi ikut terhapus jika aplikasi dihapus. Administrator dapat memeriksa permintaan dan lampiran sebagaimana log server. Prompt juga dicatat secara utuh di log server, sedangkan cuplikan singkat beserta nama host situs web yang dikunjungi tercatat di log layanan build (keduanya berukuran tetap). Agen juga merangkum permintaan Anda dalam catatan versi. Selain itu, halaman build menyimpan daftar aplikasi, link editor, dan riwayat obrolan Anda di penyimpanan lokal browser, yang dapat diakses oleh siapa pun yang menggunakan profil browser tersebut. Jika Anda menghubungkan agen eksternal Anda sendiri (seperti Claude atau Claude Code), prompt Anda dikirim langsung ke penyedia tersebut dan kami hanya menerima kode serta metadata yang dikirimkan agen Anda.',

    lambdasTitle: 'Tanggung jawab atas lambda yang di-host',
    lambdas:
      'Lambda dibuat dan dioperasikan oleh pemiliknya, bukan oleh kami. Apa yang diminta oleh sebuah lambda dari pengunjung dan bagaimana data tersebut digunakan merupakan tanggung jawab pemiliknya serta tidak tercakup dalam kebijakan ini (selain log permintaan server dan analitik agregat opsional yang dijelaskan di atas). Ketentuan kami melarang penggunaan lambda untuk mengumpulkan data pribadi orang lain; harap laporkan aplikasi mana pun yang melakukannya.',

    mailTitle: 'Pertanyaan melalui email',
    mail: 'Jika Anda mengirim email kepada kami untuk melaporkan penyalahgunaan atau mengajukan pertanyaan, kami menggunakan alamat email dan pesan Anda semata-mata untuk membalas dan menindaklanjutinya, lalu menghapusnya setelah tidak lagi diperlukan (Pasal 6 ayat (1) huruf f GDPR).',

    storageTitle: 'Cookie dan penyimpanan browser',
    storage:
      'Situs ini memasang satu cookie fungsional bernama lang yang mengingat bahasa pilihan Anda selama satu tahun. Penyimpanan lokal browser menyimpan preferensi tema, pengaturan antarmuka, daftar aplikasi halaman build Anda (termasuk link editor dan riwayat obrolan), serta (bagi administrator) token admin. Tidak ada data ini yang digunakan untuk pelacakan atau dibagikan kepada pihak ketiga: situs ini tidak menggunakan analitik pihak ketiga, iklan, maupun sumber daya eksternal (termasuk font). Karena penyimpanan ini mutlak diperlukan untuk fitur yang Anda minta, tidak diperlukan banner persetujuan (§ 25 ayat (2) angka 2 TDDDG).',

    hostingTitle: 'Lokasi data',
    hosting:
      'Seluruh data platform yang dijelaskan di halaman ini disimpan di server yang dioperasikan oleh penyedia hosting di dalam Uni Eropa.',

    rightsTitle: 'Hak Anda',
    rights: (mailbox) => (
      <>
        Berdasarkan GDPR, Anda berhak mengakses, memperbaiki, menghapus, atau membatasi pemrosesan data pribadi Anda,
        serta mengajukan keberatan terhadap pemrosesan yang didasarkan pada kepentingan sah (Pasal 15 hingga 21 GDPR).
        Hubungi {mailbox}. Karena tidak ada akun pengguna, harap sertakan alamat IP dan perkiraan waktu akses, atau alamat
        lambda Anda, agar kami dapat menemukan catatan terkait. Kami tidak melakukan pengambilan keputusan otomatis yang
        menimbulkan akibat hukum atau dampak serupa yang signifikan (Pasal 22 GDPR).
      </>
    ),
    complaint:
      'Anda juga berhak mengajukan keluhan kepada otoritas pengawas perlindungan data di tempat Anda tinggal atau di tempat kami beroperasi. Otoritas pengawas kami adalah Komisioner Negara Bagian untuk Perlindungan Data dan Kebebasan Informasi Baden-Württemberg (LfDI Baden-Württemberg).',
  },
  change: 'Kami memperbarui kebijakan ini setiap kali situs mengalami perubahan. Versi terkini di halaman ini selalu berlaku.',
  updated: 'Terakhir diperbarui pada 30 September 2026.',
};
