import type { EditorMessages } from '../en';

export const analytics: EditorMessages['analytics'] = {
  /** Next to the section's title, on hover. */
  hint: 'プラットフォームが直接計測するため、Cookieもアプリへのコード追加も同意バナーも不要です。',
  loading: 'アクセス統計を読み込んでいます…',
  loadFailed: 'アクセス統計を読み込めませんでした。',

  /** The page shown while analytics are off. */
  offTitle: 'アプリを訪れた人を確認しましょう',
  offText:
    'アクセス解析をオンにした瞬間から、日ごとの訪問者数、人気ページ、参照元サイト、国、デバイスを計測できます。',
  offPrivate: 'Cookieも同意バナーも不要',
  offAddresses: 'IPアドレスは保存せず、日ごとの合計のみを保存',
  offKept: (days, tier) =>
    days >= 365
      ? '12か月分の履歴をすべて保存して表示'
      : tier
        ? `12か月分を保存し、直近${days}日間を表示（${tier}なら1年分すべてを表示）`
        : `12か月分を保存し、直近${days}日間を表示`,
  switchOn: 'アクセス解析を有効にする',
  switchedOn: 'アクセス解析を有効にしました。最初の訪問データは数分以内に表示されます。',
  switchOnFailed: 'アクセス解析を有効にできませんでした。',
  demo: 'デモのアクセス解析は記録されません。訪問者を計測するには、ご自身のコピーを作成してください。',

  range: '期間',
  days: (days) => (days >= 365 ? '12か月' : `${days}日間`),
  /** On a range the tier does not show, on hover. */
  premiumRange: (tier) => `${tier}で最大12か月分を表示できます`,

  /** The figures at the top; each one picks what the chart below shows. */
  visitors: '訪問者',
  visitorsHint: 'ページを開いたユニークユーザー数で、1人あたり1日1回カウントされます。検索エンジンやボットは除外されます。',
  views: 'ページビュー',
  viewsHint: 'ページが開かれた合計回数です。',
  bots: 'ボットを含める',
  botsHint: '検索エンジン、AIクローラー、自動ツールによるページビューも含めます。ユニーク訪問者数は常に人間のみをカウントします。',
  withBots: 'ボットを含む',
  hits: 'リクエスト',
  hitsHint: 'ページ、画像、スクリプトなど、アプリが処理したすべてのリクエストです。',
  /** Under a figure: how it changed against the days before the ones shown. */
  versus: (days) => `前の${days}日間と比較`,
  noChange: '変化なし',
  /** Under a figure when there is nothing to compare with. */
  inDays: (days) => (days >= 365 ? '直近12か月' : `直近${days}日間`),

  /** Above the chart, for the figure picked. */
  perDay: {
    visitors: '1日あたりの訪問者',
    views: '1日あたりのページビュー',
    hits: '1日あたりのリクエスト',
  },
  perWeek: {
    visitors: '1週間あたりの訪問者',
    views: '1週間あたりのページビュー',
    hits: '1週間あたりのリクエスト',
  },
  showValues: '表を表示',
  showChart: 'グラフを表示',
  day: '日',
  week: '週の開始日',

  nobody: 'この期間の訪問はありません。',
  nobodyYet: 'アクセス解析を有効にしてから、まだ訪問がありません。新しい訪問は数分以内に表示されます。',

  pages: 'ページ',
  pagesHint: 'アプリ内でよく見られているページです。',
  pagesHintBots: 'よく見られているページです（ボットを含む）。',
  requested: 'リクエストの多いもの',
  requestedHint: 'アプリでよくリクエストされているパスです。',
  sources: '参照元',
  sourcesHint: 'アプリへ訪問者を送ったWebサイトです。検索エンジンについてはドメインのみが記録され、検索クエリはわかりません。',
  direct: '直接アクセス、ブックマーク、またはアプリ',
  countries: '国',
  countriesHint: 'ネットワークの登録情報に基づくおおよその国です。',
  unknownCountry: '不明',
  devices: 'デバイス',
  device: {
    desktop: 'デスクトップ',
    mobile: 'スマートフォン',
    tablet: 'タブレット',
    bot: 'ボット',
    other: 'その他',
  },
  browsers: 'ブラウザ',
  systems: 'OS',
  crawlers: '検索エンジン、AI、ボット',
  crawlersHint: 'アプリに訪れた自動ツールです。Google、Bing、OpenAI、Apple、Perplexityについては、公開されているIP範囲と一致が確認された場合のみ名前が表示されます。',
  noCrawlers: 'この期間に検索エンジン、AIクローラー、ボットの訪問はありません。',
  confirmed: (name) => `${name}が公開しているクローラーのIP範囲で確認済み`,
  crawlerKinds: {
    'search-engine': '検索エンジン',
    'ai-crawler': 'AIクローラー',
    'social-preview': 'チャットやSNSのリンクプレビュー',
    advertising: '広告',
    seo: 'SEOツール',
    monitoring: '稼働監視',
    'feed-reader': 'フィードリーダー',
    archiver: 'ウェブアーカイブ',
    academic: '研究用クローラー',
    scanner: 'セキュリティスキャナー',
    'browser-automation': '自動化されたブラウザ',
    'http-library': 'スクリプトとライブラリ',
    other: 'その他のボット',
    unconfirmed: '未確認の自称クローラー',
  },
  /** What did not fit in a day's list, gathered in one row. */
  other: 'その他',
  showAll: (count) => `${count}件すべてを表示`,
  showFewer: '表示を減らす',
  /** Next to a share in a list, on hover. */
  share: (part, whole) => `${whole}のうち${part}`,
  none: 'まだデータがありません。',

  /** For a free app that counted more than it shows. */
  moreKept: (since, tier) => `${since}から記録しています。${tier}にすると最大12か月分の全履歴を確認できます。`,
  premiumAsk: (tier) => `${tier}について問い合わせる`,
  premiumSubject: (tier) => `${tier}プランについてのお問い合わせ`,
  premiumBody: (address) => `お世話になっております。\n\n次のアプリのアクセス解析の全履歴を利用したいです：${address}\n\n`,

  /** At the foot of the page. */
  footer: (minutes) =>
    minutes === 1 ? 'UTCの日単位で集計し、1分ごとに更新しています。' : `UTCの日単位で集計し、${minutes}分ごとに更新しています。`,
  updated: (time) => `最終更新：${time}`,
  since: (date) => `${date}から記録しています。`,

  switchOff: 'アクセス解析をオフにする',
  switchOffTitle: 'アクセス解析をオフにしますか？',
  switchOffText: '計測は直ちに停止し、記録された統計データはすべて完全に削除されます。この操作は元に戻せません。',
  keep: '有効のままにする',
  switchOffConfirm: 'オフにして削除する',
  switchedOff: 'アクセス解析をオフにし、記録された統計データを削除しました。',
  switchOffFailed: 'アクセス解析をオフにできませんでした。',
};
