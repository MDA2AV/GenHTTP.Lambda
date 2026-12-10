import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: '라이선스와 저작권 고지를 그대로 유지하기만 하면, 누구나 어떤 목적으로든 코드를 사용하고, 수정하고, 재배포할 수 있어요.',
  'Apache-2.0': 'MIT와 비슷하지만, 기여자의 명시적인 특허권 허여가 포함되며 주요 변경 사항을 표시해야 해요.',
  'BSD-3-Clause': 'MIT와 비슷하지만, 파생 제품을 보증하거나 홍보하는 데 저작자의 이름을 사용할 수 없어요.',
  'MPL-2.0': '이 파일들을 수정한 내용은 동일한 라이선스로 유지해야 하지만, 다른 라이선스의 파일과 함께 조합해 사용할 수 있어요.',
  'GPL-3.0-or-later': '수정 여부와 관계없이 이 코드를 배포하는 사람은 소스 코드도 동일한 라이선스로 공개해야 해요.',
  'AGPL-3.0-or-later': 'GPL과 같지만, 수정한 버전을 네트워크를 통해 제공하는 경우에도 소스 코드를 공개해야 해요.',
  Unlicense: '퍼블릭 도메인으로 헌정되어, 누구나 아무 조건 없이 코드를 자유롭게 사용할 수 있어요.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: '허용형',
  Copyleft: '카피레프트',
  PublicDomain: '퍼블릭 도메인',
};
