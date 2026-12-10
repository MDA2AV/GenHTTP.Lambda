import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'MCPサーバーのアドレス',
  editorLink: '編集用リンク（エージェント以外には共有しないでください）',
  yourAgent: '使っているエージェント',
  terminal: 'ターミナル',
  setups: {
    claudeCode: 'ターミナルで一度だけ実行してください。以降はどのプロジェクトからでも、Claude Codeからここのアプリを作成・更新できるようになります。',
    claude: (strong) => (
      <>
        Web版またはデスクトップ版のClaudeで{strong('設定')}を開き、{strong('Connectors')}から{strong('Add custom connector')}を選択します。上のアドレスを貼り付けて保存してください。APIキーやサインインは不要です。
      </>
    ),
    cursor: 'これをCursorのMCP設定、または下のファイルに追加してから再読み込みしてください。',
    vscode: 'これをプロジェクトに保存し、Copilot ChatのMCPビューからサーバーを起動してください。',
  },
  elsewhere:
    '別のツールをお使いですか？Windsurf、Codex、Zedなど、ほとんどのエージェントでは設定から上のアドレスを使ってリモートMCPサーバーを追加できます。',
};
