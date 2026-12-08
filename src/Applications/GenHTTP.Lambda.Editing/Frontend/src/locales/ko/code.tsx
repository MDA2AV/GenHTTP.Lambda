import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: '코드',
  version: (version) => `버전 ${version}`,
  edited: ', 수정됨',
  loadFailed: '이 버전을 불러오지 못했어요.',
  compiles: '오류 없이 컴파일돼요.',
  notYet: '아직 컴파일되지 않아요.',
  checkFailed: '코드를 검사하지 못했어요.',
  saved: (version) => `저장했어요 (버전 ${version}).`,
  featureSaved: '초안에 저장했어요.',
  featureLoadFailed: '이 초안을 불러오지 못했어요.',
  previewOnline: '저장했어요. 미리보기가 업데이트됐어요.',
  previewRefused: '저장했지만 코드가 아직 컴파일되지 않아요. 미리보기에는 컴파일이 성공한 마지막 버전이 계속 표시돼요. 아래에서 컴파일러 출력을 확인하세요.',
  isOnline: (version) => `이제 버전 ${version}이(가) 온라인이에요.`,
  notOnline: '배포하지 못했어요. 아래에서 컴파일러 출력을 확인하세요.',
  failed: '문제가 발생했어요.',
  unchanged: '마지막 저장 이후 변경 사항이 없어요.',
  demo: '읽기 전용 데모예요. 수정하려면 이 데모로 내 사본을 만드세요.',
  hint: (b) => (
    <>
      이 버전의 파일이에요. {b('코드')}에는 C# 파일(어느 폴더에 있든 컴파일됨)과 문서, 테스트, 프론트엔드 소스처럼
      컴파일되거나 제공되지 않고 버전과 함께 저장되는 보조 파일이 들어 있어요. {b('리소스')}에는 실제로 제공되는
      에셋과 마이그레이션(HTML, 스크립트, 스타일, 이미지, SQL 마이그레이션)이 들어 있어요. 저장하면 온라인 버전에
      영향을 주지 않고 새 버전이 만들어져요. 변경 사항을 먼저 테스트하려면 초안을 사용하세요. Ctrl-S로 저장하고,
      F12로 정의로 이동할 수 있어요.
    </>
  ),
  hintFeature: (b) => (
    <>
      이 초안의 파일이에요. {b('코드')}(어느 폴더에 있든 컴파일되는 C# 파일과 함께 저장되는 문서·테스트)와{' '}
      {b('리소스')}(제공되는 에셋과 마이그레이션)로 구성돼요. 저장하면 실제 방문자에게 영향을 주지 않고 초안과
      미리보기 링크가 업데이트돼요.
    </>
  ),
  inFeature: (name) => `‘${name}’ 초안`,
  changedElsewhere: '이 초안을 연 뒤에 다른 곳(예: 에이전트)에서 업데이트됐어요. 변경 내용을 덮어쓰지 않으려면 저장하기 전에 최신 버전을 다시 불러오세요.',
  readAgain: '저장된 버전 다시 불러오기',
  newer: (version) => `버전 ${version}이(가) 현재 열려 있는 버전보다 최신이에요.`,
  check: '검사',
  save: '저장',
  deploy: '배포',
  deployPreviewTitle: '저장하고 초안 미리보기 업데이트',
  binary: (size) => `바이너리 파일은 여기에서 편집할 수 없어요 (${size}).`,
  saveAndDeploy: '저장하고 배포',
  saveVersion: '새 버전 저장',
  fromOlder: (version, newest) =>
    `현재 버전 ${version}을(를) 편집 중이지만 더 최신인 버전 ${newest}이(가) 있어요. 저장하면 버전 ${version} 이후에 추가된 변경 사항 없이 새로운 최신 버전이 생성돼요.`,
  featureInstead: (start) => (
    <>
      먼저 테스트해 보고 싶으신가요? {start('대신 초안으로 저장')}하면 온라인으로 전환하기 전에 별도의 미리보기 링크가
      생겨요.
    </>
  ),
  cancel: '취소',
  what: '무엇이 바뀌었나요? 선택 사항이며 버전 기록에 표시돼요.',
  placeholder: '문의 양식 추가',
  goToDefinition: '정의로 이동',
  versionLabel: '버전',
  shown: (version, online, newest) =>
    `버전 ${version}${online ? ', 온라인' : newest ? ', 최신' : ''}`,
  optionOnline: ' (온라인)',
  switchUnsaved: '저장하지 않은 변경 사항이 있어요. 그래도 버전을 전환할까요?',
  noVersion: '아직 사용할 수 있는 버전이 없어요.',
  label: '파일',
  codeGroup: '코드',
  codeWhy: '공개적으로 제공되지 않아요. 모든 .cs 파일은 컴파일되고, 나머지 파일은 버전과 함께 저장돼요.',
  resources: '리소스',
  resourcesPublic: '공개: 이 버전이 Resources를 통해 제공해요.',
  resourcesPrivate: '이 버전에 포함되어 있지만 직접 제공되지는 않아요.',
  noResources: '이 버전에는 리소스가 없어요.',
  count: (files) => (files === 1 ? '파일 1개' : `파일 ${files}개`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `이 버전에 허용된 ${of} 중 ${used} 사용 중 (코드와 리소스 합계).`,
  scope: (database, workspace, secrets) => (
    <>
      실행 중 데이터({database('데이터베이스')}, {workspace('워크스페이스')}, {secrets('시크릿')})는 모든 버전에서
      공유돼요.
    </>
  ),
  download: '다운로드',
  newIn: (group) => `${group}에 새 파일`,
  uploadIn: (group) => `${group}에 업로드`,
  pick: '파일을 선택하면 내용을 보거나 편집할 수 있어요.',
};
