import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'MCP sunucu adresi',
  editorLink: 'Editör linki (yalnızca ajanınızla paylaşın)',
  yourAgent: 'Ajanınız',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Bunu terminalinizde bir kez çalıştırın. Ardından Claude Code, herhangi bir projeden burada uygulama oluşturabilir ve güncelleyebilir.',
    claude: (strong) => (
      <>
        Claude’un web veya masaüstü uygulamasında {strong('Ayarlar')} bölümünü açın, {strong('Connectors')} kısmına
        gidin ve {strong('Add custom connector')} seçeneğini seçin. Yukarıdaki adresi yapıştırıp kaydedin. API anahtarı
        veya oturum açma gerekmez.
      </>
    ),
    cursor: 'Bunu Cursor MCP ayarlarınıza veya aşağıdaki dosyaya ekleyin, ardından yeniden yükleyin.',
    vscode: 'Bunu projenize kaydedin, ardından sunucuyu Copilot Chat’teki MCP görünümünden başlatın.',
  },
  elsewhere:
    'Başka bir araç mı kullanıyorsunuz? Windsurf, Codex, Zed ve diğer ajanların çoğu, yukarıdaki adresi kullanarak ayarlarından uzak MCP sunucularını destekler.',
};
