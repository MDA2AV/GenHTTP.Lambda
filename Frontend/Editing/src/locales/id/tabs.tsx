import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Nama file C# dapat berisi huruf, angka, tanda hubung, garis bawah, dan titik, harus diawali huruf, diakhiri .cs, dan maksimal 40 karakter.',
  name: 'Gunakan huruf, angka, dan - _ . + @ ( ) [ ] { } $ ~, dipisahkan garis miring untuk folder, tanpa spasi atau titik di akhir.',
  taken: 'Nama tingkat atas tersebut dicadangkan untuk proyek yang diekspor dan dikloning. Pindahkan ke dalam folder atau pilih nama lain.',
  lambda: 'Folder .lambda/ tidak lagi digunakan. Letakkan dokumentasi di docs/ dan pengujian di tests/.',
  assets: 'File yang disajikan disimpan di sumber daya, bukan di assets/. Tambahkan di sumber daya.',
  resourceName: 'Gunakan huruf, angka, tanda hubung, garis bawah, dan titik, maksimal enam tingkat folder, dengan ekstensi file agar disajikan dengan jenis konten yang tepat.',
  exists: 'File dengan nama tersebut sudah ada.',
  remove: (name) => `Hapus ${name}? Isinya akan hilang.`,
  removeFolder: (name, files) => `Hapus ${name} beserta ${files === 1 ? '1 file' : `${files} file`} di dalamnya?`,
  there: (name) => `${name} sudah ada.`,
  entry: 'Titik masuk: mengembalikan handler yang melayani permintaan',
  errors: 'ada error',
  removeFile: (name) => `Hapus ${name}`,
  removeTitle: 'Hapus',
  codePlaceholder: 'Store.cs, models/Item.cs atau docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Unggah file',
};
