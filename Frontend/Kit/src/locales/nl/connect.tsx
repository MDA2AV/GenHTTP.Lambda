import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'MCP-serveradres',
  editorLink: 'Editorlink (deel deze alleen met je agent)',
  yourAgent: 'Je agent',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Voer dit eenmalig uit in je terminal. Daarna kan Claude Code hier vanuit elk project apps maken en bijwerken.',
    claude: (strong) => (
      <>
        Open in Claude op het web of de desktop-app {strong('Instellingen')}, ga naar {strong('Connectors')} en selecteer{' '}
        {strong('Add custom connector')}. Plak het adres hierboven en sla op. Een API-sleutel of inloggen is niet nodig.
      </>
    ),
    cursor: 'Voeg dit toe aan je MCP-instellingen in Cursor, of aan het bestand hieronder, en herlaad.',
    vscode: 'Sla dit op in je project en start daarna de server vanuit het MCP-overzicht in Copilot Chat.',
  },
  elsewhere:
    'Gebruik je een andere tool? Windsurf, Codex, Zed en de meeste andere agents ondersteunen externe MCP-servers in hun instellingen met het adres hierboven.',
};
