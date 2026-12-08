import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  hint: '쿠키나 앱에 추가할 코드, 동의 배너 없이 플랫폼이 직접 집계해요.',
  loading: '방문자 통계를 불러오는 중…',
  loadFailed: '방문자 통계를 불러오지 못했어요.',

  offTitle: '내 앱에 누가 방문하는지 확인하세요',
  offText:
    '분석을 켜는 순간부터 일별 방문자, 인기 페이지, 유입 사이트, 국가, 기기를 집계해요.',
  offPrivate: '쿠키도, 동의 배너도 필요 없어요',
  offAddresses: 'IP 주소는 저장하지 않고 일별 합계만 기록해요',
  offKept: (days, tier) =>
    days >= 365
      ? '12개월 전체 기록을 보관하고 모두 볼 수 있어요'
      : tier
        ? `12개월 동안 보관하며 최근 ${days}일을 볼 수 있어요. ${tier}에서는 1년 전체를 볼 수 있어요`
        : `12개월 동안 보관하며 최근 ${days}일을 보여 드려요`,
  switchOn: '분석 켜기',
  switchedOn: '분석이 켜졌어요. 첫 방문 기록은 몇 분 안에 나타나요.',
  switchOnFailed: '분석을 켜지 못했어요.',
  demo: '데모에서는 분석이 기록되지 않아요. 방문자를 집계하려면 직접 복사본을 만드세요.',

  range: '기간',
  days: (days) => (days >= 365 ? '12개월' : `${days}일`),
  premiumRange: (tier) => `${tier}에서 최대 12개월까지 볼 수 있어요`,

  visitors: '방문자',
  visitorsHint: '페이지를 연 순 방문자 수로, 하루에 한 번씩 집계돼요. 검색 엔진과 봇은 제외돼요.',
  views: '페이지 조회수',
  viewsHint: '페이지가 열린 총횟수예요.',
  bots: '봇 포함',
  botsHint: '검색 엔진, AI 크롤러, 자동화 도구의 페이지 조회수도 함께 집계해요. 순 방문자는 항상 사람만 집계돼요.',
  withBots: '봇 포함',
  hits: '요청',
  hitsHint: '페이지, 이미지, 스크립트를 포함해 앱이 처리한 모든 요청 수예요.',
  versus: (days) => `이전 ${days}일 대비`,
  noChange: '변동 없음',
  inDays: (days) => (days >= 365 ? '최근 12개월 동안' : `최근 ${days}일 동안`),

  perDay: {
    visitors: '일별 방문자',
    views: '일별 페이지 조회수',
    hits: '일별 요청',
  },
  perWeek: {
    visitors: '주별 방문자',
    views: '주별 페이지 조회수',
    hits: '주별 요청',
  },
  showValues: '표 보기',
  showChart: '차트 보기',
  day: '날짜',
  week: '주 시작일',

  nobody: '이 기간에 기록된 방문이 없어요.',
  nobodyYet: '분석을 켠 이후 기록된 방문이 없어요. 새 방문은 몇 분 안에 나타나요.',

  pages: '페이지',
  pagesHint: '앱에서 가장 많이 방문한 페이지예요.',
  pagesHintBots: '가장 많이 방문한 페이지예요(봇 포함).',
  requested: '가장 많이 요청된 것',
  requestedHint: '앱이 처리한 요청이 가장 많은 경로예요.',
  sources: '유입 경로',
  sourcesHint: '방문자를 앱으로 보낸 웹사이트예요. 검색 엔진은 검색어 없이 도메인만 알려 줘요.',
  direct: '직접 방문, 북마크 또는 앱',
  countries: '국가',
  countriesHint: '네트워크 등록 정보를 기준으로 한 대략적인 국가예요.',
  unknownCountry: '알 수 없음',
  devices: '기기',
  device: {
    desktop: '데스크톱',
    mobile: '휴대폰',
    tablet: '태블릿',
    bot: '봇',
    other: '기타',
  },
  browsers: '브라우저',
  systems: '운영체제',
  crawlers: '검색 엔진, AI 및 봇',
  crawlersHint: '앱을 방문한 자동화 도구예요. Google, Bing, OpenAI, Apple, Perplexity는 공개된 IP 대역으로 검증된 경우에만 이름으로 표시돼요.',
  noCrawlers: '이 기간에는 검색 엔진, AI 크롤러, 봇의 방문이 없었어요.',
  confirmed: (name) => `${name}의 공개된 크롤러 IP 대역으로 검증됨`,
  crawlerKinds: {
    'search-engine': '검색 엔진',
    'ai-crawler': 'AI 크롤러',
    'social-preview': '채팅 및 소셜 링크 미리보기',
    advertising: '광고',
    seo: 'SEO 도구',
    monitoring: '가동 상태 모니터링',
    'feed-reader': '피드 리더',
    archiver: '웹 아카이브',
    academic: '연구용 크롤러',
    scanner: '보안 스캐너',
    'browser-automation': '자동화된 브라우저',
    'http-library': '스크립트 및 라이브러리',
    other: '기타 봇',
    unconfirmed: '검증되지 않은 크롤러 주장',
  },
  other: '기타',
  showAll: (count) => `${count}개 모두 보기`,
  showFewer: '적게 보기',
  share: (part, whole) => `${whole} 중 ${part}`,
  none: '아직 데이터가 없어요.',

  moreKept: (since, tier) => `${since}부터 기록 중이에요. ${tier}에서는 최대 12개월까지 전체 기록을 볼 수 있어요.`,
  premiumAsk: (tier) => `${tier} 문의`,
  premiumSubject: (tier) => `${tier} 등급 문의`,
  premiumBody: (address) => `안녕하세요.\n\n제 앱의 전체 분석 기록을 보고 싶습니다: ${address}\n\n`,

  footer: (minutes) =>
    minutes === 1 ? 'UTC 기준 일별로 집계되며 1분마다 업데이트돼요.' : `UTC 기준 일별로 집계되며 ${minutes}분마다 업데이트돼요.`,
  updated: (time) => `마지막 업데이트: ${time}.`,
  since: (date) => `${date}부터 기록 중이에요.`,

  switchOff: '분석 끄기',
  switchOffTitle: '분석을 끌까요?',
  switchOffText: '집계가 즉시 중단되고 지금까지 기록된 모든 통계가 영구적으로 삭제돼요. 이 작업은 되돌릴 수 없어요.',
  keep: '계속 켜 두기',
  switchOffConfirm: '끄고 삭제',
  switchedOff: '분석을 끄고 기록된 통계를 삭제했어요.',
  switchOffFailed: '분석을 끄지 못했어요.',
};
