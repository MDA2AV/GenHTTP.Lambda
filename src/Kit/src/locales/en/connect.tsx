import type { ReactNode } from 'react';

/**
 * How to connect an agent of one's own over MCP. The same words wherever
 * the site explains it - the front page, /ship, /build and the Change
 * section of the editor - so they are kept apart from any one page.
 */
export const connect = {
  address: 'MCP server address',
  editorLink: 'Editor link (share only with your agent)',
  yourAgent: 'Your agent',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Run this once in your terminal. Claude Code can then create and update apps here from any project.',
    claude: (strong: (text: string) => ReactNode) => (
      <>
        In Claude on the web or desktop, open {strong('Settings')}, go to {strong('Connectors')}, and select{' '}
        {strong('Add custom connector')}. Paste the address above and save. No API key or sign-in is needed.
      </>
    ),
    cursor: 'Add this to your Cursor MCP settings, or to the file below, then reload.',
    vscode: 'Save this in your project, then start the server from the MCP view in Copilot Chat.',
  },
  elsewhere:
    'Using another tool? Windsurf, Codex, Zed, and most other agents support remote MCP servers in their settings using the address above.',
};
