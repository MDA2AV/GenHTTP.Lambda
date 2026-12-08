import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: 'Memuat ringkasan…',
  readDocs: 'Baca dokumentasi',
  hint: (since, kept, retention, tier) =>
    `Trafik dihitung sejak server terakhir dimulai (${since}). ` +
    (kept
      ? `Lambda ini tetap online selama aktif dan akan dihapus setelah ${retention} hari tanpa kunjungan atau perubahan.`
      : `Lambda ini berada di tingkat ${tier}, sehingga tetap online dan tersimpan terlepas dari aktivitasnya.`),
  onlineFor: (duration, version) => (
    <>
      Online selama {duration('beberapa waktu')}, menyajikan versi {version}.
    </>
  ),
  offline: 'Offline. Deploy sebuah versi untuk mulai melayani permintaan.',
  nothing: 'Belum ada kode yang disimpan.',
  requestsToday: 'request hari ini',
  lastHour: (count) => `${count} dalam satu jam terakhir`,
  hourly: 'Permintaan per jam (24 jam terakhir)',
  failed: 'gagal',
  failedTitle: (failed, rejected) =>
    `${failed} kesalahan server dan ${rejected} permintaan tidak ditemukan atau ditolak dalam 24 jam terakhir`,
  average: 'rata-rata respons',
  noneYet: 'belum ada',
  lastVisit: 'kunjungan terakhir',
  problems: 'Kesalahan terbaru terdeteksi',
  openLog: 'Buka log',
  latest: 'Versi terbaru',
  allVersions: 'Semua versi',
  noDescription: 'Tanpa deskripsi',
  version: (version) => `Versi ${version}`,
  notOnline: 'belum online',
  wanted: 'Permintaan',
  noVersions: 'Belum ada versi.',
  inProgress: 'Sedang dikerjakan',
  allFeatures: 'Semua draf',
  previewOnline: 'Pratinjau berjalan',
  previewOffline: 'Pratinjau offline',
  behind: 'tertinggal',
  storage: 'Penyimpanan',
  versionAllowance: 'Kode dan sumber daya',
  data: 'Data',
};
