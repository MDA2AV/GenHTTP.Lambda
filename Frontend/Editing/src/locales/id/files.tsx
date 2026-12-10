import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'Versi',
  shown: (version, online, newest) => `Versi ${version}${online ? ', online' : newest ? ', terbaru' : ''}`,
  optionOnline: ' (online)',
  count: (files) => `${files} file`,
  usage: (files, used, of) => `${files}, ${used} dari ${of}`,
  dataPublic: 'Publik: disajikan oleh versi online melalui Workspace.',
  dataPrivate: 'Privat untuk lambda ini dan bukan bagian dari versi mana pun.',
  uploadFailed: (path) => `Gagal mengunggah ${path}.`,
  deleteFolder: (path, held) =>
    held > 0 ? `Hapus ${path} beserta ${held} file di dalamnya?` : `Hapus folder ${path}?`,
  deleteFile: (path) => `Hapus ${path}? Lambda Anda tidak akan bisa membacanya lagi.`,
  deleteFailed: 'Gagal menghapus item.',
  full: 'Kuota penyimpanan penuh',
  uploadInto: (folder) => `Unggah ke ${folder}`,
  upload: 'Unggah',
  reading: 'Memuat…',
  noData: 'Belum ada file. File yang ditulis oleh lambda Anda saat berjalan akan muncul di sini.',
  delete: (path) => `Hapus ${path}`,
  deleteShort: 'Hapus',
  fileFailed: 'Gagal membaca file.',
  pick: 'Pilih file untuk melihat isinya.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) terlalu besar untuk ditampilkan pratinjaunya di sini.
    </>
  ),
  download: 'Unduh',
  readingFile: (name) => `Memuat ${name}…`,
  missing: (name) => `Tidak ada file bernama ${name} di versi ini.`,
  saved: 'tersimpan',
  notText: 'File biner. Unduh untuk memeriksa isinya.',
};
