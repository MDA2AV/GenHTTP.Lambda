import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Membuat website dengan AI',
  intro:
    'Jelaskan website atau aplikasi yang Anda inginkan, lalu AI kami akan membuat dan mengurus hosting-nya untuk Anda. Dalam beberapa menit, Anda mendapat link untuk dibagikan, gratis dan tanpa perlu mendaftar.',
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
      'Bisakah saya membuat website gratis dengan AI?',
      'Bisa. Jelaskan apa yang Anda inginkan, lalu AI kami akan membuatnya, mengurus hosting-nya, dan memberi Anda link aktif. Tidak perlu mendaftar, kartu kredit, atau masa uji coba.',
    ],
    [
      'Website seperti apa yang bisa saya buat?',
      'Website yang berguna bagi orang yang membukanya: halaman pemesanan lapangan atau ruangan, polling, lembar pendaftaran, kuis, papan peringkat, halaman acara, atau game untuk dimainkan bersama teman. Jelaskan dengan kata-kata Anda sendiri, seperti saat menjelaskannya kepada orang lain.',
    ],
    [
      'Bisakah saya membuat aplikasi tanpa coding?',
      'Bisa. Anda tidak perlu menyentuh kode sama sekali. Cukup jelaskan apa yang harus dilakukan website, aplikasi, atau game Anda, dan AI akan menangani sisanya.',
    ],
    [
      'Apakah saya perlu hosting, server, atau domain?',
      'Tidak. Website Anda berjalan di server kami, sudah termasuk hosting, keamanan, dan pembaruan. Anda langsung menerima link siap pakai untuk dibagikan, sehingga tidak perlu membeli domain juga.',
    ],
    [
      'Apakah gratis selamanya?',
      `Website tetap gratis dan online selama masih digunakan. Setelah ${offline} hari tanpa kunjungan atau perubahan, website akan dimatikan, dan setelah ${removed} hari akan dihapus. Organisasi nirlaba, seperti klub, asosiasi, dan proyek open source, dapat meminta kami agar websitenya tetap online selamanya, bahkan saat sepi pengunjung, dan disajikan di domain mereka sendiri yang mereka bawa dan atur.`,
    ],
    [
      'Bisakah saya memakai domain sendiri?',
      'Website Anda dimulai dengan alamat sendiri di domain kami. Domain sendiri tersedia atas permintaan untuk organisasi nirlaba, seperti klub dan proyek open source, dan untuk perusahaan melalui kesepakatan.',
    ],
    [
      'Apakah website saya akan menampilkan iklan?',
      'Tidak, kami tidak menampilkan iklan. AI menambahkan satu baris kecil di bagian bawah yang menyebutkan tempat website dibuat, dan akan menghapusnya jika Anda memintanya.',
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
