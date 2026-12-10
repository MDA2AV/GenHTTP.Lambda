import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `각 버전은 요청 내용과 변경 내역이 함께 저장된 코드와 리소스의 변경 불가능한 스냅샷이에요. 언제든 두 버전을 비교하거나 이전 버전으로 되돌릴 수 있어요. 현재 온라인인 버전을 제외하고 ${limit}개를 초과한 오래된 버전은 자동으로 정리돼요.`,
  none: '아직 버전이 없어요.',
  noDescription: '설명 없음',
  online: '온라인',
  putOnline: '이 버전 배포',
  rollBackTitle: '이 이전 버전 복원',
  deploy: '배포',
  rollBack: '롤백',
  readFailed: '이 버전을 불러오지 못했어요.',
  comparing: '비교하는 중…',
  unchanged: '이전 버전과 차이점이 없어요.',
  first: '첫 번째 버전이에요.',
  status: { added: '추가됨', removed: '삭제됨', changed: '변경됨', same: '변경 없음' },
  groups: {
    code: '코드',
    resources: '리소스',
  },
  files: '파일 보기',
  docs: '문서 읽기',
  feature: '여기서 초안 만들기',
  featureTitle: '온라인 상태에 영향을 주지 않고 이 버전의 사본에서 변경 사항을 테스트해요',
  binary: '바이너리 파일은 줄 단위로 비교할 수 없어요.',
  tooLarge: '파일이 너무 커서 줄 단위로 비교할 수 없어요.',
};
