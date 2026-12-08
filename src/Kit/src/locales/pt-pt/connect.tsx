import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'Endereço do servidor MCP',
  editorLink: 'Link de edição (partilha apenas com o teu agente)',
  yourAgent: 'O teu agente',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Executa isto uma vez no teu terminal. A partir daí, o Claude Code pode criar e atualizar apps aqui a partir de qualquer projeto.',
    claude: (strong) => (
      <>
        No Claude na web ou no computador, abre {strong('Definições')}, vai a {strong('Connectors')} e seleciona{' '}
        {strong('Add custom connector')}. Cola o endereço acima e guarda. Não é necessária chave de API nem início de
        sessão.
      </>
    ),
    cursor: 'Adiciona isto às definições de MCP do Cursor, ou ao ficheiro abaixo, e depois recarrega.',
    vscode: 'Guarda isto no teu projeto e depois inicia o servidor a partir da vista MCP no Copilot Chat.',
  },
  elsewhere:
    'Usas outra ferramenta? O Windsurf, o Codex, o Zed e a maioria dos outros agentes suportam servidores MCP remotos nas definições utilizando o endereço acima.',
};
