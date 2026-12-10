import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    '서버 측 C# 코드가 외부 네트워크 연결(HTTP 요청, 소켓, SMTP)을 수행할 수 있는지 제어해요. 람다는 호스트를 공유하므로, 외부 연결은 플랜에 포함되거나 운영자의 승인을 통해 람다별로 활성화돼요.',

  included: (tier) => `${tier}에 포함`,
  includedText: (tier) => `${tier} 플랜에 포함되어 있어 외부 연결이 자동으로 활성화돼요.`,
  allowed: '허용됨',
  allowedText: (ago) => <>사이트 운영자가 {ago} 승인했어요. 이제 서버 측 코드가 외부 서비스에 연결할 수 있어요.</>,
  requested: '승인 대기 중',
  requestedText: (ago) => (
    <>{ago} 요청했어요. 사이트 운영자가 요청을 승인하면 외부 연결을 사용하는 코드가 컴파일돼요.</>
  ),
  declined: '거절됨',
  declinedText: (ago) => <>사이트 운영자가 {ago} 거절했어요. 앱에 필요한 내용을 더 자세히 적어 다시 요청할 수 있어요.</>,
  none: '허용되지 않음',
  noneText:
    '서버 측 외부 연결이 차단되어 있어요. 외부 API를 호출하거나 소켓을 열거나 이메일을 보내는 코드는 컴파일되지 않아요. 이 람다에 외부 연결이 필요하면 아래에서 요청하세요.',
  operatorSaid: '운영자 메모',
  purposeSaid: '요청한 용도',

  connects: '코드가 외부 연결을 사용하지만, 이 람다에서는 아직 허용되지 않았어요. 승인될 때까지 컴파일에 실패해요.',
  connectsWaiting: '코드가 외부 연결을 사용하며, 운영자가 요청을 승인하면 컴파일돼요.',

  askTitle: '외부 연결 요청',
  askAgainTitle: '다시 요청하기',
  editTitle: '요청 수정',
  purpose: '어떤 서비스에 연결하며, 그 이유는 무엇인가요?',
  purposeHint: '연결할 외부 API나 호스트와 람다가 이를 어떻게 사용하는지 적어 주세요. 사이트 운영자가 검토 후 결정해요.',
  purposeExample: '홈 페이지에 날씨 예보를 표시하기 위한 api.open-meteo.com 연결',
  send: '요청 보내기',
  save: '저장',
  cancel: '취소',
  edit: '용도 수정',
  asked: '요청을 보냈어요. 사이트 운영자가 검토할 거예요.',
  askFailed: '요청을 보내지 못했어요.',
  withdraw: '요청 철회',
  withdrawn: '요청을 철회했어요.',
  giveUp: '외부 연결 해제',
  givenUp: '외부 연결이 비활성화됐어요.',
  giveUpTitle: '외부 연결을 비활성화할까요?',
  giveUpText:
    '서버 측 외부 연결이 즉시 차단되며, 이에 의존하는 기능은 작동을 멈춰요. 나중에 언제든 다시 요청할 수 있어요.',
  keep: '유지하기',
  failed: '문제가 발생했어요.',

  coversTitle: '대상 API',
  covers: ['HttpClient와 WebRequest', '소켓과 WebSocket 클라이언트', '이메일(SmtpClient)', 'DNS 조회 및 ping', '원격 XML 불러오기'],
  notCovered:
    '브라우저 측 요청은 제한되지 않아요. 프론트엔드는 브라우저에서 공개 API를 직접 호출할 수 있으며, 들어오는 요청, 웹훅, 웹소켓은 항상 작동해요. CORS를 지원하는 공개 API는 브라우저에서 직접 호출하는 것이 좋아요.',

  refused: '외부 연결 필요',
  refusedText: '이 코드는 외부 서버에 연결하므로 이 람다에 대한 운영자의 승인이 필요해요.',
  openConnectivity: '외부 연결 요청',
};
