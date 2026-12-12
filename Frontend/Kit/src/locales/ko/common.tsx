import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: '홈',
  build: '앱 만들기',
  ship: '게시하기',
  showcase: '쇼케이스',
  admin: '관리자',
  source: '소스 코드',
  sourceOnGitHub: 'GitHub의 GenHTTP Lambda',
  communityOnDiscord: 'Discord의 GenHTTP Lambda',
  lightMode: '라이트 모드로 전환',
  darkMode: '다크 모드로 전환',
  openMenu: '메뉴 열기',
  closeMenu: '메뉴 닫기',
  language: '언어',
  terms: '이용약관',
  privacy: '개인정보 처리방침',
  imprint: '법적 고지',
  writeCode: '코드 직접 작성하기',
  contact: '문의',
};

export const common: KitMessages['common'] = {
  loading: '불러오는 중…',
  loadingEditor: '에디터를 불러오는 중…',
  editorFailed: '에디터를 불러오지 못했어요',
  pageFailed: '이 페이지를 불러오지 못했어요',
  editorFailedWhy: '이 탭을 열어 둔 사이에 사이트가 업데이트되었을 수 있어요.',
  reload: '페이지 새로고침',
  backToStart: '홈으로 돌아가기',
  tryAgain: '다시 시도',
  copy: '복사',
  copied: '복사됨',
  copyToClipboard: '클립보드에 복사',
  openInNewTab: '새 탭에서 열기',
  close: '닫기',
  operatorCountry: '독일',
};

export const notFound: KitMessages['notFound'] = {
  title: '페이지를 찾을 수 없어요',
  heading: '없는 페이지예요',
  text: '링크가 오래되었거나, 가리키던 람다가 삭제되었을 수 있어요.',
};

export const abuse: KitMessages['abuse'] = {
  report: '신고하기',
  title: '람다 신고하기',
  write: '신고 보내기',
  subject: '악용 신고',
  intro:
    '누구나 여기에서 앱을 호스팅할 수 있다 보니 악용 사례가 생길 수 있어요. 이 플랫폼에 올라온 페이지가 피싱을 시도하거나, 공격을 수행하거나, 저작권을 침해하고 있다면 알려 주세요. 확인 후 바로 내릴게요.',
  how: (mailbox, strong, path) => (
    <>
      {mailbox} 주소로 {strong('페이지 주소')}(예: {path})와 어떤 문제가 있는지에 대한 간단한 설명을 적어 이메일을 보내 주세요.
      스크린샷을 첨부하면 도움이 돼요. 계정이 없어도 신고할 수 있어요.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('신고 후 처리 절차:')} 모든 신고는 담당자가 직접 검토해요. 해당 페이지가 {terms('이용약관')}을
      위반한 경우 보통 하루 안에 오프라인으로 전환해요. 게시자가 누구인지는 공개하지 않으며 모든 메일에 답장을 드리기는
      어렵지만, 접수된 신고는 빠짐없이 읽어요.
    </>
  ),
  danger:
    '누군가 당장 위험에 처했거나 범죄가 진행 중이라면, 경찰 등 현지 관계 기관에도 즉시 연락해 주세요. 저희는 호스팅된 페이지를 내리는 조치만 할 수 있어요.',
};
