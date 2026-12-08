import type { EditorMessages } from '../en';

export const logs: EditorMessages['logs'] = {
  readFailed: 'ログを読み込めませんでした。',
  hint: (capturing, memory) =>
    'リクエスト、コンソール出力、エラーをリアルタイムで表示します。' +
    (capturing ? '' : 'この環境ではコンソール出力の記録が無効になっているため、リクエストとエラーのみが表示されます。') +
    (memory ? '共有のインメモリリングバッファに保存されており、直近数分から数時間分を確認できます。サーバーを再起動すると消去されます。' : '') +
    '訪問者のIPアドレスは非表示です。',
  featureHint: (capturing, memory) =>
    'この下書きのプレビューにおけるリクエスト、出力、エラーをリアルタイムで表示します。' +
    (capturing ? '' : 'この環境ではコンソール出力の記録が無効になっているため、リクエストとエラーのみが表示されます。') +
    '公開中のアプリのログとは分けて保存されます。' +
    (memory ? 'メモリ上に保存されており、直近数分から数時間分を確認できます。' : ''),
  elsewhere:
    'この環境ではログを外部のログサービスに転送しているため、ここでは確認できません。アプリを直接開いてテストするか、エラーの詳細が必要な場合はサイト運営者にお問い合わせください。',
  nothingPreview: 'まだログはありません。下書きのプレビューを開くと、リクエストがここに表示されます。',
  search: '検索',
  searchLabel: 'ログを検索',
  resume: 'リアルタイム更新を再開',
  pause: 'リアルタイム更新を一時停止',
  paused: '一時停止中',
  live: 'ライブ',
  show: 'フィルター',
  all: 'すべて',
  requests: 'リクエスト',
  output: '出力',
  problems: 'エラー',
  reading: 'ログを読み込み中…',
  noProblems: 'ログに最近のエラーはありません。',
  nothing: 'まだログはありません。lambdaのアドレスを開くと、リクエストがここに表示されます。',
  noMatch: '一致するログはありません。',
  identical: (count) => `同じ行が${count}件`,
  at: (domain) => `、ドメイン：${domain}`,
  from: (country) => `、国：${country}`,
};
