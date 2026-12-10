import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    '초안을 사용하면 다른 사람에게 공개되기 전에 별도의 미리보기 링크와 테스트 데이터로 변경 사항을 테스트할 수 있어요. 초안을 온라인으로 전환하기 전까지 방문자는 현재 온라인 앱을 계속 이용해요.',
  newFeature: '새 초안',
  full: (limit) => `진행 중인 초안이 최대 한도인 ${limit}개에 도달했어요. 먼저 하나를 온라인으로 전환하거나 삭제하세요.`,
  emptyTitle: '진행 중인 초안 없음',
  emptyText:
    '초안을 통해 변경 사항을 온라인으로 전환하기 전에 안전하게 미리 볼 수 있어요. 에이전트가 검토할 변경 사항을 준비하면 여기에 표시돼요.',
  start: '초안 만들기',
  askAgentNew: '에이전트에게 수정 요청하기',
  noChange: '아직 변경 설명이 없어요',
  behindTitle: '이 초안을 만든 뒤 앱이 변경됐어요',
  behind: () => '최신이 아님',
  branchTitle: '이 초안의 Git 브랜치',
  previewOnline: '미리 보기 실행 중',
  previewOutdated: '미리보기 최신이 아님',
  previewOffline: '미리보기 오프라인',
  changed: '업데이트됨',
  openPreview: '써 보기',
  openPreviewTitle: '새 탭에서 미리보기 열기',
  count: (open, limit) => `초안 ${limit}개 중 ${open}개 열림`,
  loading: '초안 불러오는 중…',
  readFailed: '초안을 불러오지 못했어요.',

  newTitle: '초안 만들기',
  newText:
    '테스트 데이터가 포함된 별도의 앱 미리보기 복사본을 만들어요. 실제 방문자에게 영향을 주지 않고 여기서 자유롭게 테스트해 보세요.',
  newTextFiles:
    '저장하지 않은 수정 내용이 이 초안에 저장되어, 온라인으로 전환하기 전에 미리보기로 확인할 수 있어요.',
  name: '이름',
  namePlaceholder: '순위표',
  wanted: '무엇을 하나요?',
  wantedPlaceholder: '선택 사항. 상위 10개 점수를 저장하고 게임이 끝날 때마다 보여 주기',
  olderBase: (newest) =>
    `이전 버전에서 시작하면 이 초안은 처음부터 최신이 아니게 돼요. 온라인으로 전환하려면 먼저 버전 ${newest}까지의 변경 사항을 가져와야 해요.`,
  create: '초안 만들기',
  createFailed: '초안을 만들지 못했어요.',
  retry: '다시 시도',
  madeNotSaved: (name) =>
    `“${name}” 초안을 만들었지만, 수정 내용을 아직 저장하지 못했어요. 다시 시도하거나 이 창을 닫고 ‘초안’에서 열어 보세요.`,
  created: (name) => `“${name}” 초안을 만들었어요.`,
  cancel: '취소',

  featureHint:
    '테스트 데이터를 사용하는 앱의 미리보기 복사본이에요. 초안을 온라인으로 전환하기 전에는 실제 방문자에게 이 변경 내용이 보이지 않아요.',
  askAgent: '에이전트에게 요청',
  askCatchUp: '에이전트에게 초안 업데이트 요청하기',
  catchUp: '이 초안의 변경 사항은 그대로 유지하면서 온라인에 있는 최신 변경 사항을 반영해 주세요.',
  editCode: '코드 편집',
  deployPreview: '미리보기 시작',
  updatePreview: '미리보기 업데이트',
  previewDeployed: '미리보기가 실행 중이에요.',
  previewFailed: '미리보기를 시작하지 못했어요.',
  previewStopped: '미리보기를 중지했어요.',
  previewRejected: '미리보기가 업데이트되지 않았어요',
  previewNotCompiling: '코드가 컴파일되지 않아서 미리보기에는 마지막으로 컴파일된 버전이 그대로 표시돼요.',
  started: '생성일',
  changes: () => '바뀐 파일',
  noChanges: () => '아직 변경 사항이 없어요.',
  editNotes: '이름과 메모',
  what: '무엇이 바뀌나요?',
  whatPlaceholder: '상위 10개 점수를 보여 주는 순위표 추가',
  missed: () => '이 초안을 시작한 뒤 앱에 반영된 변경 사항',
  missedNothing: '바뀐 파일이 없어요.',

  behindText: (_base, newest) =>
    `이 초안을 시작한 뒤에 버전 ${newest}이(가) 저장됐어요. 지금 이 초안을 온라인으로 전환하면 그 변경 사항을 덮어쓰게 되므로, 먼저 최신 상태로 맞춰 주세요(에이전트가 대신 처리할 수 있어요).`,
  moveBase: '최신으로 표시',
  close: '닫기',
  mergeTitle: (name) => `‘${name}’ 초안을 온라인으로 전환`,
  mergeTitleShort: '새 버전으로 저장하고 온라인으로 전환',
  leaks: (path, files) =>
    `${files}에서 실제 앱을 가리키는 ${path} 경로로 직접 연결하고 있어요. 미리보기에서 이 링크를 누르면 테스트 데이터 대신 실제 데이터를 읽고 수정하게 돼요. 에이전트에게 상대 경로(“api/items” 등)를 쓰도록 요청하세요.`,
  mergeButton: '온라인으로 전환',
  saveFirst: '먼저 변경 사항을 저장하세요. 미리보기와 온라인 전환 모두 저장된 파일을 사용해요.',
  mergeAndDeploy: () => '온라인으로 전환',
  mergeText: (version) =>
    `이 초안을 버전 ${version}(으)로 저장하고 온라인으로 전환해요. 앱의 실제 데이터는 그대로 유지돼요.`,
  deployTooNote: (active) => `버전 ${active}은(는) 버전 기록에서 언제든 다시 쓸 수 있어요.`,
  deployTooOffline: '앱이 현재 오프라인 상태예요. 이렇게 하면 온라인으로 전환돼요.',
  notCompiling: '코드가 컴파일되지 않아서 온라인으로 전환하지 않았어요. 먼저 초안에서 오류를 수정하세요.',
  mergeFailed: '초안을 온라인으로 전환하지 못했어요.',
  merged: (version) => `버전 ${version}(으)로 저장했어요.`,
  mergedOnline: (version) => `버전 ${version}이(가) 온라인으로 전환됐어요.`,

  notesTitle: '이름과 메모',
  save: '저장',
  saveFailed: '변경 사항을 저장하지 못했어요.',

  baseTitle: '초안을 최신 상태로 표시할까요?',
  baseText: () =>
    '온라인으로 전환하려면 초안에 최신 버전의 모든 변경 사항이 포함되어야 해요. 직접 또는 에이전트를 통해 해당 변경 사항을 이미 반영한 경우에만 최신 상태로 표시하세요.',
  moveTo: () => '최신으로 표시',
  baseWarning: '이 내용은 자동으로 확인되지 않아요. 최신 변경 사항이 이 초안에 들어 있지 않으면 온라인으로 전환할 때 그 변경 사항을 덮어쓰게 돼요.',

  deleteTitle: (name) => `‘${name}’ 초안을 삭제할까요?`,
  deleteText: '코드, 미리보기, 테스트 데이터가 영구 삭제돼요. 온라인 앱과 저장된 버전은 영향을 받지 않아요.',
  keep: '초안 유지',
  deleteForGood: '영구 삭제',
  deleteFailed: '초안을 삭제하지 못했어요.',
  deleted: (name) => `“${name}” 초안을 삭제했어요.`,

  all: '모든 초안',
  actions: '초안 작업',
  download: 'ZIP 다운로드',
  stopPreview: '미리보기 중지',
  delete: '초안 삭제',
  viewsLabel: '초안 섹션',
  views: {
    overview: '초안',
    docs: '문서',
    code: '코드',
    tests: '테스트',
    data: '테스트 데이터',
    logs: '로그',
  },
  missingTitle: '이 초안은 더 이상 존재하지 않아요',
  missingText: '온라인으로 전환되었거나 삭제됐어요. 반영된 변경 사항은 버전 기록에서 확인하세요.',
  profiles: {
    enterprise: {
      namePlaceholder: '승인 단계',
      wantedPlaceholder: '선택 사항. 최종 확정 전에 팀장이 각 요청을 승인하도록 하기',
      whatPlaceholder: '팀장 승인 단계 추가',
    },
  },
};
