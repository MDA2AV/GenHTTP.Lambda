import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Her sürüm, kodunuzun ve kaynaklarınızın yanı sıra neyin istendiğini ve neyin değiştiğini içeren değiştirilemez bir anlık görüntüdür. İstediğiniz iki sürümü karşılaştırabilir veya istediğiniz zaman geri dönebilirsiniz. ${limit} adedi aşan eski sürümler, şu anda yayında olan hariç otomatik olarak temizlenir.`,
  none: 'Henüz sürüm yok.',
  noDescription: 'Açıklama yok',
  online: 'yayında',
  putOnline: 'Bu sürümü yayına al',
  rollBackTitle: 'Bu eski sürümü geri yükle',
  deploy: 'Yayına al',
  rollBack: 'Geri dön',
  readFailed: 'Bu sürüm yüklenemedi.',
  comparing: 'Karşılaştırılıyor…',
  unchanged: 'Önceki sürümden fark yok.',
  first: 'İlk sürüm.',
  status: { added: 'eklendi', removed: 'silindi', changed: 'değişti', same: 'değişmedi' },
  groups: {
    code: 'Kod',
    resources: 'Kaynaklar',
  },
  files: 'Dosyalara göz at',
  docs: 'Dokümantasyonu oku',
  feature: 'Buradan taslak oluştur',
  featureTitle: 'Yayında olanı etkilemeden bu sürümün bir kopyası üzerinde değişiklikleri test edin',
  binary: 'İkili dosya satır satır karşılaştırılamaz.',
  tooLarge: 'Dosya satır satır karşılaştırma yapmak için çok büyük.',
};
