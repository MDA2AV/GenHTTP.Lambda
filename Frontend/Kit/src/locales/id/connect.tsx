import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'Alamat server MCP',
  editorLink: 'Link editor (hanya bagikan ke agen Anda)',
  yourAgent: 'Agen Anda',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Jalankan perintah ini sekali di terminal Anda. Setelah itu, Claude Code dapat membuat dan memperbarui aplikasi di sini dari proyek mana pun.',
    claude: (strong) => (
      <>
        Di Claude versi web atau desktop, buka {strong('Settings')}, masuk ke {strong('Connectors')}, lalu pilih{' '}
        {strong('Add custom connector')}. Tempel alamat di atas dan simpan. Tidak perlu kunci API atau masuk akun.
      </>
    ),
    cursor: 'Tambahkan ini ke pengaturan MCP Cursor Anda, atau ke file di bawah, lalu muat ulang.',
    vscode: 'Simpan ini di proyek Anda, lalu mulai server dari tampilan MCP di Copilot Chat.',
  },
  elsewhere:
    'Menggunakan alat lain? Windsurf, Codex, Zed, dan sebagian besar agen lain mendukung server MCP remote di pengaturannya dengan alamat di atas.',
};
