import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: '개요를 불러오는 중…',
  readDocs: '문서 읽기',
  hint: (since, kept, retention, tier) =>
    `트래픽은 서버가 마지막으로 시작된 시점(${since})부터 집계해요. ` +
    (kept
      ? `이 람다는 활동이 있는 동안 온라인으로 유지되며, 방문이나 변경 없이 ${retention}일이 지나면 삭제돼요.`
      : `이 람다는 ${tier} 등급이므로 활동 여부와 관계없이 계속 온라인 상태로 보관돼요.`),
  onlineFor: (duration, version) => (
    <>
      온라인이 된 지 {duration('한참')} 됐어요. 지금은 버전 {version} 실행 중이에요.
    </>
  ),
  offline: '오프라인 상태예요. 요청을 처리하려면 버전을 배포하세요.',
  nothing: '아직 저장된 코드가 없어요.',
  requestsToday: '오늘 요청',
  lastHour: (count) => `최근 1시간 ${count}건`,
  hourly: '시간당 요청 수(최근 24시간)',
  failed: '실패',
  failedTitle: (failed, rejected) =>
    `최근 24시간 동안 서버 오류 ${failed}건, 찾을 수 없음 또는 거부된 요청 ${rejected}건`,
  average: '평균 응답 시간',
  noneYet: '아직 없음',
  lastVisit: '마지막 방문',
  problems: '최근 오류가 감지되었어요',
  openLog: '로그 열기',
  latest: '최신 버전',
  allVersions: '모든 버전',
  noDescription: '설명 없음',
  version: (version) => `버전 ${version}`,
  notOnline: '아직 온라인 아님',
  wanted: '요청 내용',
  noVersions: '아직 버전이 없어요.',
  inProgress: '작업 중',
  allFeatures: '모든 초안',
  previewOnline: '미리보기 실행 중',
  previewOffline: '미리보기 오프라인',
  behind: '최신이 아님',
  storage: '저장 공간',
  versionAllowance: '코드와 리소스',
  data: '데이터',
};
