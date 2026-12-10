import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: '법적 고지',
  intro:
    '독일 법(§ 5 DDG)에 따라 공개하는 이 사이트의 운영자 정보예요.',
  sections: {
    providerTitle: '서비스 제공자',
    contactTitle: '문의',
    contact: (mail, abuse) => (
      <>
        이메일: {mail}. 악용되거나 피해를 주는 람다를 신고하려면 {abuse}로 메일을 보내 주세요.
      </>
    ),
    editorialTitle: '콘텐츠 책임자',
    editorial:
      '독일 법(§ 18(2) MStV)에 따른 이 사이트 페이지의 책임자예요(사용자가 호스팅하는 람다는 각 소유자가 직접 만들고 운영하므로 여기에 포함되지 않아요):',
    dsaTitle: '디지털 서비스법(DSA)에 따른 연락 창구',
    dsa: (mail) => (
      <>
        관계 당국, 유럽연합 집행위원회 및 본 서비스 이용자는 {mail}로 독일어나 영어로 문의하실 수 있어요(DSA 제11조 및 제12조).
      </>
    ),
  },
};
