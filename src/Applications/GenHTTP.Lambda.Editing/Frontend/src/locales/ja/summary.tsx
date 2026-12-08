import type { EditorMessages } from '../en';

export const summary: EditorMessages['summary'] = {
  reading: '概要を読み込み中…',
  readDocs: 'ドキュメントを読む',
  hint: (since, kept, retention, tier) =>
    `トラフィックはサーバーの前回起動時（${since}）から集計しています。` +
    (kept
      ? `このlambdaは利用されている間はオンラインのままで、アクセスも変更もないまま${retention}日経過すると削除されます。`
      : `このlambdaは${tier}プランのため、アクセスの有無にかかわらずオンラインのまま保持されます。`),
  onlineFor: (duration, version) => (
    <>
      {duration('しばらく')}前からオンラインで、バージョン{version}を配信しています。
    </>
  ),
  offline: 'オフラインです。リクエストの受付を開始するには、バージョンをデプロイしてください。',
  nothing: 'コードはまだ保存されていません。',
  requestsToday: '今日のリクエスト',
  lastHour: (count) => `直近1時間で${count}件`,
  hourly: '1時間あたりのリクエスト数（直近24時間）',
  failed: '失敗',
  failedTitle: (failed, rejected) =>
    `直近24時間でサーバーエラー${failed}件、見つからないか拒否されたリクエスト${rejected}件`,
  average: '平均応答時間',
  noneYet: 'まだなし',
  lastVisit: '最終アクセス',
  problems: '最近エラーが検出されました',
  openLog: 'ログを開く',
  latest: '最新バージョン',
  allVersions: 'すべてのバージョン',
  noDescription: '説明なし',
  version: (version) => `バージョン${version}`,
  notOnline: 'まだオンラインではありません',
  wanted: '依頼内容',
  noVersions: 'まだバージョンはありません。',
  inProgress: '作業中',
  allFeatures: 'すべての下書き',
  previewOnline: 'プレビュー稼働中',
  previewOffline: 'プレビューオフライン',
  behind: '古くなっている',
  storage: 'ストレージ',
  versionAllowance: 'コードとリソース',
  data: 'データ',
};
