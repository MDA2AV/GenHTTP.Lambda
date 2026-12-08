import type { KitMessages } from '../en';

export const workspace: KitMessages['workspace'] = {
  /** The button at the top of the list of apps, which starts on a new one. */
  newApp: '새 앱',
  /** The heading of the list of apps this browser remembers. */
  yourApps: '내 앱',
  /** Under the list: where it is kept. */
  keptHere: '이 브라우저에만 저장돼요. 다른 기기에서 앱을 열려면 에디터 링크를 사용하세요.',
  /** On a phone, the button that shows the list of apps. */
  showApps: '내 앱',
  closeApps: '목록 닫기',
  /** In the list, beside an app the agent is working on. */
  working: '에이전트가 작업 중이에요',
  /** In the list, beside an app that is not online. */
  offline: '오프라인',

  add: '앱 추가',
  addLabel: '에디터 링크 또는 에디터 키',
  addButton: '추가',
  addNotKey: '올바른 에디터 링크나 에디터 키를 입력해 주세요.',
  addUnknown: '이 에디터 키와 일치하는 앱이 없어요.',
  addDemo: '읽기 전용 데모예요. 수정할 수 있는 내 사본을 만들려면 에디터에서 열어 보세요.',
  addFailed: '지금은 이 앱을 추가할 수 없어요. 잠시 후 다시 시도해 주세요.',

  /** The state of an app, at the top of its conversation. */
  online: '온라인',
  blocked: '차단됨',
  openApp: '앱 열기',
  more: '더 보기',
  openEditor: '에디터 열기',
  copyEditor: '에디터 링크 복사',
  forget: '목록에서 제거',
  forgetTitle: '이 목록에서 제거할까요?',
  forgetText:
    '앱은 그대로 온라인으로 유지되며 아무것도 바뀌지 않아요. 이 브라우저에서 에디터 링크만 지워질 뿐이에요. 나중에 다시 추가하려면 링크를 따로 보관해 두세요.',
  cancel: '취소',
  gone: '이 앱은 더 이상 존재하지 않아요',
  goneText: '앱이 삭제되었거나 에디터 키가 변경되었어요. 이 목록에서 제거하셔도 돼요.',
  unreadable: '지금은 앱을 불러올 수 없어요.',

  /** What waits for the owner, above the conversation. */
  attention: {
    offlineTitle: '앱이 오프라인이에요',
    offlineText: '다시 온라인으로 전환하기 전까지는 방문자가 앱을 열 수 없어요.',
    putBack: '온라인으로 전환',
    keysTitle: (count) => (count === 1 ? '앱에 키 또는 비밀번호가 필요해요' : `앱에 키와 비밀번호 ${count}개가 필요해요`),
    keysText: '아래에 값을 입력해 주세요. 앱만 이 값을 읽을 수 있으며, 에이전트를 포함해 누구에게도 다시 표시되지 않아요.',
    value: '값',
    save: '저장',
    /** A draft the agent left for the owner to try: its name follows. */
    draftTitle: (name) => `써 볼 준비가 됐어요: ${name}`,
    draftText: '이 초안은 별도의 미리보기 링크에서 테스트 데이터로 실행돼요. 온라인으로 전환하기 전까지는 다른 사람에게 이 변경 사항이 보이지 않아요.',
    tryIt: '써 보기',
    putOnline: '온라인으로 전환',
    putOnlineTitle: '이 초안을 온라인으로 전환할까요?',
    putOnlineText: '이제 앱을 여는 모든 사람에게 이 변경 사항이 보여요. 이전 버전은 기록에 남아 있으니 원할 때 다시 되돌릴 수 있어요.',
    putOnlineFailed: '이 초안이 아직 정상적으로 작동하지 않아 온라인으로 전환하지 않았어요. 에이전트에게 수정을 요청해 보세요.',
    /** A draft begun before the app last changed, which has to take that change in before it can go online. */
    outOfDate: '최신이 아님: 이 초안을 시작한 이후에 앱이 변경되었어요.',
    bringUp: '최신으로 맞추기',
    /** What the button above puts into the box, for the agent to do in that draft. */
    bringUpAsk: '이 초안의 변경 사항은 그대로 유지하면서, 현재 온라인에 반영된 최신 변경 사항으로 업데이트해 주세요.',
    /** Above the box, while the next message goes to a draft rather than a new one. */
    inDraft: (name) => `“${name}” 초안에서 작업 중`,
    leaveDraft: '대신 새 초안 시작',
    blockedTitle: '사이트 운영자가 이 앱을 차단했어요',
    blockedText: '현재 오프라인 상태이며 수정할 수 없어요. 에디터에서 사유를 확인해 주세요.',
    failed: '문제가 발생했어요. 잠시 후 다시 시도해 주세요.',
  },

  /** For an app with no conversation yet. */
  firstTitle: (name) => `${name}의 어떤 부분을 수정할까요?`,
  firstText: '방문자, 입력된 내용, 오류에 대해 물어보거나 바꾸고 싶은 점을 말씀해 주세요.',
  /** What the owner might ask about an app, offered before they type. */
  suggestions: [
    '이번 주에 몇 명이 방문했어?',
    '최근에 어떤 내용이 입력됐나요?',
    '지금 오류가 있나요?',
    '모바일 화면을 더 보기 좋게 개선해 주세요',
    '마지막 변경을 되돌려 줘',
  ],

  /** The box at the bottom: for a new app, and for one that exists. */
  placeholderApp: (name) => `${name}에 대해 물어보거나 바꿀 점을 말씀해 주세요…`,
  placeholderAnswer: '답변을 입력하세요…',
  answering: '다음에 보내는 메시지가 에이전트의 질문에 대한 답변이 돼요.',
  askSomethingElse: '대신 다른 것을 물어보기',
  files: {
    attach: '파일 첨부',
    attachHint: (count, size) => (count === 1 ? `파일 1개 첨부(최대 ${size})` : `파일 최대 ${count}개 첨부(개당 최대 ${size})`),
    uploading: '업로드하는 중…',
    remove: '삭제',
    save: '저장',
    attached: '첨부된 파일',
    forYou: '받은 파일',
    tooMany: (most) => (most === 1 ? '메시지당 파일은 1개만 첨부할 수 있어요.' : `메시지당 파일은 최대 ${most}개까지 첨부할 수 있어요.`),
    tooLarge: (name, most) => `${name} 파일이 너무 커요(최대 ${most}).`,
    kind: (name) => `${name} 파일은 여기에서 지원하지 않는 형식이에요.`,
    failed: (name) => `${name} 파일을 업로드하지 못했어요. 다시 시도해 주세요.`,
  },
  waits: {
    overloaded: '지금 AI 서비스가 혼잡해요. 요청은 자동으로 이어서 진행돼요.',
    rateLimited: '지금은 AI 서비스 사용 한도에 도달했어요. 요청은 자동으로 이어서 진행돼요.',
    preparing: '준비하는 중…',
    unreachable: '지금 에이전트가 응답하지 않아요. 자동으로 다시 시도하고 있어요…',
    other: '기다리는 중…',
  },
  until: (time) => `(${time}쯤까지)`,
  send: '보내기',
  stop: '중지',
  stopping: '중지하는 중…',
  goOnline: '변경 사항을 자동으로 온라인으로 전환',
  goOnlineOn: '잘 동작하는 변경 사항은 준비되는 대로 바로 온라인으로 전환돼요.',
  goOnlineOff: '먼저 써 보실 수 있도록 변경 사항을 초안으로 저장해 둬요.',
  withPassword: (model) => `${model} (비밀번호)`,
  left: (left, perDay) => `오늘 ${perDay}회 중 ${left}회 남았어요`,
  noneLeft: (time) => `오늘 사용 한도에 도달했어요. ${time}부터 다시 요청할 수 있어요.`,
  /** Where the operator of the site switched building off, or there is no agent. */
  noBuilds: '이 사이트에서는 새 앱을 바로 만드는 기능이 꺼져 있어요. 대신 사용 중인 AI 어시스턴트를 연결해 보세요.',
  /** Where the operator switched asking the agent about an app off. */
  noChanges: '이 사이트에서는 기본 제공 에이전트가 꺼져 있어요. 에디터나 사용 중인 AI 어시스턴트로 앱을 수정해 주세요.',
  connectOwn: '내 어시스턴트 연결',

  /** The two sides of the conversation, for whoever cannot see who said what. */
  you: '나',
  agent: '에이전트',
  ahead: (waiting) => (waiting === 1 ? '앞에 대기 중인 요청이 1건 있어요. 다음 차례예요.' : `앞에 대기 중인 요청이 ${waiting}건 있어요.`),
  leaveOpen: '이 페이지를 닫아도 돼요. 에이전트가 계속 작업하고, 다시 돌아오면 답변을 확인하실 수 있어요.',
  showWork: '진행 과정',

  /** What came of a message, under the agent's answer. */
  results: {
    online: '변경 사항이 온라인으로 전환됐어요',
    undo: '되돌리기',
    undoTitle: '이전 버전으로 되돌리기',
    created: (name) => `새 앱을 만들었어요: ${name}`,
    draft: '초안으로 써 볼 준비가 됐어요',
    draftBroken: '이 초안이 아직 제대로 동작하지 않아요',
    saved: '변경 사항이 저장됐어요 (아직 온라인 전환 전)',
    putOnline: '온라인으로 전환',
    earlier: '이전 버전으로 되돌렸어요',
    stopped: '중지됐어요. 지금까지 저장한 내용은 그대로 유지돼요.',
    failed: '문제가 발생했어요.',
    unchanged: '변경된 내용이 없어요.',
    brokeOff: '작업을 마치기 전에 오류로 중단됐어요. 지금까지 저장한 내용은 그대로 유지돼요.',
    nothingSaved: '변경 사항을 적용하기 전에 오류로 중단됐어요. 다시 시도해 주세요.',
    whatWentWrong: '오류 세부 정보',
    timedOut: '작업을 마치기 전에 요청 시간이 초과됐어요.',
    usedUp: '작업을 마치기 전에 에이전트가 허용된 단계 한도에 도달했어요.',
    unauthorised: '에이전트 인증에 실패해 아무 작업도 실행되지 않았어요. 요청이 아니라 이 사이트의 설정 문제예요.',
    /** A message whose answer never came back: the agent forgot it, or another took its place. */
    lost: '답변을 받지 못했어요. 에이전트가 적용한 변경 사항은 에디터의 앱 기록에 남아 있어요.',
    asked: '계속하기 전에 간단한 질문이 있어요',
    answerBelow: '아래에 답변을 입력하시면 에이전트가 거기서부터 이어서 진행해요.',
    waitsFor: {
      connectivity: '사이트 운영자가 다른 서비스 사용을 허용하기를 기다리고 있어요.',
      keys: (names) => `${names.join(', ')}을(를) 입력하기를 기다리고 있어요.`,
    },
    goOn: '계속하기',
    goOnTitle: '멈춘 부분부터 이어서 진행하기',
    /** The settings it changed, each a small mark under the answer. */
    settings: {
      analytics: '방문자 통계를 켰어요',
      database: '기록을 켰어요',
      secrets: '키와 비밀번호를 켰어요',
      workspace: '파일 저장을 켰어요',
      source: '코드를 공개했어요',
      connectivity: '다른 서비스 사용 권한을 요청했어요',
      discarded: '초안을 삭제했어요',
      showcase: '쇼케이스에 추가했어요',
      view: '에디터 화면 보기를 변경했어요',
    },
    seeSource: '코드 보기',
    /** After the first build: the editor link is remembered here as well. */
    remembered: '이 브라우저의 ‘내 앱’ 목록에 저장됐어요.',
  },

  /** What the agent is doing while it works on an app, in the words of this page. */
  steps: {
    reading: '앱을 살펴보고 있어요',
    changing: '앱을 수정하고 있어요',
    draft: '초안을 만들고 있어요',
    upToDate: '초안을 업데이트하고 있어요',
    putOnline: '온라인으로 전환하고 있어요',
    discard: '초안을 삭제하고 있어요',
    visitors: '방문자 통계를 확인하고 있어요',
    publish: '코드를 공개하고 있어요',
    errors: '오류를 확인하고 있어요',
  },
};
