import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'Endereço do servidor MCP',
  editorLink: 'Link de edição (compartilhe apenas com seu agente)',
  yourAgent: 'Seu agente',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Execute isto uma vez no seu terminal. Depois disso, o Claude Code poderá criar e atualizar apps aqui a partir de qualquer projeto.',
    claude: (strong) => (
      <>
        No Claude na web ou no desktop, abra {strong('Configurações')}, acesse {strong('Connectors')} e selecione{' '}
        {strong('Add custom connector')}. Cole o endereço acima e salve. Não é preciso chave de API nem fazer login.
      </>
    ),
    cursor: 'Adicione isto às configurações de MCP do Cursor ou ao arquivo abaixo e recarregue.',
    vscode: 'Salve isto no seu projeto e inicie o servidor pela visualização MCP no Copilot Chat.',
  },
  elsewhere:
    'Usa outra ferramenta? Windsurf, Codex, Zed e a maioria dos outros agentes oferecem suporte a servidores MCP remotos nas configurações usando o endereço acima.',
};
