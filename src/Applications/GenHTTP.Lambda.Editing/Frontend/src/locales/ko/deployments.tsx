import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `배포는 활성 상태인 동안 계속 온라인으로 유지돼요${until ? ` (현재 방문이 없으면 ${until}까지)` : ''}. 방문이 있거나 새로 배포하면 이 시간이 초기화돼요.`,
  takeOffline: '오프라인으로 전환',
  readFailed: '배포 기록을 불러오지 못했어요.',
  reading: '배포 기록을 불러오는 중…',
  none: '아직 배포가 없어요.',
  noDescription: '설명 없음',
  deployed: (when, by) => `${when} 배포 (${by})`,
  duration: '온라인 유지 시간',
  online: '온라인',
  short: {
    replaced: '교체됨',
    stopped: '오프라인 전환',
    expired: '만료됨',
    admin: '운영자가 중지함',
    ended: '종료됨',
  },
  putBack: (version) => `버전 ${version} 복원`,
  timeline: '최근 7일간 활성 버전',
  block: (version, from, to) => `버전 ${version}, ${from} ~ ${to ?? '지금'}`,
  weekAgo: '7일 전',
  now: '지금',
};
