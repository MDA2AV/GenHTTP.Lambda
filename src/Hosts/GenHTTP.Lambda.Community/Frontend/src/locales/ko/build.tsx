import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'AI로 앱 만들기',
  intro:
    '필요한 앱을 빌드 에이전트에게 설명해 보세요. 에이전트가 앱을 만들어 여기서 온라인으로 전환하고 목록에 저장해 두어, 언제든 질문하거나 수정을 요청할 수 있어요.',
  /** Under the box: the two other ways to an app, each a link around its words. */
  other: (ship, create) => (
    <>
      {ship('내 에이전트를 연결')}하거나 {create('직접 코드를 작성')}할 수도 있어요.
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        '팀에 필요한 앱을 설명해 보세요. 에이전트가 앱을 만들어 여기서 온라인으로 전환하고 내 목록에 보관해 두어, 언제든 질문하거나 업데이트할 수 있어요.',
    },
  },
};
