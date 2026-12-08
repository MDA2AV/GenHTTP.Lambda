import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'Adres serwera MCP',
  editorLink: 'Link do edytora (udostępniaj wyłącznie swojemu agentowi)',
  yourAgent: 'Twój agent',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Uruchom to raz w terminalu. Od tej pory Claude Code może tworzyć i aktualizować aplikacje z dowolnego projektu.',
    claude: (strong) => (
      <>
        W Claude w przeglądarce lub na komputerze otwórz {strong('Settings')}, przejdź do {strong('Connectors')} i
        wybierz {strong('Add custom connector')}. Wklej powyższy adres i zapisz. Klucz API ani logowanie nie są
        potrzebne.
      </>
    ),
    cursor: 'Dodaj to do ustawień MCP w Cursorze albo do pliku poniżej, a następnie przeładuj.',
    vscode: 'Zapisz to w swoim projekcie, a następnie uruchom serwer z widoku MCP w Copilot Chat.',
  },
  elsewhere:
    'Korzystasz z innego narzędzia? Windsurf, Codex, Zed i większość innych agentów obsługuje zdalne serwery MCP w swoich ustawieniach – wystarczy podać powyższy adres.',
};
