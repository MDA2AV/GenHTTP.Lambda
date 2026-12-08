import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Deployment tetap online selama aktif${until ? ` (saat ini hingga ${until} jika tanpa kunjungan)` : ''}. Setiap kunjungan atau deploy baru akan mengatur ulang batas waktu ini.`,
  takeOffline: 'Matikan',
  readFailed: 'Gagal memuat riwayat deployment.',
  reading: 'Memuat riwayat deployment…',
  none: 'Belum ada deployment.',
  noDescription: 'Tanpa deskripsi',
  deployed: (when, by) => `Di-deploy pada ${when} oleh ${by}`,
  duration: 'Durasi online',
  online: 'online',
  short: {
    replaced: 'diganti',
    stopped: 'dimatikan',
    expired: 'kedaluwarsa',
    admin: 'dihentikan oleh operator',
    ended: 'berakhir',
  },
  putBack: (version) => `Pulihkan versi ${version}`,
  timeline: 'Versi aktif dalam 7 hari terakhir',
  block: (version, from, to) => `Versi ${version}, ${from} sampai ${to ?? 'sekarang'}`,
  weekAgo: '7 hari lalu',
  now: 'sekarang',
};
