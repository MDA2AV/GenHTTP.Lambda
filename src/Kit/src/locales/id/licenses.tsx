import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Siapa pun dapat menggunakan, memodifikasi, dan mendistribusikan ulang kode ini untuk tujuan apa pun, selama lisensi dan pemberitahuan hak ciptanya tetap disertakan.',
  'Apache-2.0': 'Mirip dengan MIT, ditambah pemberian izin paten secara eksplisit dari kontributor dan kewajiban mencantumkan perubahan signifikan.',
  'BSD-3-Clause': 'Mirip dengan MIT, tetapi nama penulis tidak boleh digunakan untuk mendukung atau mempromosikan produk turunannya.',
  'MPL-2.0': 'Perubahan pada file-file ini harus tetap menggunakan lisensi yang sama, sementara kodenya dapat digabungkan dengan file berlisensi lain.',
  'GPL-3.0-or-later': 'Siapa pun yang mendistribusikan kode ini, baik diubah maupun tidak, wajib merilis kode sumbernya dengan lisensi yang sama.',
  'AGPL-3.0-or-later': 'Seperti GPL, dan menyediakan versi yang dimodifikasi melalui jaringan juga mewajibkan berbagi kode sumbernya.',
  Unlicense: 'Diserahkan ke domain publik sehingga siapa pun dapat menggunakan kode ini secara bebas tanpa syarat.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Permisif',
  Copyleft: 'Copyleft',
  PublicDomain: 'Domain publik',
};
