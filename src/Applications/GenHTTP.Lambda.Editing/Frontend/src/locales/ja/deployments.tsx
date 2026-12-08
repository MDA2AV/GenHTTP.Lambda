import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `デプロイはアクセスがある間オンラインのまま維持されます${until ? `（アクセスがない場合は現在${until}まで）` : ''}。訪問または新しいデプロイがあるたびに、この期限はリセットされます。`,
  takeOffline: 'オフラインにする',
  readFailed: 'デプロイ履歴を読み込めませんでした。',
  reading: 'デプロイ履歴を読み込み中…',
  none: 'まだデプロイはありません。',
  noDescription: '説明なし',
  deployed: (when, by) => `${when}にデプロイ（${by}）`,
  duration: 'オンライン時間',
  online: 'オンライン',
  short: {
    replaced: '置き換え',
    stopped: 'オフライン化',
    expired: '期限切れ',
    admin: '運営者が停止',
    ended: '終了',
  },
  putBack: (version) => `バージョン${version}を復元`,
  timeline: '過去7日間に稼働していたバージョン',
  block: (version, from, to) => `バージョン${version}、${from}〜${to ?? '現在'}`,
  weekAgo: '7日前',
  now: '現在',
};
