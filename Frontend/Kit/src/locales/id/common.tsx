import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Beranda',
  build: 'Buat aplikasi',
  ship: 'Deploy',
  showcase: 'Showcase',
  admin: 'Admin',
  source: 'Kode sumber',
  sourceOnGitHub: 'GenHTTP Lambda di GitHub',
  communityOnDiscord: 'GenHTTP Lambda di Discord',
  lightMode: 'Ganti ke mode terang',
  darkMode: 'Ganti ke mode gelap',
  openMenu: 'Buka menu',
  closeMenu: 'Tutup menu',
  language: 'Bahasa',
  terms: 'Ketentuan layanan',
  privacy: 'Kebijakan privasi',
  imprint: 'Informasi hukum',
  writeCode: 'Tulis kode sendiri',
  contact: 'Kontak',
};

export const common: KitMessages['common'] = {
  loading: 'Memuat…',
  loadingEditor: 'Memuat editor…',
  editorFailed: 'Gagal memuat editor',
  pageFailed: 'Gagal memuat halaman ini',
  editorFailedWhy: 'Kemungkinan situs diperbarui saat tab ini sedang terbuka.',
  reload: 'Muat ulang halaman',
  backToStart: 'Kembali ke beranda',
  tryAgain: 'Coba lagi',
  copy: 'Salin',
  copied: 'Disalin',
  copyToClipboard: 'Salin ke papan klip',
  openInNewTab: 'Buka di tab baru',
  close: 'Tutup',
  operatorCountry: 'Jerman',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Halaman tidak ditemukan',
  heading: 'Halaman ini tidak ada',
  text: 'Link ini mungkin sudah kedaluwarsa, atau lambda yang dituju telah dihapus.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Laporkan penyalahgunaan',
  title: 'Laporkan lambda',
  write: 'Kirim laporan',
  subject: 'Laporan penyalahgunaan',
  intro:
    'Karena siapa pun dapat menghosting aplikasi di sini, penyalahgunaan bisa saja terjadi. Jika ada halaman di platform ini yang melakukan phishing, melancarkan serangan, atau melanggar hak cipta, beri tahu kami agar dapat kami turunkan.',
  how: (mailbox, strong, path) => (
    <>
      Kirim email ke {mailbox} dengan menyertakan {strong('alamat halaman')} (misalnya, {path}) dan penjelasan singkat
      mengenai masalahnya. Tangkapan layar akan sangat membantu. Anda tidak memerlukan akun untuk mengirim laporan.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('Langkah selanjutnya:')} Kami meninjau setiap laporan secara langsung. Jika halaman tersebut melanggar{' '}
      {terms('ketentuan layanan')} kami, halaman itu akan kami matikan, biasanya dalam satu hari. Kami tidak membagikan
      identitas pembuatnya dan tidak dapat membalas setiap pesan, tetapi semua laporan pasti kami baca.
    </>
  ),
  danger:
    'Jika seseorang berada dalam bahaya langsung atau sedang terjadi tindak kejahatan, harap hubungi juga pihak berwajib setempat. Kami hanya dapat menghapus halaman yang dihosting di sini.',
};
