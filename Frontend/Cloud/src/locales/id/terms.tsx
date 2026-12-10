import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Ketentuan layanan',
  binding: (english) => (
    <>Terjemahan ini hanya untuk informasi. Yang berlaku secara hukum adalah {english('versi bahasa Inggris')}.</>
  ),
  intro:
    'Ini adalah platform gratis untuk membuat dan mencoba aplikasi web di atas infrastruktur bersama. Agar layanan tetap terbuka dan andal, semua pengguna perlu mematuhi beberapa aturan sederhana.',
  sections: {
    forbiddenTitle: 'Penggunaan yang dilarang',
    forbidden: [
      'Jangan meng-host malware, halaman phishing, atau crypto miner. Jangan menjalankan apa pun yang menyerang, memindai, membanjiri, atau mengganggu sistem lain, melecehkan orang lain, atau menggunakan kode, teks, gambar, maupun merek dagang yang tidak berhak Anda publikasikan.',
      'Jangan gunakan lambda untuk mengumpulkan, menyimpan, atau meneruskan data pribadi orang lain. Link publik tidak bersifat privat, dan platform ini tidak dirancang untuk melindungi data pribadi.',
    ],
    actionTitle: 'Penegakan aturan',
    action:
      'Kami dapat mematikan atau menghapus lambda mana pun kapan saja tanpa pemberitahuan atau penjelasan sebelumnya. Dalam praktiknya, hal ini dilakukan jika suatu aplikasi melanggar aturan ini, mengancam stabilitas infrastruktur bersama, atau menerima laporan penyalahgunaan yang terverifikasi. Kami juga dapat memblokir lambda sehingga tetap offline dan hanya-baca, serta memblokir alamat IP yang digunakan untuk mengubahnya di seluruh situs selama dua minggu.',
    lastingTitle: 'Masa simpan dan ketersediaan',
    lasting: (hours, days) =>
      `Deployment tetap aktif selama sekitar ${hours} jam tanpa kunjungan, dan lambda yang tidak digunakan beserta seluruh versinya akan dihapus sekitar ${days} hari setelah kunjungan atau perubahan terakhir. Menyimpan atau men-deploy akan mengatur ulang hitung mundur ini. Platform ini bukan layanan backup, jadi selalu simpan salinan kode penting Anda sendiri.`,
    keyTitle: 'Link editor Anda adalah kunci akses Anda',
    key: 'Siapa pun yang memiliki link editor suatu lambda dapat melihat dan mengubahnya; tidak ada akun atau kata sandi terpisah. Perlakukan link ini seperti kata sandi: jika Anda membagikannya secara publik, siapa saja dapat mengedit aplikasi Anda, dan link yang hilang tidak dapat dipulihkan.',
    warrantyTitle: 'Tanpa jaminan',
    warranty:
      'Layanan ini disediakan apa adanya, tanpa jaminan dalam bentuk apa pun terkait waktu aktif, fungsi, atau penyimpanan data. Layanan ini dapat dimulai ulang, diubah, atau dihentikan kapan saja. Jangan mengandalkannya untuk beban kerja yang kritis atau sensitif.',
    reportTitle: 'Melaporkan penyalahgunaan',
    report: (mailbox, front) => (
      <>
        Jika ada lambda yang di-host di sini melanggar ketentuan ini, silakan kirim email ke {mailbox} beserta alamatnya.
        Lihat {front('halaman utama')} untuk mengetahui detail yang perlu disertakan.
      </>
    ),
  },
  change: 'Kami dapat memperbarui ketentuan ini kapan saja. Versi terbaru yang dipublikasikan di halaman ini adalah versi yang berlaku.',
};
