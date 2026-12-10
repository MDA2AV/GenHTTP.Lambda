import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Kloning',
  title: 'Kloning dengan Git',
  intro:
    'Kerjakan lambda ini secara lokal dengan editor atau agen coding Anda sendiri. Setiap commit di main menjadi sebuah versi, dan setiap branch menjadi sebuah draf.',
  keyWarning: 'URL ini berisi kunci editor Anda. Siapa pun yang memilikinya dapat mengubah aplikasi Anda, jadi jaga agar tetap pribadi.',
  draft: (branch) => <>Draf ini terhubung ke branch {branch}.</>,
  pushing: 'Push',
  toMain: (deploy) => <>Push ke main akan menyimpan versi baru tanpa melakukan deploy. Tambahkan {deploy} untuk langsung menjadikannya online.</>,
  toBranch: 'Push ke sebuah branch akan membuat atau memperbarui draf dengan URL pratinjaunya sendiri.',
  agents: (file) => <>Lihat {file} di repositori untuk panduan agen.</>,
  readOnly: 'Demo bersifat hanya baca. Kloning untuk mempelajarinya secara lokal, atau buat salinan Anda sendiri untuk melakukan perubahan.',
  copy: 'Salin',
  copied: 'Tersalin',
};
