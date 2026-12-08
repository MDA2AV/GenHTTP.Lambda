import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'MCP-Server-Adresse',
  editorLink: 'Editor-Link (nur mit Ihrem Agenten teilen)',
  yourAgent: 'Ihr Agent',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Führen Sie diesen Befehl einmal im Terminal aus. Danach kann Claude Code hier aus jedem Projekt heraus Apps erstellen und aktualisieren.',
    claude: (strong) => (
      <>
        Öffnen Sie in Claude (Web oder Desktop) die {strong('Einstellungen')}, gehen Sie zu {strong('Connectors')} und
        wählen Sie {strong('Add custom connector')}. Fügen Sie die Adresse oben ein und speichern Sie. Ein API-Schlüssel
        oder eine Anmeldung ist nicht erforderlich.
      </>
    ),
    cursor: 'Fügen Sie dies in den MCP-Einstellungen von Cursor oder in der Datei unten hinzu und laden Sie anschließend neu.',
    vscode: 'Speichern Sie dies in Ihrem Projekt und starten Sie den Server anschließend in der MCP-Ansicht von Copilot Chat.',
  },
  elsewhere:
    'Sie nutzen ein anderes Tool? Windsurf, Codex, Zed und die meisten anderen Agenten unterstützen Remote-MCP-Server in ihren Einstellungen mit der Adresse oben.',
};
