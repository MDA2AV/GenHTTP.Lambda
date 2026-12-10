import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'C# dosya adları harf, rakam, tire, alt çizgi ve nokta içerebilir; harfle başlamalı, .cs ile bitmeli ve en fazla 40 karakter olmalıdır.',
  name: 'Harf, rakam ve - _ . + @ ( ) [ ] { } $ ~ karakterlerini kullanın; klasörler için eğik çizgiyle ayırın, boşluk veya sonda nokta kullanmayın.',
  taken: 'Bu üst düzey ad, dışa aktarılan ve klonlanan projeler için ayrılmıştır. Dosyayı bir klasöre taşıyın veya başka bir ad seçin.',
  lambda: '.lambda/ klasörü artık kullanılmıyor. Dokümantasyonu docs/, testleri ise tests/ klasörüne koyun.',
  assets: 'Sunulan dosyalar assets/ yerine kaynaklar altında yer alır. Bunun yerine kaynaklar altına ekleyin.',
  resourceName: 'Harf, rakam, tire, alt çizgi ve nokta kullanın; en fazla altı klasör derinliğinde olsun ve doğru içerik türüyle sunulabilmesi için bir dosya uzantısı ekleyin.',
  exists: 'Bu adda bir dosya zaten var.',
  remove: (name) => `${name} kaldırılsın mı? İçeriği silinecektir.`,
  removeFolder: (name, files) => `${name} ve içindeki ${files === 1 ? '1 dosya' : `${files} dosya`} kaldırılsın mı?`,
  there: (name) => `${name} zaten var.`,
  entry: 'Giriş noktası: istekleri sunan işleyiciyi döndürür',
  errors: 'hata içeriyor',
  removeFile: (name) => `Kaldır: ${name}`,
  removeTitle: 'Kaldır',
  codePlaceholder: 'Store.cs, models/Item.cs veya docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Dosya yükle',
};
