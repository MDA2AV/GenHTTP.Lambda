import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: '로그를 불러오지 못했어요.',
  hint: (capturing, memory) =>
    '요청, 콘솔 출력, 오류를 실시간으로 보여 줘요.' +
    (capturing ? '' : ' 이 서버에서는 콘솔 출력 수집이 꺼져 있어 요청과 오류만 표시돼요.') +
    (memory ? ' 최근 몇 분에서 몇 시간 분량까지 공유 메모리 버퍼에 저장되며, 서버를 재시작하면 초기화돼요.' : '') +
    ' 방문자 IP 주소는 표시되지 않아요.',
  featureHint: (capturing, memory) =>
    '이 초안 미리보기에서 발생하는 요청, 출력, 오류를 실시간으로 보여 줘요.' +
    (capturing ? '' : ' 이 서버에서는 콘솔 출력 수집이 꺼져 있어 요청과 오류만 표시돼요.') +
    ' 실제 앱의 로그와는 별도로 보관돼요.' +
    (memory ? ' 최근 몇 분에서 몇 시간 분량까지 메모리에 저장돼요.' : ''),
  elsewhere:
    '이 서버는 로그를 외부 로그 서비스로 전달하기 때문에 여기서는 볼 수 없어요. 앱을 직접 테스트해 보거나, 오류 세부 정보가 필요하면 사이트 운영자에게 문의하세요.',
  nothingPreview: '아직 로그가 없어요. 초안 미리보기를 열면 요청 내역이 여기에 표시돼요.',
  search: '검색',
  searchLabel: '로그 검색',
  resume: '실시간 업데이트 재개',
  pause: '실시간 업데이트 일시 중지',
  paused: '일시정지',
  live: '실시간',
  show: '필터',
  all: '전체',
  requests: '요청',
  output: '출력',
  problems: '오류',
  reading: '로그를 불러오는 중…',
  noProblems: '최근 로그에 오류가 없어요.',
  nothing: '아직 로그 항목이 없어요. 람다 주소를 열면 요청이 여기에 표시돼요.',
  noMatch: '일치하는 로그 항목이 없어요.',
  identical: (count) => `같은 줄 ${count}개`,
  at: (domain) => `, ${domain} 도메인`,
  from: (country) => `, ${country}에서 접속`,
};
