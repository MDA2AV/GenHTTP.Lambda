import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Buat website dengan AI',
  intro:
    'Jelaskan website atau aplikasi yang Anda inginkan, lalu kami akan membuat dan mengurus hosting-nya untuk Anda. Dalam beberapa menit, Anda akan mendapat link aktif untuk dibagikan, gratis dan tanpa perlu mendaftar.',
  points: [
    {
      title: 'Tanpa coding, cukup diceritakan',
      text: 'Jelaskan fungsi website Anda dengan bahasa sehari-hari. AI kami yang akan membuatnya untuk Anda, tanpa pengaturan teknis apa pun.',
    },
    {
      title: 'Sudah termasuk hosting gratis',
      text: 'Website Anda berjalan di server kami dengan keamanan dan pembaruan yang ditangani secara otomatis. Tidak perlu paket hosting, server, atau domain sendiri.',
    },
    {
      title: 'Online dalam hitungan menit',
      text: 'Bagikan link Anda segera. Website Anda menyimpan apa pun yang dikirim pengunjung, seperti pendaftaran, suara, pesan, dan skor, sehingga semua orang melihat data terbaru yang sama.',
    },
  ],

  questionsTitle: 'Sebelum mulai',
  questions: (offline, removed) => [
    [
      'Apakah AI benar-benar bisa membuat website gratis untuk saya?',
      `Ya. Jelaskan apa yang Anda inginkan, lalu AI kami akan membuatnya, mengurus hosting-nya, dan memberi Anda link aktif. Tidak perlu mendaftar, kartu kredit, atau masa uji coba. Website Anda tetap online selama masih digunakan: setelah ${offline} hari tanpa kunjungan atau perubahan, website akan dimatikan, dan setelah ${removed} hari akan dihapus.`,
    ],
    [
      'Apakah saya perlu hosting, server, atau domain?',
      'Tidak. Website Anda berjalan di server kami, sudah termasuk hosting, keamanan, dan pembaruan. Anda langsung menerima link siap pakai untuk dibagikan, sehingga tidak perlu membeli domain juga.',
    ],
    [
      'Bisakah saya membuat aplikasi tanpa bisa coding?',
      'Bisa. Anda tidak perlu menyentuh kode sama sekali. Cukup jelaskan apa yang harus dilakukan website, aplikasi, atau game Anda, dan AI akan menangani sisanya.',
    ],
    [
      'Bisakah pengunjung mengirim pendaftaran, suara, atau pesan?',
      'Bisa. Website Anda menyimpan apa yang dimasukkan orang, sehingga setiap orang yang membuka link tersebut melihat kiriman, suara, dan skor yang sama.',
    ],
    [
      'Bagaimana orang lain membukanya?',
      'Cukup kirimkan link-nya. Website terbuka di browser mana saja, baik di ponsel maupun komputer, tanpa perlu menginstal apa pun dan tanpa app store.',
    ],
    [
      'Bagaimana cara mengubahnya nanti?',
      'Website Anda tetap tersimpan di daftar pada halaman ini, jadi Anda bisa meminta pembaruan atau memeriksa keadaannya langsung di sini. Untuk mengedit dari perangkat lain, gunakan link editor Anda. Jika ada perubahan yang kurang sesuai, Anda bisa kembali ke versi sebelumnya kapan saja.',
    ],
  ],

};
