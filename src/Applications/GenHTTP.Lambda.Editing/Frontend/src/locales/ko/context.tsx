import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: '문서',
    titleSimple: '내 앱 소개',
    hint: '앱의 기능과 대상 사용자, 주요 기술적 결정을 설명해요. 에이전트가 수정할 때마다 이 문서를 업데이트하고 버전별로 저장하므로 이전 버전으로 돌아가도 문서가 정확하게 유지돼요.',
    hintSimple: '앱이 어떤 일을 하는지 쉬운 말로 정리한 요약이에요. 수정할 때마다 에이전트가 최신 상태로 유지해요.',
    inDraft: '이 초안의 문서예요. 초안을 온라인으로 전환하면 현재 온라인 문서가 이 내용으로 바뀌어요.',
    pages: { product: '제품', decisions: '설계 결정' },
    emptyTitle: '아직 문서가 없어요',
    emptyText: (code) => (
      <>
        에이전트는 각 버전의 코드 바로 옆에 있는 {code('docs/product.md')}에 제품 문서를, {code('decisions.md')}에
        기술적 결정을 저장해요.
      </>
    ),
    emptySimpleTitle: '아직 설명이 없어요',
    emptySimple: '에이전트에게 앱이 하는 일을 요약해 달라고 요청해 보세요. 앱이 바뀔 때마다 이 페이지를 최신 상태로 유지해 줘요.',
    ask: '에이전트에게 문서 작성 요청',
    describe: '에이전트에게 요약 요청',
    writePrompt: '이 앱의 문서를 작성해 주세요. 앱이 하는 일, 대상 사용자, 그리고 바탕이 된 주요 기술적 결정을 정리해 주세요.',
    describePrompt: '‘앱 소개’ 섹션에 들어갈 수 있도록 이 앱이 하는 일을 쉬운 말로 요약해 주세요.',
    decisionsPrompt: '이 앱의 바탕이 된 주요 기술적 결정과 그렇게 결정한 이유를 문서화해 주세요.',
    missingProduct: '아직 제품 개요가 없어요',
    missingProductText: '앱이 하는 일, 누가 사용하는지, 주요 기능을 쉬운 말로 설명해요.',
    missingDecisions: '아직 기록된 기술적 결정이 없어요',
    missingDecisionsText: '향후 수정을 위해 앱의 구현 방식, 데이터 저장 방법, 주요 종속성, 설계상의 트레이드오프를 설명해요.',
    correctText: '에이전트가 요청 내용을 바탕으로 이 요약을 작성하고 업데이트해요. 빠지거나 잘못된 내용이 있나요?',
    correct: '에이전트에게 업데이트 요청',
    correctPrompt: '앱 설명을 업데이트해 주세요: ',
    placeholder: '항목을 1년 동안 보관하는 이유 설명',
  },
  tests: {
    title: '테스트',
    hint: '각 버전과 함께 저장되는 자동 검증 안내, 스크립트, 테스트 데이터예요. 에이전트가 이를 최신 상태로 유지하고 변경 사항을 마치기 전에 실행해요.',
    inDraft: '이 초안의 테스트예요. 온라인으로 전환하기 전에 초안 미리보기를 대상으로 실행해 보세요.',
    pages: { testing: '테스트 가이드' },
    emptyTitle: '아직 테스트가 없어요',
    emptyText: (code) => (
      <>
        테스트 체크리스트와 명령어는 검증 스크립트 및 픽스처 데이터와 함께 {code('tests/README.md')}에 저장돼요.
      </>
    ),
    ask: '에이전트에게 테스트 작성 요청',
    writePrompt: '이 앱의 자동화된 테스트를 작성해 주세요. 계속 동작해야 하는 항목과 미리보기를 대상으로 실행할 수 있는 테스트 스크립트를 포함해 주세요.',
    missing: '아직 테스트 가이드가 없어요',
    missingText: '계속 동작해야 하는 항목과 검증 방법, 테스트 스크립트 실행 방법을 문서화해요.',
    placeholder: '목록이 가득 차면 새 항목을 거부하는지 확인',
  },
  files: '파일',
  noFiles: '추가 파일이 없어요.',
  none: '없음',
  missingPill: '아직 작성되지 않음',
  changedIn: (version) => `버전 ${version}에서 업데이트됨`,
  changedInDraft: '이 초안에서 업데이트됨',
  showChanges: '변경 내용 보기',
  hideChanges: '변경 내용 숨기기',
  noChanges: '변경 사항이 없어요.',
  edit: '편집',
  olderVersion: '저장된 버전은 읽기 전용이에요. 문서는 최신 버전이나 초안에서 편집하세요.',
  writeIt: '직접 작성',
  askPage: '에이전트에게 작성 요청',
  editInCode: '코드에서 열기',
  cancel: '취소',
  save: '저장',
  write: '작성',
  preview: '미리 보기',
  writeOrPreview: '작성 또는 미리 보기',
  discard: '이 페이지에서 저장하지 않은 편집 내용을 버릴까요?',
  reading: '불러오는 중…',
  readFailed: '페이지를 불러오지 못했어요.',
  saveFailed: '변경 사항을 저장하지 못했어요.',
  savedDraft: '초안에 저장했어요.',
  savedVersion: (version) => `저장했어요 (버전 ${version}).`,
  savedOnline: (version) => `버전 ${version}(으)로 저장하고 배포했어요.`,
  savedNotOnline: (version) => `버전 ${version}(으)로 저장했지만 배포되지 않았어요.`,
  saveTitle: '새 버전으로 저장',
  saveText: (newest) =>
    `버전은 수정할 수 없으므로, 저장하면 버전 ${newest}을(를) 기반으로 이 페이지만 업데이트된 새 버전이 만들어져요.`,
  clash: (version) =>
    `편집을 시작한 뒤에 버전 ${version}이(가) 저장되었고, 이 페이지도 함께 수정되었어요. 지금 저장하면 그 변경 사항을 덮어쓰게 돼요.`,
  alsoOnline: '온라인 버전으로도 배포',
  alsoOnlineNote: '문서만 변경되었으므로 실제 동작은 그대로 유지되면서 최신 버전이 온라인 상태로 유지돼요.',
  skeleton: {
    product: '# 앱 이름\n\n이 앱이 하는 일을 짧게 요약합니다.\n\n## 대상 사용자\n\n## 주요 워크플로\n\n## 핵심 기능\n\n## 범위 외\n',
    decisions: '# 결정 사항\n\n## 결정 제목\n\n무엇을 결정했는지, 왜 그렇게 했는지, 앞으로 변경 시 유의할 점을 적습니다.\n',
    testing: '# 테스트\n\n테스트 실행 방법과 대상 URL입니다.\n\n## 기대 동작\n\n| 동작 | 요청 | 기대 결과 |\n|---|---|---|\n| | | |\n',
  },
};
