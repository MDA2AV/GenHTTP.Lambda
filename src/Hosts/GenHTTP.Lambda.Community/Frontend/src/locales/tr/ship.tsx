import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Ajanınızı bağlayın',
  title: 'Zaten kullandığınız ajandan yayınlayın',
  intro:
    'Claude Code, Codex, Cursor veya MCP uyumlu herhangi bir ajanı bu kuruluma bağlayın. Ajanınız uygulamalar oluşturabilir, değişiklikleri taslaklarda deneyebilir, güncellemeleri yayına alabilir ve günlükleri okuyabilir; her uygulama kendi URL’sine ve veritabanına sahip olur.',
  stepsTitle: 'Bir uygulamayı yayınlamak için üç adım',
  step: (n) => `Adım ${n}`,
  steps: [
    {
      title: 'Bir kez bağlayın',
      body: 'Bu kurulumun MCP sunucu adresini ajanınıza ekleyin. API anahtarı gerekmez: her uygulama kendi editör anahtarıyla korunur.',
    },
    {
      title: 'Oluşturmasını ya da yayınlamasını isteyin',
      body: 'Yeni bir uygulama anlatın veya ajanınızdan mevcut bir projeyi yayınlamasını isteyin. Ajan kodu yazar, derlenmesini kontrol eder ve uygulamayı yayına alır.',
    },
    {
      title: 'Editör linkini kaydedin',
      body: 'Herkese açık bir uygulama URL’si ve gizli bir editör linki alırsınız. Uygulama URL’sini kullanıcılarla paylaşın, editör linkini ise sonraki güncellemeler için saklayın.',
    },
  ],
  sayLike: 'Sonra şuna benzer bir istem deneyin',
  asks: ['Yeni kayıtlar için onay sayfası olan bir ziyaretçi defteri oluştur.', 'Bu uygulamayı burada yayınla ve linkini bana gönder.'],
  noAgent: 'Kendi ajanınız yok mu? Oluşturma ajanını kullanın',

  questionsTitle: 'Bilmekte fayda var',
  questions: (create) => [
    [
      'Hangi ajanlar bağlanabilir?',
      'Claude Code, Claude, Codex, Cursor ve VS Code dahil olmak üzere HTTP üzerinden uzak MCP sunucularını destekleyen herhangi bir ajan.',
    ],
    [
      'Bir uygulamayı daha sonra nasıl güncellerim?',
      'Bir sonraki değişiklik için uygulamanın editör linkini ajanınıza verin ya da sürümleri, kodu, kayıtları ve günlükleri görmek için editörde açın. Değişiklikler yayına alınmadan önce test verileriyle bir taslakta denenebilir.',
    ],
    [
      'Bir uygulama üzerinde Git ile çalışabilir miyim?',
      'Evet. Her uygulama bir Git deposudur: editörden klonlayın, yeni sürümler oluşturmak için main’e commit push edin ya da kendi önizlemesine sahip bir taslak oluşturmak için bir dal push edin.',
    ],
    [
      'API anahtarları ve parolalar nereye konur?',
      'Asla koda konmaz. Ajanınız ihtiyaç duyduğu gizli değer adlarını bildirir, değerleri siz editörde girersiniz. Değerler şifrelenerek saklanır ve ajan dahil kimse tarafından geri okunamaz.',
    ],
    [
      'Ajan olmadan uygulama yazabilir miyim?',
      <>Evet. Demolardan birinden başlayarak {create('kodu kendiniz yazabilirsiniz')}. Her uygulama doğrudan bu sunucuda derlenen bir C# GenHTTP handler’ıdır.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Ekip lideri için onay sayfası bulunan bir izin talep formu oluştur.',
        'Bu uygulamayı burada yayınla ve linkini bana gönder.',
      ],
    },
  },
};
