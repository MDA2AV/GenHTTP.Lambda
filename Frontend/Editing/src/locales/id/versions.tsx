import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Setiap versi adalah salinan tetap dari kode dan sumber daya Anda, beserta apa yang diminta dan diubah. Bandingkan dua versi mana pun atau pulihkan versi sebelumnya kapan saja. Versi lama di luar batas ${limit} akan dihapus otomatis, kecuali yang sedang online.`,
  none: 'Belum ada versi.',
  noDescription: 'Tanpa deskripsi',
  online: 'online',
  putOnline: 'Deploy versi ini',
  rollBackTitle: 'Pulihkan versi sebelumnya ini',
  deploy: 'Deploy',
  rollBack: 'Rollback',
  readFailed: 'Gagal memuat versi ini.',
  comparing: 'Membandingkan…',
  unchanged: 'Tidak ada perbedaan dari versi sebelumnya.',
  first: 'Versi awal.',
  status: { added: 'ditambahkan', removed: 'dihapus', changed: 'diubah', same: 'tidak berubah' },
  groups: {
    code: 'Kode',
    resources: 'Sumber daya',
  },
  files: 'Jelajahi file',
  docs: 'Baca dokumentasi',
  feature: 'Buat draf dari sini',
  featureTitle: 'Uji perubahan pada salinan versi ini tanpa memengaruhi versi yang sedang online',
  binary: 'File biner tidak dapat dibandingkan baris per baris.',
  tooLarge: 'Ukuran file terlalu besar untuk dibandingkan baris per baris.',
};
