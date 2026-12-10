import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: '도메인 설정을 불러오지 못했어요.',
  reaching: (domain) => `이제 ${domain} 요청이 이 람다로 연결돼요.`,
  saveFailed: '도메인을 저장하지 못했어요.',
  removed: '사용자 지정 도메인을 제거했어요. 이제 이 람다는 기본 주소에서 응답해요.',
  removeFailed: '도메인을 제거하지 못했어요.',
  hint:
    '현재 등급에서는 이 람다를 사용자 지정 도메인으로 연결할 수 있어요. 먼저 DNS 레코드가 이 서버를 가리키도록 설정한 뒤 아래에 도메인을 입력하세요. 기존 호스팅 주소로 들어오는 요청은 자동으로 리다이렉트돼요.',
  loading: '불러오는 중…',
  example: 'your-domain.com',
  open: (domain) => `${domain} 열기`,
  label: '사용자 지정 도메인',
  serving: (domain) => <>{domain}에서 연결 중이에요. 기본 주소는 이 도메인으로 자동 리다이렉트돼요.</>,
  none: '사용자 지정 도메인이 설정되지 않았어요. 하위 도메인(shop.example.com)이나 최상위 도메인(example.com)을 입력하세요.',
  change: '변경',
  use: '도메인 저장',
  remove: '삭제',
  confirm: '사용자 지정 도메인을 제거할까요?',
  keep: '도메인 유지',
  confirmText: (domain) => (
    <>
      {domain} 요청은 즉시 이 람다로 연결되지 않게 되며, 기본 주소에서 다시 직접 응답해요. 도메인 제공업체의 DNS 레코드는
      변경되지 않아요.
    </>
  ),
  point: '도메인이 이 서버를 가리키게 하기',
  check: 'DNS 다시 확인',
  records:
    '도메인 제공업체에서 아래 DNS 레코드를 추가하세요. IPv6가 필요하지 않다면 AAAA 레코드는 생략해도 돼요.',
  www: (www, domain) => (
    <>
      검색 엔진이 하나의 표준 URL만 색인하도록 {www} 요청은 {domain} 주소로 리다이렉트돼요. www 레코드는 선택 사항이에요.
    </>
  ),
  noTarget:
    '이 서버에는 아직 공개 DNS 대상이 설정되어 있지 않아요. 도메인을 어디로 연결해야 하는지 사이트 운영자에게 문의하세요.',
  type: '유형',
  name: '이름',
  value: '값',
  pointsHere: (domain) => <>{domain} 도메인이 이 서버를 가리키고 있어요.</>,
  alsoElsewhere: (addresses) =>
    ` 다른 서버의 주소인 ${addresses}에도 함께 연결되어 있어요. 해당 경로로 연결된 방문자는 이 람다에 접속할 수 없어요.`,
  elsewhere: (addresses) => `현재 ${addresses} 주소로 연결되어 있어 아직 이 서버와 일치하지 않아요.`,
  wait: 'DNS 변경 사항이 전파되기까지 이전 레코드의 TTL만큼 시간이 걸릴 수 있어요.',
  cname: 'CNAME 레코드를 대신 쓰는 방법',
  cnameText: (target) => (
    <>
      하위 도메인의 경우 CNAME 레코드가 {target} 주소를 가리키게 설정하면 서버 IP가 바뀌어도 자동으로 따라가요. 몇 가지
      주의할 점이 있어요:
    </>
  ),
  cnameRoot: (example) => (
    <>
      도메인의 루트({example})에는 표준 최상위 레코드와 함께 CNAME 레코드를 둘 수 없어요. 일부 DNS 제공업체에서는 대안으로
      ALIAS, ANAME 또는 CNAME 플래트닝을 지원해요.
    </>
  ),
  cnameAlone: 'CNAME이 설정된 호스트 이름에는 MX(이메일)나 TXT(인증) 같은 다른 레코드를 함께 둘 수 없어요.',
  cnameLookup: '클라이언트가 연결할 때 DNS 조회를 한 번 더 수행해요.',
  copy: '복사',
  copyValue: (value) => `${value} 복사`,
};
