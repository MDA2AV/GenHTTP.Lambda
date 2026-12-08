import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Gagal memuat pengaturan domain.',
  reaching: (domain) => `Permintaan ke ${domain} kini diarahkan ke lambda ini.`,
  saveFailed: 'Gagal menyimpan domain.',
  removed: 'Domain kustom dihapus. Lambda ini kini kembali melayani di alamat bawaannya.',
  removeFailed: 'Gagal menghapus domain.',
  hint: 'Paket Anda mendukung domain kustom untuk lambda ini. Arahkan record DNS Anda ke server ini terlebih dahulu, lalu masukkan domain di bawah. Permintaan ke URL bawaan lama akan dialihkan secara otomatis.',
  loading: 'Memuat…',
  example: 'domain-anda.com',
  open: (domain) => `Buka ${domain}`,
  label: 'Domain kustom',
  serving: (domain) => <>Aktif di {domain}. Alamat bawaan otomatis dialihkan ke sini.</>,
  none: 'Belum ada domain kustom yang diatur. Masukkan subdomain (shop.example.com) atau domain utama (example.com).',
  change: 'Ganti',
  use: 'Simpan domain',
  remove: 'Hapus',
  confirm: 'Hapus domain kustom?',
  keep: 'Pertahankan domain',
  confirmText: (domain) => (
    <>
      Permintaan ke {domain} akan langsung berhenti diarahkan ke lambda ini, dan alamat bawaannya akan kembali
      melayaninya secara langsung. Record DNS di penyedia domain Anda tidak akan diubah.
    </>
  ),
  point: 'Arahkan domain Anda ke server ini',
  check: 'Periksa DNS lagi',
  records:
    'Tambahkan record DNS berikut di penyedia domain Anda. Anda dapat melewati record AAAA jika tidak memerlukan IPv6.',
  www: (www, domain) => (
    <>
      Permintaan ke {www} dialihkan ke {domain} agar mesin pencari hanya mengindeks satu URL utama. Record www bersifat
      opsional.
    </>
  ),
  noTarget:
    'Instalasi ini belum memiliki target DNS publik yang dikonfigurasi. Tanyakan kepada operator situs ke mana domain Anda harus diarahkan.',
  type: 'Tipe',
  name: 'Nama',
  value: 'Nilai',
  pointsHere: (domain) => <>{domain} sudah mengarah ke server ini.</>,
  alsoElsewhere: (addresses) =>
    ` Domain ini juga mengarah ke ${addresses}, yang merupakan server lain; pengunjung yang diarahkan ke sana tidak akan sampai ke lambda ini.`,
  elsewhere: (addresses) => `Saat ini mengarah ke ${addresses}, belum sesuai dengan server ini.`,
  wait: 'Perubahan DNS membutuhkan waktu untuk menyebar, paling lama sesuai TTL record sebelumnya.',
  cname: 'Pakai record CNAME sebagai gantinya',
  cnameText: (target) => (
    <>
      Untuk subdomain, Anda dapat mengarahkan record CNAME ke {target} agar otomatis mengikuti perubahan IP server.
      Perhatikan beberapa keterbatasannya:
    </>
  ),
  cnameRoot: (example) => (
    <>
      Record CNAME tidak diizinkan pada root domain ({example}) berdampingan dengan record standar lainnya. Beberapa
      penyedia DNS menawarkan ALIAS, ANAME, atau CNAME flattening sebagai alternatif.
    </>
  ),
  cnameAlone: 'Nama host dengan CNAME tidak dapat memiliki record lain, seperti MX (email) atau TXT (verifikasi).',
  cnameLookup: 'Klien perlu melakukan satu pencarian DNS tambahan saat terhubung.',
  copy: 'Salin',
  copyValue: (value) => `Salin ${value}`,
};
