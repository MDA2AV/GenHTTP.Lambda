import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'MCP 서버 주소',
  editorLink: '에디터 링크 (에이전트에게만 공유하세요)',
  yourAgent: '내 에이전트',
  terminal: '터미널',
  setups: {
    claudeCode: '터미널에서 한 번만 실행하세요. 그러면 이후 어느 프로젝트에서든 Claude Code가 이곳에 앱을 만들고 수정할 수 있어요.',
    claude: (strong) => (
      <>
        웹이나 데스크톱용 Claude에서 {strong('설정')}을 열고 {strong('Connectors')}로 이동한 다음{' '}
        {strong('Add custom connector')}를 선택하세요. 위 주소를 붙여 넣고 저장하면 돼요. 별도의 API 키나 로그인은 필요 없어요.
      </>
    ),
    cursor: '이 내용을 Cursor MCP 설정이나 아래 파일에 추가한 뒤 다시 불러오세요.',
    vscode: '이 내용을 프로젝트에 저장한 뒤, Copilot Chat의 MCP 화면에서 서버를 시작하세요.',
  },
  elsewhere:
    '다른 도구를 쓰고 계신가요? Windsurf, Codex, Zed를 비롯한 대부분의 에이전트도 설정에서 위 주소를 사용해 원격 MCP 서버를 연결할 수 있어요.',
};
