import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Buat aplikasi dengan AI',
  intro:
    'Jelaskan kebutuhan Anda kepada agen pembuat. Agen akan membuat aplikasi Anda, menjadikannya online di sini, dan menyimpannya di daftar Anda agar Anda dapat bertanya atau meminta pembaruan kapan saja.',
  other: (ship, create) => (
    <>
      Anda juga dapat {ship('menghubungkan agen Anda sendiri')} atau {create('menulis kodenya sendiri')}.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'Jelaskan kebutuhan tim Anda. Agen akan membuat aplikasinya, menjadikannya online di sini, dan menyimpannya di daftar Anda agar Anda dapat bertanya atau memperbaruinya kapan saja.',
    },
  },
};
