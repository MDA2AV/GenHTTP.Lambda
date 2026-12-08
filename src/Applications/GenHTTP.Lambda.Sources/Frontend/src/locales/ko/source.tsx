import type { SourceMessages } from '../en/source';

/** 공개된 소스 코드 페이지(/source와 그 아래 각 프로젝트)의 한국어 문구. */
export const source: SourceMessages = {
  shell: {
    section: '오픈 소스',
    home: (platform) => `${platform} 홈 페이지`,
  },

  lambda: {
    label: '람다란?',
    text: (platform) =>
      `${platform} 호스팅 웹 앱이에요. 필요한 내용을 설명하면 AI 에이전트가 C#으로 코드를 작성하고, 몇 분 안에 전용 URL로 바로 공개되며 전체 버전 기록도 함께 남아요.`,
    build: '직접 만들어 보기',
  },

  catalog: {
    eyebrow: '오픈 소스',
    title: '오픈 소스 앱 둘러보기',
    intro:
      '만든 사람이 소스 코드를 공개한 앱 모음이에요. 버전 기록과 문서, 테스트까지 모두 확인할 수 있어요. 온라인에서 코드를 살펴보거나 독립 실행 가능한 .NET 프로젝트로 다운로드해 보세요.',
    searchLabel: '프로젝트 검색',
    searchPlaceholder: '이름이나 설명으로 검색',
    orderLabel: '정렬',
    orders: {
      stars: '별표 많은 순',
      updated: '최근 업데이트순',
      published: '최근 공개순',
    },
    counted: (total) => `프로젝트 ${total}개`,
    failed: '프로젝트를 불러오지 못했어요.',
    loadingMore: '더 불러오는 중…',
    showMore: '더 보기',
    nothingTitle: '아직 공개된 프로젝트가 없어요',
    nothing: (tab) => (
      <>
        다른 사람에게 도움이 될 만한 앱을 만드셨나요? 앱의 에디터를 열고 {tab('오픈 소스')}에서 라이선스를 선택한 다음
        여기에 코드를 공개해 보세요.
      </>
    ),
    noMatchTitle: '일치하는 프로젝트가 없어요',
    noMatch: (query) => `‘${query}’에 해당하는 공개 프로젝트가 없어요.`,
    clear: '모든 프로젝트 보기',
    yoursTitle: '내 프로젝트 공개하기',
    yours: (tab) => (
      <>
        앱의 에디터를 열어 {tab('오픈 소스')}로 이동하거나, 에이전트에게 공개를 요청하세요. 에디터 키를 가진 사람만
        원하는 라이선스로 공개할 수 있으며, 앱 데이터(기록, 파일, 시크릿)는 절대 포함되지 않아요.
      </>
    ),
    build: '앱 만들기',
    online: '온라인',
    offline: '오프라인',
    changed: (ago) => `${ago} 업데이트`,
    stars: (count) => `별표 ${count}개`,
  },

  project: {
    loading: '소스 코드를 불러오는 중…',
    failed: '소스 코드를 불러오지 못했어요.',
    missingTitle: '공개된 소스 코드가 없어요',
    missing: '작성자가 공개를 해제했거나 이 주소에 람다가 없어요.',
    all: '모든 프로젝트',
    by: (name) => `만든 사람: ${name}`,
    versions: (count) => `버전 ${count}개`,
    onlineAt: (address) => <>온라인: {address}</>,
    offline: '현재 오프라인',
    openApp: '앱 열기',
    opens: (address) => `새 탭에서 ${address} 열기`,
    published: (ago) => `${ago} 공개`,
    changed: (ago) => `${ago} 업데이트`,
    picture: (name) => `${name} 스크린샷`,
    tabsLabel: '프로젝트 섹션',
    tabs: {
      code: '코드',
      docs: '문서',
      tests: '테스트',
      changes: '변경 내역',
    },
  },

  versions: {
    label: '버전',
    choose: '버전 전환',
    newest: '최신',
    online: '온라인',
    older: (version, ago, newest) =>
      `${ago} 저장된 버전 ${version} 내용을 보고 있어요. 최신 버전은 ${newest}번이에요.`,
    toNewest: '최신 버전 보기',
    noChange: '변경 설명 없음',
  },

  star: {
    star: '별표',
    add: '이 프로젝트에 별표 주기',
    remove: '별표 해제',
    count: (count) => `별표 ${count}개`,
    failed: '별표를 업데이트하지 못했어요.',
  },
  clone: {
    button: '코드',
    title: 'Git으로 클론하기',
    what: (oldest, newest) =>
      oldest === newest
        ? `현재 버전이 main에 v${newest} 태그로 포함되어 있어요.`
        : `v${oldest}부터 v${newest}까지 태그가 붙은 모든 버전이 main에 포함되어 있으며, main이 최신 버전이에요.`,
    readOnly:
      '읽기 전용 저장소예요. 이 코드를 바탕으로 개발하려면 새 람다를 만든 뒤 파일들을 복사해 오세요(저장소의 AGENTS.md와 라이선스를 확인하세요).',
  },

  download: {
    title: (version) => `버전 ${version} 다운로드`,
    what:
      'Dockerfile, 문서, 테스트, 라이선스가 포함된 독립 실행형 .NET 10 프로젝트예요. 앱 데이터(기록, 저장된 파일, 시크릿)는 포함되지 않아요.',
    zip: 'ZIP 다운로드',
    preparing: '다운로드를 준비하는 중…',
    slow: '해당 버전을 처음 다운로드할 때는 요청 시 패키징하므로 잠시 시간이 걸릴 수 있어요.',
    failed: '프로젝트 다운로드를 준비하지 못했어요. 다시 시도해 주세요.',
    run: '로컬에서 실행',
    local: '.NET 10 SDK로:',
    container: '또는 Docker로 실행:',
    agent: '또는 코딩 에이전트로 폴더를 열어 라이선스 범위 내에서 이어서 개발할 수도 있어요.',
    copy: '복사',
    copied: '복사됨',
  },

  tree: {
    label: '파일',
    files: (count) => `파일 ${count}개`,
    packing: '버전 파일을 불러오는 중…',
    packingSlow: '버전을 처음 열 때는 요청 시 패키징하므로 규모가 큰 프로젝트는 잠시 시간이 걸릴 수 있어요.',
    failed: '이 버전의 파일을 불러오지 못했어요.',
    legend: '파일 분류',
    kinds: {
      code: '람다의 C# 코드 및 관련 소스 파일',
      resource: '제공되는 리소스 및 마이그레이션: 페이지, 스크립트, 스타일, 이미지, 데이터베이스 마이그레이션',
      docs: '제품 개요 및 설계 결정',
      tests: '테스트 문서 및 스크립트',
      platform: '독립 실행을 위한 로컬 플랫폼 심(shim)',
      project: '호스트 진입점, 프로젝트 파일, Dockerfile, 라이선스',
    },
    short: {
      code: '코드',
      resource: '리소스',
      docs: '문서',
      tests: '테스트',
      platform: '플랫폼',
      project: '프로젝트',
    },
  },

  file: {
    loading: '불러오는 중…',
    failed: '이 파일을 불러오지 못했어요.',
    missing: (path) => `이 버전에는 ${path} 파일이 없어요.`,
    binary: '바이너리 파일은 표시할 수 없어요.',
    tooLarge: '파일이 너무 커서 여기에 표시할 수 없어요.',
    download: '다운로드',
    raw: '원본',
    rawTitle: '원본 파일 열기',
    copy: '복사',
    copied: '복사됨',
    lines: (count) => `${count}줄`,
    plain: '대용량 파일은 구문 강조 없이 표시돼요.',
    line: (line) => `줄 ${line}`,
  },

  docs: {
    pages: '페이지',
    product: '개요',
    decisions: '설계 결정',
    loading: '불러오는 중…',
    failed: '이 페이지를 불러오지 못했어요.',
    noneTitle: '이 버전에는 문서가 없어요',
    none: '문서는 docs/ 폴더에 위치하며, 앱의 기능과 대상 사용자, 주요 설계 결정을 설명하는 곳이에요.',
  },

  tests: {
    files: '스크립트와 데이터',
    noneTitle: '이 버전에는 테스트 안내가 없어요',
    none: '테스트 방법은 tests/README.md 파일에 작성하며, 관련 테스트 스크립트도 함께 둬요.',
  },

  changes: {
    title: '버전 기록',
    intro: '저장된 버전은 변경되지 않아요. 각 항목에는 해당 버전에서 바뀐 내용이 적혀 있어요.',
    agent: '에이전트가 작성함',
    online: '온라인',
    browse: '코드 보기',
    noChange: '메모 없음',
  },
};
