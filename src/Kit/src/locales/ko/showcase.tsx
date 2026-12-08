import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: '쇼케이스',
  title: '여기서 만든 앱, 지금 실행 중',
  intro:
    '만든 사람이 직접 공개한 앱이에요. 모두 실제로 실행 중이라 카드를 누르면 바로 작동하는 앱이 열려요. 최근에 활발히 쓰인 앱부터 보여 드려요.',
  counted: (total) => (total === 1 ? '람다 1개' : `람다 ${total}개`),
  failed: '쇼케이스를 불러오지 못했어요.',
  loadingMore: '더 불러오는 중…',
  showMore: '더 보기',
  nothingTitle: '아직 쇼케이스에 올라온 앱이 없어요',
  nothing: (tab) => (
    <>
      공유하고 싶은 앱을 만드셨나요? 앱의 에디터를 열고 {tab('쇼케이스')} 탭으로 이동해 제목과 간단한 설명,
      스크린샷을 추가해 보세요. 앱이 온라인 상태인 동안 여기에 표시돼요.
    </>
  ),
  buildOne: '앱 만들기',
  yoursTitle: '내 앱도 소개하고 싶으신가요?',
  yours: (tab) => (
    <>
      앱의 에디터를 열어 {tab('쇼케이스')}로 이동하거나, 에이전트에게 올려 달라고 요청해 보세요. 에디터 키가 있는
      사람만 등록할 수 있고, 언제든 다시 내릴 수 있어요.
    </>
  ),
  buildSomething: '앱 만들기',
};

export const card: KitMessages['card'] = {
  noPicture: '아직 이미지 없음',
  title: '제목',
  description: '앱이 하는 일에 대한 간단한 설명.',
  opens: (title, address) => `${title}, 새 탭에서 ${address} 열기`,
};
