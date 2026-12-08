import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: '클론',
  title: 'Git으로 클론하기',
  intro:
    '로컬에서 내 에디터나 코딩 에이전트로 이 람다를 작업해 보세요. main의 모든 커밋은 버전이 되고, 모든 브랜치는 초안이 돼요.',
  keyWarning: '이 URL에는 에디터 키가 포함되어 있어요. 이 키가 있으면 누구나 앱을 수정할 수 있으니 외부에 공개하지 마세요.',
  draft: (branch) => <>이 초안은 {branch} 브랜치에 연결되어 있어요.</>,
  pushing: '푸시하기',
  toMain: (deploy) => <>main에 푸시하면 새 버전으로 저장되지만 배포되지는 않아요. {deploy}를 추가하면 바로 온라인으로 전환돼요.</>,
  toBranch: '브랜치를 푸시하면 전용 미리보기 URL을 가진 초안이 생성되거나 업데이트돼요.',
  agents: (file) => <>에이전트 안내 사항은 저장소의 {file}에서 확인하세요.</>,
  readOnly: '데모는 읽기 전용이에요. 클론해서 로컬에서 살펴보거나, 직접 수정하려면 내 사본을 만드세요.',
  copy: '복사',
  copied: '복사됨',
};
