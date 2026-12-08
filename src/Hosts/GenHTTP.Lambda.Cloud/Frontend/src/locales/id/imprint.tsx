import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: 'Informasi hukum',
  intro:
    'Informasi operator situs ini sebagaimana diwajibkan oleh hukum Jerman (§ 5 DDG).',
  sections: {
    providerTitle: 'Penyedia layanan',
    contactTitle: 'Kontak',
    contact: (mail, abuse) => (
      <>
        Email: {mail}. Untuk melaporkan lambda yang melanggar atau merugikan, silakan kirim email ke {abuse}.
      </>
    ),
    editorialTitle: 'Penanggung jawab konten',
    editorial:
      'Penanggung jawab halaman-halaman situs ini berdasarkan § 18(2) MStV (tidak mencakup lambda yang di-host oleh pengguna, karena dibuat dan dikelola oleh pemiliknya masing-masing):',
    dsaTitle: 'Titik kontak menurut Digital Services Act',
    dsa: (mail) => (
      <>
        Otoritas, Komisi Eropa, dan pengguna layanan ini dapat menghubungi kami melalui {mail} dalam bahasa Jerman atau Inggris (Pasal 11 dan 12 DSA).
      </>
    ),
  },
};
