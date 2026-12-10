import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'Indirizzo del server MCP',
  editorLink: 'Link di modifica (condividilo solo con il tuo agente)',
  yourAgent: 'Il Suo agente',
  terminal: 'Terminale',
  setups: {
    claudeCode: 'Esegui questo comando una volta nel terminale. Da quel momento Claude Code potrà creare e aggiornare app qui da qualsiasi progetto.',
    claude: (strong) => (
      <>
        In Claude sul web o su desktop, apri {strong('Impostazioni')}, vai su {strong('Connectors')} e seleziona{' '}
        {strong('Add custom connector')}. Incolla l’indirizzo qui sopra e salva. Non servono chiavi API né accesso.
      </>
    ),
    cursor: 'Aggiungi questo alle impostazioni MCP di Cursor, o al file qui sotto, poi ricarica.',
    vscode: 'Salva questo file nel tuo progetto, poi avvia il server dalla vista MCP di Copilot Chat.',
  },
  elsewhere:
    'Usi un altro strumento? Windsurf, Codex, Zed e la maggior parte degli altri agenti supportano i server MCP remoti nelle impostazioni usando l’indirizzo qui sopra.',
};
