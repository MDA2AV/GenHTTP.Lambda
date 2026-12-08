import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'Sürüm',
  shown: (version, online, newest) =>
    `Sürüm ${version}${online ? ', yayında' : newest ? ', en son' : ''}`,
  optionOnline: ' (yayında)',
  count: (files) => `${files} dosya`,
  usage: (files, used, of) => `${files}, ${used} / ${of}`,
  dataPublic: 'Herkese açık: yayındaki sürüm tarafından Workspace üzerinden sunulur.',
  dataPrivate: 'Bu lambdaya özeldir ve hiçbir sürümün parçası değildir.',
  uploadFailed: (path) => `${path} yüklenemedi.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `${path} klasörü ve içindeki ${held === 1 ? '1 dosya' : `${held} dosya`} silinsin mi?`
      : `${path} klasörü silinsin mi?`,
  deleteFile: (path) => `${path} silinsin mi? Lambdanız artık onu okuyamayacak.`,
  deleteFailed: 'Öğe silinemedi.',
  full: 'Depolama kotasına ulaşıldı',
  uploadInto: (folder) => `${folder} klasörüne yükle`,
  upload: 'Yükle',
  reading: 'Yükleniyor…',
  noData: 'Henüz dosya yok. Lambdanızın çalışırken yazdığı dosyalar burada görünür.',
  delete: (path) => `Sil: ${path}`,
  deleteShort: 'Sil',
  fileFailed: 'Dosya okunamadı.',
  pick: 'İncelemek için bir dosya seçin.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) burada önizlenemeyecek kadar büyük.
    </>
  ),
  download: 'İndir',
  readingFile: (name) => `${name} yükleniyor…`,
  missing: (name) => `Bu sürümde ${name} adlı bir dosya yok.`,
  saved: 'kaydedildi',
  notText: 'İkili dosya. İçeriğini incelemek için indirin.',
};
