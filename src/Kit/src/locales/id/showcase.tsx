import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Showcase',
  title: 'Dibuat di sini, online sekarang',
  intro:
    'Aplikasi publik yang dibagikan oleh pembuatnya. Semuanya sedang online, jadi mengklik kartu akan langsung membuka aplikasinya. Aplikasi yang paling baru aktif ditampilkan lebih dulu.',
  counted: (total) => `${total} lambda`,
  failed: 'Gagal memuat Showcase.',
  loadingMore: 'Memuat lebih banyak…',
  showMore: 'Tampilkan lebih banyak',
  nothingTitle: 'Belum ada aplikasi di Showcase',
  nothing: (tab) => (
    <>
      Sudah membuat sesuatu yang layak dibagikan? Buka editor aplikasi Anda, masuk ke {tab('Showcase')}, lalu tambahkan
      judul, deskripsi singkat, dan tangkapan layar. Aplikasi akan tampil di sini selama online.
    </>
  ),
  buildOne: 'Buat aplikasi',
  yoursTitle: 'Ingin menampilkan aplikasi Anda?',
  yours: (tab) => (
    <>
      Buka editor aplikasi Anda lalu masuk ke {tab('Showcase')}, atau minta agen Anda untuk menambahkannya. Hanya
      pemegang kunci editor yang dapat memublikasikannya, dan Anda dapat menghapusnya kapan saja.
    </>
  ),
  buildSomething: 'Buat aplikasi',
};

export const card: KitMessages['card'] = {
  noPicture: 'Belum ada gambar',
  title: 'Judul',
  description: 'Deskripsi singkat tentang fungsi aplikasi ini.',
  opens: (title, address) => `${title}, membuka ${address} di tab baru`,
};
